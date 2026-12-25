package main

import "net/http"

func (a *app) publicPaymentMethods(w http.ResponseWriter, r *http.Request) {
 rows, err := a.db.Query(r.Context(), "SELECT code,name,description,availability_status FROM payment_method_options ORDER BY sort_order,code")
 if err != nil { writeError(w, 500, "gagal membaca metode pembayaran"); return }
 defer rows.Close()
 items := make([]map[string]string, 0)
 for rows.Next() { var code,name,description,status string; if err := rows.Scan(&code,&name,&description,&status); err != nil { writeError(w,500,"gagal membaca metode pembayaran"); return }; items=append(items,map[string]string{"code":code,"name":name,"description":description,"status":status}) }
 if rows.Err()!=nil { writeError(w,500,"gagal membaca metode pembayaran"); return }
 writeJSON(w,200,map[string]any{"items":items,"active_method":"pay_on_arrival"})
}
