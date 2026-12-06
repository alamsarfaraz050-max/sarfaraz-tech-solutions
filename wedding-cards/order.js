/* Wedding card order form. Sends to the same Apps Script as every other request (shows in admin panel with a Request ID) and gives a ready WhatsApp message. */
(function(){
var URL_="https://script.google.com/macros/s/AKfycbxpHjJ-aNevHuTMzTej3Q1zlDf2tL6hMUolsrce90AGeq_PtOysxR2CcUokRT9InVk8bA/exec",WA="919135041918",last=0,dlg,ctx={};
var FN=["Haldi","Mehendi","Sangeet","Nikah / Wedding","Walima / Reception","Engagement"];
var css=".wo{padding:0;border:0;max-width:560px;width:calc(100% - 20px);max-height:calc(100dvh - 20px);overflow:auto;border-radius:22px;background:#FFFDF9;color:#1E2421;font-family:Inter,system-ui,sans-serif;box-shadow:0 24px 70px rgba(60,10,20,.5);border:2px solid #d9bd7a}.wo::backdrop{background:rgba(40,8,14,.75)}"+
".wo form{padding:22px}.wo h3{font:700 24px 'Cormorant Garamond',Georgia,serif;color:#0D332B;margin:0 0 2px}.wo .sub{color:#8a6a5a;font-size:14px;margin:0 0 14px}.wo .x{float:right;width:38px;height:38px;border-radius:50%;border:1px solid #d9bd7a;background:#fff;font-size:22px;cursor:pointer;color:#0D332B}"+
".wo label{display:block;font-weight:600;font-size:13px;margin:12px 0 4px}.wo input,.wo select,.wo textarea{width:100%;padding:11px 12px;border:1px solid #dfc9a0;border-radius:11px;font:inherit;font-size:16px;background:#fff;color:#1E2421}.wo .r2{display:grid;grid-template-columns:1fr 1fr;gap:10px}"+
".wo .fn{display:flex;flex-wrap:wrap;gap:8px}.wo .fn label{display:inline-flex;align-items:center;gap:6px;margin:0;font-weight:600;font-size:13px;border:1px solid #dfc9a0;border-radius:99px;padding:7px 12px;background:#fff;cursor:pointer}.wo .fn input{width:auto;padding:0}"+
".wo .sec{font:700 12px Inter;letter-spacing:.12em;text-transform:uppercase;color:#C59B43;margin:18px 0 0;border-top:1px dashed #d9bd7a;padding-top:12px}"+
".wo .go{width:100%;margin-top:16px;padding:14px;border:0;border-radius:99px;background:linear-gradient(#15473C,#0D332B);color:#F7EBD0;font-weight:800;font-size:16px;cursor:pointer}.wo .go:disabled{opacity:.6}.wo .err{color:#b42318;font-size:13px;min-height:1.2em;margin:8px 0 0}"+
".wo .wa{display:block;text-align:center;margin-top:10px;padding:13px;border-radius:99px;background:#128c4a;color:#fff;font-weight:800;text-decoration:none}.wo .hp{position:absolute;left:-9999px}.wo .ok{text-align:center;padding:6px 0}.wo .tick{width:56px;height:56px;border-radius:50%;background:#e6f6ed;color:#0f8a4b;font-size:30px;display:grid;place-items:center;margin:0 auto 10px}.wo .fine{font-size:12px;color:#8a6a5a;text-align:center;margin:10px 0 0}"+
".wo pre{white-space:pre-wrap;text-align:left;background:#fff;border:1px dashed #dfc9a0;border-radius:12px;padding:12px;font:12.5px/1.5 ui-monospace,Menlo,monospace;max-height:160px;overflow:auto}"+
".wo .pvb{width:100%;margin-top:14px;padding:12px;border-radius:99px;border:2px solid #15473C;background:#fff;color:#0D332B;font-weight:800;font-size:15px;cursor:pointer}.wo .pvw{width:230px;margin:14px auto 0;aspect-ratio:390/720;border:6px solid #111;border-radius:24px;overflow:hidden;background:#000;box-shadow:0 12px 28px rgba(0,0,0,.3)}.wo .pvw iframe{width:100%;height:100%;border:0;display:block}"+
".wo .pay{margin-top:14px;border:2px solid #d9bd7a;border-radius:16px;background:#fff;padding:14px;text-align:center}.wo .pay b.t{display:block;font:700 18px 'Cormorant Garamond',Georgia,serif;color:#0D332B;margin-bottom:8px}.wo .pay .upi{display:block;padding:13px;border-radius:99px;background:linear-gradient(#15473C,#0D332B);color:#F7EBD0;font-weight:800;text-decoration:none;margin-bottom:10px}.wo .pay img{width:170px;height:170px;border-radius:10px;border:1px solid #eadcc0}.wo .pay p{margin:6px 0 0;font-size:13px;color:#7a5a4a}.wo .pay .cp{border:1px solid #dfc9a0;background:#FFFDF9;border-radius:99px;padding:4px 10px;font-weight:700;cursor:pointer;color:#0D332B;margin-left:6px}"+
"@media(max-width:560px){.wo{margin:auto 0 0;width:100%;max-width:100%;border-radius:22px 22px 0 0}.wo .r2{grid-template-columns:1fr}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function phoneN(v){var d=String(v||"").replace(/[\s\-()]/g,"");if(d.indexOf("+91")===0)d=d.slice(3);else if(d.indexOf("91")===0&&d.length===12)d=d.slice(2);else if(d.charAt(0)==="0"&&d.length===11)d=d.slice(1);return d}
function waLink(t){return"https://wa.me/"+WA+"?text="+encodeURIComponent(t)}

function parseT(s){var m=String(s||"").match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);if(!m)return"";var h=+m[1],mi=m[2]||"00",ap=(m[3]||"").toLowerCase();if(ap==="pm"&&h<12)h+=12;if(ap==="am"&&h===12)h=0;return h>23?"":String(h).padStart(2,"0")+":"+mi}
function addDays(iso,n){var d=new Date(iso+"T00:00:00");d.setDate(d.getDate()+n);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
async function previewHTML(f){var I=window.WC_ITEMS||[],it=I.filter(function(x){return String(x.n)===f.num})[0]||I.filter(function(x){return x.n===7})[0]||I[0];
 var txt=await (await fetch("t/"+it.f+".html")).text(),m=txt.match(/\/\*D\*\/([\s\S]*?)\/\*D\*\//);if(!m)throw new Error("preview");var D=JSON.parse(m[1]);
 if(f.g)D.A=f.g;if(f.b)D.B=f.b;if(f.par)D.par=f.par;
 if(f.dt){var base=D.iso;D.events=(D.events||[]).map(function(e){var off=Math.round((new Date((e.d||base)+"T00:00:00")-new Date(base+"T00:00:00"))/864e5);e.d=addDays(f.dt,off);return e});D.iso=f.dt}
 if(f.tm){D.time=f.tm;var t=parseT(f.tm);if(t)D.t24=t}
 if(f.v){D.venue=f.v.split(",")[0].trim();D.addr=f.v;D.mapq=f.v}
 return txt.replace(/\/\*D\*\/[\s\S]*?\/\*D\*\//,function(){return"/*D*/"+JSON.stringify(D).replace(/</g,"\\u003c")+"/*D*/"})}
function pj(q){var c=function(v){return v.replace(/^\s*(s\/o|d\/o|son of|daughter of)\s*/i,'').trim()},s=c(q('#woPs').value),d=c(q('#woPd').value),a=[];if(s)a.push('S/O '+s);if(d)a.push('D/O '+d);return{ps:s,pd:d,par:a.join(' \u00b7 ')}}
function readF(){var q=function(i){return dlg.querySelector(i)};return{g:q("#woG").value.trim(),b:q("#woBr").value.trim(),par:pj(q).par,dt:q("#woDt").value,tm:q("#woT").value.trim(),v:q("#woV").value.trim(),num:q("#woD").value}}
async function showPreview(hostId){var h=dlg.querySelector(hostId);h.innerHTML='<p class="sub">Making your preview...</p>';try{var html=await previewHTML(readF());h.innerHTML='<div class="pvw"><iframe title="Your card preview" sandbox="allow-scripts allow-same-origin" srcdoc=""></iframe></div><p class="fine">This is how your card will look with your names (sample watermark removed in the final card). Tap the card to open it.</p>';h.querySelector("iframe").srcdoc=html}catch(e){h.innerHTML='<p class="err">Could not make the preview. You can still place the order.</p>'}}
function build(){if(dlg)return;dlg=document.createElement("dialog");dlg.className="wo";
dlg.innerHTML='<form novalidate><button type="button" class="x" aria-label="Close">&times;</button><h3>Order your wedding card</h3><p class="sub">&#8377;99 &middot; delivered the same day. Fill what you know now; we will confirm the rest on WhatsApp.</p><div id="woB">'+
'<label for="woD">Design</label><select id="woD"></select>'+
'<div class="sec">Couple</div><div class="r2"><div><label for="woG">Groom name *</label><input id="woG" maxlength="40" autocomplete="off"></div><div><label for="woBr">Bride name *</label><input id="woBr" maxlength="40" autocomplete="off"></div></div>'+
'<div class="r2"><div><label for="woPs">Groom is S/O (optional)</label><input id="woPs" maxlength="70" autocomplete="off" placeholder="Mr & Mrs ..."></div><div><label for="woPd">Bride is D/O (optional)</label><input id="woPd" maxlength="70" autocomplete="off" placeholder="Mr & Mrs ..."></div></div>'+
'<div class="sec">Wedding</div><div class="r2"><div><label for="woDt">Main date *</label><input id="woDt" type="date"></div><div><label for="woT">Time</label><input id="woT" maxlength="30" placeholder="7:00 PM onwards"></div></div>'+
'<label for="woV">Venue and city *</label><input id="woV" maxlength="140" placeholder="Venue name, city">'+
'<label for="woMp">Google Maps link (optional)</label><input id="woMp" maxlength="200" placeholder="https://maps.app.goo.gl/...">'+
'<label>Functions to show on the card</label><div class="fn" id="woF"></div><label for="woFd">Function dates / times (optional)</label><textarea id="woFd" rows="2" maxlength="260" placeholder="Haldi 10 Feb 11 AM, Mehendi 10 Feb 4 PM, Sangeet 11 Feb 7 PM"></textarea>'+
'<div class="r2"><div><label for="woL">Card language</label><select id="woL"><option>English</option><option>Hindi</option><option>Hinglish</option><option>Urdu / Arabic blessing</option><option>Punjabi</option><option>Other</option></select></div><div><label for="woDc">Dress code (optional)</label><input id="woDc" maxlength="60"></div></div>'+
'<div class="sec">Your contact</div><div class="r2"><div><label for="woN">Your name *</label><input id="woN" maxlength="60" autocomplete="name"></div><div><label for="woPh">WhatsApp number *</label><input id="woPh" type="tel" inputmode="numeric" maxlength="14" autocomplete="tel" placeholder="10-digit mobile"></div></div>'+
'<label for="woE">Email (optional)</label><input id="woE" type="email" maxlength="120" autocomplete="email"><label for="woNt">Anything else? (optional)</label><textarea id="woNt" rows="2" maxlength="240" placeholder="Photos will be sent on WhatsApp after ordering"></textarea>'+
'<button type="button" class="pvb" id="woPvb">See a preview with my names</button><div id="woPv"></div><div class="hp" aria-hidden="true"><input id="woW" tabindex="-1" autocomplete="off"></div><p class="err" id="woR" role="alert"></p><button class="go" type="submit" id="woGo">Place order &middot; &#8377;99</button>'+
'<p class="fine">One round of changes is free after you see the card, further rounds are ₹49. <a href="/privacy/" target="_blank" rel="noopener">Privacy</a></p></div><div id="woOk" hidden></div></form>';
document.body.appendChild(dlg);
var fnh="";FN.forEach(function(f,i){fnh+='<label><input type="checkbox" value="'+f+'"'+(i<4&&i>=0&&i!==5?"":"")+'> '+f+'</label>'});dlg.querySelector("#woF").innerHTML=fnh;
dlg.querySelector("#woPvb").onclick=function(){showPreview("#woPv")};dlg.querySelector(".x").onclick=function(){dlg.close()};dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});dlg.querySelector("form").addEventListener("submit",send)}
function fmtDate(v){if(!v)return"";var m=v.split("-");var mo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return(+m[2])+" "+mo[+m[1]-1]+" "+m[0]}
function open(o){build();ctx=o||{};var q=function(i){return dlg.querySelector(i)};var sel=q("#woD"),I=window.WC_ITEMS||[];
sel.innerHTML='<option value="">Not decided yet (suggest me)</option>'+I.map(function(x){return'<option value="'+x.n+'">#'+String(x.n).padStart(2,"0")+" · "+esc(x.name)+" ("+esc(x.cat)+")</option>"}).join("");
if(ctx.num)sel.value=String(ctx.num);if(ctx.g)q("#woG").value=ctx.g;if(ctx.b)q("#woBr").value=ctx.b;if(ctx.dt)q("#woDt").value=ctx.dt;if(ctx.v)q("#woV").value=ctx.v;q("#woR").textContent="";q("#woB").hidden=false;q("#woOk").hidden=true;
if(dlg.showModal){if(!dlg.open)dlg.showModal()}else dlg.setAttribute("open","");
try{(window.dataLayer=window.dataLayer||[]).push({event:"request_open",source:"wedding_order"})}catch(e){}
setTimeout(function(){q("#woG").focus()},60)}
async function send(e){e.preventDefault();var q=function(i){return dlg.querySelector(i)},err=q("#woR"),btn=q("#woGo"),I=window.WC_ITEMS||[];
var f={g:q("#woG").value.trim(),b:q("#woBr").value.trim(),par:pj(q).par,ps:pj(q).ps,pd:pj(q).pd,dt:q("#woDt").value,tm:q("#woT").value.trim(),v:q("#woV").value.trim(),mp:q("#woMp").value.trim(),fd:q("#woFd").value.trim(),lang:q("#woL").value,dc:q("#woDc").value.trim(),n:q("#woN").value.trim(),ph:phoneN(q("#woPh").value),em:q("#woE").value.trim(),nt:q("#woNt").value.trim(),web:q("#woW").value,num:q("#woD").value};
var fns=[].slice.call(dlg.querySelectorAll("#woF input:checked")).map(function(x){return x.value});
if(f.g.length<2||f.b.length<2){err.textContent="Please enter both the groom and bride names.";q("#woG").focus();return}
if(!f.dt){err.textContent="Please select the main wedding date.";q("#woDt").focus();return}
if(f.v.length<3){err.textContent="Please enter the venue and city.";q("#woV").focus();return}
if(f.n.length<2){err.textContent="Please enter your name.";q("#woN").focus();return}
if(!/^[6-9]\d{9}$/.test(f.ph)){err.textContent="Please enter a valid 10-digit WhatsApp number.";q("#woPh").focus();return}
if(f.em&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.em)){err.textContent="That email does not look right. Leave it empty if you prefer.";q("#woE").focus();return}
if(f.web){dlg.close();return}
if(Date.now()-last<30000){err.textContent="Please wait a few seconds before sending again.";return}
err.textContent="";var item=I.filter(function(x){return String(x.n)===f.num})[0];var dn=item?("#"+String(item.n).padStart(2,"0")+" "+item.name):"Not decided";
var L=["Design: "+dn,"Groom: "+f.g,"Bride: "+f.b];if(f.ps)L.push("Groom parents: S/O "+f.ps);if(f.pd)L.push("Bride parents: D/O "+f.pd);L.push("Date: "+f.dt+" ("+fmtDate(f.dt)+")");if(f.tm)L.push("Time: "+f.tm);L.push("Venue: "+f.v);if(f.mp)L.push("Map: "+f.mp);if(fns.length)L.push("Functions: "+fns.join(", "));if(f.fd)L.push("Function dates: "+f.fd);L.push("Language: "+f.lang);if(f.dc)L.push("Dress: "+f.dc);if(f.nt)L.push("Note: "+f.nt);L.push("Client: "+f.n+" / "+f.ph);
var text=L.join("\n"),one=L.join(" | ");
var data={name:f.n,phone:f.ph,email:f.em||"noemail@sarfaraztechsolutions.in",businessType:"Other / Custom Business",service:"Digital Wedding Card (Rs 99)",details:("WEDDING ORDER | "+one+" | Sent from /wedding-cards/").slice(0,990),website:f.web};
btn.disabled=true;btn.textContent="Sending...";var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},25000);
try{var res=await fetch(URL_,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(data),signal:ctl.signal});var out=await res.json();if(!out||!out.ok)throw new Error((out&&out.error)||"Server error");last=Date.now();
try{(window.dataLayer=window.dataLayer||[]).push({event:"generate_lead",service:"Digital Wedding Card",source:"wedding_order"})}catch(e2){}
var rid=out.requestId||"-";var wt="Hello Sarfaraz Tech Solutions, I placed a wedding card order (Request ID: "+rid+").\n"+text;
q("#woB").hidden=true;var ok=q("#woOk");ok.hidden=false;
ok.innerHTML='<div class="ok"><div class="tick">&#10003;</div><h3>Order received, '+esc(f.n)+'!</h3><p>Your Request ID: <b>'+esc(rid)+'</b></p><p class="sub">We will WhatsApp you shortly. To speed things up, send your photos and this summary on WhatsApp now.</p><div class="pay-slot"><div class="pay"><b class="t">Pay &#8377;99 by UPI</b><a class="upi" href="upi://pay?pa=9135041918@upi&pn=Sarfaraz%20Tech%20Solutions&am=99&cu=INR&tn='+encodeURIComponent("Wedding card "+rid)+'">Pay with any UPI app</a><img src="pay-qr.png" width="170" height="170" alt="UPI QR code for Sarfaraz Tech Solutions"><p>UPI ID: <b>9135041918@upi</b><button type="button" class="cp" id="woCp">Copy</button></p><p>After paying, send the payment screenshot on WhatsApp so we can start.</p></div></div><div id="woPv2"></div><pre>'+esc(text)+'</pre><a class="wa" target="_blank" rel="noopener" href="'+waLink(wt)+'">Send details &amp; photos on WhatsApp</a><p class="fine"></div>';var cp=ok.querySelector("#woCp");if(cp)cp.onclick=function(){try{navigator.clipboard.writeText("9135041918@upi");cp.textContent="Copied"}catch(e){cp.textContent="9135041918@upi"}};showPreview("#woPv2")}
catch(ex){err.innerHTML=esc(ex&&ex.name==="AbortError"?"The request timed out.":(ex&&ex.message)||"Something went wrong.")+' Please try again, or <a href="'+waLink("Hello Sarfaraz Tech Solutions, I want a wedding card.\n"+text)+'" target="_blank" rel="noopener">send these details on WhatsApp</a>.'}
finally{clearTimeout(tm);btn.disabled=false;btn.textContent="Place order · ₹99"}}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest('[data-req][data-service="Digital Wedding Card"],[data-wo]');if(!t)return;e.preventDefault();e.stopImmediatePropagation();var n=t.getAttribute("data-num");open({num:n?+n:0})},true);
window.WCOrder={open:open,preview:previewHTML};
})();
