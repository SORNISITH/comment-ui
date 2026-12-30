// Demo of comment-ui: go run ./example, then open http://127.0.0.1:8135
package main

import (
	_ "embed"
	"html/template"
	"log"
	"net/http"
	"sync"
	"time"

	commentui "github.com/SORNISITH/comment-ui"
	themeui "github.com/SORNISITH/theme-ui"
	"github.com/gin-gonic/gin"
)

//go:embed index.html
var pageText string

var page = template.Must(template.New("page").Parse(pageText))

// check [Private]: stops the demo on a setup error.
func check(err error) {
	if err != nil {
		log.Fatal(err)
	}
}

func main() {
	var mu sync.Mutex
	items := []gin.H{
		{"id": "c1", "topic": "post:hello", "name": "Ann", "stars": 5, "text": "Great tea!", "approved": true, "created_at": time.Now().UnixMilli()},
	}

	r := gin.New()
	check(themeui.New(themeui.Config{Router: r, Pick: func(c *gin.Context) themeui.Theme {
		name, _ := c.Cookie("theme")
		theme, _ := themeui.Find(name)
		return theme
	}}).Init())
	r.GET("/", func(c *gin.Context) {
		if name, set := c.GetQuery("theme"); set {
			if theme, ok := themeui.Find(name); ok {
				c.SetCookie("theme", theme.Name, 0, "/", "", false, true)
			} else {
				c.SetCookie("theme", "", -1, "/", "", false, true)
			}
			c.Redirect(http.StatusSeeOther, "/")
			return
		}
		name, _ := c.Cookie("theme")
		theme, _ := themeui.Find(name)
		c.Header("Content-Type", "text/html; charset=utf-8")
		if err := page.Execute(c.Writer, gin.H{"Themes": themeui.Themes, "Theme": theme}); err != nil {
			log.Print(err)
		}
	})

	api := r.Group("/api/comments")
	api.GET("", func(c *gin.Context) {
		mu.Lock()
		defer mu.Unlock()
		c.JSON(http.StatusOK, gin.H{"items": items, "count": len(items), "average": 5.0})
	})
	api.GET("/admin", func(c *gin.Context) {
		mu.Lock()
		defer mu.Unlock()
		c.JSON(http.StatusOK, items)
	})
	api.POST("", func(c *gin.Context) {
		var in map[string]any
		_ = c.ShouldBindJSON(&in)
		item := gin.H{"id": "c-new", "topic": in["topic"], "name": "Dara", "stars": in["stars"], "text": in["text"], "approved": true, "created_at": time.Now().UnixMilli()}
		mu.Lock()
		items = append([]gin.H{item}, items...)
		mu.Unlock()
		c.JSON(http.StatusCreated, item)
	})

	check(commentui.New(commentui.Config{Prefix: "/comments"}).Mount(r, "/api/comments", "/login", true))
	check(r.Run("127.0.0.1:8135"))
}
