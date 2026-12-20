(function(){
  "use strict";
  function enhance(){
    var root=document.getElementById("root");
    if(!root||!root.firstElementChild)return;
    if(!document.getElementById("portfolio-progress")){
      var bar=document.createElement("div");bar.id="portfolio-progress";bar.setAttribute("aria-hidden","true");document.body.appendChild(bar);
      var update=function(){var max=document.documentElement.scrollHeight-window.innerHeight;bar.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+"%";};
      window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);update();
    }
    var logo=document.querySelector("nav img");
    if(logo&&logo.getAttribute("src")!=="/atharva-mark.svg?v=1"){logo.setAttribute("src","/atharva-mark.svg?v=1");logo.alt="Atharva Garud monogram";}
    var hero=document.getElementById("hero");
    if(hero&&!hero.querySelector("#portfolio-signature")){
      var heading=hero.querySelector("h1");
      if(heading){var signature=document.createElement("div");signature.id="portfolio-signature";signature.textContent="Quality engineering · Payments · AI";heading.parentNode.insertBefore(signature,heading);}
    }
    document.querySelectorAll("#projects a[target='_blank']").forEach(function(link){link.setAttribute("rel","noopener noreferrer");});
    document.querySelectorAll("nav a, #hero a, #projects a").forEach(function(link){if(!link.getAttribute("aria-label")&&!link.textContent.trim()&&link.querySelector("img"))link.setAttribute("aria-label","Home");});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",enhance,{once:true});else enhance();
  var observer=new MutationObserver(enhance);observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(function(){observer.disconnect();enhance();},5000);
})();