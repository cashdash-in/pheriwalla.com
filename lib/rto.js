// Shared by the RTO Saver pages.
window.RTO = (() => {
  const API = "https://obgedilcyvaaewpvvdzi.supabase.co/functions/v1/rto";
  const $ = (id) => document.getElementById(id);
  const q = new URLSearchParams(location.search);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const rs = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
  async function call(params, body) {
    const r = await fetch(API + "?" + new URLSearchParams(params), body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {});
    return r.json();
  }
  const saved = () => { try { return JSON.parse(localStorage.getItem("rr_lang")); } catch { return null; } };
  const lang = (fallback) => [saved(), fallback, "en"].find((l) => ["en", "hi", "mr"].includes(l));
  function langBar(cur, onPick) {
    const el = $("lang"); el.className = "lang";
    el.innerHTML = [["en", "English"], ["hi", "हिन्दी"], ["mr", "मराठी"]].map(([k, n]) => `<button type="button" data-l="${k}" lang="${k}" aria-pressed="${k === cur}">${n}</button>`).join("");
    el.onclick = (e) => { const l = e.target.dataset.l; if (!l) return; try { localStorage.setItem("rr_lang", JSON.stringify(l)); } catch {} onPick(l); };
    document.documentElement.lang = cur;
  }
  const items = (v) => v.items.map((i) => `<div class="item">${esc(i.title)}${i.size ? " · " + esc(i.size) : ""}${i.qty > 1 ? " × " + i.qty : ""}</div>`).join("");
  const day = (d, l) => new Date(d + "T12:00:00+05:30").toLocaleDateString(l === "en" ? "en-IN" : l + "-IN", { weekday: "short", day: "numeric", month: "short", timeZone: "Asia/Kolkata" });
  const here = (page) => new URL(page, location.href).href;
  return { $, q, esc, rs, call, lang, langBar, items, day, here };
})();
