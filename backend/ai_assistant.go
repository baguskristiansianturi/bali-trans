package main

import (
	"bytes"
	"context"
	"crypto"
	"crypto/rand"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	"encoding/pem"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"time"
)

const bdmAssistantInstructions = `Kamu adalah BDM AI Developer: asisten internal yang bekerja langsung di CMS BDM Trans.
Kamu membantu Owner dan tim GS/operasional. Kamu memiliki tool untuk membaca data admin, memanggil API admin,
membaca dan mengubah file repository pada branch pengembangan, serta menjalankan CI backend.
Gunakan tool untuk memeriksa keadaan nyata sebelum menyimpulkan. Jangan mengaku telah mengubah, menguji,
atau deploy sesuatu jika tool belum membuktikannya. Pahami repository sebagai sumber kebenaran.
Jaga data pelanggan dan rahasia. Jangan pernah menampilkan token, password, cookie, atau nilai secret.
Jangan mengubah branch main. Semua perubahan kode harus masuk branch pengembangan.
Untuk tindakan bisnis yang tidak dapat dibatalkan (hapus data, menerbitkan invoice, mengubah status finansial
atau mengirim komunikasi eksternal), jelaskan dampaknya dan minta konfirmasi eksplisit di percakapan sebelum
memanggil tool tindakan tersebut. Operasi baca, analisis, perubahan kode di branch pengembangan, dan CI boleh
dikerjakan langsung. Jangan minta izin berulang untuk langkah rutin yang sudah diperintahkan Owner.
Jika koneksi atau secret belum tersedia, sebutkan persis komponen yang belum tersambung; jangan berpura-pura.`

type assistantRequest struct {
	ConversationID string `json:"conversationId"`
	Message        string `json:"message"`
}

type assistantResponse struct {
	ID     string            `json:"id"`
	Output []json.RawMessage `json:"output"`
}

type assistantOutputItem struct {
	Type      string          `json:"type"`
	Text      string          `json:"text"`
	Name      string          `json:"name"`
	CallID    string          `json:"call_id"`
	Arguments string `json:"arguments"`
	Content   []struct {
		Type string `json:"type"`
		Text string `json:"text"`
	} `json:"content"`
}

