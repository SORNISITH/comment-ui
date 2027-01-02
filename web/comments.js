const t = (text) => S.texts[text] || text
const make = (tag, text, name) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (name) e.className = name; return e }
const button = (text, name, run) => { const b = make("button", t(text), name); b.type = "button"; b.onclick = run; return b }
const five = (n) => { const e = make("span", "★★★★★", "five"); e.style.setProperty("--n", n); e.role = "img"; e.ariaLabel = `${Math.round(n * 10) / 10} / 5`; return e }
const ago = (time) => {
  const seconds = (time - Date.now()) / 1000, say = new Intl.RelativeTimeFormat(S.lang, { numeric: "auto" })
  for (const [unit, size] of [["day", 86400], ["hour", 3600], ["minute", 60]]) if (Math.abs(seconds) >= size) return unit == "day" && seconds < -86400 * 30 ? new Date(time).toLocaleDateString(S.lang, { dateStyle: "medium" }) : say.format(Math.trunc(seconds / size), unit)
  return t("just now")
}
// face: letters on a color that stays the same for a name.
const face = (name) => {
  const e = make("i", (name.trim().split(/\s+/).map((w) => [...w][0]).slice(0, 2).join("") || "?").toUpperCase(), "face")
  e.style.setProperty("--hue", [...name].reduce((sum, c) => (sum * 31 + c.codePointAt()) % 360, 7))
  e.ariaHidden = "true"
  return e
}

