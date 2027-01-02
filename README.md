# comment-ui: Comments and reviews for every page for Go

**[Example](https://sornisith.github.io/example/comment-ui)**

Modern comments and star reviews as a page, a card or one HTML tag in your own page. The owner gets a page to check and answer them. It is the default UI of `comment-api`.

![comment-ui](screenshot.png)

## Configuration

```go
ui := commentui.New(commentui.Config{Prefix: "/comments"})
err := commentapi.New(commentapi.Config{Router: router, Auth: auth, DB: db.DB, Dialect: string(db.Dialect), UI: ui}).Init()
```

In your own page:

```html
<script type="module" src="/comments/comments.js"></script>
<nz-comments topic="post:hello"></nz-comments>
<nz-comments topic="product:42" stars></nz-comments>
<nz-comments topic="shop:7" stars compact></nz-comments> <!-- one line with the stars, a click opens the list and "Write a review" -->
```

As a card beside other UIs, with `layout-ui`:

```go
layoutui.Item{UI: "/comments?topic=post:hello", Col: 9, Width: 4}
```

### Config

| Field | Type | Default |
| --- | --- | --- |
| `Prefix` | `string` | `"/comments"` |
| `Title` | `string` | `"Comments"`, title of the browser tab |
| `Theme` | `string` | `"auto"`, `"light"`, `"dark"`; the tag follows `color-scheme` of your page |
| `Scale` | `float64` | `1`; `0.5` to `3`, for the pages |
| `CSS` | `string` | none; added inside the tag |
| `Lang` | `string` | `"en"`, `"km"`, `"vi"`, `"zh"` |
| `Texts` | `map[string]string` | none; English text -> your text |

## Custom

```go
commentui.Config{
	CSS:   ":host{--pen:#7a1f3d}",
	Texts: map[string]string{"Comments": "មតិ", "Post": "ផ្ញើ"},
}
```

Colors: `--pen` `--card` `--soft` `--line` `--text` `--muted` `--on` `--red` `--gold`, also `--font`.

## Theme

Colors, font, gap, corners, borders and shadows come from [theme-ui](https://github.com/SORNISITH/theme-ui). Without it: the default look, light or dark.

```go
themeui.New(themeui.Config{Router: router, Theme: themeui.Nord}).Init() // all UI modules
commentui.Config{CSS: themeui.Dracula.CSS()}   // only this one
```

## API

- `commentui.New(config Config) *Module`
- `(m *Module) Mount(router gin.IRouter, api, login string, admin bool) error`

## Endpoints

| Method | Path | Returns |
| --- | --- | --- |
| `GET` | `/comments?topic=post:hello` | comments, `&stars=1` for reviews |
| `GET` | `/comments/admin` | page of the owner, only with `Admin` in `comment-api` |
| `GET` | `/comments/comments.js` | `<nz-comments>` |
| `GET` | `/comments/page.js` | script of the page |

## Limits

- With `Open: true` in `comment-api` new comments are visible at once; the owner finds them under "All" and can hide them.
- "Reply" needs a login. Answers have one level.
