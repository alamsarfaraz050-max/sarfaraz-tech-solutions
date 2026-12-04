/* Shared "Request this" form for sample, demo and service pages. Posts to the same Apps Script as the main site. */
(function () {
  var URL_ = "https://script.google.com/macros/s/AKfycbxpHjJ-aNevHuTMzTej3Q1zlDf2tL6hMUolsrce90AGeq_PtOysxR2CcUokRT9InVk8bA/exec";
  var WA = "919135041918", COOL = 30000, last = 0;
  var BD = ["Fashion & Garments","Sweets & Mithai","Hotels & Restaurants","Jewellery","Salon & Beauty","Gym & Fitness","Coaching Institute","Grocery Store","Medical Store","Cosmetics","Electricals","Mobile Phones","Furniture","Bakery & Cafe","Real Estate","Restaurant","Hospital / Clinic","Company / Office / Factory","Other / Custom Business"];
  var css = ".stsq{padding:0;border:0;max-width:480px;width:calc(100% - 24px);max-height:calc(100vh - 24px);overflow:auto;border-radius:18px;box-shadow:0 24px 60px rgba(11,31,74,.4);font-family:Inter,system-ui,sans-serif;color:#0f1f3d}.stsq::backdrop{background:rgba(11,31,74,.6)}" +
    ".stsq form{padding:20px}.stsq h3{margin:0 0 4px;font-size:1.2rem;color:#0b1f4a}.stsq .sub{margin:0 0 14px;color:#52617d;font-size:.9rem}.stsq .x{float:right;width:34px;height:34px;border-radius:50%;border:1px solid #dde5f1;background:#fff;font-size:1.3rem;cursor:pointer;color:#52617d}" +
    ".stsq label{display:block;font-weight:600;font-size:.86rem;margin:10px 0 4px}.stsq input,.stsq select,.stsq textarea{width:100%;padding:11px 12px;border:1px solid #c9d4e6;border-radius:10px;font:inherit;font-size:16px;background:#fff;color:#0f1f3d}" +
    ".stsq .go{width:100%;margin-top:14px;padding:13px;border:0;border-radius:10px;background:#1456d6;color:#fff;font-weight:700;font-size:1rem;cursor:pointer}.stsq .go:disabled{opacity:.6}.stsq .err{color:#b42318;font-size:.88rem;min-height:1.2em;margin:8px 0 0}" +
    ".stsq .wa{display:block;text-align:center;margin-top:10px;padding:12px;border-radius:10px;background:#128c4a;color:#fff;font-weight:700;text-decoration:none}.stsq .hp{position:absolute;left:-9999px}.stsq .ok{text-align:center;padding:10px 0}.stsq .tick{width:54px;height:54px;border-radius:50%;background:#e6f6ed;color:#0f8a4b;font-size:30px;display:grid;place-items:center;margin:0 auto 10px}.stsq .fine{font-size:.8rem;color:#52617d;margin:10px 0 0;text-align:center}" +
    "@media(max-width:560px){.stsq{margin:auto 0 0;width:100%;max-width:100%;border-radius:18px 18px 0 0}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var dlg, ctx = {};
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function phoneN(v) { var d = String(v || "").replace(/[\s\-()]/g, ""); if (d.indexOf("+91") === 0) d = d.slice(3); else if (d.indexOf("91") === 0 && d.length === 12) d = d.slice(2); else if (d.charAt(0) === "0" && d.length === 11) d = d.slice(1); return d; }
  function waLink(t) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t); }
  function build() {
    if (dlg) return;
    dlg = document.createElement("dialog"); dlg.className = "stsq"; dlg.setAttribute("aria-labelledby", "stsqT");
    dlg.innerHTML = '<form novalidate><button type="button" class="x" aria-label="Close">&times;</button><h3 id="stsqT">Request this</h3><p class="sub" id="stsqS"></p><div id="stsqB">' +
      '<label for="stsqN">Your name *</label><input id="stsqN" maxlength="80" autocomplete="name">' +
      '<label for="stsqP">Mobile / WhatsApp number *</label><input id="stsqP" type="tel" inputmode="numeric" maxlength="14" placeholder="10-digit mobile number" autocomplete="tel">' +
      '<label for="stsqE">Email *</label><input id="stsqE" type="email" maxlength="120" autocomplete="email">' +
      '<label for="stsqY">Your business type *</label><select id="stsqY"></select>' +
      '<label for="stsqM">Anything else? (optional)</label><textarea id="stsqM" rows="2" maxlength="300"></textarea>' +
      '<div class="hp" aria-hidden="true"><input id="stsqW" tabindex="-1" autocomplete="off"></div>' +
      '<p class="err" id="stsqR" role="alert"></p><button class="go" type="submit" id="stsqG">Send Request</button>' +
      '<p style="margin:10px 0 0;font-size:12px;color:#6b7893;text-align:center">Your details are used only to contact you. <a href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a></p>' +
      '<a class="wa" id="stsqA" target="_blank" rel="noopener">Or send directly on WhatsApp</a><p class="fine">We will call or WhatsApp you shortly. A free sample is made before you start.</p></div><div id="stsqD" hidden></div></form>';
    document.body.appendChild(dlg);
    dlg.querySelector(".x").onclick = function () { dlg.close(); };
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.querySelector("form").addEventListener("submit", send);
  }
  function open(o) {
    build(); ctx = o || {};
    var sel = dlg.querySelector("#stsqY"), want = ctx.biz || "";
    var list = BD.slice(); if (want && list.indexOf(want) < 0) list.splice(list.length - 1, 0, want);
    sel.innerHTML = '<option value="">Select your business type</option>' + list.map(function (b) { return '<option value="' + esc(b) + '"' + (b === want ? " selected" : "") + ">" + esc(b) + "</option>"; }).join("");
    dlg.querySelector("#stsqT").textContent = ctx.title || "Request this for your business";
    dlg.querySelector("#stsqS").textContent = ctx.sub || (ctx.service ? "Service: " + ctx.service : "Share your details and we will get back to you.");
    dlg.querySelector("#stsqM").value = ""; dlg.querySelector("#stsqR").textContent = "";
    dlg.querySelector("#stsqB").hidden = false; dlg.querySelector("#stsqD").hidden = true;
    dlg.querySelector("#stsqA").href = waLink(ctx.wa || ("Hello Sarfaraz Tech Solutions, I would like to know more about " + (ctx.service || "your software/app services") + "." + (ctx.biz ? " Business: " + ctx.biz : "")));
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute("open", "");
    try { (window.dataLayer = window.dataLayer || []).push({ event: "request_open", source: location.pathname }); } catch (e) {}
    setTimeout(function () { dlg.querySelector("#stsqN").focus(); }, 60);
  }
  async function send(e) {
    e.preventDefault();
    var q = function (id) { return dlg.querySelector(id); }, err = q("#stsqR"), btn = q("#stsqG");
    var d = { name: q("#stsqN").value.trim(), phone: phoneN(q("#stsqP").value), email: q("#stsqE").value.trim(), biz: q("#stsqY").value, note: q("#stsqM").value.trim(), web: q("#stsqW").value };
    if (d.name.length < 2) { err.textContent = "Please enter your name."; q("#stsqN").focus(); return; }
    if (!/^[6-9]\d{9}$/.test(d.phone)) { err.textContent = "Please enter a valid 10-digit mobile number."; q("#stsqP").focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) { err.textContent = "Please enter a valid email address."; q("#stsqE").focus(); return; }
    if (!d.biz) { err.textContent = "Please select your business type."; q("#stsqY").focus(); return; }
    if (d.web) { dlg.close(); return; }
    if (Date.now() - last < COOL) { err.textContent = "Please wait a few seconds before sending again."; return; }
    err.textContent = "";
    var service = ctx.service || "Custom Software / Web Portal";
    var inList = BD.indexOf(d.biz) >= 0;
    var details = "Service: " + service + " | Business: " + d.biz + (ctx.note ? " | " + ctx.note : "") + (d.note ? " | Note: " + d.note : "") + " | Sent from " + (ctx.src || location.pathname + location.search);
    var data = { name: d.name, phone: d.phone, email: d.email, businessType: inList ? d.biz : "Other / Custom Business", service: service, details: details.slice(0, 990), website: d.web };
    var waText = "Hello Sarfaraz Tech Solutions,\nI want: " + service + "\nName: " + d.name + "\nBusiness: " + d.biz + "\nPhone: " + d.phone;
    btn.disabled = true; btn.textContent = "Sending...";
    var ctl = new AbortController(), tm = setTimeout(function () { ctl.abort(); }, 25000);
    try {
      var res = await fetch(URL_, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data), signal: ctl.signal });
      var out = await res.json();
      if (!out || !out.ok) throw new Error((out && out.error) || "Server error");
      last = Date.now();
      try { (window.dataLayer = window.dataLayer || []).push({ event: "generate_lead", service: service, source: "samples_request" }); } catch (e2) {}
      q("#stsqB").hidden = true; var done = q("#stsqD"); done.hidden = false; q("#stsqT").textContent = "Request received";
      done.innerHTML = '<div class="ok"><div class="tick">&#10003;</div><h3>Thank you, ' + esc(d.name) + '!</h3><p>Your Request ID: <b>' + esc(out.requestId || "-") + '</b></p><p class="sub">We will call or WhatsApp you shortly.</p><a class="wa" target="_blank" rel="noopener" href="' + waLink(waText + "\nRequest ID: " + (out.requestId || "")) + '">Also message us on WhatsApp</a></div>';
    } catch (ex) {
      err.innerHTML = esc(ex && ex.name === "AbortError" ? "The request timed out." : (ex && ex.message) || "Something went wrong.") + ' Please try again or use the WhatsApp button below.';
    } finally { clearTimeout(tm); btn.disabled = false; btn.textContent = "Send Request"; }
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-req]"); if (!t) return;
    e.preventDefault();
    open({ service: t.getAttribute("data-service") || "", biz: t.getAttribute("data-biz") || "", note: t.getAttribute("data-note") || "", title: t.getAttribute("data-title") || "", wa: t.getAttribute("data-wa") || "" });
  });
  window.STSReq = { open: open };
})();