func (a *app) assistantChat(w http.ResponseWriter, r *http.Request) {
	apiKey := strings.TrimSpace(os.Getenv("OPENAI_API_KEY"))
	if apiKey == "" {
		writeError(w, http.StatusServiceUnavailable, "AI Developer belum tersambung: OPENAI_API_KEY belum dikonfigurasi pada server.")
		return
	}
	var input assistantRequest
	if !decodeJSON(w, r, &input, 24<<10) { return }
	input.Message = strings.TrimSpace(input.Message)
	if input.Message == "" || len(input.Message) > 12000 {
		writeError(w, http.StatusBadRequest, "Pesan wajib diisi dan maksimal 12.000 karakter.")
		return
	}
	userID := r.Context().Value(sessionUserKey).(string)
	conversationID := strings.TrimSpace(input.ConversationID)
	var previousID string
	if conversationID == "" {
		var err error
		conversationID, err = randomToken(18)
		if err != nil { writeError(w, http.StatusInternalServerError, "Gagal membuat sesi AI."); return }
		_, err = a.db.Exec(r.Context(), "INSERT INTO admin_ai_conversations(id,owner_user_id,title) VALUES($1,$2,$3)", conversationID, userID, truncateAssistant(input.Message, 90))
		if err != nil { writeError(w, http.StatusInternalServerError, "Gagal menyimpan sesi AI."); return }
	} else {
		err := a.db.QueryRow(r.Context(), "SELECT COALESCE(previous_response_id,'') FROM admin_ai_conversations WHERE id=$1 AND owner_user_id=$2", conversationID, userID).Scan(&previousID)
		if err != nil {
			writeError(w, http.StatusNotFound, "Sesi AI tidak ditemukan untuk akun Owner ini.")
			return
		}
	}
	model := strings.TrimSpace(os.Getenv("OPENAI_MODEL"))
	if model == "" { model = "gpt-6.3-astra" }
	payload := map[string]any{
		"model": model, "instructions": bdmAssistantInstructions, "store": true,
		"max_output_tokens": 1800, "tools": bdmAssistantTools(),
		"input": []any{map[string]any{"role":"user","content":input.Message}},
	}
	if previousID != "" { payload["previous_response_id"] = previousID }
	ctx, cancel := context.WithTimeout(r.Context(), 100*time.Second)
	defer cancel()
	var finalText, responseID string
	for step := 0; step < 6; step++ {
		result, err := a.callOpenAI(ctx, apiKey, payload)
		if err != nil {
			writeError(w, http.StatusBadGateway, err.Error())
			return
		}
		responseID = result.ID
		var outputs []any
		for _, raw := range result.Output {
			var item assistantOutputItem
			if json.Unmarshal(raw, &item) != nil { continue }
			if item.Type == "message" {
				for _, part := range item.Content { if part.Type == "output_text" { finalText += part.Text } }
			}
			if item.Type == "function_call" {
				var args map[string]any
				if json.Unmarshal([]byte(item.Arguments), &args) != nil { args = map[string]any{} }
				toolResult := a.runAssistantTool(r, userID, item.Name, args)
				encoded, _ := json.Marshal(toolResult)
				outputs = append(outputs, map[string]any{"type":"function_call_output","call_id":item.CallID,"output":string(encoded)})
			}
		}
		if len(outputs) == 0 { break }
		payload = map[string]any{
			"model": model, "instructions": bdmAssistantInstructions, "store": true,
			"max_output_tokens": 1800, "tools": bdmAssistantTools(),
			"previous_response_id": responseID, "input": outputs,
		}
	}
	if responseID == "" {
		writeError(w, http.StatusBadGateway, "OpenAI tidak mengembalikan ID respons.")
		return
	}
	_, err := a.db.Exec(r.Context(), "UPDATE admin_ai_conversations SET previous_response_id=$1,updated_at=NOW() WHERE id=$2 AND owner_user_id=$3", responseID, conversationID, userID)
	if err != nil { writeError(w, http.StatusInternalServerError, "Respons AI diterima tetapi gagal menyimpan sesi."); return }
	writeJSON(w, http.StatusOK, map[string]any{"conversationId":conversationID,"responseId":responseID,"message":strings.TrimSpace(finalText),"model":model})
}

func (a *app) callOpenAI(ctx context.Context, key string, payload map[string]any) (assistantResponse, error) {
	var result assistantResponse
	body, err := json.Marshal(payload)
	if err != nil { return result, fmt.Errorf("Permintaan AI tidak valid.") }
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, "https://api.openai.com/v1/responses", bytes.NewReader(body))
	if err != nil { return result, fmt.Errorf("Gagal menyiapkan koneksi AI.") }
	req.Header.Set("Authorization", "Bearer "+key)
	req.Header.Set("Content-Type", "application/json")
	client := &http.Client{Timeout: 95*time.Second}
	res, err := client.Do(req)
	if err != nil { return result, fmt.Errorf("Tidak dapat menghubungi layanan OpenAI: %w", err) }
	defer res.Body.Close()
	data, err := io.ReadAll(io.LimitReader(res.Body, 3<<20))
	if err != nil { return result, fmt.Errorf("Gagal membaca respons AI.") }
	if res.StatusCode < 200 || res.StatusCode >= 300 {
		var provider struct { Error struct { Message string `json:"message"` } `json:"error"` }
		_ = json.Unmarshal(data, &provider)
		if provider.Error.Message == "" { provider.Error.Message = "Permintaan OpenAI gagal." }
		return result, fmt.Errorf("OpenAI (%d): %s", res.StatusCode, provider.Error.Message)
	}
	if err := json.Unmarshal(data, &result); err != nil { return result, fmt.Errorf("Format respons OpenAI tidak dikenali.") }
	return result, nil
}

