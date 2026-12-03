/* Free tools: quotation/invoice maker and document checklist. Everything stays in the browser. */
(function(){
'use strict';
var L={
en:{quote:'Quotation',invoice:'Invoice',type:'Document',from:'From (your business)',fromPh:'Business name',fromD:'Address, email, phone, tax number',to:'To (client)',toPh:'Client name',toD:'Client address or email',no:'Number',date:'Date',valid:'Valid until',due:'Payment due',cur:'Currency',vat:'VAT / tax %',items:'Items',desc:'Description',qty:'Qty',price:'Unit price',add:'Add a line',notes:'Notes and terms',notesQ:'Prices are valid for 30 days. Work starts after written approval.',notesI:'Please pay by the due date. Thank you for your business.',logo:'Logo (optional)',logoB:'Upload logo',sub:'Subtotal',tax:'VAT',total:'Total',pdf:'Save as PDF',reset:'Clear',made:'Made with the free tool at karenmilad.com',saved:'Saved in this browser',del:'Remove',
 itemPh:'Service or product',aeNote:'UAE: e-invoicing becomes mandatory in 2027. From then, the legal invoice comes from an accredited provider; use this for quotes and pro-formas.',ksaNote:'Saudi Arabia: tax invoices must be issued from an approved e-invoicing (Fatoora) system. Use this tool there for quotations only.',taxNote:'Check the tax rules for your country before sending an invoice.',
 ckDone:'done',ckOf:'of',ckHelp:'We can do it',ckGuide:'Read the guide'},
ar:{quote:'عرض سعر',invoice:'فاتورة',type:'نوع المستند',from:'من (شركتك)',fromPh:'اسم الشركة',fromD:'العنوان، الإيميل، الهاتف، الرقم الضريبي',to:'إلى (العميل)',toPh:'اسم العميل',toD:'عنوان العميل أو إيميله',no:'الرقم',date:'التاريخ',valid:'صالح حتى',due:'تاريخ الاستحقاق',cur:'العملة',vat:'نسبة الضريبة %',items:'البنود',desc:'الوصف',qty:'الكمية',price:'سعر الوحدة',add:'أضف بندًا',notes:'ملاحظات وشروط',notesQ:'الأسعار سارية لمدة 30 يومًا، ويبدأ العمل بعد الموافقة الكتابية.',notesI:'يرجى السداد قبل تاريخ الاستحقاق. شكرًا لتعاملكم معنا.',logo:'الشعار (اختياري)',logoB:'ارفع الشعار',sub:'المجموع قبل الضريبة',tax:'ضريبة القيمة المضافة',total:'الإجمالي',pdf:'احفظ PDF',reset:'مسح',made:'أُعد بالأداة المجانية على karenmilad.com',saved:'محفوظ في هذا المتصفح',del:'حذف',
 itemPh:'خدمة أو منتج',aeNote:'الإمارات: الفوترة الإلكترونية إلزامية من 2027، وبعدها تصدر الفاتورة الرسمية من مزوّد معتمد. استخدم الأداة لعروض الأسعار والفواتير المبدئية.',ksaNote:'السعودية: الفاتورة الضريبية لازم تصدر من نظام فوترة إلكترونية معتمد (فاتورة). استخدم الأداة هناك لعروض الأسعار فقط.',taxNote:'راجع قواعد الضريبة في بلدك قبل إرسال الفاتورة.',
 ckDone:'تم',ckOf:'من',ckHelp:'نُجهّزه لك',ckGuide:'اقرأ الدليل'},
de:{quote:'Angebot',invoice:'Rechnung',type:'Dokument',from:'Von (Ihr Unternehmen)',fromPh:'Firmenname',fromD:'Adresse, E-Mail, Telefon, Steuernummer',to:'An (Kunde)',toPh:'Name des Kunden',toD:'Adresse oder E-Mail des Kunden',no:'Nummer',date:'Datum',valid:'Gültig bis',due:'Zahlbar bis',cur:'Währung',vat:'MwSt. %',items:'Positionen',desc:'Beschreibung',qty:'Menge',price:'Einzelpreis',add:'Position hinzufügen',notes:'Hinweise und Bedingungen',notesQ:'Dieses Angebot gilt 30 Tage. Die Arbeit beginnt nach schriftlicher Freigabe.',notesI:'Bitte zahlen Sie bis zum Fälligkeitsdatum. Vielen Dank für Ihren Auftrag.',logo:'Logo (optional)',logoB:'Logo hochladen',sub:'Zwischensumme',tax:'MwSt.',total:'Gesamt',pdf:'Als PDF speichern',reset:'Leeren',made:'Erstellt mit dem kostenlosen Tool auf karenmilad.com',saved:'In diesem Browser gespeichert',del:'Entfernen',
 itemPh:'Leistung oder Produkt',aeNote:'VAE: Ab 2027 gilt die E-Rechnungspflicht; die Rechnung kommt dann von einem zugelassenen Anbieter. Nutzen Sie das Tool für Angebote und Proformas.',ksaNote:'Saudi-Arabien: Steuerrechnungen müssen aus einem zugelassenen E-Rechnungssystem (Fatoora) kommen. Dort nur für Angebote verwenden.',taxNote:'Prüfen Sie vor dem Versand die Steuerregeln Ihres Landes.',
 ckDone:'erledigt',ckOf:'von',ckHelp:'Erledigen wir für Sie',ckGuide:'Zum Leitfaden'}
};
var VAT={GB:20,IE:23,DE:19,FR:20,NL:21,BE:21,AT:20,LU:17,FI:25.5,DK:25,SE:25,NO:25,CH:8.1,IT:22,ES:21,PT:23,GR:24,CY:19,MT:18,AE:5,SA:15,BH:10,OM:5,QA:0,KW:0,US:0,CA:5,AU:10,NZ:15};
var CURS=['USD','GBP','EUR','AED','SAR','QAR','KWD','BHD','OMR','CAD','AUD','NZD','CHF','DKK','SEK','NOK'];
function lang(){var l=(document.documentElement.lang||'en').slice(0,2);return L[l]?l:'en'}
function t(k){return L[lang()][k]}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(off){var d=new Date();d.setDate(d.getDate()+(off||0));return d.toISOString().slice(0,10)}
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
var S=ls('tq_state')||{type:'quote',from:'',fromD:'',to:'',toD:'',no:'',date:today(),until:today(30),cur:'',vat:null,items:[{d:'',q:1,p:0}],notes:'',logo:''};
function money(v){var l=lang(),loc=l==='ar'?'ar-u-nu-latn':(l==='de'?'de-DE':'en-US');try{return new Intl.NumberFormat(loc,{style:'currency',currency:S.cur||'USD',minimumFractionDigits:2,maximumFractionDigits:S.cur==='KWD'||S.cur==='BHD'||S.cur==='OMR'?3:2}).format(v)}catch(e){return (S.cur||'')+' '+v.toFixed(2)}}
function defaults(){
  var cc=window.GPcc||'';
  if(!S.cur){S.cur=(window.GPcur&&CURS.indexOf(window.GPcur)>=0)?window.GPcur:'USD'}
  if(S.vat===null||S.vat===undefined){S.vat=VAT[cc]!=null?VAT[cc]:0}
  if(!S.no){S.no=(S.type==='quote'?'Q':'INV')+'-'+new Date().getFullYear()+'-001'}
}
function totals(){var sub=0;S.items.forEach(function(i){sub+=(+i.q||0)*(+i.p||0)});var tax=sub*(+S.vat||0)/100;return{sub:sub,tax:tax,tot:sub+tax}}
var root,prev;
function form(){
  defaults();
  var h='<div class="qf"><div class="qseg" role="tablist">'+['quote','invoice'].map(function(x){return '<button type="button" data-ty="'+x+'" class="'+(S.type===x?'on':'')+'">'+t(x)+'</button>'}).join('')+'</div>';
  h+='<label class="qlogo">'+t('logo')+'<span class="qlb">'+(S.logo?'<img src="'+S.logo+'" alt="">':'')+t('logoB')+'</span><input type="file" accept="image/*" id="qLogo"></label>';
  h+='<div class="q2"><label>'+t('from')+'<input data-k="from" placeholder="'+t('fromPh')+'" value="'+esc(S.from)+'"><textarea data-k="fromD" rows="2" placeholder="'+t('fromD')+'">'+esc(S.fromD)+'</textarea></label>';
  h+='<label>'+t('to')+'<input data-k="to" placeholder="'+t('toPh')+'" value="'+esc(S.to)+'"><textarea data-k="toD" rows="2" placeholder="'+t('toD')+'">'+esc(S.toD)+'</textarea></label></div>';
  h+='<div class="q4"><label>'+t('no')+'<input data-k="no" value="'+esc(S.no)+'" dir="ltr"></label><label>'+t('date')+'<input type="date" data-k="date" value="'+esc(S.date)+'"></label><label>'+(S.type==='quote'?t('valid'):t('due'))+'<input type="date" data-k="until" value="'+esc(S.until)+'"></label>';
  h+='<label>'+t('cur')+'<select data-k="cur">'+CURS.map(function(c){return '<option'+(c===S.cur?' selected':'')+'>'+c+'</option>'}).join('')+'</select></label><label>'+t('vat')+'<input type="number" min="0" max="30" step="0.1" data-k="vat" value="'+esc(S.vat)+'" dir="ltr"></label></div>';
  h+='<div class="qit"><div class="qih"><span>'+t('desc')+'</span><span>'+t('qty')+'</span><span>'+t('price')+'</span><span></span></div>';
  S.items.forEach(function(i,n){h+='<div class="qir"><input data-i="'+n+'" data-f="d" placeholder="'+t('itemPh')+'" value="'+esc(i.d)+'"><input type="number" min="0" step="any" data-i="'+n+'" data-f="q" value="'+esc(i.q)+'" dir="ltr"><input type="number" min="0" step="any" data-i="'+n+'" data-f="p" value="'+esc(i.p)+'" dir="ltr"><button type="button" class="qdel" data-del="'+n+'" aria-label="'+t('del')+'">×</button></div>'});
  h+='<button type="button" class="qadd" id="qAdd">+ '+t('add')+'</button></div>';
  h+='<label>'+t('notes')+'<textarea data-k="notes" rows="2" placeholder="'+(S.type==='quote'?t('notesQ'):t('notesI'))+'">'+esc(S.notes)+'</textarea></label>';
  h+='<p class="qwarn" id="qWarn"></p><div class="qbtn"><button type="button" class="btn pri" id="qPdf">'+t('pdf')+'</button><button type="button" class="btn ghost" id="qReset">'+t('reset')+'</button><small id="qSaved"></small></div></div>';
  h+='<div class="qpv"><div class="qdoc" id="qdoc"></div></div>';
  root.innerHTML=h;prev=document.getElementById('qdoc');
  root.querySelectorAll('[data-ty]').forEach(function(b){b.onclick=function(){var ty=this.getAttribute('data-ty');if(ty===S.type)return;S.type=ty;S.no=S.no.replace(/^(Q|INV)-/,ty==='quote'?'Q-':'INV-');save();form()}});
  root.querySelectorAll('[data-k]').forEach(function(el){el.addEventListener('input',function(){var k=this.getAttribute('data-k');S[k]=k==='vat'?(this.value===''?0:+this.value):this.value;save();render()})});
  root.querySelectorAll('[data-i]').forEach(function(el){el.addEventListener('input',function(){var i=+this.getAttribute('data-i'),f=this.getAttribute('data-f');S.items[i][f]=f==='d'?this.value:+this.value;save();render()})});
  root.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){S.items.splice(+this.getAttribute('data-del'),1);if(!S.items.length)S.items.push({d:'',q:1,p:0});save();form()}});
  document.getElementById('qAdd').onclick=function(){S.items.push({d:'',q:1,p:0});save();form();var r=root.querySelectorAll('.qir input[data-f=d]');r[r.length-1].focus()};
  document.getElementById('qPdf').onclick=function(){document.body.classList.add('qprint');window.print();setTimeout(function(){document.body.classList.remove('qprint')},500)};
  document.getElementById('qReset').onclick=function(){S={type:S.type,from:'',fromD:'',to:'',toD:'',no:'',date:today(),until:today(30),cur:S.cur,vat:S.vat,items:[{d:'',q:1,p:0}],notes:'',logo:''};save();form()};
  document.getElementById('qLogo').onchange=function(){var f=this.files&&this.files[0];if(!f)return;if(f.size>600000){alertless();return}var r=new FileReader();r.onload=function(){S.logo=r.result;save();form()};r.readAsDataURL(f)};
  render();
}
function alertless(){var w=document.getElementById('qWarn');if(w)w.textContent='Max 600 KB'}
function render(){
  var x=totals(),cc=window.GPcc;
  var h='<div class="qdh"><div>'+(S.logo?'<img src="'+S.logo+'" alt="" class="qlg">':'')+'<b class="qfn">'+esc(S.from||t('fromPh'))+'</b><p>'+esc(S.fromD).replace(/\n/g,'<br>')+'</p></div><div class="qdt"><h3>'+t(S.type)+'</h3><p><span>'+t('no')+'</span> <b dir="ltr">'+esc(S.no)+'</b></p><p><span>'+t('date')+'</span> <b dir="ltr">'+esc(S.date)+'</b></p><p><span>'+(S.type==='quote'?t('valid'):t('due'))+'</span> <b dir="ltr">'+esc(S.until)+'</b></p></div></div>';
  h+='<div class="qto"><span>'+t('to')+'</span><b>'+esc(S.to||t('toPh'))+'</b><p>'+esc(S.toD).replace(/\n/g,'<br>')+'</p></div>';
  h+='<table class="qtb"><thead><tr><th>#</th><th>'+t('desc')+'</th><th>'+t('qty')+'</th><th>'+t('price')+'</th><th>'+t('total')+'</th></tr></thead><tbody>';
  S.items.forEach(function(i,n){h+='<tr><td>'+(n+1)+'</td><td>'+esc(i.d||'—')+'</td><td dir="ltr">'+(+i.q||0)+'</td><td dir="ltr">'+money(+i.p||0)+'</td><td dir="ltr">'+money((+i.q||0)*(+i.p||0))+'</td></tr>'});
  h+='</tbody></table><div class="qtot"><p><span>'+t('sub')+'</span><b dir="ltr">'+money(x.sub)+'</b></p><p><span>'+t('tax')+' ('+(+S.vat||0)+'%)</span><b dir="ltr">'+money(x.tax)+'</b></p><p class="qgt"><span>'+t('total')+'</span><b dir="ltr">'+money(x.tot)+'</b></p></div>';
  h+='<div class="qnt">'+esc(S.notes||(S.type==='quote'?t('notesQ'):t('notesI'))).replace(/\n/g,'<br>')+'</div><div class="qmade">'+t('made')+'</div>';
  prev.innerHTML=h;
  var w=document.getElementById('qWarn');if(w)w.textContent=(S.type==='invoice'&&cc==='SA')?t('ksaNote'):(S.type==='invoice'&&cc==='AE')?t('aeNote'):(S.type==='invoice'?t('taxNote'):'');
}
var st=null;function save(){ls('tq_state',S);var s=document.getElementById('qSaved');if(s){s.textContent=t('saved');clearTimeout(st);st=setTimeout(function(){s.textContent=''},1500)}}

