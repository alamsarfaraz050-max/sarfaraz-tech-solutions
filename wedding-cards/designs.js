(function(){var U="https://script.google.com/macros/s/AKfycbxpHjJ-aNevHuTMzTej3Q1zlDf2tL6hMUolsrce90AGeq_PtOysxR2CcUokRT9InVk8bA/exec",K="sts_designs_v1",C={hidden:[],over:{},extra:[],pin:[]};
try{var c=JSON.parse(localStorage.getItem(K));if(c&&c.hidden)C=c}catch(e){}
window.STSDesigns=function(){return C};
function apply(){var I=window.WC_ITEMS;if(!I)return;C.hidden=(C.hidden||[]).map(Number);
I.forEach(function(x){x.hid=C.hidden.indexOf(+x.n)>-1;var o=(C.over||{})[x.n];if(o){if(o.t&&o.t.length)x.t=o.t;if(o.name)x.name=o.name}});
(C.extra||[]).forEach(function(e){var h=C.hidden.indexOf(+e.n)>-1,ex=I.filter(function(x){return +x.n===+e.n})[0];if(ex){ex.hid=h;return}I.push({n:+e.n,name:e.name,cat:e.cat||"New Designs",f:e.f,k:e.k||"hindu",t:e.t||[],extra:1,hid:h,th:e.th,pm:e.pm})});
function po(){try{var g=document.getElementById("grid"),I=window.WC_ITEMS;if(g&&I&&C.pin&&C.pin.length){var P=C.pin.map(Number),T={};[].forEach.call(g.children,function(t){var x=I[+t.dataset.i];if(x)T[x.n]=t});for(var k=P.length-1;k>=0;k--){if(T[P[k]])g.insertBefore(T[P[k]],g.firstChild)}}}catch(e){}}window.STSPinOrder=po;po();
try{window.dispatchEvent(new Event("sts-designs"))}catch(e){}}
window.STSDesignsApply=apply;apply();
document.addEventListener("click",function(ev){try{var t=ev.target.closest&&ev.target.closest(".tc");if(!t||!window.WC_ITEMS)return;var x=window.WC_ITEMS[+t.dataset.i];if(!x)return;var k="sts_v_"+x.n;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1");var b=JSON.stringify({type:"view",n:x.n});if(navigator.sendBeacon)navigator.sendBeacon(U,new Blob([b],{type:"text/plain;charset=utf-8"}));else fetch(U,{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"}})}catch(e){}},true);
try{fetch(U+"?a=designs",{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.designs){C=j.designs;try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}apply()}}).catch(function(){})}catch(e){}})();
