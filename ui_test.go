package commentui

import (
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
)

func TestPages(t *testing.T) {
	gin.SetMode(gin.TestMode)
	for _, admin := range []bool{true, false} {
		r := gin.New()
		if err := New(Config{Title: "<b>Sok", Texts: map[string]string{"Post": "</script>"}}).Mount(r.Group("/x"), "/api/comments", "/login", admin); err != nil {
			t.Fatal(err)
		}
		for path, want := range map[string]string{"/x/comments": `<nz-comments part="comments">`, "/x/comments/admin": `<nz-comments part="comments" admin>`, "/x/comments/comments.js": `const S = {"api":"/x/api/comments"`} {
			w := httptest.NewRecorder()
			r.ServeHTTP(w, httptest.NewRequest("GET", path, nil))
			body := w.Body.String()
			if strings.HasSuffix(path, "admin") && !admin {
				if w.Code != 404 {
					t.Error("admin page without admin")
				}
			} else if w.Code != 200 || !strings.Contains(body, want) || strings.Contains(body, "<b>Sok") {
				t.Error(path, w.Code, body[:min(len(body), 300)])
			}
		}
	}
	for _, wrong := range []Config{{Theme: "pink"}, {Scale: 9}} {
		if New(wrong).Mount(gin.New(), "/api/comments", "/login", false) == nil {
			t.Error("accepted: ", wrong)
		}
	}
}