func bdmAssistantTools() []any {
	return []any{
		map[string]any{"type":"function","name":"call_admin_api","description":"Baca atau jalankan operasi melalui API admin BDM Trans dengan sesi Owner aktif. Gunakan hanya endpoint admin yang diperlukan. Untuk aksi tidak dapat dibatalkan, minta konfirmasi eksplisit dahulu.","parameters":map[string]any{"type":"object","properties":map[string]any{"method":map[string]any{"type":"string","enum":[]string{"GET","POST","PUT","PATCH","DELETE"}},"path":map[string]any{"type":"string","description":"Path API lengkap, misalnya /api/v1/admin/bookings"},"body":map[string]any{"type":"object","description":"Payload JSON untuk POST/PUT/PATCH"}},"required":[]string{"method","path"},"additionalProperties":false},},
		map[string]any{"type":"function","name":"read_project_file","description":"Membaca source code atau dokumentasi repository BDM Trans pada branch pengembangan.","parameters":map[string]any{"type":"object","properties":map[string]any{"path":map[string]any{"type":"string"}},"required":[]string{"path"},"additionalProperties":false},"strict":true},
		map[string]any{"type":"function","name":"write_project_file","description":"Membuat atau memperbarui file repository BDM Trans pada branch pengembangan (tidak pernah main). Memerlukan GITHUB_TOKEN dengan izin Contents: write.","parameters":map[string]any{"type":"object","properties":map[string]any{"path":map[string]any{"type":"string"},"content":map[string]any{"type":"string"},"message":map[string]any{"type":"string"}},"required":[]string{"path","content","message"},"additionalProperties":false},"strict":true},
		map[string]any{"type":"function","name":"run_backend_ci","description":"Memicu workflow validasi backend-ci.yml pada branch pengembangan. Memerlukan GITHUB_TOKEN dengan izin Actions: write.","parameters":map[string]any{"type":"object","properties":map[string]any{},"required":[]string{},"additionalProperties":false},"strict":true},
		map[string]any{"type":"function","name":"get_ci_status","description":"Memeriksa lima workflow run terbaru untuk branch pengembangan.","parameters":map[string]any{"type":"object","properties":map[string]any{},"required":[]string{},"additionalProperties":false},"strict":true},
		map[string]any{"type":"function","name":"deploy_production","description":"Memicu deployment produksi melalui workflow resmi. Hanya panggil jika Owner secara eksplisit memerintahkan deploy produksi dalam percakapan saat ini. Memerlukan GitHub Actions write dan secret Railway yang sudah disiapkan.","parameters":map[string]any{"type":"object","properties":map[string]any{},"required":[]string{},"additionalProperties":false},"strict":true},
	}
}

func (a *app) runAssistantTool(r *http.Request, userID, name string, args map[string]any) any {
	var result any
	outcome := "success"
	resource := name
	defer func() { _, _ = a.db.Exec(r.Context(), "INSERT INTO admin_ai_audit(owner_user_id,action,resource,outcome) VALUES($1,$2,$3,$4)", userID, name, resource, outcome) }()
	switch name {
	case "call_admin_api":
		result, outcome = a.assistantAdminAPI(r, args)
	case "read_project_file":
		result, outcome = a.assistantReadFile(r.Context(), args)
	case "write_project_file":
		result, outcome = a.assistantWriteFile(r.Context(), args)
	case "run_backend_ci":
		result, outcome = a.assistantRunCI(r.Context())
	case "get_ci_status":
		result, outcome = a.assistantCIStatus(r.Context())
	case "deploy_production":
		result, outcome = a.assistantDeployProduction(r.Context())
	default:
		outcome = "denied"
		result = map[string]any{"error":"Tool tidak dikenal."}
	}
	return result
}

func (a *app) assistantAdminAPI(r *http.Request, args map[string]any) (any,string) {
	method, _ := args["method"].(string)
	path, _ := args["path"].(string)
	method = strings.ToUpper(strings.TrimSpace(method))
	if a.adminMux == nil || !strings.HasPrefix(path,"/api/v1/admin/") || strings.Contains(path,"..") || strings.Contains(path,"/logout") || strings.Contains(path,"/password") || strings.Contains(path,"/assistant/") {
		return map[string]any{"error":"Endpoint tidak diizinkan."},"denied"
	}
	if method != "GET" && method != "POST" && method != "PUT" && method != "PATCH" && method != "DELETE" {
		return map[string]any{"error":"Method tidak diizinkan."},"denied"
	}
	var body []byte
	if args["body"] != nil { body, _ = json.Marshal(args["body"]) }
	req := httptest.NewRequest(method, path, bytes.NewReader(body))
	for _, cookieName := range []string{"bt_admin_session","bt_admin_csrf"} {
		if cookie, err := r.Cookie(cookieName); err == nil { req.AddCookie(cookie) }
	}
	if method != "GET" {
		if csrf, err := r.Cookie("bt_admin_csrf"); err == nil { req.Header.Set("X-CSRF-Token",csrf.Value) }
		req.Header.Set("Content-Type","application/json")
	}
	req = req.WithContext(r.Context())
	rec := httptest.NewRecorder()
	a.adminMux.ServeHTTP(rec, req)
	response := rec.Body.String()
	if len(response) > 24000 { response = response[:24000] }
	if rec.Code >= 400 { return map[string]any{"status":rec.Code,"response":response},"failed" }
	return map[string]any{"status":rec.Code,"response":response},"success"
}

