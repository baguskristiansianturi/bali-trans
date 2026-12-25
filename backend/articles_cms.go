package main

import (
	"context"
	"encoding/json"
	"net/http"
	"strings"

	"github.com/jackc/pgx/v5"
)

type cmsArticleInput struct {
	Slug string `json:"slug"`
	Title string `json:"title"`
	Excerpt string `json:"excerpt"`
	Body string `json:"body"`
	Category string `json:"category"`
	SEOTitle string `json:"seo_title"`
	SEODescription string `json:"seo_description"`
}
type cmsArticleBlock struct { Type string `json:"type"`; Text string `json:"text"` }

func normalizeCMSArticle(w http.ResponseWriter,r *http.Request)(cmsArticleInput,[]byte,bool){
	var in cmsArticleInput
	if !decodeJSON(w,r,&in,2<<20){return in,nil,false}
	in.Slug=strings.ToLower(strings.TrimSpace(in.Slug));in.Title=strings.TrimSpace(in.Title);in.Excerpt=strings.TrimSpace(in.Excerpt)
	in.Category=strings.TrimSpace(in.Category);in.SEOTitle=strings.TrimSpace(in.SEOTitle);in.SEODescription=strings.TrimSpace(in.SEODescription)
	if !slugPattern.MatchString(in.Slug)||in.Title==""||len(in.Title)>200||len(in.Excerpt)>500||len(in.Body)>100000||len(in.Category)>80||len(in.SEOTitle)>200||len(in.SEODescription)>500{
		writeError(w,400,"judul, slug, ringkasan, atau isi artikel tidak valid");return in,nil,false
	}
	if strings.TrimSpace(in.Body)==""{writeError(w,400,"isi artikel wajib diisi");return in,nil,false}
	if in.Category==""{in.Category="Destinasi"}
	blocks:=make([]cmsArticleBlock,0)
	for _,line:=range strings.Split(strings.ReplaceAll(in.Body,"\r\n","\n"),"\n"){
		line=strings.TrimSpace(line);if line==""{continue}
		typ:="paragraph"
		if strings.HasPrefix(line,"### "){typ="heading_3";line=strings.TrimSpace(strings.TrimPrefix(line,"### "))}else if strings.HasPrefix(line,"## "){typ="heading_2";line=strings.TrimSpace(strings.TrimPrefix(line,"## "))}
		blocks=append(blocks,cmsArticleBlock{Type:typ,Text:line})
	}
	body,err:=json.Marshal(blocks);if err!=nil{writeError(w,400,"isi artikel tidak dapat diproses");return in,nil,false}
	return in,body,true
}
func replaceCMSArticleCategory(ctx context.Context,tx pgx.Tx,postID,name string)error{
	slug:=strings.ToLower(strings.ReplaceAll(strings.TrimSpace(name)," ","-"))
	if !slugPattern.MatchString(slug){slug="lainnya"}
	var categoryID string
	if err:=tx.QueryRow(ctx,`INSERT INTO blog_categories(slug,name) VALUES($1,$2) ON CONFLICT(slug) DO UPDATE SET name=EXCLUDED.name,status='active',updated_at=NOW() RETURNING id::text`,slug,name).Scan(&categoryID);err!=nil{return err}
	if _,err:=tx.Exec(ctx,"DELETE FROM blog_post_categories WHERE blog_post_id=$1",postID);err!=nil{return err}
	_,err:=tx.Exec(ctx,"INSERT INTO blog_post_categories(blog_post_id,category_id,is_primary) VALUES($1,$2,true)",postID,categoryID)
	return err
}
func (a *app) adminCMSArticles(w http.ResponseWriter,r *http.Request){
	status:=r.URL.Query().Get("status")
	if status!=""&&status!="draft"&&status!="published"&&status!="archived"&&status!="review"&&status!="approved"&&status!="scheduled"{writeError(w,400,"filter status tidak valid");return}
	rows,err:=a.db.Query(r.Context(),`SELECT p.id::text,p.slug,p.title,p.excerpt,COALESCE(c.name,'Destinasi'),p.status,p.updated_at::text FROM blog_posts p LEFT JOIN blog_post_categories pc ON pc.blog_post_id=p.id AND pc.is_primary LEFT JOIN blog_categories c ON c.id=pc.category_id WHERE ($1='' OR p.status=$1) ORDER BY p.updated_at DESC LIMIT 200`,status)
	if err!=nil{writeError(w,500,"gagal membaca artikel");return};defer rows.Close()
	items:=make([]map[string]any,0)
	for rows.Next(){var id,slug,title,excerpt,category,state,updated string
		if err:=rows.Scan(&id,&slug,&title,&excerpt,&category,&state,&updated);err!=nil{writeError(w,500,"gagal membaca daftar artikel");return}
		items=append(items,map[string]any{"id":id,"slug":slug,"title":title,"excerpt":excerpt,"category":category,"status":state,"updated_at":updated})
	}
	if err:=rows.Err();err!=nil{writeError(w,500,"gagal membaca daftar artikel");return};writeJSON(w,200,map[string]any{"items":items})
}
func (a *app) adminCMSArticle(w http.ResponseWriter,r *http.Request){
	var id,slug,title,excerpt,state,bodyRaw,category,seoTitle,seoDescription string
	err:=a.db.QueryRow(r.Context(),`SELECT p.id::text,p.slug,p.title,p.excerpt,p.status,p.body::text,COALESCE(c.name,'Destinasi'),COALESCE(p.meta_title,''),COALESCE(p.meta_description,'') FROM blog_posts p LEFT JOIN blog_post_categories pc ON pc.blog_post_id=p.id AND pc.is_primary LEFT JOIN blog_categories c ON c.id=pc.category_id WHERE p.id=$1`,r.PathValue("id")).Scan(&id,&slug,&title,&excerpt,&state,&bodyRaw,&category,&seoTitle,&seoDescription)
	if err!=nil{writeError(w,404,"artikel tidak ditemukan");return}
	var blocks []cmsArticleBlock;_ = json.Unmarshal([]byte(bodyRaw),&blocks);lines:=make([]string,0,len(blocks))
	for _,b:=range blocks{prefix:="";if b.Type=="heading_2"{prefix="## "}else if b.Type=="heading_3"{prefix="### "};lines=append(lines,prefix+b.Text)}
	writeJSON(w,200,map[string]any{"id":id,"slug":slug,"title":title,"excerpt":excerpt,"body":strings.Join(lines,"\n\n"),"category":category,"seo_title":seoTitle,"seo_description":seoDescription,"status":state})
}
func (a *app) createCMSArticle(w http.ResponseWriter,r *http.Request){
	in,body,ok:=normalizeCMSArticle(w,r);if !ok{return}
	tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai penyimpanan artikel");return};defer tx.Rollback(r.Context())
	actor,_:=r.Context().Value(sessionUserKey).(string);var id string
	err=tx.QueryRow(r.Context(),`INSERT INTO blog_posts(slug,title,excerpt,body,status,author_admin_id,meta_title,meta_description,robots_directive) VALUES($1,$2,$3,$4,'draft',NULLIF($5,'')::uuid,NULLIF($6,''),NULLIF($7,''),'noindex,nofollow') RETURNING id::text`,in.Slug,in.Title,in.Excerpt,body,actor,in.SEOTitle,in.SEODescription).Scan(&id)
	if err!=nil{writeError(w,409,"artikel gagal disimpan; periksa apakah slug sudah digunakan");return}
	if err=replaceCMSArticleCategory(r.Context(),tx,id,in.Category);err!=nil{writeError(w,500,"kategori artikel gagal disimpan");return}
	if _,err=tx.Exec(r.Context(),`INSERT INTO blog_post_revisions(blog_post_id,version_number,title,excerpt,body,seo_snapshot,changed_by,change_note) VALUES($1,1,$2,$3,$4,jsonb_build_object('meta_title',$5,'meta_description',$6),NULLIF($7,'')::uuid,'Pembuatan draft melalui CMS')`,id,in.Title,in.Excerpt,body,in.SEOTitle,in.SEODescription,actor);err!=nil{writeError(w,500,"riwayat artikel gagal disimpan");return}
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"create","blog_post",id);err!=nil{writeError(w,500,"audit artikel gagal disimpan");return}
	if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"penyimpanan artikel gagal diselesaikan");return};writeJSON(w,201,map[string]any{"id":id,"status":"draft"})
}
func (a *app) updateCMSArticle(w http.ResponseWriter,r *http.Request){
	in,body,ok:=normalizeCMSArticle(w,r);if !ok{return}
	tx,err:=a.db.Begin(r.Context());if err!=nil{writeError(w,500,"gagal memulai perubahan artikel");return};defer tx.Rollback(r.Context())
	actor,_:=r.Context().Value(sessionUserKey).(string);id:=r.PathValue("id")
	tag,err:=tx.Exec(r.Context(),`UPDATE blog_posts SET slug=$2,title=$3,excerpt=$4,body=$5,meta_title=NULLIF($6,''),meta_description=NULLIF($7,''),updated_at=NOW() WHERE id=$1 AND status='draft'`,id,in.Slug,in.Title,in.Excerpt,body,in.SEOTitle,in.SEODescription)
	if err!=nil{writeError(w,409,"slug artikel sudah digunakan atau perubahan gagal");return};if tag.RowsAffected()==0{writeError(w,409,"artikel tidak ditemukan atau bukan draft; tarik kembali sebelum mengedit");return}
	if err=replaceCMSArticleCategory(r.Context(),tx,id,in.Category);err!=nil{writeError(w,500,"kategori artikel gagal diperbarui");return}
	var version int;if err=tx.QueryRow(r.Context(),"SELECT COALESCE(MAX(version_number),0)+1 FROM blog_post_revisions WHERE blog_post_id=$1",id).Scan(&version);err!=nil{writeError(w,500,"riwayat artikel gagal dibaca");return}
	if _,err=tx.Exec(r.Context(),`INSERT INTO blog_post_revisions(blog_post_id,version_number,title,excerpt,body,seo_snapshot,changed_by,change_note) VALUES($1,$2,$3,$4,$5,jsonb_build_object('meta_title',$6,'meta_description',$7),NULLIF($8,'')::uuid,'Pembaruan draft melalui CMS')`,id,version,in.Title,in.Excerpt,body,in.SEOTitle,in.SEODescription,actor);err!=nil{writeError(w,500,"riwayat perubahan artikel gagal disimpan");return}
	if err=insertDomainAuditEvent(r.Context(),tx,r.Context().Value(sessionUserKey),"update","blog_post",id);err!=nil{writeError(w,500,"audit artikel gagal disimpan");return}
	if err=tx.Commit(r.Context());err!=nil{writeError(w,500,"perubahan artikel gagal diselesaikan");return};writeJSON(w,200,map[string]any{"id":id,"status":"draft"})
}
func (a *app) publishCMSArticle(w http.ResponseWriter,r *http.Request){
	actor,_:=r.Context().Value(sessionUserKey).(string)
	tag,err:=a.db.Exec(r.Context(),`UPDATE blog_posts SET status='published',published_at=COALESCE(published_at,NOW()),approved_by=NULLIF($2,'')::uuid,updated_at=NOW() WHERE id=$1 AND status='draft' AND jsonb_array_length(body)>0`,r.PathValue("id"),actor)
	if err!=nil{writeError(w,500,"gagal mempublikasikan artikel");return};if tag.RowsAffected()==0{writeError(w,409,"artikel tidak ditemukan atau belum memiliki isi");return};writeJSON(w,200,map[string]any{"id":r.PathValue("id"),"status":"published"})
}
func (a *app) unpublishCMSArticle(w http.ResponseWriter,r *http.Request){
	tag,err:=a.db.Exec(r.Context(),`UPDATE blog_posts SET status='draft',updated_at=NOW() WHERE id=$1 AND status='published'`,r.PathValue("id"))
	if err!=nil{writeError(w,500,"gagal menarik artikel");return};if tag.RowsAffected()==0{writeError(w,404,"artikel terbit tidak ditemukan");return};writeJSON(w,200,map[string]any{"id":r.PathValue("id"),"status":"draft"})
}

