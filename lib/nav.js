// One "☰ Menu" and one "✕ Exit" on every page, always in the same place (top right, above any pop-up).
//   RRNav.init({ lang, menu, closeOpen, exitUrl })
//   menu:      function that opens this page's main menu, or a URL to go to
//   closeOpen: function that closes an open pop-up and returns true if it did (Exit then just closes it)
//   exitUrl:   where Exit goes when nothing is open (default: back to the Resell Ready WhatsApp chat)
// Customer pages use RRNav.customer({ lang, shop, chat }) for a small menu: shop, cart, my orders.
(function () {
  const BOT = "https://wa.me/919833001691";
  const T = {
    en: { menu: "☰ Menu", exit: "✕ Exit", title: "Menu", shop: "🏠 Shop home", cart: "🛒 My cart", orders: "📦 My orders", chat: "💬 Chat with the seller", close: "Close" },
    hi: { menu: "☰ मेन्यू", exit: "✕ बाहर", title: "मेन्यू", shop: "🏠 दुकान", cart: "🛒 मेरा कार्ट", orders: "📦 मेरे ऑर्डर", chat: "💬 विक्रेता से बात करें", close: "बंद करें" },
    mr: { menu: "☰ मेनू", exit: "✕ बाहेर", title: "मेनू", shop: "🏠 दुकान", cart: "🛒 माझे कार्ट", orders: "📦 माझे ऑर्डर", chat: "💬 विक्रेत्याशी बोला", close: "बंद करा" },
  };
  let opts = {}, L = T.en;
  const css = `#rrnav{position:fixed;top:10px;right:10px;z-index:70;display:flex;gap:6px}
#rrnav button{font:600 13px system-ui,-apple-system,"Noto Sans",sans-serif;color:#fff;background:rgba(0,0,0,.30);border:1px solid rgba(255,255,255,.65);border-radius:999px;padding:7px 11px;cursor:pointer;line-height:1}
#rrnav button:active{transform:scale(.97)}
#rrnavSheet{position:fixed;inset:0;z-index:65;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}
#rrnavSheet[hidden]{display:none}
#rrnavSheet .s{background:#fff;color:#14201e;width:100%;max-width:560px;border-radius:18px 18px 0 0;padding:16px 16px 22px;display:grid;gap:8px;font-family:system-ui,-apple-system,"Noto Sans",sans-serif}
#rrnavSheet h3{margin:0 0 4px;font-size:17px}
#rrnavSheet a{display:block;padding:13px 14px;border:1px solid #e3e8e6;border-radius:12px;text-decoration:none;color:inherit;font-weight:600;font-size:15px}`;

  function mount() {
    if (document.getElementById("rrnav")) return;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    const nav = document.createElement("div"); nav.id = "rrnav";
    nav.innerHTML = `<button type="button" id="rrnavMenu"></button><button type="button" id="rrnavExit"></button>`;
    document.body.appendChild(nav);
    // keep page titles clear of the buttons
    const h = document.querySelector("header"); if (h) h.style.paddingRight = "170px";
    document.getElementById("rrnavMenu").onclick = () => { closeAll(); typeof opts.menu === "function" ? opts.menu() : opts.menu && (location.href = opts.menu); };
    document.getElementById("rrnavExit").onclick = () => {
      if (closeAll()) return;
      location.href = opts.exitUrl || BOT;
    };
    label();
  }
  function closeAll() {
    let did = false;
    const s = document.getElementById("rrnavSheet"); if (s && !s.hidden) { s.hidden = true; did = true; }
    if (opts.closeOpen && opts.closeOpen()) did = true;
    return did;
  }
  function label() {
    const m = document.getElementById("rrnavMenu"), x = document.getElementById("rrnavExit");
    if (m) m.textContent = L.menu; if (x) x.textContent = L.exit;
  }
  function sheet(title, links) {
    let s = document.getElementById("rrnavSheet");
    if (!s) { s = document.createElement("div"); s.id = "rrnavSheet"; s.onclick = (e) => { if (e.target === s) s.hidden = true; }; document.body.appendChild(s); }
    s.innerHTML = `<div class="s"><h3>${title}</h3>${links.map((l) => `<a href="${l.href}"${l.ext ? ' target="_blank" rel="noopener"' : ""}>${l.text}</a>`).join("")}</div>`;
    s.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { s.hidden = true; }));
    s.hidden = false;
  }
  window.RRNav = {
    init(o) { opts = o || {}; L = T[opts.lang] || T.en; if (document.body) mount(); else addEventListener("DOMContentLoaded", mount); },
    setLang(l) { L = T[l] || T.en; label(); },
    setExit(url) { opts.exitUrl = url; },
    customer(o) {
      const enc = encodeURIComponent;
      // remember the shop and seller chat so My orders (which has neither) can still offer them
      const keep = (k, v) => { try { if (v) localStorage.setItem(k, v); else v = localStorage.getItem(k); } catch {} return v || ""; };
      o = { ...o, shop: keep("rr_nav_shop", o.shop), chat: keep("rr_nav_chat", o.chat) };
      if (!o.chat && o.shop) o.exitUrl = `shop.html?r=${enc(o.shop)}`;
      this.init({
        lang: o.lang, exitUrl: o.chat || o.exitUrl || "myorders.html", closeOpen: o.closeOpen,
        menu: () => sheet(L.title, [
          ...(o.shop ? [{ href: `shop.html?r=${enc(o.shop)}`, text: L.shop }, { href: `cart.html?r=${enc(o.shop)}`, text: L.cart }] : []),
          { href: "myorders.html", text: L.orders },
          ...(o.chat ? [{ href: o.chat, text: L.chat, ext: true }] : []),
        ]),
      });
    },
    sheet,
  };
})();
