(function(){var U="https://script.google.com/macros/s/AKfycbxpHjJ-aNevHuTMzTej3Q1zlDf2tL6hMUolsrce90AGeq_PtOysxR2CcUokRT9InVk8bA/exec",K="sts_designs_v1",C={hidden:[],over:{},extra:[],pin:[]};
try{var c=JSON.parse(localStorage.getItem(K));if(c&&c.hidden)C=c}catch(e){}
window.STSDesigns=function(){return C};
function apply(){var I=window.WC_ITEMS;if(!I)return;C.hidden=(C.hidden||[]).map(Number);
I.forEach(function(x){x.hid=C.hidden.indexOf(+x.n)>-1;var o=(C.over||{})[x.n];if(o){if(o.t&&o.t.length)x.t=o.t;if(o.name)x.name=o.name}});
(C.extra||[]).forEach(function(e){var h=C.hidden.indexOf(+e.n)>-1,ex=I.filter(function(x){return +x.n===+e.n})[0];if(ex){ex.hid=h;return}I.push({n:+e.n,name:e.name,cat:e.cat||"New Designs",f:e.f,k:e.k||"hindu",t:e.t||[],extra:1,hid:h})});
try{var g=document.getElementById("grid");if(g&&C.pin&&C.pin.length){var P=C.pin.map(Number),T={};[].forEach.call(g.children,function(t){var x=I[+t.dataset.i];if(x)T[x.n]=t});for(var k=P.length-1;k>=0;k--){if(T[P[k]])g.insertBefore(T[P[k]],g.firstChild)}}}catch(e){}
try{window.dispatchEvent(new Event("sts-designs"))}catch(e){}}
window.STSDesignsApply=apply;apply();
try{fetch(U+"?a=designs",{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.designs){C=j.designs;try{localStorage.setItem(K,JSON.stringify(C))}catch(e){}apply()}}).catch(function(){})}catch(e){}})();
