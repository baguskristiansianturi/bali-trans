package main

import (
 "context"
 "fmt"
 "os"
 "testing"
 "time"

 "github.com/jackc/pgx/v5/pgxpool"
)

func TestBlogAndFleetOperationalSchema(t *testing.T) {
 dsn := os.Getenv("TEST_DATABASE_URL")
 if dsn == "" { t.Skip("TEST_DATABASE_URL is not configured") }
 ctx, cancel := context.WithTimeout(context.Background(), 45*time.Second)
 defer cancel()
 db, err := pgxpool.New(ctx, dsn)
 if err != nil { t.Fatal(err) }
 defer db.Close()
 if err := migrate(ctx, db); err != nil { t.Fatal(err) }

 tx, err := db.Begin(ctx)
 if err != nil { t.Fatal(err) }
 defer tx.Rollback(ctx)
 suffix := time.Now().UTC().Format("20060102150405000000000")
 var adminID, mediaID, modelID, unitID, rootCategoryID, childCategoryID, tagID, postID string
 if err := tx.QueryRow(ctx, "INSERT INTO admin_users(username,password_hash) VALUES($1,'integration-only') RETURNING id::text", "ci-schema-014-"+suffix).Scan(&adminID); err != nil { t.Fatal(err) }
 if err := tx.QueryRow(ctx, "INSERT INTO media_assets(storage_provider,storage_key,original_filename,mime_type,size_bytes,visibility) VALUES('ci',$1,'private.jpg','image/jpeg',1,'private') RETURNING id::text", "ci/schema-014/"+suffix).Scan(&mediaID); err != nil { t.Fatal(err) }

 if err := tx.QueryRow(ctx, "INSERT INTO fleet_vehicle_models(make,model,status) VALUES('CI','Schema Vehicle','active') RETURNING id::text").Scan(&modelID); err != nil { t.Fatal(err) }
 if err := tx.QueryRow(ctx, "INSERT INTO fleet_units(vehicle_model_id,unit_code,ownership_type,current_odometer_km) VALUES($1,$2,'owned',12000) RETURNING id::text", modelID, "CI-SCHEMA-014-"+suffix).Scan(&unitID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO fleet_unit_documents(fleet_unit_id,document_type,issued_on,expires_on,media_asset_id,created_by) VALUES($1,'registration','2026-01-01','2027-01-01',$2,$3)", unitID, mediaID, adminID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO fleet_odometer_logs(fleet_unit_id,odometer_km,source,created_by) VALUES($1,12000,'manual',$2)", unitID, adminID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO fleet_unit_expenses(fleet_unit_id,expense_type,description,amount,created_by) VALUES($1,'fuel','CI fuel',250000,$2)", unitID, adminID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO fleet_unit_status_history(fleet_unit_id,previous_status,new_status,reason,actor_admin_id) VALUES($1,'active','maintenance','CI test',$2)", unitID, adminID); err != nil { t.Fatal(err) }

 if err := tx.QueryRow(ctx, "INSERT INTO blog_categories(slug,name) VALUES($1,'Destinasi') RETURNING id::text", "ci-destinasi-"+suffix).Scan(&rootCategoryID); err != nil { t.Fatal(err) }
 if err := tx.QueryRow(ctx, "INSERT INTO blog_categories(parent_id,slug,name) VALUES($1,$2,'Pantai') RETURNING id::text", rootCategoryID, "ci-pantai-"+suffix).Scan(&childCategoryID); err != nil { t.Fatal(err) }
 if err := tx.QueryRow(ctx, "INSERT INTO blog_tags(slug,name) VALUES($1,'Bali') RETURNING id::text", "ci-bali-"+suffix).Scan(&tagID); err != nil { t.Fatal(err) }
 if err := tx.QueryRow(ctx, "INSERT INTO blog_posts(slug,title,excerpt,body,author_admin_id,cover_media_id,cover_alt_text) VALUES($1,'CI Pantai Kuta','Ringkasan','[{\"type\":\"paragraph\",\"text\":\"Konten uji\"}]'::jsonb,$2,$3,'Pantai untuk uji') RETURNING id::text", "ci-pantai-kuta-"+suffix, adminID, mediaID).Scan(&postID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO blog_post_revisions(blog_post_id,version_number,title,excerpt,body,changed_by) VALUES($1,1,'CI Pantai Kuta','Ringkasan','[]'::jsonb,$2)", postID, adminID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO blog_post_categories(blog_post_id,category_id,is_primary) VALUES($1,$2,true)", postID, rootCategoryID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO blog_post_categories(blog_post_id,category_id) VALUES($1,$2)", postID, childCategoryID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO blog_post_tags(blog_post_id,tag_id) VALUES($1,$2)", postID, tagID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO blog_post_media(blog_post_id,media_asset_id,role,alt_text) VALUES($1,$2,'gallery','Pantai')", postID, mediaID); err != nil { t.Fatal(err) }
 if _, err := tx.Exec(ctx, "INSERT INTO blog_redirects(old_path,new_path) VALUES($1,$2)", "/blog/kuta-lama-"+suffix, "/blog/pantai-kuta"); err != nil { t.Fatal(err) }

 var blogCount, fleetCount int
 if err := tx.QueryRow(ctx, "SELECT COUNT(*) FROM blog_post_revisions WHERE blog_post_id=$1", postID).Scan(&blogCount); err != nil { t.Fatal(err) }
 if err := tx.QueryRow(ctx, "SELECT COUNT(*) FROM fleet_unit_documents WHERE fleet_unit_id=$1", unitID).Scan(&fleetCount); err != nil { t.Fatal(err) }
 if blogCount != 1 || fleetCount != 1 { t.Fatalf("blog/fleet linked records missing: revisions=%d documents=%d", blogCount, fleetCount) }

 if _, err := tx.Exec(ctx, "SAVEPOINT invalid_published"); err != nil { t.Fatal(err) }
 _, invalidErr := tx.Exec(ctx, "INSERT INTO blog_posts(slug,title,status) VALUES($1,'Invalid published','published')", fmt.Sprintf("ci-invalid-published-%s", suffix))
 if invalidErr == nil { t.Fatal("published blog post must require published_at") }
 if _, err := tx.Exec(ctx, "ROLLBACK TO SAVEPOINT invalid_published"); err != nil { t.Fatal(err) }
}