func (a *app) publicCMSArticles(w http.ResponseWriter,r *http.Request){
	rows,err:=a.db.Query(r.Context(),`SELECT p.slug,p.title,p.excerpt,p.body::text,COALESCE(c.name,'Destinasi'),p.published_at::text,COALESCE(p.meta_title,''),COALESCE(p.meta_description,'') FROM blog_posts p LEFT JOIN blog_post_categories pc ON pc.blog_post_id=p.id AND pc.is_primary LEFT JOIN blog_categories c ON c.id=pc.category_id WHERE p.status='published' AND p.published_at<=NOW() ORDER BY p.published_at DESC LIMIT 100`)
	if err!=nil{writeError(w,500,"gagal membaca artikel publik");return};defer rows.Close()
	items:=make([]map[string]any,0)
	for rows.Next(){var slug,title,excerpt,body,category,seoTitle,seoDescription string;var published string
		if err:=rows.Scan(&slug,&title,&excerpt,&body,&category,&published,&seoTitle,&seoDescription);err!=nil{writeError(w,500,"gagal membaca artikel publik");return}
		items=append(items,map[string]any{"slug":slug,"title":title,"excerpt":excerpt,"body":json.RawMessage(body),"category":category,"published_at":published,"seo_title":seoTitle,"seo_description":seoDescription})
	}
	if err:=rows.Err();err!=nil{writeError(w,500,"gagal membaca artikel publik");return};writeJSON(w,200,map[string]any{"items":items})
}
func (a *app) publicCMSArticle(w http.ResponseWriter,r *http.Request){
	var slug,title,excerpt,body,category,seoTitle,seoDescription,published string
	err:=a.db.QueryRow(r.Context(),`SELECT p.slug,p.title,p.excerpt,p.body::text,COALESCE(c.name,'Destinasi'),p.published_at::text,COALESCE(p.meta_title,''),COALESCE(p.meta_description,'') FROM blog_posts p LEFT JOIN blog_post_categories pc ON pc.blog_post_id=p.id AND pc.is_primary LEFT JOIN blog_categories c ON c.id=pc.category_id WHERE p.slug=$1 AND p.status='published' AND p.published_at<=NOW()`,r.PathValue("slug")).Scan(&slug,&title,&excerpt,&body,&category,&published,&seoTitle,&seoDescription)
	if err!=nil{writeError(w,404,"artikel tidak ditemukan");return}
	writeJSON(w,200,map[string]any{"slug":slug,"title":title,"excerpt":excerpt,"body":json.RawMessage(body),"category":category,"published_at":published,"seo_title":seoTitle,"seo_description":seoDescription})
}
