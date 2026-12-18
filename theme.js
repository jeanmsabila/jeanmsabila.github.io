(function(){var r=document.documentElement,t=null;try{t=localStorage.getItem("theme")}catch(e){}
if(!t&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches)t="dark";if(t==="dark")r.setAttribute("data-theme","dark");
window.toggleTheme=function(){var d=r.getAttribute("data-theme")==="dark";if(d)r.removeAttribute("data-theme");else r.setAttribute("data-theme","dark");try{localStorage.setItem("theme",d?"light":"dark")}catch(e){}}})();
