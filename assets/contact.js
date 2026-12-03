/* Floating contact button: one tap to email, Fiverr or Freelancer from any page. */
(function(){
'use strict';
var X={
 en:{b:'Ask Karen',h:'Ask me anything about your document',p:'I reply myself, usually within 30 minutes.',m:'Email me',f:'Message on Fiverr',fl:'Message on Freelancer',c:'Close',s:'Question from karenmilad.com',body:'Hi Karen,\n\nI need help with: \n\nPage: '},
 ar:{b:'اسأل كارن',h:'اسألني عن أي مستند تحتاجه',p:'أرد بنفسي، غالبًا خلال 30 دقيقة.',m:'راسلني بالإيميل',f:'راسلني على Fiverr',fl:'راسلني على Freelancer',c:'إغلاق',s:'استفسار من karenmilad.com',body:'مرحبًا كارن،\n\nأحتاج مساعدة في: \n\nالصفحة: '},
 de:{b:'Karen fragen',h:'Fragen Sie mich zu Ihrem Dokument',p:'Ich antworte selbst, meist innerhalb von 30 Minuten.',m:'E-Mail schreiben',f:'Nachricht auf Fiverr',fl:'Nachricht auf Freelancer',c:'Schließen',s:'Anfrage über karenmilad.com',body:'Hallo Karen,\n\nich brauche Hilfe bei: \n\nSeite: '}
};
function l(){var x=(document.documentElement.lang||'en').slice(0,2);return X[x]?x:'en'}
var w,open=false;
function draw(){
  var t=X[l()],mail='mailto:karenmilad2018@gmail.com?subject='+encodeURIComponent(t.s)+'&body='+encodeURIComponent(t.body+location.href.split('?')[0]);
  w.innerHTML='<div class="kc-p" role="dialog" aria-label="'+t.h+'"'+(open?'':' hidden')+'><button type="button" class="kc-x" aria-label="'+t.c+'">×</button><b>'+t.h+'</b><p>'+t.p+'</p><a class="btn pri" href="'+mail+'">'+t.m+'</a><a class="btn ghost" href="https://www.fiverr.com/s/K33Zk3l" target="_blank" rel="noopener">'+t.f+'</a><a class="btn ghost" href="https://www.freelancer.com/u/Karenmilad2018" target="_blank" rel="noopener">'+t.fl+'</a></div><button type="button" class="kc-b" aria-expanded="'+open+'"><img src="'+(window.D&&window.D.PRE||'')+'assets/sp-icon.svg" alt="" width="26" height="26"><span>'+t.b+'</span></button>';
  w.querySelector('.kc-b').onclick=function(){open=!open;draw()};
  w.querySelector('.kc-x').onclick=function(){open=false;draw()};
}
document.addEventListener('DOMContentLoaded',function(){
  w=document.createElement('div');w.className='kc';document.body.appendChild(w);draw();
  var css=document.createElement('style');css.textContent='.kc{position:fixed;z-index:60;bottom:22px;inset-inline-end:22px;display:flex;flex-direction:column;align-items:flex-end;gap:10px}.kc-b{display:flex;align-items:center;gap:9px;border:0;border-radius:999px;background:#C8A24A;color:#14213D;font:inherit;font-weight:800;padding:9px 18px 9px 10px;box-shadow:0 12px 30px rgba(20,33,61,.35),0 0 0 3px rgba(255,255,255,.6);cursor:pointer;animation:kcin .5s 1.2s both}html[dir=rtl] .kc-b{padding:9px 10px 9px 18px}.kc-b img{border-radius:8px}.kc-b:hover{transform:translateY(-2px)}.kc-p{width:300px;background:#fff;color:#14213D;border-radius:18px;padding:20px;box-shadow:0 20px 60px rgba(20,33,61,.3);display:grid;gap:10px;position:relative;animation:kcin .25s both}.kc-p[hidden]{display:none}.kc-p p{margin:0;font-size:14px;color:#4b5263}.kc-p .btn{justify-content:center;text-align:center}.kc-x{position:absolute;top:8px;inset-inline-end:10px;border:0;background:none;font-size:22px;cursor:pointer;color:#6b7280}@keyframes kcin{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@media(max-width:900px){.kc{bottom:calc(86px + env(safe-area-inset-bottom,0px));inset-inline-end:10px;inset-inline-start:10px;align-items:stretch}.kc-b{display:none}.kc-p{width:auto}}.mbar a.kc-m{cursor:pointer}@media print{.kc{display:none}}';
  document.head.appendChild(css);
});
function mbar(){var a=document.querySelector('.mbar a[href*="#start"]');if(!a)return;var t=X[l()];a.removeAttribute('href');a.setAttribute('role','button');a.setAttribute('tabindex','0');a.classList.add('kc-m');var sv=a.querySelector('svg');if(sv&&!a._ic){a._ic=1;sv.outerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>'}var sp=a.querySelector('span');if(sp){sp.removeAttribute('data-t');sp.textContent=t.b}if(!a._kc){a._kc=1;a.addEventListener('click',function(e){e.preventDefault();open=!open;draw()})}}
document.addEventListener('DOMContentLoaded',function(){setTimeout(mbar,50)});
document.addEventListener('k3lang',function(){if(w)draw();setTimeout(mbar,60)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&open){open=false;draw()}});
})();
