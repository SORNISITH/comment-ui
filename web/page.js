const q = new URLSearchParams(location.search), box = document.querySelector("nz-comments")
if (q.get("topic")) box.setAttribute("topic", q.get("topic"))
if (q.has("stars")) box.setAttribute("stars", "")
await import("./comments.js")
