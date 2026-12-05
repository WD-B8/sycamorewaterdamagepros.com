(function(){
var b=document.querySelector(".menu-btn"),m=document.getElementById("mnav");
if(!b||!m)return;
b.addEventListener("click",function(){var open=m.hasAttribute("hidden");
if(open){m.removeAttribute("hidden")}else{m.setAttribute("hidden","")}
b.setAttribute("aria-expanded",open?"true":"false");
b.setAttribute("aria-label",open?"Close menu":"Open menu");
document.documentElement.style.overflow=open?"hidden":"";});
window.addEventListener("resize",function(){if(window.innerWidth>900){m.setAttribute("hidden","");b.setAttribute("aria-expanded","false");document.documentElement.style.overflow="";}});
})();
