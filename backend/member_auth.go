package main

import (
	"context"
	"crypto/subtle"
	"errors"
	"net/http"
	"strings"
	"time"

	"github.com/jackc/pgx/v5"
	"golang.org/x/crypto/bcrypt"
)

const memberSessionTTL = 30 * 24 * time.Hour

type memberSessionContextKey string
const memberUserKey memberSessionContextKey = "customerAccountID"

func (a *app) createMemberSession(w http.ResponseWriter,r *http.Request,accountID string) error {
	token,err:=randomToken(32);if err!=nil{return err}
	csrf,err:=randomToken(32);if err!=nil{return err}
	expires:=time.Now().Add(memberSessionTTL)
	if _,err=a.db.Exec(r.Context(),"INSERT INTO customer_sessions(account_id,token_hash,csrf_hash,expires_at) VALUES($1,$2,$3,$4)",accountID,hashToken(token),hashToken(csrf),expires);err!=nil{return err}
	a.setCookie(w,"bt_member_session",token,int(memberSessionTTL.Seconds()),true)
	a.setCookie(w,"bt_member_csrf",csrf,int(memberSessionTTL.Seconds()),false)
	return nil
}

func (a *app) memberRegister(w http.ResponseWriter,r *http.Request) {
	var in struct { FullName string `json:"full_name"`; Email string `json:"email"`; Phone string `json:"phone"`; CountryCode string `json:"country_code"`; PreferredLanguage string `json:"preferred_language"`; Password string `json:"password"` }
	if !decodeJSON(w,r,&in,16<<10){return}
	in.FullName=strings.TrimSpace(in.FullName);in.Email=strings.ToLower(strings.TrimSpace(in.Email));in.Phone=strings.TrimSpace(in.Phone);in.CountryCode=strings.ToUpper(strings.TrimSpace(in.CountryCode));in.PreferredLanguage=strings.ToLower(strings.TrimSpace(in.PreferredLanguage))
	phoneKey:=normalizedPhone(in.Phone)
	if in.FullName==""||len(in.FullName)>200||len(in.Email)>254||(in.Email!=""&&!strings.Contains(in.Email,"@"))||len(in.Phone)>40||(in.Email==""&&phoneKey=="")||len(in.Password)<12||len(in.Password)>72 {writeError(w,400,"nama dan salah satu identitas (email atau nomor WhatsApp) wajib diisi; password minimal 12 karakter");return}
	if in.CountryCode!=""&&!countryCodePattern.MatchString(in.CountryCode){writeError(w,400,"kode negara harus dua huruf");return}
	if in.PreferredLanguage==""{in.PreferredLanguage="id"};if len(in.PreferredLanguage)>12{writeError(w,400,"data profil melebihi batas");return}
	rateKey:=in.Email;if rateKey==""{rateKey=phoneKey}
	keys:=loginRateLimitKeys(r,rateKey,a.trustProxyHeaders);limited,err:=a.loginRateLimited(r.Context(),keys);if err!=nil{writeError(w,503,"pendaftaran sementara tidak tersedia");return};if limited{writeError(w,429,"terlalu banyak percobaan; coba lagi nanti");return}
	hash,err:=bcrypt.GenerateFromPassword([]byte(in.Password),bcrypt.DefaultCost);if err!=nil{writeError(w,500,"gagal mengamankan password");return}
	tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai pendaftaran");return};defer tx.Rollback(r.Context())
	var customerID string
	err=tx.QueryRow(r.Context(),`SELECT id::text FROM customers WHERE status='active' AND (($1<>'' AND phone_normalized=$1) OR ($2<>'' AND lower(email)=lower($2))) ORDER BY CASE WHEN $1<>'' AND phone_normalized=$1 THEN 0 ELSE 1 END,created_at LIMIT 1`,phoneKey,in.Email).Scan(&customerID)
	if errors.Is(err,pgx.ErrNoRows){err=tx.QueryRow(r.Context(),"INSERT INTO customers(full_name,email,phone,phone_normalized,country_code,preferred_language) VALUES($1,NULLIF($2,''),NULLIF($3,''),NULLIF($4,''),NULLIF($5,''),$6) RETURNING id::text",in.FullName,in.Email,in.Phone,phoneKey,in.CountryCode,in.PreferredLanguage).Scan(&customerID)} else if err==nil {
		_,err=tx.Exec(r.Context(),"UPDATE customers SET full_name=$2,email=COALESCE(NULLIF($3,''),email),phone=COALESCE(NULLIF($4,''),phone),phone_normalized=COALESCE(NULLIF($5,''),phone_normalized),country_code=COALESCE(NULLIF($6,''),country_code),preferred_language=$7,updated_at=NOW() WHERE id=$1",customerID,in.FullName,in.Email,in.Phone,phoneKey,in.CountryCode,in.PreferredLanguage)
	}
	if err!=nil{writeError(w,500,"gagal membuat profil pelanggan");return}
	var accountID string
	err=tx.QueryRow(r.Context(),"INSERT INTO customer_accounts(customer_id,email,phone_normalized,password_hash) VALUES($1,NULLIF($2,''),NULLIF($3,''),$4) RETURNING id::text",customerID,in.Email,phoneKey,string(hash)).Scan(&accountID)
	if err!=nil{writeError(w,409,"nomor WhatsApp atau email sudah terhubung ke akun lain");return}
	if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"gagal menyelesaikan pendaftaran");return}
	if err=a.createMemberSession(w,r,accountID);err!=nil{writeError(w,500,"akun dibuat tetapi sesi gagal dibuat; silakan masuk");return}
	_ = a.clearLoginFailures(r.Context(),keys)
	writeJSON(w,201,map[string]any{"registered":true,"account_id":accountID,"email_verification_required":false})
}