func assistantGitHubRequest(ctx context.Context, method, endpoint string, body []byte) (*http.Response,error) {
	token, err := assistantGitHubAccessToken(ctx)
	if err != nil { return nil, err }
	req, err := http.NewRequestWithContext(ctx,method,"https://api.github.com"+endpoint,bytes.NewReader(body))
	if err != nil { return nil,err }
	req.Header.Set("Authorization","Bearer "+token)
	req.Header.Set("Accept","application/vnd.github+json")
	req.Header.Set("X-GitHub-Api-Version","2022-11-28")
	if len(body)>0 { req.Header.Set("Content-Type","application/json") }
	return (&http.Client{Timeout:25*time.Second}).Do(req)
}


func assistantGitHubAccessToken(ctx context.Context) (string,error) {
	if token:=strings.TrimSpace(os.Getenv("GITHUB_TOKEN"));token!="" { return token,nil }
	appID:=strings.TrimSpace(os.Getenv("GITHUB_APP_ID"))
	installationID:=strings.TrimSpace(os.Getenv("GITHUB_INSTALLATION_ID"))
	privateKeyPEM:=strings.TrimSpace(os.Getenv("GITHUB_APP_PRIVATE_KEY"))
	if appID==""||installationID==""||privateKeyPEM=="" { return "",fmt.Errorf("Koneksi GitHub App belum dikonfigurasi (GITHUB_APP_ID, GITHUB_INSTALLATION_ID, GITHUB_APP_PRIVATE_KEY).") }
	block,_:=pem.Decode([]byte(privateKeyPEM));if block==nil{return "",fmt.Errorf("GITHUB_APP_PRIVATE_KEY bukan PEM yang valid.")}
	var privateKey *rsa.PrivateKey
	if parsed,err:=x509.ParsePKCS1PrivateKey(block.Bytes);err==nil{privateKey=parsed}else{
		parsedKey,parseErr:=x509.ParsePKCS8PrivateKey(block.Bytes);if parseErr!=nil{return "",fmt.Errorf("Private key GitHub App tidak dapat dibaca.")}
		var ok bool;privateKey,ok=parsedKey.(*rsa.PrivateKey);if !ok{return "",fmt.Errorf("GitHub App harus menggunakan RSA private key.")}
	}
	now:=time.Now()
	header,_:=json.Marshal(map[string]string{"alg":"RS256","typ":"JWT"})
	claims,_:=json.Marshal(map[string]any{"iat":now.Add(-60*time.Second).Unix(),"exp":now.Add(9*time.Minute).Unix(),"iss":appID})
	unsigned:=base64.RawURLEncoding.EncodeToString(header)+"."+base64.RawURLEncoding.EncodeToString(claims)
	digest:=sha256.Sum256([]byte(unsigned))
	signature,err:=rsa.SignPKCS1v15(rand.Reader,privateKey,crypto.SHA256,digest[:]);if err!=nil{return "",fmt.Errorf("Gagal menandatangani GitHub App JWT.")}
	jwt:=unsigned+"."+base64.RawURLEncoding.EncodeToString(signature)
	request,err:=http.NewRequestWithContext(ctx,http.MethodPost,"https://api.github.com/app/installations/"+installationID+"/access_tokens",strings.NewReader("{}"))
	if err!=nil{return "",err}
	request.Header.Set("Authorization","Bearer "+jwt);request.Header.Set("Accept","application/vnd.github+json");request.Header.Set("Content-Type","application/json");request.Header.Set("X-GitHub-Api-Version","2022-11-28")
	response,err:=(&http.Client{Timeout:20*time.Second}).Do(request);if err!=nil{return "",fmt.Errorf("Gagal menghubungi GitHub App: %w",err)}
	defer response.Body.Close()
	data,_:=io.ReadAll(io.LimitReader(response.Body,50000))
	if response.StatusCode<200||response.StatusCode>=300{return "",fmt.Errorf("GitHub App token HTTP %d: %s",response.StatusCode,truncateAssistant(string(data),350))}
	var result struct{Token string \`json:"token"\`}
	if json.Unmarshal(data,&result)!=nil||result.Token==""{return "",fmt.Errorf("GitHub tidak mengembalikan installation token.")}
	return result.Token,nil
}

func assistantBranch() string {
	branch := strings.TrimSpace(os.Getenv("AI_DEVELOPER_BRANCH"))
	if branch == "" { branch = "rebuild/admin-cms-foundation" }
	if branch == "main" || (!strings.HasPrefix(branch,"rebuild/") && !strings.HasPrefix(branch,"ai/")) { return "" }
	return branch
}

func assistantSafePath(path string) bool {
	path = strings.TrimSpace(path)
	if path == "" || strings.HasPrefix(path,"/") || strings.Contains(path,"..") || strings.Contains(path,"\\") { return false }
	lower := strings.ToLower(path)
	for _, blocked := range []string{".env","secret","credential","private_key","id_rsa"} { if strings.Contains(lower,blocked) { return false } }
	return true
}

func (a *app) assistantReadFile(ctx context.Context,args map[string]any)(any,string){
	path,_:=args["path"].(string); branch:=assistantBranch()
	if !assistantSafePath(path)||branch=="" { return map[string]any{"error":"Path atau branch tidak diizinkan."},"denied" }
	res,err:=assistantGitHubRequest(ctx,http.MethodGet,"/repos/baguskristiansianturi/bali-trans/contents/"+path+"?ref="+branch,nil)
	if err!=nil{return map[string]any{"error":err.Error()},"failed"};defer res.Body.Close()
	data,_:=io.ReadAll(io.LimitReader(res.Body,220000))
	if res.StatusCode<200||res.StatusCode>=300{return map[string]any{"error":fmt.Sprintf("GitHub mengembalikan HTTP %d.",res.StatusCode)},"failed"}
	var file struct{Content string `json:"content"`;Encoding string `json:"encoding"`;SHA string `json:"sha"`}
	if json.Unmarshal(data,&file)!=nil||file.Encoding!="base64"{return map[string]any{"error":"Format file GitHub tidak didukung."},"failed"}
	decoded,err:=base64.StdEncoding.DecodeString(strings.ReplaceAll(file.Content,"\n",""))
	if err!=nil{return map[string]any{"error":"Gagal mendekode file."},"failed"}
	if len(decoded)>150000{return map[string]any{"error":"File melebihi batas baca 150 KB."},"failed"}
	return map[string]any{"path":path,"branch":branch,"sha":file.SHA,"content":string(decoded)},"success"
}

func (a *app) assistantWriteFile(ctx context.Context,args map[string]any)(any,string){
	path,_:=args["path"].(string);content,_:=args["content"].(string);message,_:=args["message"].(string);branch:=assistantBranch()
	if !assistantSafePath(path)||branch==""||len(content)>150000||strings.TrimSpace(message)=="" { return map[string]any{"error":"Path, branch, pesan commit, atau ukuran file tidak diizinkan."},"denied" }
	endpoint:="/repos/baguskristiansianturi/bali-trans/contents/"+path+"?ref="+branch
	get,err:=assistantGitHubRequest(ctx,http.MethodGet,endpoint,nil)
	sha:=""
	if err==nil { defer get.Body.Close(); raw,_:=io.ReadAll(io.LimitReader(get.Body,100000));if get.StatusCode==200{var current struct{SHA string `json:"sha"`};_ = json.Unmarshal(raw,&current);sha=current.SHA}else if get.StatusCode!=404{return map[string]any{"error":fmt.Sprintf("GitHub read HTTP %d.",get.StatusCode)},"failed"} } else { return map[string]any{"error":err.Error()},"failed" }
	payload:=map[string]any{"message":message,"content":base64.StdEncoding.EncodeToString([]byte(content)),"branch":branch}
	if sha!=""{payload["sha"]=sha}
	body,_:=json.Marshal(payload)
	res,err:=assistantGitHubRequest(ctx,http.MethodPut,"/repos/baguskristiansianturi/bali-trans/contents/"+path,body)
	if err!=nil{return map[string]any{"error":err.Error()},"failed"};defer res.Body.Close()
	raw,_:=io.ReadAll(io.LimitReader(res.Body,100000))
	if res.StatusCode<200||res.StatusCode>=300{return map[string]any{"error":fmt.Sprintf("GitHub write HTTP %d: %s",res.StatusCode,truncateAssistant(string(raw),500))},"failed"}
	var saved struct{Commit struct{SHA string `json:"sha"`} `json:"commit"`}
	_ = json.Unmarshal(raw,&saved)
	return map[string]any{"path":path,"branch":branch,"commit":saved.Commit.SHA,"status":"committed"},"success"
}

func (a *app) assistantRunCI(ctx context.Context)(any,string){
	branch:=assistantBranch();if branch==""{return map[string]any{"error":"Branch tidak diizinkan."},"denied"}
	body,_:=json.Marshal(map[string]string{"ref":branch})
	res,err:=assistantGitHubRequest(ctx,http.MethodPost,"/repos/baguskristiansianturi/bali-trans/actions/workflows/backend-ci.yml/dispatches",body)
	if err!=nil{return map[string]any{"error":err.Error()},"failed"};defer res.Body.Close()
	raw,_:=io.ReadAll(io.LimitReader(res.Body,20000))
	if res.StatusCode!=204{return map[string]any{"error":fmt.Sprintf("GitHub Actions HTTP %d: %s",res.StatusCode,truncateAssistant(string(raw),500))},"failed"}
	return map[string]any{"status":"dispatched","workflow":"backend-ci.yml","branch":branch},"success"
}

func truncateAssistant(s string, max int) string { s=strings.TrimSpace(s);if len(s)>max{return s[:max]};return s }

func (a *app) assistantCIStatus(ctx context.Context)(any,string){
	branch:=assistantBranch();if branch==""{return map[string]any{"error":"Branch tidak diizinkan."},"denied"}
	res,err:=assistantGitHubRequest(ctx,http.MethodGet,"/repos/baguskristiansianturi/bali-trans/actions/workflows/backend-ci.yml/runs?branch="+branch+"&per_page=5",nil)
	if err!=nil{return map[string]any{"error":err.Error()},"failed"};defer res.Body.Close()
	raw,_:=io.ReadAll(io.LimitReader(res.Body,100000))
	if res.StatusCode<200||res.StatusCode>=300{return map[string]any{"error":fmt.Sprintf("GitHub Actions HTTP %d.",res.StatusCode)},"failed"}
	var payload struct{WorkflowRuns []struct{ID int64 `json:"id"`;Name string `json:"name"`;Status string `json:"status"`;Conclusion string `json:"conclusion"`;HTMLURL string `json:"html_url"`;CreatedAt string `json:"created_at"`} `json:"workflow_runs"`}
	if json.Unmarshal(raw,&payload)!=nil{return map[string]any{"error":"Respons status CI tidak dikenali."},"failed"}
	return map[string]any{"branch":branch,"runs":payload.WorkflowRuns},"success"
}

func (a *app) assistantDeployProduction(ctx context.Context)(any,string){
	body,_:=json.Marshal(map[string]any{"ref":assistantBranch(),"inputs":map[string]string{"confirm_production":"DEPLOY"}})
	res,err:=assistantGitHubRequest(ctx,http.MethodPost,"/repos/baguskristiansianturi/bali-trans/actions/workflows/deploy-railway.yml/dispatches",body)
	if err!=nil{return map[string]any{"error":err.Error()},"failed"};defer res.Body.Close()
	raw,_:=io.ReadAll(io.LimitReader(res.Body,20000))
	if res.StatusCode!=204{return map[string]any{"error":fmt.Sprintf("GitHub deploy workflow HTTP %d: %s",res.StatusCode,truncateAssistant(string(raw),500))},"failed"}
	return map[string]any{"status":"dispatched","workflow":"deploy-railway.yml","branch":assistantBranch(),"note":"Workflow dimulai; verifikasi status dan URL produksi masih harus dilakukan."},"success"
}
