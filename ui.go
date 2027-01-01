// Package commentui:
//
//	commentapi.Config{UI: commentui.New(commentui.Config{Prefix: "/comments"})}
//
// Routes: GET /comments?topic=post:hello  GET /comments/admin  GET /comments/comments.js
// In your page: <script type="module" src="/comments/comments.js"></script> <nz-comments topic="post:hello" stars></nz-comments>
// Custom: Config{CSS: ":host{--pen:#7a1f3d}", Texts: map[string]string{"Comments": "មតិ"}}
package commentui

import (
	"bytes"
	"embed"
	"encoding/json"
	"errors"
	"fmt"
	"html/template"
	"maps"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

//go:embed web/*.json
var words embed.FS

//go:embed web/page.html
var pageHTML string

//go:embed web/page.js
var pageScript []byte

//go:embed web/comments.js
var script []byte

var pageTemplate = template.Must(template.New("page").Parse(pageHTML))

// Config [Public]: settings of the pages.
type Config struct {
	Prefix string            // "/comments" (default)
	Title  string            // "Comments" (default)
	Theme  string            // "auto" (default) | "light" | "dark"
	Scale  float64           // 1 (default), 1.25 is bigger
	CSS    string            // ":host{--pen:#7a1f3d}", inside <nz-comments>
	Lang   string            // "en" (default) | "km" | "vi" | "zh"
	Texts  map[string]string // {"Post": "ផ្ញើ"}, English text -> your text
}

// Module [Public]: comments for every page, and a page for the owner.
type Module struct{ config Config }

// New [Public]: creates the pages.
func New(config Config) *Module {
	or := func(value *string, fallback string) {
		if *value == "" {
			*value = fallback
		}
	}
	or(&config.Prefix, "/comments")
	or(&config.Title, "Comments")
	or(&config.Theme, "auto")
	or(&config.Lang, "en")
	if config.Scale == 0 {
		config.Scale = 1
	}
	if config.Texts == nil {
		config.Texts = map[string]string{}
	}
	return &Module{config}
}

// Mount [Public]: mounts the pages; api is the address of comment-api, login the sign-in page, admin adds the page of the owner.
func (m *Module) Mount(router gin.IRouter, api, login string, admin bool) error {
	c := m.config
	if c.Theme != "auto" && c.Theme != "light" && c.Theme != "dark" {
		return fmt.Errorf("comment-ui: unknown Theme %q", c.Theme)
	}
	if !(c.Scale >= 0.5 && c.Scale <= 3) {
		return errors.New("comment-ui: Scale must be 0.5 to 3")
	}
	base := ""
	if group, ok := router.(interface{ BasePath() string }); ok {
		base = strings.TrimRight(group.BasePath(), "/")
	}
	texts := map[string]string{}
	if c.Lang != "en" {
		source, err := words.ReadFile("web/" + c.Lang + ".json")
		if err == nil {
			err = json.Unmarshal(source, &texts)
		} else if len(c.Texts) > 0 { // a language with only your own texts
			err = nil
		}
		if err != nil {
			return fmt.Errorf("comment-ui: Lang %q: %w", c.Lang, err)
		}
	}
	maps.Copy(texts, c.Texts)
	settings, err := json.Marshal(map[string]any{"api": base + api, "login": login, "lang": c.Lang, "texts": texts, "css": c.CSS})
	if err != nil {
		return fmt.Errorf("comment-ui: %w", err)
	}
	code := append(append([]byte("const S = "), settings...), append([]byte(";\n"), script...)...)
	for name, data := range map[string][]byte{"/comments.js": code, "/page.js": pageScript} {
		router.GET(c.Prefix+name, func(g *gin.Context) {
			g.Header("Cache-Control", "max-age=60, stale-while-revalidate=86400") // the old file at once, the new one next time
			g.Header("X-Content-Type-Options", "nosniff")
			g.Data(http.StatusOK, "text/javascript; charset=utf-8", data)
		})
	}
	pages := map[string]bool{"": false}
	if admin {
		pages["/admin"] = true
	}
	for path, owner := range pages {
		var page bytes.Buffer
		if err := pageTemplate.Execute(&page, map[string]any{"Config": c, "Base": base + c.Prefix, "Admin": owner}); err != nil {
			return fmt.Errorf("comment-ui: %w", err)
		}
		router.GET(c.Prefix+path, func(g *gin.Context) { g.Data(http.StatusOK, "text/html; charset=utf-8", page.Bytes()) })
	}
	return nil
}
