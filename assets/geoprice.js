/* Local pricing: shows each visitor the price in their own currency,
   set about 10% below what a local company in their market charges.
   Base list prices on this site are in USD (global price).
   Market factor = (0.9 x local reference price) / our USD base price.
   Evidence and assumptions are listed per market below. Review quarterly. */
(function(){
  'use strict';
  // [factor, currency]. Factor 1 = global USD price.
  // US / EU core: local freelance pitch deck from about $500 (Maverick Frame, 2026 market ranges); 0.9 x 500 / 250 = 1.8
  // UAE / KSA: local company profile from AED 1,800 / SAR 1,840 (Labeeb, 2026); 0.9 x ~490 / 200 = 2.2
  // UK: local freelancers from GBP 100/hour (Design Cloud UK, 2026) -> a 12-slide deck is GBP 500+; 1.8 stays well below
  // AU: local deck bids AUD 750-1,200, agencies AUD 2,000+ (Freelancer AU, Vidico 2026) -> 0.9 x ~480 USD / 250 = 1.8
  // CA: Canadian deck designers from USD 149-350 up to 2,000+ (Contra, Dribbble 2026) -> 1.3
  // Nordics: 10-15 slides by local freelancers DKK 2,500-5,000 (Handyhand DK) -> 0.9 x ~363 USD / 250 = 1.3
  // Southern EU: priced like the GCC tier; NZ, CH, IE: priced like the US/UK tier (owner decision, Dec 2026)
  var T1=1.8, GCC=2.2, MID=1.3;
  var MK={
    US:[T1,'USD'],GB:[T1,'GBP'],IE:[T1,'EUR'],DE:[T1,'EUR'],FR:[T1,'EUR'],NL:[T1,'EUR'],BE:[T1,'EUR'],AT:[T1,'EUR'],LU:[T1,'EUR'],FI:[MID,'EUR'],
    DK:[MID,'DKK'],SE:[MID,'SEK'],NO:[MID,'NOK'],CH:[T1,'CHF'],CA:[MID,'CAD'],AU:[T1,'AUD'],NZ:[T1,'NZD'],
    IT:[GCC,'EUR'],ES:[GCC,'EUR'],PT:[GCC,'EUR'],GR:[GCC,'EUR'],CY:[GCC,'EUR'],MT:[GCC,'EUR'],
    AE:[GCC,'AED'],SA:[GCC,'SAR'],QA:[GCC,'QAR'],KW:[GCC,'KWD'],BH:[GCC,'BHD'],OM:[GCC,'OMR']
  };
  // Fallback rates (units per USD). Live rates replace these when available.
  var FX={USD:1,EUR:0.86,GBP:0.75,CAD:1.39,AUD:1.40,NZD:1.70,CHF:0.80,DKK:6.42,SEK:9.50,NOK:10.10,
          AED:3.6725,SAR:3.75,QAR:3.64,KWD:0.307,BHD:0.376,OMR:0.3845};
  // Timezone fallback when the IP lookup is blocked or slow.
  var TZC={'Asia/Riyadh':'SA','Asia/Dubai':'AE','Asia/Qatar':'QA','Asia/Kuwait':'KW','Asia/Bahrain':'BH','Asia/Muscat':'OM',
    'Europe/London':'GB','Europe/Dublin':'IE','Europe/Berlin':'DE','Europe/Paris':'FR','Europe/Amsterdam':'NL','Europe/Brussels':'BE',
    'Europe/Vienna':'AT','Europe/Luxembourg':'LU','Europe/Helsinki':'FI','Europe/Copenhagen':'DK','Europe/Stockholm':'SE','Europe/Oslo':'NO',
    'Europe/Zurich':'CH','Europe/Rome':'IT','Europe/Madrid':'ES','Europe/Lisbon':'PT','Europe/Athens':'GR','Asia/Nicosia':'CY','Europe/Malta':'MT',
    'America/Toronto':'CA','America/Vancouver':'CA','America/Edmonton':'CA','America/Winnipeg':'CA','America/Halifax':'CA','America/Montreal':'CA',
    'America/New_York':'US','America/Chicago':'US','America/Denver':'US','America/Los_Angeles':'US','America/Phoenix':'US','America/Anchorage':'US','Pacific/Honolulu':'US',
    'Australia/Sydney':'AU','Australia/Melbourne':'AU','Australia/Brisbane':'AU','Australia/Perth':'AU','Australia/Adelaide':'AU','Pacific/Auckland':'NZ'};
  var TXT={
    en:{note:'Prices for {c} in {cur}.',change:'Change',plat:'Ordering on Fiverr or Freelancer? We send you a custom offer at this price.',priv:'Your country is detected from your IP address only to show local prices. It is kept in your browser, not on our side.',other:'Other country (USD)'},
    ar:{note:'الأسعار في {c} بعملة {cur}.',change:'تغيير',plat:'تطلب عبر Fiverr أو Freelancer؟ نرسل لك عرضًا خاصًا بهذا السعر.',priv:'نحدد بلدك من عنوان IP لعرض الأسعار المحلية فقط، ويُحفظ في متصفحك وليس عندنا.',other:'بلد آخر (دولار)'},
    de:{note:'Preise für {c} in {cur}.',change:'Ändern',plat:'Bestellung über Fiverr oder Freelancer? Wir senden Ihnen ein individuelles Angebot zu diesem Preis.',priv:'Ihr Land wird über Ihre IP-Adresse nur für lokale Preise erkannt. Es bleibt in Ihrem Browser, nicht bei uns.',other:'Anderes Land (USD)'}
  };
  var cc=null, ready=false;
  function lang(){var l=(document.documentElement.lang||'en').slice(0,2);return TXT[l]?l:'en'}
  function market(){return MK[cc]||[1,'USD']}
  function nice(v,cur){
    if(cur==='KWD'||cur==='BHD'||cur==='OMR'){return v<20?Math.max(1,Math.floor(v)):Math.floor(v/5)*5}
    if(v<100)return Math.max(5,Math.floor(v/5)*5);
    if(v<1000)return Math.floor(v/10)*10;
    if(v<10000)return Math.floor(v/50)*50;
    return Math.floor(v/100)*100;
  }
  function local(usd){var m=market(),cur=m[1];var v=usd*m[0]*(FX[cur]||1);return {v:usd<10?Math.round(v*100)/100:nice(v,cur),cur:cur}}
  var ARS={GBP:'£',EUR:'€',USD:'$',CHF:'CHF ',CAD:'CA$',AUD:'A$',NZD:'NZ$'};
  function fmt(o){var l=lang(),loc=l==='ar'?'ar-u-nu-latn':(l==='de'?'de-DE':'en-US');if(l==='ar'&&ARS[o.cur]){var d=o.v<10?2:0;return ARS[o.cur]+o.v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})}
    try{return new Intl.NumberFormat(loc,{style:'currency',currency:o.cur,maximumFractionDigits:o.v<10?2:0,minimumFractionDigits:o.v<10?2:0}).format(o.v)}catch(e){return o.cur+' '+o.v}}
  var RX=/\$\s?(\d[\d,]*(?:\.\d+)?)/g;
  function convertNode(t){
    var s=t.nodeValue;if(!s||s.indexOf('$')<0)return;
    var p=t.parentNode;if(!p||p.closest('.lp,script,style,select,option,textarea,.gp-bar,.nogp'))return;
    if(p.classList&&p.classList.contains('pv')&&p.hasAttribute('data-v')){
      var o=local(+p.getAttribute('data-v'));p.textContent='';var sp=document.createElement('span');sp.className='lp';sp.setAttribute('data-usd',p.getAttribute('data-v'));sp.textContent=fmt(o);p.appendChild(sp);return}
    var f=document.createDocumentFragment(),last=0,m;RX.lastIndex=0;var hit=false;
    while((m=RX.exec(s))){hit=true;var usd=parseFloat(m[1].replace(/,/g,''));
      f.appendChild(document.createTextNode(s.slice(last,m.index)));
      var sp=document.createElement('span');sp.className='lp';sp.setAttribute('data-usd',usd);sp.setAttribute('dir','ltr');sp.textContent=fmt(local(usd));f.appendChild(sp);last=m.index+m[0].length}
    if(!hit)return;f.appendChild(document.createTextNode(s.slice(last)));p.replaceChild(f,t);
  }
  function walk(root){var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n,a=[];while((n=w.nextNode()))if(n.nodeValue.indexOf('$')>=0)a.push(n);a.forEach(convertNode)}
  function txa(){[].forEach.call(document.querySelectorAll('textarea'),function(x){if(x.value===x.getAttribute('data-gp')||x.value.indexOf('$')<0)return;x.value=x.value.replace(RX,function(_,n){return fmt(local(parseFloat(n.replace(/,/g,''))))});x.setAttribute('data-gp',x.value)})}
  function refreshAll(){window.GPcc=cc;window.GPcur=market()[1];[].forEach.call(document.querySelectorAll('.lp'),function(sp){sp.textContent=fmt(local(+sp.getAttribute('data-usd')))});walk(document.body);txa();bar()}
  function bar(){
    var l=lang(),X=TXT[l],m=market(),first=[].filter.call(document.querySelectorAll('main .lp'),function(e){return e.offsetParent!==null&&!e.closest('#hd,.sbar,.ahero,.hero')})[0]||document.querySelector('main .lp');
    var b=document.querySelector('.gp-bar');if(!first){if(b)b.remove();return}
    var name=cc;try{name=new Intl.DisplayNames([l],{type:'region'}).of(cc)}catch(e){}
    var html='<span>'+(MK[cc]?X.note.replace('{c}',name).replace('{cur}',(function(){try{return new Intl.DisplayNames([l],{type:'currency'}).of(m[1])}catch(e){return m[1]}})()):X.other)+'</span> <label><span class="gp-ch">'+X.change+'</span><select aria-label="'+X.change+'">';
    var opts=Object.keys(MK).map(function(k){var n=k;try{n=new Intl.DisplayNames([l],{type:'region'}).of(k)}catch(e){}return [n,k]}).sort(function(a,b){return a[0].localeCompare(b[0])});
    html+='<option value="ZZ"'+(MK[cc]?'':' selected')+'>'+X.other+'</option>';
    opts.forEach(function(o){html+='<option value="'+o[1]+'"'+(o[1]===cc?' selected':'')+'>'+o[0]+'</option>'});
    html+='</select></label><small>'+X.plat+'</small><small>'+X.priv+'</small>';
    if(!b){b=document.createElement('div');b.className='gp-bar';var sec=first.closest('section')||first.parentNode;var w=sec.querySelector('.w')||sec;w.insertBefore(b,w.firstChild)}
    b.innerHTML=html;
    b.querySelector('select').addEventListener('change',function(){cc=this.value;try{localStorage.setItem('gp_cc',cc);localStorage.setItem('gp_manual','1')}catch(e){}refreshAll()});
  }
  function fromTZ(){try{return TZC[Intl.DateTimeFormat().resolvedOptions().timeZone]||null}catch(e){return null}}
  function start(){
    var q=(location.search.match(/[?&]cc=([A-Za-z]{2})/)||[])[1];
    var saved=null;try{saved=localStorage.getItem('gp_cc');if(localStorage.getItem('gp_manual')!=='1'&&+localStorage.getItem('gp_t')<Date.now()-864e5)saved=null}catch(e){}
    function go(c){cc=(c||'ZZ').toUpperCase();ready=true;window.GPcc=cc;window.GPcur=market()[1];refreshAll();try{document.dispatchEvent(new CustomEvent('gpready',{detail:{cc:cc,cur:market()[1]}}))}catch(e){}}
    if(q){go(q);return}
    if(saved){go(saved);return}
    var done=false,tz=fromTZ();
    var t=setTimeout(function(){if(!done){done=true;go(tz)}},2500);
    fetch('https://api.country.is/',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){if(done)return;done=true;clearTimeout(t);var c=j&&j.country;try{localStorage.setItem('gp_cc',c);localStorage.setItem('gp_t',Date.now())}catch(e){}go(c||tz)}).catch(function(){if(!done){done=true;clearTimeout(t);go(tz)}});
  }
  function liveFX(){
    var cached=null;try{cached=JSON.parse(localStorage.getItem('gp_fx')||'null')}catch(e){}
    if(cached&&cached.t>Date.now()-864e5){Object.keys(FX).forEach(function(k){if(cached.r[k])FX[k]=cached.r[k]});return}
    fetch('https://open.er-api.com/v6/latest/USD').then(function(r){return r.json()}).then(function(j){
      if(!j||j.result!=='success'||!j.rates)return;var r={};Object.keys(FX).forEach(function(k){var v=j.rates[k];if(v&&v>0&&Math.abs(v/FX[k]-1)<0.25){FX[k]=v;r[k]=v}});
      try{localStorage.setItem('gp_fx',JSON.stringify({t:Date.now(),r:r}))}catch(e){}if(ready)refreshAll()}).catch(function(){});
  }
  var mo=new MutationObserver(function(ms){if(!ready)return;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===3)convertNode(n);else if(n.nodeType===1&&!n.closest('.gp-bar,.nogp'))walk(n)})})});
  document.addEventListener('DOMContentLoaded',function(){liveFX();mo.observe(document.body,{childList:true,subtree:true,characterData:false});start()});
  document.addEventListener('input',function(){if(ready)setTimeout(txa,0)});document.addEventListener('change',function(){if(ready)setTimeout(txa,0)});
  document.addEventListener('k3lang',function(){if(ready)setTimeout(refreshAll,30)});
})();
