// Resell Ready product assistant: a small chat box. RRAsk.mount(el, { lang, role, send(q, history) => Promise<string> })
(function () {
  "use strict";
  const T = {
    en: { title: "✨ Ask about this product", ph: "Type your question…", send: "Ask", wait: "Thinking…", note: "Answers are written by AI from the product details. Please confirm important details with the seller.",
      sug: { customer: ["What is the fabric?", "Which sizes are available?", "How do I pay?", "Is this good for a wedding?"], reseller: ["What is this made of?", "Who is it best for?", "Write a short WhatsApp message to share it"] },
      err: { slow: "You’ve asked a lot of questions. Please try again in a little while.", busy: "The assistant is resting for now. Please ask the seller on WhatsApp.", ai_off: "The assistant isn’t available right now.", _: "Sorry, I couldn’t answer that. Please try again." } },
    hi: { title: "✨ इस प्रोडक्ट के बारे में पूछें", ph: "अपना सवाल लिखें…", send: "पूछें", wait: "सोच रहे हैं…", note: "जवाब AI प्रोडक्ट की जानकारी से लिखता है। ज़रूरी बातें विक्रेता से पक्की कर लें।",
      sug: { customer: ["इसका कपड़ा कौन सा है?", "कौन से साइज़ हैं?", "पैसे कैसे दें?", "क्या यह शादी के लिए अच्छा है?"], reseller: ["यह किस चीज़ का बना है?", "यह किसके लिए सबसे अच्छा है?", "शेयर करने के लिए छोटा WhatsApp मैसेज लिखो"] },
      err: { slow: "आपने बहुत सवाल पूछे हैं। कृपया थोड़ी देर बाद पूछें।", busy: "सहायक अभी आराम कर रहा है। कृपया WhatsApp पर विक्रेता से पूछें।", ai_off: "सहायक अभी उपलब्ध नहीं है।", _: "क्षमा करें, जवाब नहीं दे पाए। कृपया फिर कोशिश करें।" } },
    mr: { title: "✨ या प्रॉडक्टबद्दल विचारा", ph: "तुमचा प्रश्न लिहा…", send: "विचारा", wait: "विचार करत आहे…", note: "उत्तरे AI प्रॉडक्टच्या माहितीवरून लिहिते. महत्त्वाच्या गोष्टी विक्रेत्याकडून खात्री करा.",
      sug: { customer: ["याचे कापड कोणते आहे?", "कोणते साइज आहेत?", "पैसे कसे द्यायचे?", "हे लग्नासाठी चांगले आहे का?"], reseller: ["हे कशाचे बनलेले आहे?", "हे कोणासाठी सर्वात चांगले आहे?", "शेअर करण्यासाठी छोटा WhatsApp मेसेज लिहा"] },
      err: { slow: "तुम्ही खूप प्रश्न विचारले आहेत. कृपया थोड्या वेळाने विचारा.", busy: "सहाय्यक सध्या विश्रांती घेत आहे. कृपया WhatsApp वर विक्रेत्याला विचारा.", ai_off: "सहाय्यक सध्या उपलब्ध नाही.", _: "क्षमस्व, उत्तर देता आले नाही. कृपया पुन्हा प्रयत्न करा." } },
  };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CSS = `.rra [hidden]{display:none!important}.rra{display:grid;gap:8px}.rra h4{margin:0;font-size:15px}.rra .msgs{display:grid;gap:6px;max-height:320px;overflow:auto}
.rra .m{padding:8px 11px;border-radius:12px;font-size:14px;line-height:1.45;white-space:pre-wrap;max-width:90%}
.rra .u{justify-self:end;background:var(--brand,#0f766e);color:#fff;border-bottom-right-radius:4px}.rra .a{justify-self:start;background:#f1f5f9;color:#111827;border-bottom-left-radius:4px}
.rra .sug{display:flex;gap:6px;flex-wrap:wrap}.rra .sug button{border:1px solid #e5e7eb;background:#fff;border-radius:999px;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;color:#111827}
.rra form{display:flex;gap:6px}.rra input{flex:1;min-width:0;font:inherit;font-size:15px;padding:10px 11px;border:1px solid #e5e7eb;border-radius:10px}
.rra form button{border:0;background:var(--brand,#0f766e);color:#fff;font:inherit;font-weight:600;border-radius:10px;padding:0 14px;cursor:pointer}.rra small{color:#6b7280;font-size:11.5px}`;
  function mount(el, o) {
    if (!document.getElementById("rra-css")) { const st = document.createElement("style"); st.id = "rra-css"; st.textContent = CSS; document.head.append(st); }
    const L = T[o.lang] || T.en, hist = [];
    el.innerHTML = `<div class="rra"><h4>${L.title}</h4><div class="msgs"></div><div class="sug">${(L.sug[o.role] || L.sug.customer).map((s) => `<button type="button">${esc(s)}</button>`).join("")}</div>
      <form><input maxlength="300" placeholder="${esc(L.ph)}"><button>${L.send}</button></form><small>${L.note}</small></div>`;
    const msgs = el.querySelector(".msgs"), input = el.querySelector("input"), sug = el.querySelector(".sug");
    const add = (cls, text) => { const d = document.createElement("div"); d.className = `m ${cls}`; d.textContent = text; msgs.append(d); msgs.scrollTop = msgs.scrollHeight; return d; };
    let busy = false;
    async function ask(q) {
      q = q.trim(); if (!q || busy) return;
      busy = true; sug.hidden = true; add("u", q); input.value = "";
      const w = add("a", L.wait);
      try {
        const a = await o.send(q, hist.slice(-6));
        w.textContent = a || L.err._;
        hist.push({ role: "user", text: q }, { role: "assistant", text: a || "" });
      } catch (e) { w.textContent = L.err[e?.message] || L.err._; }
      finally { busy = false; }
    }
    el.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });
    sug.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) ask(b.textContent); });
  }
  window.RRAsk = { mount };
})();
