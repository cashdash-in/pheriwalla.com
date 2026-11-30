// Shared helpers for customer pages: language choice, cart, "My orders", PIN lookup and photo upload.
(function () {
  "use strict";
  const API = "https://obgedilcyvaaewpvvdzi.supabase.co/functions/v1/shop";
  const get = (k) => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const S = {
    en: {
      more: (s) => `🛍 See more from ${s}`, addCart: "🛒 Add to cart", added: "Added to your cart. Thank you!", viewCart: (n) => `🛒 View cart (${n})`, cart: "Your cart",
      cartEmpty: "Your cart is empty. Please add a few products first.", remove: "Remove", checkout: "Place order", subtotal: "Products", oneFee: "Delivery (one charge for the whole order)",
      myOrders: "📦 My orders", myEmpty: "You haven’t placed any orders on this phone yet.", track: "Track", again: "🔁 Order again",
      st: { placed: "Order placed", sent_to_supplier: "Being confirmed", accepted: "Packed", dispatched: "Out for delivery", delivered: "Delivered", cancelled: "Cancelled", out_of_stock: "Out of stock" },
      friend: "👫 Ask a friend or family", friendMsg: (t, u) => `What do you think of this? ${t}\n${u}`,
      guide: "📏 Size guide", close: "Close",
      coupon: "Discount code", apply: "Apply", couponOk: (a) => `🎉 Code applied: ₹${a} off`, discount: "Discount",
      couponErr: { coupon: "Sorry, this code isn’t valid or has ended.", coupon_min: (m) => `This code needs an order of at least ₹${m}.`, coupon_first: "This code is only for your first order with this shop." },
      pinFound: (c, s) => `📍 ${c}, ${s}`,
      reviews: "Customer reviews", revCount: (n) => `${n} review${n === 1 ? "" : "s"}`, rateT: "How was your order?", ratePh: "Tell others what you liked (optional)", addPhoto: "📷 Add a photo", send: "Send", rateThanks: "Thank you for your review! 🙏", yourRating: "Your rating",
      retT: "Return or exchange", retBtn: "↩️ Return or exchange", retKind: { return: "Return", exchange: "Exchange" }, retReason: "Please tell us the reason", retSize: "New size (for an exchange)", retSend: "Send request",
      retThanks: "Thank you. Your request has been sent to the seller, who will reply on WhatsApp.", retState: { requested: "↩️ Your request has been sent to the seller.", accepted: "✅ The seller has accepted your request.", rejected: "The seller couldn’t accept this request. Please chat with them on WhatsApp." },
      items: "Items in this order", lang: "Language", uploading: "Uploading…", tryAgain: "Sorry, that didn’t work. Please try again.", search: "Search products", noProducts: "New products are coming soon. 🙏", view: "View",
    },
    hi: {
      more: (s) => `🛍 ${s} के और प्रोडक्ट देखें`, addCart: "🛒 कार्ट में डालें", added: "कार्ट में जुड़ गया। धन्यवाद!", viewCart: (n) => `🛒 कार्ट देखें (${n})`, cart: "आपका कार्ट",
      cartEmpty: "आपका कार्ट खाली है। कृपया पहले कुछ प्रोडक्ट जोड़ें।", remove: "हटाएँ", checkout: "ऑर्डर करें", subtotal: "प्रोडक्ट", oneFee: "डिलीवरी (पूरे ऑर्डर पर एक बार)",
      myOrders: "📦 मेरे ऑर्डर", myEmpty: "इस फ़ोन से अभी कोई ऑर्डर नहीं किया गया है।", track: "ट्रैक करें", again: "🔁 फिर से ऑर्डर करें",
      st: { placed: "ऑर्डर हो गया", sent_to_supplier: "पक्का हो रहा है", accepted: "पैक हो गया", dispatched: "डिलीवरी के लिए निकला", delivered: "डिलीवर हो गया", cancelled: "रद्द", out_of_stock: "स्टॉक खत्म" },
      friend: "👫 दोस्त या परिवार से पूछें", friendMsg: (t, u) => `यह कैसा लगा? ${t}\n${u}`,
      guide: "📏 साइज़ गाइड", close: "बंद करें",
      coupon: "डिस्काउंट कोड", apply: "लगाएँ", couponOk: (a) => `🎉 कोड लग गया: ₹${a} की छूट`, discount: "छूट",
      couponErr: { coupon: "क्षमा करें, यह कोड सही नहीं है या खत्म हो गया है।", coupon_min: (m) => `इस कोड के लिए कम से कम ₹${m} का ऑर्डर चाहिए।`, coupon_first: "यह कोड इस दुकान से सिर्फ़ पहले ऑर्डर के लिए है।" },
      pinFound: (c, s) => `📍 ${c}, ${s}`,
      reviews: "ग्राहकों की राय", revCount: (n) => `${n} रिव्यू`, rateT: "आपका ऑर्डर कैसा रहा?", ratePh: "दूसरों को बताएँ क्या पसंद आया (वैकल्पिक)", addPhoto: "📷 फ़ोटो जोड़ें", send: "भेजें", rateThanks: "आपके रिव्यू के लिए धन्यवाद! 🙏", yourRating: "आपकी रेटिंग",
      retT: "वापसी या बदलाव", retBtn: "↩️ वापसी या बदलाव", retKind: { return: "वापसी", exchange: "बदलाव" }, retReason: "कृपया कारण बताएँ", retSize: "नया साइज़ (बदलाव के लिए)", retSend: "अनुरोध भेजें",
      retThanks: "धन्यवाद। आपका अनुरोध विक्रेता को भेज दिया गया है, वे WhatsApp पर जवाब देंगे।", retState: { requested: "↩️ आपका अनुरोध विक्रेता को भेज दिया गया है।", accepted: "✅ विक्रेता ने आपका अनुरोध मान लिया है।", rejected: "विक्रेता यह अनुरोध नहीं मान सके। कृपया WhatsApp पर उनसे बात करें।" },
      items: "इस ऑर्डर की चीज़ें", lang: "भाषा", uploading: "अपलोड हो रहा है…", tryAgain: "क्षमा करें, यह नहीं हुआ। कृपया फिर कोशिश करें।", search: "प्रोडक्ट खोजें", noProducts: "नए प्रोडक्ट जल्द आ रहे हैं। 🙏", view: "देखें",
    },
    mr: {
      more: (s) => `🛍 ${s} चे आणखी प्रॉडक्ट पहा`, addCart: "🛒 कार्टमध्ये टाका", added: "कार्टमध्ये जोडले. धन्यवाद!", viewCart: (n) => `🛒 कार्ट पहा (${n})`, cart: "तुमचे कार्ट",
      cartEmpty: "तुमचे कार्ट रिकामे आहे. कृपया आधी काही प्रॉडक्ट जोडा.", remove: "काढा", checkout: "ऑर्डर करा", subtotal: "प्रॉडक्ट", oneFee: "डिलिव्हरी (संपूर्ण ऑर्डरवर एकदाच)",
      myOrders: "📦 माझ्या ऑर्डर", myEmpty: "या फोनवरून अजून ऑर्डर केलेली नाही.", track: "ट्रॅक करा", again: "🔁 पुन्हा ऑर्डर करा",
      st: { placed: "ऑर्डर झाली", sent_to_supplier: "पक्की होत आहे", accepted: "पॅक झाली", dispatched: "डिलिव्हरीसाठी निघाली", delivered: "डिलिव्हर झाली", cancelled: "रद्द", out_of_stock: "स्टॉक संपला" },
      friend: "👫 मित्र किंवा कुटुंबाला विचारा", friendMsg: (t, u) => `हे कसे वाटते? ${t}\n${u}`,
      guide: "📏 साइज गाइड", close: "बंद करा",
      coupon: "डिस्काउंट कोड", apply: "लावा", couponOk: (a) => `🎉 कोड लागला: ₹${a} सूट`, discount: "सूट",
      couponErr: { coupon: "क्षमस्व, हा कोड योग्य नाही किंवा संपला आहे.", coupon_min: (m) => `या कोडसाठी किमान ₹${m} ची ऑर्डर हवी.`, coupon_first: "हा कोड या दुकानातील फक्त पहिल्या ऑर्डरसाठी आहे." },
      pinFound: (c, s) => `📍 ${c}, ${s}`,
      reviews: "ग्राहकांचे अभिप्राय", revCount: (n) => `${n} अभिप्राय`, rateT: "तुमची ऑर्डर कशी होती?", ratePh: "इतरांना सांगा काय आवडले (ऐच्छिक)", addPhoto: "📷 फोटो जोडा", send: "पाठवा", rateThanks: "तुमच्या अभिप्रायाबद्दल धन्यवाद! 🙏", yourRating: "तुमचे रेटिंग",
      retT: "परत किंवा बदल", retBtn: "↩️ परत किंवा बदल", retKind: { return: "परत", exchange: "बदल" }, retReason: "कृपया कारण सांगा", retSize: "नवीन साइज (बदलासाठी)", retSend: "विनंती पाठवा",
      retThanks: "धन्यवाद. तुमची विनंती विक्रेत्याला पाठवली आहे, ते WhatsApp वर उत्तर देतील.", retState: { requested: "↩️ तुमची विनंती विक्रेत्याला पाठवली आहे.", accepted: "✅ विक्रेत्याने तुमची विनंती मान्य केली आहे.", rejected: "विक्रेता ही विनंती मान्य करू शकले नाहीत. कृपया WhatsApp वर त्यांच्याशी बोला." },
      items: "या ऑर्डरमधील वस्तू", lang: "भाषा", uploading: "अपलोड होत आहे…", tryAgain: "क्षमस्व, हे झाले नाही. कृपया पुन्हा प्रयत्न करा.", search: "प्रॉडक्ट शोधा", noProducts: "नवीन प्रॉडक्ट लवकरच येत आहेत. 🙏", view: "पहा",
    },
  };

  // The customer's own language choice wins over the shop's.
  const lang = (fallback) => { const l = get("rr_lang"); return ["en", "hi", "mr"].includes(l) ? l : (fallback || "en"); };
  function langBar(cur) {
    const b = document.createElement("div");
    b.className = "rrlang";
    b.style.cssText = "display:flex;gap:4px;margin-left:auto";
    b.innerHTML = [["en", "EN"], ["hi", "हि"], ["mr", "म"]].map(([k, t]) =>
      `<button data-lang="${k}" style="border:1px solid rgba(255,255,255,.6);background:${k === cur ? "#fff" : "transparent"};color:${k === cur ? "#111827" : "#fff"};border-radius:8px;padding:4px 8px;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer">${t}</button>`).join("");
    b.addEventListener("click", (e) => { const x = e.target.closest("[data-lang]"); if (x) { put("rr_lang", x.dataset.lang); location.reload(); } });
    return b;
  }

  // Cart, kept on the phone per shop.
  const slug = (n, t) => { const x = String(n || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 30).replace(/-+$/, ""); return x ? `${x}-${t}` : t; };
  const cartKey = (shop) => `rr_cart_${String(shop || "").split("-").pop()}`;
  const cart = {
    items: (shop) => get(cartKey(shop)) || [],
    save: (shop, v) => put(cartKey(shop), v),
    add(shop, it) {
      const v = cart.items(shop);
      const same = v.find((x) => x.t === it.t && x.size === it.size);
      if (same) same.qty = Math.min(20, same.qty + it.qty); else v.push(it);
      cart.save(shop, v.slice(0, 10));
      return v.length;
    },
    count: (shop) => cart.items(shop).reduce((a, x) => a + (x.qty || 1), 0),
  };

  // "My orders": the private keys of orders placed on this phone.
  const mine = {
    list: () => get("rr_my_orders") || [],
    add(list) { const v = mine.list(); for (const x of list) if (!v.some((y) => y.key === x.key)) v.unshift({ ...x, at: Date.now() }); put("rr_my_orders", v.slice(0, 40)); },
  };

  async function pin(p) {
    if (!/^[1-9]\d{5}$/.test(p)) return null;
    try { const r = await fetch(`${API}?pin=${p}`); const j = await r.json(); return j.error ? null : j; } catch { return null; }
  }

  // Shrink a photo and upload it to a one-time slot for this order. Returns the stored path.
  async function photo(key, purpose, file) {
    let blob = file;
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      const k = Math.min(1, 1400 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
      blob = await new Promise((res) => c.toBlob(res, "image/jpeg", 0.85)) || file;
    } catch {}
    const s = await (await fetch(`${API}?k=${encodeURIComponent(key)}&act=sign`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ purpose }) })).json();
    if (!s.url) throw new Error("sign");
    const fd = new FormData(); fd.append("cacheControl", "3600"); fd.append("", blob);
    const r = await fetch(s.url, { method: "PUT", body: fd, headers: { "x-upsert": "false" } });
    if (!r.ok) throw new Error("upload");
    return s.path;
  }

  async function post(q, body) {
    const r = await fetch(`${API}?${q}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.error) { const e = new Error(j.error || "try_again"); e.data = j; throw e; }
    return j;
  }

  const stars = (n) => "★★★★★".slice(0, Math.round(n)) + "☆☆☆☆☆".slice(0, 5 - Math.round(n));
  window.RRC = { API, S, lang, langBar, cart, mine, pin, photo, post, stars, get, put, slug };
})();
