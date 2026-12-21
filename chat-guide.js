/* Sarfaraz Tech Solutions - guided assistant layer (works on top of the existing chat assistant).
   Step-by-step guidance, quote/lead capture, and "talk to a person" hand-off. No prices are invented here. */
(function () {
  "use strict";
  var API = "https://script.google.com/macros/s/AKfycbxpHjJ-aNevHuTMzTej3Q1zlDf2tL6hMUolsrce90AGeq_PtOysxR2CcUokRT9InVk8bA/exec";
  var WA = "919135041918", TEL = "+919135041918";
  var $ = function (id) { return document.getElementById(id); };
  var panel, log, inp, form, fab, S = { await: null, d: {}, topic: "" }, said = [], opened = false, busy = false;

  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || "null"); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  function me() { return store("sts_chat_me") || {}; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function wa(t) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t); }
  function scroll() { log.scrollTop = log.scrollHeight; }

  var css = ".cg-b{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}.cg-b button,.cg-b a{font:inherit;font-size:.84rem;font-weight:600;padding:7px 12px;border-radius:999px;border:1.5px solid var(--primary,#1a56db);background:#fff;color:var(--primary,#1a56db);cursor:pointer;text-decoration:none!important;line-height:1.2}" +
    ".cg-b button:hover,.cg-b a:hover{background:var(--primary,#1a56db);color:#fff}.cg-b .pri{background:var(--primary,#1a56db);color:#fff}.cg-b .wa{background:#128c4a;border-color:#128c4a;color:#fff}.cg-b .done{opacity:.45;pointer-events:none}" +
    ".cg-t{display:inline-flex;gap:4px;padding:4px 2px}.cg-t i{width:6px;height:6px;border-radius:50%;background:#94a3b8;animation:cgb 1s infinite}.cg-t i:nth-child(2){animation-delay:.15s}.cg-t i:nth-child(3){animation-delay:.3s}@keyframes cgb{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}" +
    ".cm .cg-h{font-weight:800;display:block;margin-bottom:3px}.cm .cg-l{margin:6px 0 0 16px;padding:0}.cm .cg-s{display:block;margin-top:6px;font-size:.82rem;opacity:.75}" +
    ".cg-nudge{position:fixed;right:18px;bottom:140px;z-index:54;max-width:230px;background:#fff;color:#14213D;border:1px solid #e2e8f0;border-radius:14px 14px 4px 14px;padding:10px 30px 10px 12px;font:600 .85rem/1.35 Inter,system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.18);cursor:pointer}.cg-nudge button{position:absolute;top:2px;right:4px;border:0;background:none;font-size:1.1rem;color:#94a3b8;cursor:pointer}" +
    "@media(max-width:640px){.cg-nudge{right:12px;bottom:142px}}";

  function typing() { var d = document.createElement("div"); d.className = "cm bot"; d.innerHTML = '<span class="cg-t"><i></i><i></i><i></i></span>'; log.appendChild(d); scroll(); return d; }
  function user(t) { var d = document.createElement("div"); d.className = "cm me"; d.textContent = t; log.appendChild(d); said.push(t); if (said.length > 6) said.shift(); scroll(); }
  function bot(html, btns, cb) {
    busy = true; var t = typing();
    setTimeout(function () {
      var d = document.createElement("div"); d.className = "cm bot"; d.innerHTML = html;
      if (btns && btns.length) {
        var w = document.createElement("div"); w.className = "cg-b";
        btns.forEach(function (b) {
          var el = document.createElement(b.href ? "a" : "button");
          el.textContent = b.t; if (b.cls) el.className = b.cls;
          if (b.href) { el.href = b.href; if (/^https?:/.test(b.href)) { el.target = "_blank"; el.rel = "noopener"; } }
          else { el.type = "button"; el.addEventListener("click", function () { w.classList.add("used"); [].forEach.call(w.querySelectorAll("button"), function (x) { x.classList.add("done"); }); user(b.t); b.go(); }); }
          w.appendChild(el);
        });
        d.appendChild(w);
      }
      t.replaceWith(d); busy = false; scroll(); if (cb) cb();
    }, 450);
  }

  /* ---------- knowledge (only facts already published on the website) ---------- */
  var SV = {
    wedding: { n: "Digital Wedding Card", price: "designs start from &#8377;99", url: "/wedding-cards/", demo: "/wedding-cards/#designs", demoT: "Designs dekhein",
      inc: ["204 designs, apna design chuniye", "Aapke naam, date, venue aur functions card me", "Google Maps venue pin aur WhatsApp RSVP", "Card ka link WhatsApp par bhejna aasan"] },
    website: { n: "Business Website", price: "aapki zarurat ke hisab se quote, pehle free demo", url: "/samples/", demo: "/samples/", demoT: "22 sample websites dekhein",
      inc: ["Aapka naam, logo, products aur rates", "Cart / enquiry / WhatsApp order", "Mobile aur computer dono par sahi", "Aap khud content badal sakein"] },
    hms: { n: "Hospital & Clinic Software (HMS)", price: "from &#8377;25,000", url: "/hospital-software/", demo: "/hospital-software/#live-demo", demoT: "Live demo",
      inc: ["OPD / IPD aur token queue", "Patient records aur bed tracking", "Pharmacy aur lab billing", "Owner ke liye reports"] },
    school: { n: "School & Coaching Panel", price: "from &#8377;10,000", url: "/school-software/", demo: "/school-software/#live-demo", demoT: "Live demo",
      inc: ["Admission aur attendance", "Fee receipts aur pending dues", "Result / report cards", "Parents ko WhatsApp alerts"] },
    pos: { n: "Shop Billing (POS)", price: "from &#8377;8,000", url: "/pos-billing/", demo: "/pos-billing/#live-demo", demoT: "Live demo",
      inc: ["GST / Non-GST billing aur barcode", "Stock aur low-stock alerts", "Customer dues (udhaar)", "Daily sales reports"] },
    erp: { n: "Company ERP & Accounts", price: "from &#8377;30,000", url: "/#demos", demo: "/#demos", demoT: "Live demo",
      inc: ["Inventory, purchase aur sales", "Party ledger aur GST reports", "Staff / HR", "Owner dashboard"] },
    apk: { n: "Custom Android App (APK)", price: "from &#8377;15,000", url: "/android-app/", demo: "/android-app/#live-demo", demoT: "Live demo",
      inc: ["Aapke naam aur logo wala app", "Login aur notifications", "Web panel ke saath live sync", "Install hone wali APK"] },
    custom: { n: "Custom Software", price: "need ke hisab se quote", url: "/#services", demo: "/#demos", demoT: "Demos dekhein",
      inc: ["Admin panel aur user roles", "Customer portal", "Reports aur export", "Aapke workflow ke hisab se"] },
    creatives: { n: "Poster, Reel & Social Media", price: "post &#8377;49, reel &#8377;199, monthly plans from &#8377;499", url: "/#pricing", demo: "/#pricing", demoT: "Plans dekhein",
      inc: ["Single poster / post / reel ya monthly plan", "Captions aur hashtags", "Aapka logo aur brand colours", "Pehle free sample"] }
  };
  function plain(h) { var d = document.createElement("div"); d.innerHTML = h; return d.textContent || ""; }

  /* ---------- flows ---------- */
  function ctx() {
    var p = location.pathname;
    if (/hospital-software/.test(p)) return "hms"; if (/school-software/.test(p)) return "school"; if (/pos-billing/.test(p)) return "pos";
    if (/android-app/.test(p)) return "apk"; if (/wedding-cards/.test(p)) return "wedding"; if (/samples\/demo\//.test(p) || /^\/samples/.test(p)) return "website";
    return "";
  }
  function mainMenu(first) {
    var nm = me().name, c = ctx(), hi = first ? "Namaste" + (nm ? " " + esc(nm) : "") + "! Main Sarfaraz Tech Solutions ka assistant hun. " : "";
    var line = hi + "Main aapko step-by-step guide kar sakta hun, aur zarurat ho to seedhe Sarfaraz ji se WhatsApp ya call par connect kar dunga.";
    var btns = [];
    if (c) btns.push({ t: "Is page ki details: " + SV[c].n, cls: "pri", go: function () { service(c); } });
    btns.push({ t: "Digital wedding card", go: function () { service("wedding"); } },
      { t: "Business website", go: function () { service("website"); } },
      { t: "Software / ERP / POS", go: softMenu },
      { t: "Android app", go: function () { service("apk"); } },
      { t: "Poster, reel, social media", go: function () { service("creatives"); } },
      { t: "Prices jaanne hain", go: prices },
      { t: "Sarfaraz ji se baat karni hai", cls: "wa", go: human });
    bot(line + "<br>Aapko kis cheez me help chahiye?", btns);
  }
  function softMenu() {
    bot("Kaun sa software chahiye?", [
      { t: "Hospital / Clinic", go: function () { service("hms"); } }, { t: "School / Coaching", go: function () { service("school"); } },
      { t: "Shop billing (POS)", go: function () { service("pos"); } }, { t: "Company ERP", go: function () { service("erp"); } },
      { t: "Kuch aur (custom)", go: function () { service("custom"); } }, { t: "Wapas", go: function () { mainMenu(); } }]);
  }
  function prices() {
    bot("<span class=cg-h>Starting prices</span><ul class=cg-l><li>Hospital / Clinic software: from &#8377;25,000</li><li>School / Coaching panel: from &#8377;10,000</li><li>Shop billing (POS): from &#8377;8,000</li><li>Company ERP: from &#8377;30,000</li><li>Android app: from &#8377;15,000</li><li>Digital wedding card: from &#8377;99</li><li>Social post &#8377;49, reel &#8377;199, monthly plans from &#8377;499</li></ul><span class=cg-s>Final price aapki zarurat par depend karta hai. Pehle free demo, uske baad quote.</span>",
      [{ t: "Mere liye quote chahiye", cls: "pri", go: function () { lead("Price quote"); } }, { t: "Wapas", go: function () { mainMenu(); } }]);
  }
  function service(k) {
    var v = SV[k]; S.topic = v.n;
    if (k === "wedding") return wedding();
    bot("<span class=cg-h>" + v.n + "</span>Price: " + v.price + "<ul class=cg-l>" + v.inc.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul><span class=cg-s>Pehle free demo hota hai, uske baad hi aap decide karte hain.</span>",
      [{ t: v.demoT, href: v.demo, cls: "" }, { t: "Mujhe quote chahiye", cls: "pri", go: function () { lead(v.n); } },
       { t: "Poori detail page", href: v.url }, { t: "Kuch aur poochna hai", go: function () { mainMenu(); } }]);
  }
  function wedding() {
    bot("<span class=cg-h>Digital Wedding Card, 4 aasan steps</span><ol class=cg-l><li>Design chuniye (204 designs, from &#8377;99)</li><li>Order form bhariye: dulha-dulhan ke naam, date, venue, functions</li><li>UPI se payment karke &quot;I have paid&quot; dabaiye</li><li>Aapka card link WhatsApp par mil jata hai, ise guests ko forward kijiye</li></ol>",
      [{ t: "Designs dekhein", href: "/wedding-cards/#designs", cls: "pri" }, { t: "Venue ka Maps link kaise lagayein?", go: mapsHelp }, { t: "Payment kaise karein?", go: payHelp },
       { t: "Order me help chahiye", go: function () { lead("Digital Wedding Card"); } }, { t: "Wapas", go: function () { mainMenu(); } }]);
  }
  function mapsHelp() {
    bot("Google Maps me venue kholiye, <b>Share</b> dabaiye, phir <b>Copy link</b>. Wo link order form ya hamein WhatsApp par bhej dijiye, card ka &quot;Open in Maps&quot; button usi location par khulega.",
      [{ t: "Designs dekhein", href: "/wedding-cards/#designs" }, { t: "Wapas", go: wedding }]);
  }
  function payHelp() {
    bot("Order form ke baad UPI payment ka option aata hai (UPI app ya QR). Payment ke baad <b>I have paid</b> dabaiye, hum payment verify karke card ka link WhatsApp par bhej dete hain. UPI ID: 9135041918@upi.",
      [{ t: "Order me help chahiye", go: function () { lead("Digital Wedding Card"); } }, { t: "Wapas", go: wedding }]);
  }

  /* hand-off to a person */
  function summary() {
    var m = me(), t = "Hello Sarfaraz Tech Solutions, " + (m.name ? "main " + m.name + " hun. " : "") + "Mujhe website ke chat se aapse baat karni hai.";
    if (S.topic) t += " Topic: " + S.topic + ".";
    if (said.length) t += " Meri baat: " + said.slice(-3).join(" / ").slice(0, 220);
    return t;
  }
  function human() {
    bot("Bilkul, Sarfaraz ji se seedha baat karne ke 3 tarike hain:", [
      { t: "WhatsApp par message", href: wa(summary()), cls: "wa" }, { t: "Call karein", href: "tel:" + TEL },
      { t: "Mujhe call back chahiye", cls: "pri", go: function () { lead("Call back request"); } }, { t: "Wapas", go: function () { mainMenu(); } }]);
  }

  /* lead capture */
  function lead(svc) {
    S.d = { service: svc, name: me().name || "", phone: me().phone || "", biz: "", note: "" };
    S.topic = svc; nextStep();
  }
  function nextStep() {
    var d = S.d;
    if (!d.name) { S.await = "name"; return bot("Theek hai, " + esc(d.service) + " ke liye main aapki request note karta hun. <b>Aapka naam kya hai?</b>"); }
    if (!d.phone) { S.await = "phone"; return bot("Shukriya " + esc(d.name) + ". <b>Aapka 10-digit mobile / WhatsApp number?</b> (isi par Sarfaraz ji aapse sampark karenge)"); }
    if (d.biz === "") { S.await = "biz"; return bot("<b>Aapke business / shop / school ka naam aur city?</b> (nahi batana ho to <i>skip</i> likhiye)", [{ t: "Skip", go: function () { S.d.biz = "-"; nextStep(); } }]); }
    if (d.note === "") { S.await = "note"; return bot("Koi khaas requirement jo hum pehle se jaan lein? (nahi hai to <i>skip</i>)", [{ t: "Skip", go: function () { S.d.note = "-"; nextStep(); } }]); }
    S.await = null;
    bot("<span class=cg-h>Ek baar check kar lijiye</span>Naam: " + esc(d.name) + "<br>Mobile: " + esc(d.phone) + "<br>Zarurat: " + esc(d.service) + (d.biz !== "-" ? "<br>Business: " + esc(d.biz) : "") + (d.note !== "-" ? "<br>Note: " + esc(d.note) : ""),
      [{ t: "Haan, bhej do", cls: "pri", go: submit }, { t: "Badalna hai", go: function () { var s = d.service; lead(s); S.d.name = ""; S.d.phone = ""; nextStep(); } }]);
  }
  function submit() {
    var d = S.d; store("sts_chat_me", { name: d.name, phone: d.phone });
    var details = "CHAT LEAD | Service: " + d.service + " | Business/City: " + (d.biz || "-") + " | Note: " + (d.note || "-") + " | Page: " + location.pathname;
    var t = typing(); busy = true;
    var body = JSON.stringify({ source: "chat", name: d.name, phone: d.phone, email: "", businessType: (d.biz && d.biz !== "-" ? d.biz : "Chat enquiry").slice(0, 80), service: d.service, details: details, website: "" });
    var wmsg = "Hello Sarfaraz Tech Solutions, main " + d.name + " hun. " + d.service + " ke liye aapse baat karni hai. Mera number " + d.phone + (d.biz && d.biz !== "-" ? ". Business: " + d.biz : "") + ".";
    fetch(API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: body }).then(function (r) { return r.json(); }).then(function (j) {
      t.remove(); busy = false;
      if (j && j.ok) bot("Dhanyavad " + esc(d.name) + "! Aapki request mil gayi" + (j.requestId ? " (Request ID: <b>" + esc(j.requestId) + "</b>)" : "") + ". Sarfaraz ji aapse " + esc(d.phone) + " par WhatsApp ya call se sampark karenge. Aap chahein to abhi WhatsApp par bhi baat shuru kar sakte hain.",
        [{ t: "WhatsApp par baat karein", href: wa(wmsg), cls: "wa" }, { t: "Kuch aur poochna hai", go: function () { mainMenu(); } }]);
      else fail(j && j.error, wmsg);
    }).catch(function () { t.remove(); busy = false; fail("", wmsg); });
  }
  function fail(err, wmsg) {
    bot("Request bhejne me dikkat aayi" + (err ? " (" + esc(err) + ")" : "") + ". Koi baat nahi, neeche WhatsApp button se seedha bhej dijiye, aapki saari details usme likhi hui hain.", [{ t: "WhatsApp par bhejein", href: wa(wmsg), cls: "wa" }, { t: "Dobara try karein", go: submit }]);
  }

  /* ---------- free-text routing ---------- */
  var RX = { human: /\b(human|insaan|insan|person|someone|agent|owner|representative|manager)\b|baat\s*(karni|karna|karo|krna)|kisi se|sarfaraz\s*(ji)?\s*se|talk to|speak to|call\s*(me|back)|callback/i,
    wedding: /wedding|shaadi|shadi|vivah|nikah|walima|mehndi|haldi|sangeet|barat|invitation/i, menu: /^\s*(menu|start|guide|help|madad|options?|shuru|back|wapas|cancel)\s*$/i };
  function handleText(t) {
    if (S.await) {
      if (RX.menu.test(t)) { S.await = null; return mainMenu(); }
      var k = S.await;
      if (k === "name") { var n = t.replace(/[^A-Za-z\u0900-\u097F .'-]/g, "").trim(); if (n.length < 2) return bot("Kripya apna naam likhiye."); S.d.name = n.slice(0, 60); }
      else if (k === "phone") { var p = t.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, ""); if (!/^[6-9]\d{9}$/.test(p)) return bot("Ye number sahi nahi lag raha. Kripya 10-digit mobile number likhiye (jaise 9876543210)."); S.d.phone = p; }
      else if (k === "biz") { S.d.biz = /^skip$/i.test(t) ? "-" : t.slice(0, 80); }
      else if (k === "note") { S.d.note = /^skip$/i.test(t) ? "-" : t.slice(0, 300); }
      return nextStep();
    }
    if (RX.menu.test(t)) return mainMenu();
    if (RX.human.test(t)) return human();
    if (RX.wedding.test(t) && !/price|rate|kitn/i.test(t)) { S.topic = "Digital Wedding Card"; return wedding(); }
    return false;
  }

  function onSubmit(e) {
    if (!e.target || e.target.id !== "chatForm") return;
    var t = (inp.value || "").trim(); if (!t) return;
    var needs = S.await || RX.menu.test(t) || RX.human.test(t) || (RX.wedding.test(t) && !/price|rate|kitn/i.test(t));
    if (!needs) return; /* normal questions go to the existing assistant */
    e.preventDefault(); e.stopPropagation(); inp.value = "";
    if (busy) return;
    user(t); handleText(t);
  }

  function nudge() {
    if (store("sts_nudge_seen") || opened || !fab || fab.style.display === "none") return;
    var c = ctx(), txt = c === "wedding" ? "Card banwane me help chahiye? Main guide kar dunga." : c ? "Is service ke baare me kuch poochna hai?" : "Kuch poochna hai? Main step-by-step guide kar sakta hun.";
    var n = document.createElement("div"); n.className = "cg-nudge"; n.setAttribute("role", "button"); n.innerHTML = esc(txt) + '<button type="button" aria-label="Close">&times;</button>';
    n.addEventListener("click", function (ev) { n.remove(); if (!(ev.target.tagName === "BUTTON")) fab.click(); });
    n.querySelector("button").addEventListener("click", function (ev) { ev.stopPropagation(); n.remove(); });
    document.body.appendChild(n); store("sts_nudge_seen", 1);
    fab.addEventListener("click", function () { n.remove(); }, { once: true });
    setTimeout(function () { if (n.parentNode) n.remove(); }, 14000);
  }

  function init() {
    panel = $("chatPanel"); log = $("chatLog"); inp = $("chatIn"); form = $("chatForm"); fab = $("chatFab");
    if (!panel || !log || !inp || !form) return false;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    var sm = panel.querySelector(".chat-h small"); if (sm) sm.textContent = "Automated assistant \u00b7 Sarfaraz ji se direct baat bhi ho sakti hai";
    document.addEventListener("submit", onSubmit, true);
    new MutationObserver(function () {
      if (panel.classList.contains("open") && !opened) {
        opened = true;
        setTimeout(function () { var first = log.querySelector(".cm.bot"); if (first && log.children.length <= 2) { while (log.firstChild) log.removeChild(log.firstChild); } mainMenu(true); }, 120);
      }
    }).observe(panel, { attributes: true, attributeFilter: ["class"] });
    setTimeout(nudge, 20000);
    window.stsGuide = { menu: function () { mainMenu(); }, human: human, service: service };
    return true;
  }
  var tries = 0; (function w() { if (init() || ++tries > 40) return; setTimeout(w, 250); })();
})();
