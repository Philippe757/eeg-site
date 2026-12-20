
(function(){
  "use strict";
  function el(tag, cls, text){
    var n=document.createElement(tag); if(cls)n.className=cls; if(text)n.textContent=text; return n;
  }
  function makeSlot(name, label){
    var box=el("div","eeg-ad-slot is-placeholder");
    box.setAttribute("data-eeg-ad-slot",name);
    box.setAttribute("aria-label","Emplacement publicitaire");
    var small=el("span","eeg-ad-label","Publicité");
    box.appendChild(small);
    box.appendChild(document.createTextNode(label || "Espace réservé — publicité non activée"));
    return box;
  }
  function insertAfter(node, target){
    if(target && target.parentNode) target.parentNode.insertBefore(node,target.nextSibling);
  }
  function setupAdSlots(){
    var path=location.pathname;
    if(path==="/" || /index\.html$/.test(path) && path.split("/").filter(Boolean).length===1){
      var hero=document.querySelector(".hero");
      if(hero) insertAfter(makeSlot("home_top","Espace réservé — publicité non activée"),hero);
    } else if(path.indexOf("/articles/")===0 && !/\/articles\/?$/.test(path) && !/\/articles\/index\.html$/.test(path)){
      var main=document.querySelector("main") || document.querySelector("#contenu");
      if(main){
        var paras=main.querySelectorAll("p");
        if(paras.length) insertAfter(makeSlot("article_after_intro","Espace réservé — publicité non activée"),paras[Math.min(1,paras.length-1)]);
        var headings=main.querySelectorAll("h2");
        if(headings.length>1) insertAfter(makeSlot("article_mid","Espace réservé — publicité non activée"),headings[Math.floor(headings.length/2)]);
        var footer=main.querySelector("footer");
        if(footer) main.insertBefore(makeSlot("article_bottom","Espace réservé — publicité non activée"),footer);
      }
    } else if(/\/(economie-monetaire|macroeconomie|microeconomie|gestion|marketing|analyses|actualites|comptabilite|cours)\//.test(path)){
      var mainCat=document.querySelector("main") || document.querySelector("#contenu");
      if(mainCat){
        var list=mainCat.querySelector("ul, .grid, .cards, .article-grid");
        if(list) insertAfter(makeSlot("category_list","Espace réservé — publicité non activée"),list);
      }
    } else if(path.indexOf("formations")>=0){
      var fm=document.querySelector("main") || document.querySelector("#contenu");
      if(fm){var first=fm.querySelector("h2"); if(first)insertAfter(makeSlot("training","Espace réservé — publicité non activée"),first);}
    }
  }
  function renderAffiliateResources(config){
    var host=document.querySelector("[data-eeg-affiliate-resources]");
    if(!host || !config || !config.affiliate || !config.affiliate.enabled)return;
    var disclosure=el("p","eeg-affiliate-disclosure",config.affiliate.disclosure || "Certains liens peuvent être affiliés.");
    host.appendChild(disclosure);
    var grid=el("div","eeg-resource-grid");
    (config.affiliate.items || []).forEach(function(item){
      if(!item || !item.title || !item.url)return;
      var card=el("article","eeg-resource-card");
      card.appendChild(el("h3","",item.title));
      if(item.description)card.appendChild(el("p","",item.description));
      var a=el("a","",item.linkText || "Découvrir la ressource");
      a.href=item.url; a.rel="sponsored nofollow noopener"; a.target="_blank";
      card.appendChild(a);
      if(item.category)card.appendChild(el("p","eeg-commercial-note",item.category));
      grid.appendChild(card);
    });
    host.appendChild(grid);
    if(!(config.affiliate.items || []).length){
      host.appendChild(el("p","eeg-commercial-note","Aucune ressource affiliée n’est encore configurée. Les liens commerciaux seront ajoutés après validation des programmes partenaires."));
    }
  }
  function loadConfig(){
    fetch("/assets/monetization-config.json",{credentials:"same-origin"})
      .then(function(r){if(!r.ok)throw new Error("config");return r.json();})
      .then(function(c){
        renderAffiliateResources(c);
        // Scripts publicitaires volontairement non chargés : activer seulement après approbation,
        // ajout des identifiants réels et vérification des règles de chaque régie.
        // L'activation AdSense/Infolinks nécessite une intégration vérifiée par le développeur.
      }).catch(function(){});
  }
  document.addEventListener("DOMContentLoaded",function(){setupAdSlots();loadConfig();});
})();
