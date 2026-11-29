// Resell Ready themes: festival and mood looks for catalogue, order and shop pages.
// A theme sets the page colours, a header background and an optional greeting strip.
(function () {
  "use strict";
  const T = {
    classic:   { brand: "#0f766e", soft: "#e6f4f1", bg: "#f6f7f8", head: "#0f766e", deco: "", name: { en: "Classic", hi: "क्लासिक", mr: "क्लासिक" } },
    diwali:    { brand: "#9a3412", soft: "#fff1e0", bg: "#fffaf3", head: "linear-gradient(120deg,#7c2d12,#b45309 60%,#d97706)", deco: "🪔✨🪔", name: { en: "Diwali", hi: "दिवाली", mr: "दिवाळी" }, greet: { en: "Happy Diwali! Festive picks for you ✨", hi: "दिवाली की शुभकामनाएँ! आपके लिए त्योहारी चीज़ें ✨", mr: "दिवाळीच्या शुभेच्छा! तुमच्यासाठी सणाची खास निवड ✨" } },
    holi:      { brand: "#be185d", soft: "#fdf2f8", bg: "#fffafc", head: "linear-gradient(120deg,#db2777,#9333ea 45%,#16a34a 80%,#eab308)", deco: "🎨🌈🎨", name: { en: "Holi", hi: "होली", mr: "होळी" }, greet: { en: "Happy Holi! Colourful picks 🌈", hi: "होली की शुभकामनाएँ! रंग-बिरंगी चीज़ें 🌈", mr: "होळीच्या शुभेच्छा! रंगीबेरंगी निवड 🌈" } },
    navratri:  { brand: "#c2410c", soft: "#fff7ed", bg: "#fffaf5", head: "linear-gradient(120deg,#dc2626,#ea580c 50%,#f59e0b)", deco: "💃🪘💃", name: { en: "Navratri", hi: "नवरात्रि", mr: "नवरात्री" }, greet: { en: "Happy Navratri! Garba-ready looks 💃", hi: "नवरात्रि की शुभकामनाएँ! गरबा के लिए तैयार 💃", mr: "नवरात्रीच्या शुभेच्छा! गरब्यासाठी खास 💃" } },
    ganesh:    { brand: "#c2410c", soft: "#fff4e6", bg: "#fffaf2", head: "linear-gradient(120deg,#ea580c,#f59e0b)", deco: "🌺🪷🌺", name: { en: "Ganeshotsav", hi: "गणेशोत्सव", mr: "गणेशोत्सव" }, greet: { en: "Ganpati Bappa Morya! 🌺", hi: "गणपति बप्पा मोरया! 🌺", mr: "गणपती बाप्पा मोरया! 🌺" } },
    eid:       { brand: "#047857", soft: "#ecfdf5", bg: "#f7fdf9", head: "linear-gradient(120deg,#065f46,#047857 60%,#a16207)", deco: "🌙✨🌙", name: { en: "Eid", hi: "ईद", mr: "ईद" }, greet: { en: "Eid Mubarak! 🌙", hi: "ईद मुबारक! 🌙", mr: "ईद मुबारक! 🌙" } },
    christmas: { brand: "#b91c1c", soft: "#fef2f2", bg: "#fffafa", head: "linear-gradient(120deg,#991b1b,#b91c1c 55%,#166534)", deco: "🎄❄️🎁", name: { en: "Christmas", hi: "क्रिसमस", mr: "ख्रिसमस" }, greet: { en: "Merry Christmas! Gifts for everyone 🎁", hi: "मेरी क्रिसमस! सबके लिए तोहफ़े 🎁", mr: "मेरी ख्रिसमस! सर्वांसाठी भेटवस्तू 🎁" } },
    sankranti: { brand: "#0369a1", soft: "#e0f2fe", bg: "#f7fbff", head: "linear-gradient(120deg,#0284c7,#38bdf8 60%,#facc15)", deco: "🪁☀️🪁", name: { en: "Sankranti / Pongal", hi: "संक्रांति / पोंगल", mr: "संक्रांत / पोंगल" }, greet: { en: "Happy Sankranti & Pongal! 🪁", hi: "संक्रांति और पोंगल की शुभकामनाएँ! 🪁", mr: "मकर संक्रांतीच्या शुभेच्छा! तिळगूळ घ्या, गोड गोड बोला 🪁" } },
    rakhi:     { brand: "#be185d", soft: "#fdf2f8", bg: "#fffafc", head: "linear-gradient(120deg,#be185d,#f59e0b)", deco: "🧵💝🧵", name: { en: "Raksha Bandhan", hi: "रक्षाबंधन", mr: "रक्षाबंधन" }, greet: { en: "Happy Raksha Bandhan! Gifts for your sibling 💝", hi: "रक्षाबंधन की शुभकामनाएँ! भाई-बहन के लिए तोहफ़े 💝", mr: "रक्षाबंधनाच्या शुभेच्छा! भावंडांसाठी भेटवस्तू 💝" } },
    wedding:   { brand: "#9f1239", soft: "#fff1f2", bg: "#fffafa", head: "linear-gradient(120deg,#881337,#be123c 60%,#ca8a04)", deco: "💍🌸💍", name: { en: "Wedding season", hi: "शादी का मौसम", mr: "लग्नसराई" }, greet: { en: "Wedding season specials 💍", hi: "शादी के मौसम की खास चीज़ें 💍", mr: "लग्नसराईसाठी खास 💍" } },
    sale:      { brand: "#dc2626", soft: "#fef2f2", bg: "#fffafa", head: "linear-gradient(120deg,#dc2626,#f97316)", deco: "🔥🏷️🔥", name: { en: "Big sale", hi: "बड़ी सेल", mr: "मोठा सेल" }, greet: { en: "Big sale is on! Grab it before the timer ends 🔥", hi: "बड़ी सेल चालू है! टाइमर खत्म होने से पहले लें 🔥", mr: "मोठा सेल सुरू आहे! टायमर संपण्याआधी घ्या 🔥" } },
    monsoon:   { brand: "#1d4ed8", soft: "#eff6ff", bg: "#f6f9ff", head: "linear-gradient(120deg,#1e3a8a,#2563eb 60%,#64748b)", deco: "🌧️☔🌧️", name: { en: "Monsoon", hi: "मानसून", mr: "पावसाळा" }, greet: { en: "Monsoon picks ☔", hi: "मानसून की खास चीज़ें ☔", mr: "पावसाळ्यासाठी खास ☔" } },
    summer:    { brand: "#b45309", soft: "#fffbeb", bg: "#fffdf5", head: "linear-gradient(120deg,#f59e0b,#f97316)", deco: "☀️🍉☀️", name: { en: "Summer", hi: "गर्मी", mr: "उन्हाळा" }, greet: { en: "Cool summer picks ☀️", hi: "गर्मी की खास चीज़ें ☀️", mr: "उन्हाळ्यासाठी खास ☀️" } },
    elegant:   { brand: "#1f2937", soft: "#f3f4f6", bg: "#fafaf9", head: "linear-gradient(120deg,#111827,#374151 70%,#a16207)", deco: "", name: { en: "Elegant", hi: "एलिगेंट", mr: "एलिगंट" } },
    pastel:    { brand: "#7c3aed", soft: "#f5f3ff", bg: "#fcfaff", head: "linear-gradient(120deg,#a78bfa,#f9a8d4)", deco: "🌸", name: { en: "Pastel", hi: "पेस्टल", mr: "पेस्टल" } },
  };
  function apply(name, lang) {
    const t = T[name] || T.classic, r = document.documentElement.style;
    r.setProperty("--brand", t.brand); r.setProperty("--brand-soft", t.soft); r.setProperty("--bg", t.bg);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t.brand);
    const h = document.querySelector("header");
    if (h) h.style.background = t.head;
    let strip = document.getElementById("rr-greet");
    if (t.greet) {
      if (!strip) {
        strip = document.createElement("div"); strip.id = "rr-greet";
        strip.style.cssText = "text-align:center;font-weight:600;font-size:14px;padding:8px 12px;color:" + t.brand + ";background:" + t.soft + ";border-bottom:1px solid rgba(0,0,0,.05)";
        h ? h.after(strip) : document.body.prepend(strip);
      }
      strip.style.color = t.brand; strip.style.background = t.soft;
      strip.textContent = `${t.deco ? t.deco + "  " : ""}${t.greet[lang] || t.greet.en}`;
    } else if (strip) strip.remove();
  }
  window.RRThemes = { list: T, apply };
})();