func (a *app) memberLogin(w http.ResponseWriter,r *http.Request) {
	var in struct{Identifier string `json:"identifier"`;Email string `json:"email"`;Password string `json:"password"`}
	if !decodeJSON(w,r,&in,8<<10){return}
	identifier:=strings.TrimSpace(in.Identifier);if identifier==""{identifier=strings.TrimSpace(in.Email)}
	email:=strings.ToLower(identifier);phone:=normalizedPhone(identifier)
	if identifier==""||len(identifier)>254{writeError(w,400,"masukkan email atau nomor WhatsApp");return}
	keys:=loginRateLimitKeys(r,identifier,a.trustProxyHeaders);limited,err:=a.loginRateLimited(r.Context(),keys);if err!=nil{writeError(w,503,"login sementara tidak tersedia");return};if limited{writeError(w,429,"terlalu banyak percobaan login; coba lagi nanti");return}
	var id,hash,status string
	err=a.db.QueryRow(r.Context(),"SELECT id::text,password_hash,status FROM customer_accounts WHERE (email=$1 OR phone_normalized=$2) ORDER BY CASE WHEN email=$1 THEN 0 ELSE 1 END LIMIT 1",email,phone).Scan(&id,&hash,&status)
	if err!=nil||status!="active"||bcrypt.CompareHashAndPassword([]byte(hash),[]byte(in.Password))!=nil{_ = a.recordLoginFailure(r.Context(),keys);writeError(w,401,"email/nomor WhatsApp atau password tidak valid");return}
	if err=a.clearLoginFailures(r.Context(),keys);err!=nil{writeError(w,503,"login sementara tidak tersedia");return}
	if _,err=a.db.Exec(r.Context(),"UPDATE customer_accounts SET last_login_at=NOW(),updated_at=NOW() WHERE id=$1",id);err!=nil{writeError(w,500,"gagal memperbarui sesi akun");return}
	if err=a.createMemberSession(w,r,id);err!=nil{writeError(w,500,"gagal membuat sesi akun");return}
	writeJSON(w,200,map[string]any{"authenticated":true,"account_id":id})
}
func (a *app) requireMember(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter,r *http.Request){
		cookie,err:=r.Cookie("bt_member_session");if err!=nil||cookie.Value==""{writeError(w,401,"login member diperlukan");return}
		var accountID string;var csrfHash []byte
		err=a.db.QueryRow(r.Context(),"SELECT s.account_id::text,s.csrf_hash FROM customer_sessions s JOIN customer_accounts a ON a.id=s.account_id WHERE s.token_hash=$1 AND s.expires_at>NOW() AND a.status='active'",hashToken(cookie.Value)).Scan(&accountID,&csrfHash)
		if err!=nil{writeError(w,401,"sesi member tidak valid atau kedaluwarsa");return}
		if r.Method!=http.MethodGet&&r.Method!=http.MethodHead{csrfCookie,cookieErr:=r.Cookie("bt_member_csrf");header:=r.Header.Get("X-CSRF-Token");if cookieErr!=nil||header==""||subtleConstantTimeEqual(csrfCookie.Value,header)==false||subtleConstantTimeBytes(hashToken(csrfCookie.Value),csrfHash)==false{writeError(w,403,"token CSRF member tidak valid");return}}
		if csrfCookie, cookieErr := r.Cookie("bt_member_csrf"); cookieErr == nil { w.Header().Set("X-CSRF-Token", csrfCookie.Value) }
		next.ServeHTTP(w,r.WithContext(context.WithValue(r.Context(),memberUserKey,accountID)))
	})
}