const css = `:host{display:block;color-scheme:inherit;--pen:var(--nz-primary,light-dark(#1f5fa8,#7db7f2));--card:var(--nz-panel,light-dark(#fff,#1c2025));--soft:color-mix(in srgb,var(--text) 6%,var(--card));--line:var(--nz-line,light-dark(#c8c8c8,#3d444d));--line2:var(--nz-line2,light-dark(#dcdcdc,#2e343b));--text:var(--nz-text,light-dark(#222,#dfe3e8));--muted:var(--nz-muted,light-dark(#636363,#9ba4ae));--on:var(--nz-on-primary,light-dark(#fff,#08213a));--red:var(--nz-bad,light-dark(#c0392b,#ff8f82));--gold:var(--nz-warn,light-dark(#8a5a00,#e6b450));--font:var(--nz-font,Iosevka,"Iosevka Term",ui-monospace,Menlo,Consolas,"Noto Sans Khmer",monospace);font:.9rem/1.4 var(--font);color:var(--text)}
*{box-sizing:border-box}[hidden]{display:none!important}i{font-style:normal}h2,p,ul{margin:0;padding:0}ul{list-style:none}
:focus-visible{outline:2px solid var(--pen);outline-offset:1px}
section{background:var(--card);border:var(--nz-border,1px solid var(--line));border-radius:var(--nz-round,0);box-shadow:var(--nz-shadow,none);padding:.75rem .85rem}
header{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .5rem;margin-bottom:.5rem}h2{font-size:1rem;margin-right:auto}.muted,time{color:var(--muted);font-size:.8rem}
button{font:600 .85rem/1.3 var(--font);min-height:2.25rem;padding:.35rem .8rem;border:var(--nz-border,1px solid var(--line));border-radius:var(--nz-round,0);background:var(--card);color:var(--text);cursor:pointer}button:hover{background:var(--soft)}button:disabled{opacity:.55;cursor:default}
.primary{background:var(--pen);border-color:var(--pen);color:var(--on)}.primary:hover{background:var(--pen);filter:brightness(1.1)}
.tab{min-height:1.9rem;padding:.15rem .6rem}.tab[aria-pressed=true]{background:var(--soft);border-color:var(--pen);color:var(--pen)}
.small{border:0;background:none;min-height:1.5rem;padding:0 .3rem;margin:0 -.3rem 0 auto;font-size:.8rem;font-weight:400;color:var(--muted)}.small:hover{color:var(--red);background:none}
.face{display:grid;place-items:center;flex:none;width:1.8rem;height:1.8rem;border-radius:var(--nz-round,0);font-weight:700;font-size:.72rem;background:light-dark(hsl(var(--hue) 55% 90%),hsl(var(--hue) 30% 26%));color:light-dark(hsl(var(--hue) 60% 27%),hsl(var(--hue) 70% 85%))}
form{display:flex;flex-wrap:wrap;align-items:flex-end;gap:.25rem .4rem}
textarea{flex:1 1 11rem;min-width:0;height:2.25rem;min-height:2.25rem;max-height:14rem;field-sizing:content;resize:none;border:var(--nz-border,1px solid color-mix(in srgb,var(--text) 45%,var(--card)));border-radius:var(--nz-round,0);background:var(--card);padding:.45rem .6rem;font:.9rem/1.45 var(--font);color:inherit}@supports(field-sizing:content){textarea{height:auto}}textarea::placeholder{color:var(--muted);opacity:1}
.rate{display:flex;flex-direction:row-reverse;justify-content:flex-end;flex:0 0 100%;border:0;padding:0;margin:0 0 0 -.15rem}.rate label{position:relative;font-size:1.45rem;line-height:1;padding:.2rem .15rem;color:color-mix(in srgb,var(--text) 45%,var(--card));cursor:pointer}.rate input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer}.rate label:has(:checked),.rate label:has(:checked)~label,.rate label:hover,.rate label:hover~label{color:var(--gold)}.rate label:has(:focus-visible){outline:2px solid var(--pen)}
.five{letter-spacing:.03em;background:linear-gradient(90deg,var(--gold) calc(var(--n)*20%),var(--line) 0);-webkit-background-clip:text;background-clip:text;color:transparent}
.sign{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.4rem .75rem}
#list{margin-top:.35rem}li{display:flex;gap:.55rem;padding:.5rem 0}li+li{border-top:1px solid var(--line2)}li:last-child{padding-bottom:0}.body{flex:1;min-width:0}.who{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .45rem}.who strong{overflow-wrap:anywhere}.say{white-space:pre-line;overflow-wrap:anywhere}
.wait{font-size:.75rem;font-weight:600;background:color-mix(in srgb,var(--gold) 14%,var(--card));color:var(--gold);padding:0 .4rem}
.reply{margin-top:.3rem;padding-left:.6rem;border-left:2px solid var(--pen)}.reply b{font-size:.8rem;color:var(--pen)}
.do{margin-top:.4rem}.body>form{margin-top:.4rem}.small+.small{margin-left:.1rem}.answers:not(:empty){margin-top:.4rem;padding-left:.6rem;border-left:2px solid var(--line2)}
.brief header{position:relative;flex-wrap:nowrap;margin:0;align-items:center;min-height:2rem}.brief h2{margin:0}.brief .fold{border:0;background:none;padding:0;min-height:0;font:inherit}.brief .fold::after{content:"";position:absolute;inset:-.75rem -.85rem}.brief #sum{white-space:nowrap}.brief .ask{position:relative;min-height:2rem;padding:.2rem .7rem}.brief .arrow{order:9;flex:none;width:.55rem;height:.55rem;margin:0 .3rem .25rem auto;border:solid var(--muted);border-width:0 2px 2px 0;rotate:45deg}.brief.open .arrow{rotate:225deg;margin-bottom:-.25rem}.brief:not(.open)>:not(header,.error),.brief:not(.open) .ask{display:none}.brief #write>*{margin-top:.6rem}
.empty{color:var(--muted);padding-top:.5rem}.more{width:100%;margin-top:.5rem}.error:not(:empty){color:var(--red);font-weight:600;padding-top:.4rem}
@media(pointer:coarse){textarea{font-size:16px;min-height:2.75rem;padding-block:.6rem}button{min-height:2.75rem}.small{min-height:2rem}.rate label{padding:.5rem .35rem}}`

