// Settings, routing between tabs and start-up.
/* =============== TOGGLES + ROUTER =============== */
const TG=['slow','hideTr','hideEn','hideAr','inlineAll'];
const applyT=()=>{document.body.classList.toggle('hideT',$('hideTr').checked);document.body.classList.toggle('hideE',$('hideEn').checked);document.body.classList.toggle('hideA',$('hideAr').checked);document.body.classList.toggle('compact',!$('inlineAll').checked);
 store.set('tog2',{c:TG.map(i=>$(i).checked),m:$('readMean').value});pickVoices()};
const tg=store.get('tog2',{c:[],m:''});TG.forEach((i,k)=>$(i).checked=!!tg.c[k]);$('readMean').value=tg.m||'';
[...TG,'readMean'].forEach(i=>$(i).addEventListener('change',applyT));
const VIEWS=['today','letters','sounds','talk','practice','grammar'];
const route=()=>{const v=VIEWS.includes(location.hash.slice(1))?location.hash.slice(1):'today';
 document.querySelectorAll('section[data-view]').forEach(s=>s.classList.toggle('on',s.dataset.view===v));
 document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(v==='grammar')renderGram();if(v==='practice')startPrac();if(v==='today')renderDay();
 try{speechSynthesis.cancel()}catch(e){};scrollTo(0,0)};
addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{if(!document.querySelector('[data-view=letters].on')||/INPUT|BUTTON|SELECT|SUMMARY/.test(e.target.tagName))return;
 if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);else if(e.key===' '){e.preventDefault();speak(L[cur].w.g,L[cur].w.en,L[cur].w.ar)}});

// Saved-data version: bump and convert here when the stored format changes.
if(!store.get('ver',0))store.set('ver',2);
if(!unlocked(day))day=firstOpen();
// Offline support; tell the person when a newer version has been downloaded.
try{if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.register('sw.js').catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)$('toast').hidden=false})}}catch(e){}
$('reload').onclick=()=>location.reload();
$('tlenSel').value=String(tPref());$('tlenSel').onchange=e=>store.set('tlen',+e.target.value);
if(!store.get('onb',0))showOnb();
applyT();renderGrid();renderFocus();renderTalk();renderProg();route();