func subtleConstantTimeEqual(a,b string)bool{return subtle.ConstantTimeCompare([]byte(a),[]byte(b))==1}
func subtleConstantTimeBytes(a,b []byte)bool{return subtle.ConstantTimeCompare(a,b)==1}

func (a *app) memberMe(w http.ResponseWriter,r *http.Request) {
 id:=memberAccountID(r)
 if r.Method==http.MethodPut {
  var in struct{FullName string `json:"full_name"`;Phone string `json:"phone"`;Country string `json:"country_code"`;Language string `json:"preferred_language"`}
  if !decodeJSON(w,r,&in,8<<10){return}
  in.FullName=strings.TrimSpace(in.FullName);in.Phone=strings.TrimSpace(in.Phone);in.Country=strings.ToUpper(strings.TrimSpace(in.Country));in.Language=strings.ToLower(strings.TrimSpace(in.Language))
  if in.FullName==""||len(in.FullName)>200||len(in.Phone)>40||len(in.Country)>2||in.Country!=""&&len(in.Country)!=2||in.Language!="id"&&in.Language!="en"{writeError(w,400,"data profil tidak valid");return}
  tag,err:=a.db.Exec(r.Context(),`UPDATE customers c SET full_name=$1,phone=NULLIF($2,''),phone_normalized=NULLIF($3,''),country_code=NULLIF($4,''),preferred_language=$5,updated_at=NOW() FROM customer_accounts a WHERE a.customer_id=c.id AND a.id=$6 AND a.status='active'`,in.FullName,in.Phone,normalizedPhone(in.Phone),in.Country,in.Language,id)
  if err!=nil{writeError(w,500,"gagal memperbarui profil");return};if tag.RowsAffected()==0{writeError(w,401,"akun member tidak ditemukan");return}
  if _,err=a.db.Exec(r.Context(),"UPDATE customer_accounts SET phone_normalized=NULLIF($1,''),updated_at=NOW() WHERE id=$2",normalizedPhone(in.Phone),id);err!=nil{writeError(w,409,"nomor WhatsApp sudah digunakan akun lain");return}
 }
 var out map[string]any
 var accountID,customerID,name,email,phone,country,language,created string
 err:=a.db.QueryRow(r.Context(),"SELECT a.id::text,c.id::text,c.full_name,COALESCE(a.email,''),COALESCE(c.phone,''),COALESCE(c.country_code,''),c.preferred_language,a.created_at::text FROM customer_accounts a JOIN customers c ON c.id=a.customer_id WHERE a.id=$1 AND a.status='active'",id).Scan(&accountID,&customerID,&name,&email,&phone,&country,&language,&created)
 if errors.Is(err,pgx.ErrNoRows){writeError(w,401,"akun member tidak ditemukan");return};if err!=nil{writeError(w,500,"gagal membaca profil member");return}
 out=map[string]any{"account_id":accountID,"customer_id":customerID,"full_name":name,"email":email,"phone":phone,"country_code":country,"preferred_language":language,"created_at":created}
 writeJSON(w,200,out)
}

func (a *app) memberLogout(w http.ResponseWriter,r *http.Request) {
	if cookie,err:=r.Cookie("bt_member_session");err==nil{_,_=a.db.Exec(r.Context(),"DELETE FROM customer_sessions WHERE token_hash=$1",hashToken(cookie.Value))}
	a.setCookie(w,"bt_member_session","",-1,true);a.setCookie(w,"bt_member_csrf","",-1,false);w.WriteHeader(http.StatusNoContent)
}