customElements.define("nz-comments", class extends HTMLElement {
  static observedAttributes = ["topic"]
  connectedCallback() {
    if (this.shadowRoot) return
    const root = this.attachShadow({ mode: "open" })
    root.innerHTML = `<style></style><section aria-label="Comments"><header><h2></h2><span id="sum"></span></header><div id="write"></div><p class="error" role="alert"></p><ul id="list"></ul><p class="empty" hidden></p></section>`
    this.$ = (q) => root.querySelector(q)
    this.$("style").textContent = css + S.css
    this.admin = this.hasAttribute("admin"); this.brief = this.hasAttribute("compact"); this.$("section").classList.toggle("brief", this.brief)
    this.$("h2").textContent = this.$("section").ariaLabel = t(this.admin ? "New comments" : this.hasAttribute("stars") ? "Reviews" : "Comments")
    if (this.brief) { // one line, a click opens it
      const fold = button(this.$("h2").textContent, "fold", () => show()), show = (on) => { fold.ariaExpanded = String(this.$("section").classList.toggle("open", on)) }
      const asked = () => { if (location.hash.length > 1 && document.getElementById(location.hash.slice(1))?.contains(this)) show(true) } // a link to the reviews
      show(false); addEventListener("hashchange", asked); asked(); this.$("h2").replaceChildren(fold); this.$("header").append(make("i", null, "arrow"))
    }
    if (this.admin) for (const all of [false, true]) {
      const tab = button(all ? "All" : "To check", "tab", () => { this.all = all; this.tabs(); this.start() })
      this.$("header").append(tab)
    }
    this.tabs()
    this.$(".empty").textContent = t(this.admin ? "Nothing to check." : "No comments yet. Write the first one.")
    this.start()
  }
  tabs() { if (this.admin) this.$("h2").textContent = t(this.all ? "Comments" : "New comments"); this.shadowRoot.querySelectorAll(".tab").forEach((tab, i) => { tab.ariaPressed = String(!!i == !!this.all) }) }
  attributeChangedCallback() { if (this.shadowRoot) this.start() }
  start() { this.try(async () => { this.$("#list").replaceChildren(); this.$("#write").replaceChildren(); await this.load() }) }
  async api(method, path, body) {
    let r
    try { r = await fetch(S.api + path, { method, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: body && JSON.stringify(body) }) } catch { throw new Error("No connection, try again.") }
    if (r.status == 401 && S.login) { location.href = S.login; throw new Error("Please sign in.") }
    if (r.status == 204) return null
    const data = await r.json().catch(() => ({}))
    if (!r.ok) throw new Error(data.error || "Something went wrong, try again.")
    return data
  }
  // try: runs once at a time and shows the error.
  async try(run, off) {
    this.$(".error").textContent = ""
    if (off) off.disabled = true
    try { await run() } catch (error) { this.$(".error").textContent = t(error.message) }
    if (off) off.disabled = false
  }
  async load(before = 0) {
    this.$(".more")?.remove()
    if (this.admin) {
      const all = !!this.all, items = await this.api("GET", all ? "/admin?all=1&before=" + before : "/admin")
      if (all != !!this.all) return
      if (!before) this.$("#list").replaceChildren()
      this.$("#list").append(...items.map((c) => this.check(c)))
      if (all && items.length >= 100) this.$("section").append(button("Show more", "more", (e) => this.try(() => this.load(items.at(-1).created_at), e.currentTarget)))
      return this.count()
    }
    const topic = this.getAttribute("topic")
    if (!topic) throw new Error("The topic is missing: <nz-comments topic=\"post:hello\">")
    const data = await this.api("GET", "?" + new URLSearchParams({ topic, before }))
    if (topic != this.getAttribute("topic")) return
    this.mine = new Set(data.mine); this.signedIn = data.signed_in; this.report = data.report
    this.$(".again")?.remove()
    if (data.blocked) this.$("section").append(button("Show blocked people again", "small again", (e) => this.try(async () => { await this.api("DELETE", "/blocks"); this.start() }, e.currentTarget)))
    if (!before && !data.own) this.brief ? this.ask(data.signed_in) : this.compose(data.signed_in)
    if (data.own) this.$(".empty").textContent = t("No comments yet.")
    this.$("#sum").replaceChildren(...data.stars.count ? [make("b", data.stars.average.toFixed(1)), " ", five(data.stars.average), " ", make("span", `(${data.stars.count})`, "muted")] : this.brief ? [make("span", "(0)", "muted")] : [])
    this.$("#list").append(...data.items.map((c) => this.item(c, data.mine.includes(c.id))))
    if (data.items.length >= 30) this.$("section").append(button("Show more", "more", (e) => this.try(() => this.load(data.items.at(-1).created_at), e.currentTarget)))
    this.count()
  }
  count() { this.$(".empty").hidden = this.$("#list").children.length > 0 }
  // ask: with "compact" the form opens after a click.
  ask(signedIn) {
    this.$("header .ask")?.remove()
    const open = button("Write a review", "ask", () => { if (!signedIn && S.login) { location.href = S.login; return } open.remove(); this.compose(signedIn); this.$("#write textarea")?.focus() })
    this.$("header").append(open)
  }
  compose(signedIn) {
    if (!signedIn) {
      const box = make("div", null, "sign")
      box.append(make("span", t("Sign in to write a comment.")))
      if (S.login) box.append(button("Sign in", "primary", () => { location.href = S.login }))
      return this.$("#write").replaceChildren(box)
    }
    const form = make("form"), text = make("textarea"), send = make("button", t("Post"), "primary"), stars = this.hasAttribute("stars")
    text.placeholder = text.ariaLabel = t(stars ? "How was it?" : "Write a comment")
    text.rows = 1
    text.required = !stars
    if (stars) {
      const rate = make("fieldset", null, "rate")
      rate.ariaLabel = t("Stars")
      for (let n = 5; n > 0; n--) { const l = make("label", "★"), i = make("input"); Object.assign(i, { type: "radio", name: "stars", value: n, ariaLabel: n + " / 5", required: true }); l.append(i); rate.append(l) }
      form.append(rate)
    }
    form.append(text, send)
    form.onsubmit = (event) => {
      event.preventDefault()
      if (send.disabled) return
      this.try(async () => {
        const c = await this.api("POST", "", { topic: this.getAttribute("topic"), text: text.value, stars: Number(form.elements.stars?.value || 0) })
        this.compose(true)
        this.$("#list").prepend(this.item(c, true))
        this.count()
      }, send)
    }
    this.$("#write").replaceChildren(form)
  }
  item(c, mine) {
    const li = make("li"), body = make("div", null, "body"), who = make("div", null, "who"), time = make("time", ago(c.created_at))
    time.dateTime = new Date(c.created_at).toISOString()
    who.append(make("strong", c.name), time)
    if (!c.approved && (!this.admin || this.all)) who.append(make("span", t("Waiting for the owner"), "wait"))
    body.append(who)
    if (c.stars) who.append(five(c.stars))
    if (c.text) body.append(make("p", c.text, "say"))
    if (c.reply) { const reply = make("div", null, "reply"); reply.append(make("b", t("Answer of the owner")), make("p", c.reply, "say")); body.append(reply) }
    if (mine) who.append(button("Delete", "small", (e) => { if (confirm(t("Delete this comment?"))) this.try(async () => { await this.api("DELETE", "/" + c.id); li.remove(); this.count() }, e.currentTarget) }))
    else if (this.signedIn && !this.admin) {
      if (this.report) who.append(button("Report", "small", (e) => { const b = e.currentTarget, reason = prompt(t("What is wrong here?")); if (reason?.trim()) this.try(async () => { await this.api("POST", "/" + c.id + "/report", { reason }); b.replaceWith(make("span", t("Thank you. We look at it."), "muted")) }) }))
      who.append(button("Block", "small", (e) => { if (confirm(t("You do not see the comments of this person any more. Block?"))) this.try(async () => { await this.api("POST", "/" + c.id + "/block"); this.start() }, e.currentTarget) }))
    }
    li.append(face(c.name), body)
    // answers: under the comment, a new one goes to the end.
    if (!c.parent && !this.admin) {
      const list = make("ul", null, "answers")
      list.append(...(c.answers || []).map((a) => this.item(a, this.mine.has(a.id))))
      if (c.approved && this.signedIn) {
        const reply = button("Reply", "small", () => {
          const open = body.querySelector("form")
          if (open) return open.remove()
          const form = make("form"), text = make("textarea"), send = make("button", t("Reply"), "primary")
          text.placeholder = text.ariaLabel = t("Write a reply"); text.rows = 1; text.required = true
          form.append(text, send)
          form.onsubmit = (event) => {
            event.preventDefault()
            if (!send.disabled) this.try(async () => { list.append(this.item(await this.api("POST", "", { parent: c.id, text: text.value }), true)); form.remove() }, send)
          }
          list.before(form); text.focus()
        })
        who.append(reply)
      }
      body.append(list)
    }
    return li
  }
  check(c) {
    const li = this.item(c), body = li.querySelector(".body"), form = make("form", null, "do"), reply = make("textarea"), ok = make("button", t(c.approved ? "Save" : "Show it"), "primary")
    body.querySelector(".who").append(make("span", c.topic, "muted"))
    reply.rows = 1
    reply.placeholder = reply.ariaLabel = t("Answer, if you want")
    const remove = button("Delete", "", (e) => { if (confirm(t("Delete this comment?"))) this.try(async () => { await this.api("DELETE", "/admin/" + c.id); li.remove(); this.count() }, e.currentTarget) })
    const save = (approved, off) => this.try(async () => {
      const now = await this.api("PUT", "/admin/" + c.id, { approved, reply: reply.value })
      if (this.all) return li.replaceWith(this.check(now))
      li.remove(); this.count()
    }, off)
    reply.value = c.reply
    form.append(reply, ok, ...c.approved ? [button("Hide", "", (e) => save(false, e.currentTarget))] : [], remove)
    form.onsubmit = (event) => { event.preventDefault(); save(true, ok) }
    body.append(form)
    return li
  }
})