/* Checklist */
var CK=[
 {h:{en:'Before you launch',ar:'قبل الانطلاق',de:'Vor dem Start'},it:[
  ['reg',{en:'Business registered and tax number issued',ar:'تسجيل الشركة واستخراج الرقم الضريبي',de:'Unternehmen angemeldet, Steuernummer erhalten'},'guide.html#docs',''],
  ['bank',{en:'Business bank account',ar:'حساب بنكي باسم الشركة',de:'Geschäftskonto'},'',''],
  ['brand',{en:'Logo files and simple brand style',ar:'ملفات الشعار ودليل هوية مختصر',de:'Logodateien und einfacher Markenstil'},'','index.html#bundles'],
  ['letter',{en:'Letterhead and email signature',ar:'ورق رسمي وتوقيع إيميل',de:'Briefpapier und E-Mail-Signatur'},'','s/letterhead.html']]},
 {h:{en:'Your first client',ar:'أول عميل',de:'Ihr erster Kunde'},it:[
  ['quote',{en:'Quotation template with numbering',ar:'قالب عرض سعر بترقيم تلقائي',de:'Angebotsvorlage mit Nummerierung'},'#maker','s/quote.html'],
  ['invoice',{en:'Invoice template that meets your country’s rules',ar:'قالب فاتورة مطابق لقواعد بلدك',de:'Rechnungsvorlage nach den Regeln Ihres Landes'},'#rules','s/quote.html'],
  ['terms',{en:'Short terms of service or contract',ar:'شروط خدمة أو عقد مختصر',de:'Kurze AGB oder Vertrag'},'',''],
  ['profile',{en:'Company profile',ar:'بروفايل الشركة',de:'Firmenprofil'},'guide.html#profile','s/profile.html']]},
 {h:{en:'Growing the team',ar:'عندما يكبر الفريق',de:'Wenn das Team wächst'},it:[
  ['wordtpl',{en:'One Word template for all reports and letters',ar:'قالب Word موحد لكل التقارير والخطابات',de:'Eine Word-Vorlage für alle Berichte und Briefe'},'','s/wordtpl.html'],
  ['sop',{en:'Written procedures for the main jobs',ar:'إجراءات مكتوبة للمهام الأساسية',de:'Schriftliche Abläufe für die wichtigsten Aufgaben'},'','s/docs.html'],
  ['tracker',{en:'One tracker for orders, clients or stock',ar:'ملف متابعة واحد للطلبات أو العملاء أو المخزون',de:'Eine Liste für Aufträge, Kunden oder Lager'},'','s/tracker.html'],
  ['forms',{en:'Fillable forms for requests and checks',ar:'نماذج قابلة للتعبئة للطلبات والفحوصات',de:'Ausfüllbare Formulare für Anfragen und Prüfungen'},'','s/pdfform.html']]},
 {h:{en:'Funding and tenders',ar:'التمويل والمناقصات',de:'Finanzierung und Ausschreibungen'},it:[
  ['plan',{en:'Business plan (traditional or lean)',ar:'خطة عمل (تقليدية أو مختصرة)',de:'Businessplan (klassisch oder Lean)'},'guide.html#plan',''],
  ['deck',{en:'Pitch deck, 10 to 15 slides',ar:'عرض مستثمرين من 10 إلى 15 شريحة',de:'Pitch Deck mit 10 bis 15 Folien'},'guide.html#deck','s/pitch.html'],
  ['cap',{en:'One-page capability statement',ar:'بيان قدرات من صفحة واحدة',de:'Einseitige Leistungsübersicht'},'','s/tender.html'],
  ['iso',{en:'Quality policy and procedures (ISO 9001)',ar:'سياسة الجودة والإجراءات (ISO 9001)',de:'Qualitätspolitik und Verfahren (ISO 9001)'},'','s/docs.html']]}
];
function checklist(){
  var el=document.getElementById('ck');if(!el)return;var l=lang(),done=ls('tq_ck')||{},n=0,all=0;
  CK.forEach(function(g){g.it.forEach(function(i){all++;if(done[i[0]])n++})});
  var h='<div class="ckbar"><div class="ckp"><i style="width:'+Math.round(n/all*100)+'%"></i></div><b dir="ltr">'+n+' / '+all+'</b> <span>'+t('ckDone')+'</span></div><div class="ckg">';
  CK.forEach(function(g){h+='<div class="ckc"><h3 class="h3">'+g.h[l]+'</h3><ul>';g.it.forEach(function(i){h+='<li class="'+(done[i[0]]?'on':'')+'"><label><input type="checkbox" data-ck="'+i[0]+'"'+(done[i[0]]?' checked':'')+'><span>'+i[1][l]+'</span></label><span class="ckl">'+(i[2]?'<a href="'+i[2]+'">'+t('ckGuide')+'</a>':'')+(i[3]?'<a class="ckh" href="'+i[3]+'">'+t('ckHelp')+'</a>':'')+'</span></li>'});h+='</ul></div>'});
  el.innerHTML=h+'</div>';
  el.querySelectorAll('[data-ck]').forEach(function(c){c.onchange=function(){done[this.getAttribute('data-ck')]=this.checked;ls('tq_ck',done);checklist()}});
}
/* Invoice rules (filled from window.RULES on the page) */
function rules(){var el=document.getElementById('rl');if(!el||!window.RULES)return;var l=lang(),h='<div class="rlg">';
  window.RULES.forEach(function(r){h+='<details class="rlc"><summary><b>'+r.c[l]+'</b></summary><ul>'+r.p[l].map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul><p class="rls"><a href="'+r.u+'" target="_blank" rel="noopener" dir="ltr">'+r.s+'</a></p></details>'});
  el.innerHTML=h+'</div>'}
function all(){if(root)form();checklist();rules()}
document.addEventListener('DOMContentLoaded',function(){root=document.getElementById('qm');setTimeout(all,0)});
document.addEventListener('k3lang',function(){setTimeout(all,20)});
document.addEventListener('gpready',function(){if(!ls('tq_state')){S.cur='';S.vat=null;if(root)form()}});
})();
