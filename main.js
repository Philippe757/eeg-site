document.addEventListener('DOMContentLoaded',function(){
  var btn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav'),header=document.querySelector('.site-header');
  if(!btn||!nav||!header)return;
  if(!nav.id)nav.id='site-nav';
  btn.setAttribute('aria-controls',nav.id);
  var mq=window.matchMedia('(max-width: 760px)');
  function setHeight(){document.documentElement.style.setProperty('--header-h',header.offsetHeight+'px');}
  function isOpen(){return nav.classList.contains('open');}
  function set(open){
    if(open)setHeight();
    nav.classList.toggle('open',open);
    document.body.classList.toggle('menu-open',open);
    btn.setAttribute('aria-expanded',String(open));
    btn.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');
    btn.textContent=open?'\u2715':'\u2630';
  }
  btn.addEventListener('click',function(){set(!isOpen());});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOpen()){set(false);btn.focus();}});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
  document.addEventListener('click',function(e){if(isOpen()&&!header.contains(e.target))set(false);});
  document.addEventListener('focusin',function(e){if(isOpen()&&!header.contains(e.target))set(false);});
  function onChange(){if(!mq.matches&&isOpen())set(false);setHeight();}
  if(mq.addEventListener)mq.addEventListener('change',onChange);else mq.addListener(onChange);
  window.addEventListener('resize',setHeight);
  setHeight();
});
