(function(){var U="https://script.google.com/macros/s/AKfycbxpHjJ-aNevHuTMzTej3Q1zlDf2tL6hMUolsrce90AGeq_PtOysxR2CcUokRT9InVk8bA/exec",K="sts_prices_v1",P={base:99,lux:149,lux_from:86,mrp_base:199,mrp_lux:249,over:{}};
try{var c=JSON.parse(localStorage.getItem(K));if(c&&c.base&&c.lux)P=c}catch(e){}
window.STSPrice=function(n){n=+n||0;var o=P.over&&P.over[String(n)];if(o)return +o;return n>=P.lux_from?P.lux:P.base};
window.STSPrices=function(){return P};
window.STSMrp=function(n){n=+n||0;var pr=STSPrice(n),m=n>=P.lux_from?P.mrp_lux:P.mrp_base;return m&&+m>pr?+m:0};
window.STSFmt=function(n){var m=STSMrp(n);return"\u20B9"+STSPrice(n)+(m?' <s class="mrp">\u20B9'+m+"</s>":"")};
function apply(){try{document.querySelectorAll("[data-pr]").forEach(function(e){var lx=e.getAttribute("data-pr")==="lux",m=lx?P.mrp_lux:P.mrp_base,pr=lx?P.lux:P.base;e.innerHTML="\u20B9"+pr+(m&&+m>pr?' <s class="mrp">\u20B9'+m+"</s>":"")});document.querySelectorAll("[data-pn]").forEach(function(e){e.innerHTML=STSFmt(e.getAttribute("data-pn"))});window.dispatchEvent(new Event("sts-prices"))}catch(e){}}
window.STSPricesApply=apply;
try{fetch(U+"?a=prices",{cache:"no-store"}).then(function(r){return r.json()}).then(function(j){if(j&&j.ok&&j.prices&&j.prices.base){P=j.prices;try{localStorage.setItem(K,JSON.stringify(P))}catch(e){}}apply()}).catch(function(){})}catch(e){}
if(document.readyState!=="loading")apply();else document.addEventListener("DOMContentLoaded",apply)})();
