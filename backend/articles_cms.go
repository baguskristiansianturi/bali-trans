package main

import (
	"net/http"
	"net/url"
	"strings"
	"time"
)

type cmsArticleInput struct {
	Slug string `json:"slug"`
	Title string `json:"title"`
	Excerpt string `json:"excerpt"`
	Body string `json:"body"`
	Category string `json:"category"`
	CoverImageURL string `json:"cover_image_url"`
	SEOTitle string `json:"seo_title"`
	SEODescription string `json:"seo_description"`
}

func normalizeCMSArticle(w http.ResponseWriter, r *http.Request) (cmsArticleInput, bool) {
	var in cmsArticleInput
	if !decodeJSON(w,r,&in,2<<20) { return in,false }
	in.Slug=strings.ToLower(strings.TrimSpace(in.Slug)); in.Title=strings.TrimSpace(in.Title)
	in.Excerpt=strings.TrimSpace(in.Excerpt); in.Category=strings.TrimSpace(in.Category)
	in.CoverImageURL=strings.TrimSpace(in.CoverImageURL); in.SEOTitle=strings.TrimSpace(in.SEOTitle)
	in.SEODescription=strings.TrimSpace(in.SEODescription)
	if !slugPattern.MatchString(in.Slug)||in.Title==""||len(in.Title)>200||len(in.Excerpt)>500||len(in.Body)>100000||len(in.Category)>80||len(in.SEOTitle)>200||len(in.SEODescription)>500 {
		writeError(w,http.StatusBadRequest,"judul, slug, ringkasan, atau isi artikel tidak valid");return in,false
	}
	if in.Body=="" { writeError(w,http.StatusBadRequest,"isi artikel wajib diisi");return in,false }
	if in.Category=="" { in.Category="Destinasi" }
	if in.CoverImageURL!="" { u,err:=url.ParseRequestURI(in.CoverImageURL);if err!=nil||(u.Scheme!="https"&&u.Scheme!="http")||u.Host=="" { writeError(w,http.StatusBadRequest,"URL foto harus berupa alamat HTTP atau HTTPS yang valid");return in,false } }
	return in,true
}

func (a *app) adminCMSArticles(w http.ResponseWriter,r *http.Request) {
	status:=r.URL.Query().Get("status")
	if status!=""&&status!="draft"&&status!="published"&&status!="archived" { writeError(w,400,"filter status tidak valid");return }
	rows,err:=a.db.Query(r.Context(),`SELECT id::text,slug,title,excerpt,category,cover_image_url,status,published_at,updated_at FROM cms_articles WHERE ($1='' OR status=$1) ORDER BY updated_at DESC LIMIT 200`,status)
	if err!=nil { writeError(w,500,"gagal membaca artikel");return };defer rows.Close()
	items:=make([]map[string]any,0)
	for rows.Next(){var id,slug,title,excerpt,category,image,state string;var published *time.Time;var updated time.Time
		if err:=rows.Scan(&id,&slug,&title,&excerpt,&category,&image,&state,&published,&updated);err!=nil{writeError(w,500,"gagal membaca daftar artikel");return}
		items=append(items,map[string]any{"id":id,"slug":slug,"title":title,"excerpt":excerpt,"category":category,"cover_image_url":image,"status":state,"published_at":published,"updated_at":updated})
	}
	if err:=rows.Err();err!=nil{writeError(w,500,"gagal membaca daftar artikel");return}
	writeJSON(w,200,map[string]any{"items":items})
}
func (a *app) adminCMSArticle(w http.ResponseWriter,r *http.Request) {
	var x cmsArticleInput;var id,status string
	err:=a.db.QueryRow(r.Context(),`SELECT id::text,slug,title,excerpt,body,category,cover_image_url,seo_title,seo_description,status FROM cms_articles WHERE id=$1`,r.PathValue("id")).Scan(&id,&x.Slug,&x.Title,&x.Excerpt,&x.Body,&x.Category,&x.CoverImageURL,&x.SEOTitle,&x.SEODescription,&status)
	if err!=nil{writeError(w,404,"artikel tidak ditemukan");return}
	writeJSON(w,200,map[string]any{"id":id,"slug":x.Slug,"title":x.Title,"excerpt":x.Excerpt,"body":x.Body,"category":x.Category,"cover_image_url":x.CoverImageURL,"seo_title":x.SEOTitle,"seo_description":x.SEODescription,"status":status})
}
func (a *app) createCMSArticle(w http.ResponseWriter,r *http.Request) {
	in,ok:=normalizeCMSArticle(w,r);if !ok{return}
	var id string
	err:=a.db.QueryRow(r.Context(),`INSERT INTO cms_articles(slug,title,excerpt,body,category,cover_image_url,seo_title,seo_description) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id::text`,in.Slug,in.Title,in.Excerpt,in.Body,in.Category,in.CoverImageURL,in.SEOTitle,in.SEODescription).Scan(&id)
	if err!=nil{writeError(w,409,"artikel gagal disimpan; periksa apakah slug sudah digunakan");return}
	writeJSON(w,201,map[string]any{"id":id,"status":"draft"})
}
func (a *app) updateCMSArticle(w http.ResponseWriter,r *http.Request) {
	in,ok:=normalizeCMSArticle(w,r);if !ok{return}
	tag,err:=a.db.Exec(r.Context(),`UPDATE cms_articles SET slug=$2,title=$3,excerpt=$4,body=$5,category=$6,cover_image_url=$7,seo_title=$8,seo_description=$9,updated_at=NOW() WHERE id=$1 AND status='draft'`,r.PathValue("id"),in.Slug,in.Title,in.Excerpt,in.Body,in.Category,in.CoverImageURL,in.SEOTitle,in.SEODescription)
	if err!=nil{writeError(w,409,"slug artikel sudah digunakan atau perubahan gagal");return};if tag.RowsAffected()==0{writeError(w,409,"artikel tidak ditemukan atau bukan draft; unpublish sebelum mengedit");return}
	writeJSON(w,200,map[string]any{"id":r.PathValue("id"),"status":"draft"})
}
func (a *app) publishCMSArticle(w http.ResponseWriter,r *http.Request) {
	tag,err:=a.db.Exec(r.Context(),`UPDATE cms_articles SET status='published',published_at=COALESCE(published_at,NOW()),updated_at=NOW() WHERE id=$1 AND status='draft' AND length(trim(body))>0`,r.PathValue("id"))
	if err!=nil{writeError(w,500,"gagal mempublikasikan artikel");return};if tag.RowsAffected()==0{writeError(w,409,"artikel tidak ditemukan atau tidak memenuhi syarat publikasi");return}
	writeJSON(w,200,map[string]any{"id":r.PathValue("id"),"status":"published"})
}
func (a *app) unpublishCMSArticle(w http.ResponseWriter,r *http.Request) {
	tag,err:=a.db.Exec(r.Context(),`UPDATE cms_articles SET status='draft',updated_at=NOW() WHERE id=$1 AND status='published'`,r.PathValue("id"))
	if err!=nil{writeError(w,500,"gagal menarik artikel");return};if tag.RowsAffected()==0{writeError(w,404,"artikel terbit tidak ditemukan");return}
	writeJSON(w,200,map[string]any{"id":r.PathValue("id"),"status":"draft"})
}
