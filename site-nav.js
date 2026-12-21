/* Sarfaraz Tech Solutions - shared menu + explore links for service pages, samples, demos, wedding cards */
(function () {
  if (window.__stsNav) return; window.__stsNav = 1;
  var L = [
    ["Home", "/", ""],
    ["Digital Wedding Cards", "/wedding-cards/", "wc"],
    ["Website Samples", "/samples/", ""],
    ["ERP & Software Live Demos", "/#demos", ""],
    ["Hospital & Clinic HMS", "/hospital-software/", ""],
    ["School & Coaching Panel", "/school-software/", ""],
    ["Retail & Mall POS", "/pos-billing/", ""],
    ["Custom Android Apps", "/android-app/", ""],
    ["Pricing", "/#pricing", ""]
  ];
  var path = location.pathname.replace(/index\.html$/, "");
  function cur(h) { return h.charAt(0) === "/" && h.indexOf("#") < 0 && h !== "/" && path.indexOf(h) === 0; }
  function lum(el) {
    var c = getComputedStyle(el).backgroundColor, m = c.match(/[\d.]+/g) || [255, 255, 255];
    if (m.length > 3 && +m[3] === 0) return 1;
    return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255;
  }
  var css = ".stsn-b{flex:none;width:38px;height:38px;border-radius:10px;border:1.5px solid currentColor;background:transparent;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;margin:0 8px 0 0;opacity:.9;-webkit-tap-highlight-color:transparent}" +
    ".stsn{position:fixed;inset:0;z-index:2147483000;display:none;font-family:Inter,system-ui,-apple-system,Segoe UI,sans-serif}.stsn.o{display:block}" +
    ".stsn-bg{position:absolute;inset:0;background:rgba(8,18,45,.55)}" +
    ".stsn-p{position:absolute;top:0;left:0;bottom:0;width:min(80vw,310px);background:#fff;color:#14213D;display:flex;flex-direction:column;overflow-y:auto;box-shadow:12px 0 40px rgba(0,0,0,.25);animation:stsin .2s ease-out}@keyframes stsin{from{transform:translateX(-100%)}to{transform:none}}" +
    ".stsn-h{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #e8ecf4;font-weight:800;font-size:.8rem;letter-spacing:.3px}" +
    ".stsn-x{width:34px;height:34px;border:1.5px solid #dfe5f0;background:#fff;border-radius:9px;font-size:1.2rem;line-height:1;cursor:pointer;color:#14213D}" +
    ".stsn a.i{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;font-size:.92rem;font-weight:600;color:#14213D;text-decoration:none;border-bottom:1px solid #f0f3f9}" +
    ".stsn a.i:after{content:'\\203A';color:#9aa7c2;font-size:1.2rem}.stsn a.i.cur{background:#eef3ff;color:#1a56db}" +
    ".stsn a.i.wc{background:linear-gradient(120deg,#7a1424,#a3243a);color:#ffecc0;margin:10px 12px 4px;border-radius:11px;border:0}.stsn a.i.wc:after{color:#ffecc0}" +
    ".stsn-f{padding:14px;display:grid;gap:8px;margin-top:auto}.stsn-f a{display:block;text-align:center;padding:11px;border-radius:10px;font-weight:700;font-size:.9rem;text-decoration:none}" +
    ".stsn-f .q{background:#1a56db;color:#fff}.stsn-f .w{background:#128c4a;color:#fff}" +
    ".sts-ex{padding:16px 0 4px;font-family:Inter,system-ui,sans-serif;text-align:left}.sts-ex b{display:block;font-size:.72rem;letter-spacing:1.2px;text-transform:uppercase;opacity:.7;margin-bottom:8px}" +
    ".sts-ex div{display:flex;flex-wrap:wrap;gap:7px}.sts-ex a{display:inline-block;padding:7px 12px;border:1px solid currentColor;border-radius:99px;font-size:.8rem;font-weight:600;text-decoration:none!important;color:inherit!important;opacity:.9}.sts-ex a.wc{background:#a3243a;border-color:#a3243a;color:#ffecc0!important;opacity:1}" +
    ".stsn-b{display:none}.sts-ex{margin-bottom:18px;padding-bottom:18px;border-bottom:1px solid rgba(128,128,128,.28)}" +
    "@media(max-width:900px){.stsn-b{display:inline-flex}}" +
    "body .chat-fab{width:52px!important;height:52px!important;min-width:0!important;padding:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;font-size:0!important;gap:0!important;right:16px!important;left:auto!important;bottom:84px!important;border-radius:50%!important}body .chat-fab svg{width:24px!important;height:24px!important;margin:0!important}body a.waf{left:auto!important;right:16px!important;bottom:20px!important;width:52px!important;height:52px!important;min-width:0!important;padding:0!important;font-size:0!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;border-radius:50%!important}body a.waf:before{content:'\\1F4AC';font-size:24px;line-height:1}@media(max-width:640px){body .chat-fab{width:48px!important;height:48px!important;right:12px!important}header > div > div > a[data-req]{display:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var dr = document.createElement("div"); dr.className = "stsn"; dr.setAttribute("aria-hidden", "true");
  var items = L.map(function (x) { return '<a class="i ' + x[2] + (cur(x[1]) ? " cur" : "") + '" href="' + x[1] + '">' + x[0].replace("&", "&amp;") + "</a>"; }).join("");
  dr.innerHTML = '<div class="stsn-bg" data-c></div><div class="stsn-p" role="dialog" aria-modal="true" aria-label="Menu"><div class="stsn-h"><span>SARFARAZ TECH SOLUTIONS</span><button type="button" class="stsn-x" data-c aria-label="Close menu">&times;</button></div>' + items +
    '<div class="stsn-f"><a class="q" href="/#inquiry">Get Free Quote</a><a class="w" href="https://wa.me/919135041918?text=' + encodeURIComponent("Hello Sarfaraz Tech Solutions, I would like to know more.") + '">WhatsApp Chat</a></div></div>';
  function open(o) { dr.classList.toggle("o", o); dr.setAttribute("aria-hidden", o ? "false" : "true"); document.documentElement.style.overflow = o ? "hidden" : ""; }
  dr.addEventListener("click", function (e) { var t = e.target; if (t.closest && (t.closest("[data-c]") || t.closest("a"))) open(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });

  function ready() {
    var mm = document.querySelector("#mobileMenu nav");
    if (mm) {
      var cls = "m-link py-3 px-3 rounded-xl hover:bg-slate-100", h = '<div style="margin:10px 4px 4px;padding-top:10px;border-top:1px solid #e2e8f0;font-size:.7rem;letter-spacing:1.2px;font-weight:800;color:#94a3b8">OUR OTHER SOLUTIONS</div>';
      L.forEach(function (x) { if (x[1] === "/" || x[1] === "/#pricing" || cur(x[1])) return; h += x[2] === "wc" ? '<a href="' + x[1] + '" style="display:block;margin:6px 0;padding:12px;border-radius:12px;background:linear-gradient(120deg,#7a1424,#a3243a);color:#ffecc0">' + x[0] + "</a>" : '<a href="' + x[1] + '" class="' + cls + '">' + x[0].replace("&", "&amp;") + "</a>"; });
      mm.insertAdjacentHTML("beforeend", h);
    } else { document.body.appendChild(dr); }
    var demo = !!document.querySelector(".stsdb"); var tgt = (mm || demo) ? null : document.querySelector(".stsdb") || document.querySelector("header .hd") || document.querySelector("header nav.top") || document.querySelector(".nav-in") || document.querySelector("header > div") || document.querySelector("header");
    var b = document.createElement("button"); b.type = "button"; b.className = "stsn-b"; b.setAttribute("aria-label", "Open menu");
    b.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    b.addEventListener("click", function () { open(true); });
    if (tgt) {
      var bgEl = tgt.closest("header") || tgt;
      var ref = tgt.querySelector("a,span,div") || tgt; b.style.color = getComputedStyle(ref).color || "#14213D";
      tgt.insertBefore(b, tgt.firstChild);
    } else if (!mm && !demo) {
      b.style.cssText += ";position:fixed;top:10px;left:10px;z-index:2147482000;background:#fff;color:#14213D";
      document.body.appendChild(b);
    }
    var f = document.querySelector("footer");
    if (f && !f.querySelector(".sts-ex")) {
      var ex = document.createElement("div"); ex.className = "sts-ex";
      var wcl = L.filter(function (x) { return x[1] !== "/"; }).map(function (x) { return '<a class="' + x[2] + '" href="' + x[1] + '">' + x[0].replace("&", "&amp;") + "</a>"; }).join("");
      ex.innerHTML = "<b>Explore Sarfaraz Tech Solutions</b><div>" + '<a href="/">Home</a>' + wcl + "</div>";
      var host = f.querySelector(".container,.footer-in,.in"); if (host) { host.insertBefore(ex, host.firstChild); } else { ex.style.cssText += ";max-width:80rem;margin:0 auto;padding:16px 16px 0"; f.insertBefore(ex, f.firstChild); }
    }
    if (f) { var fp = parseFloat(getComputedStyle(f).paddingBottom) || 0; if (fp < 96) f.style.paddingBottom = "96px"; }
    if (window.matchMedia("(max-width:640px)").matches) {
      var pb = parseFloat(getComputedStyle(document.body).paddingBottom) || 0; if (pb < 84) document.body.style.paddingBottom = "84px";
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready); else ready();
})();
