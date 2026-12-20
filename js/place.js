// Remembering your place inside a session:
// - a flag you set on a lesson card ("I got here"), plus the last card you looked at;
// - an unfinished warm-up or test, saved after every answer so it can be continued.
const FLAG_I='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2h2v20H5zM8 3h11l-2.5 4.5L19 12H8z"/></svg>';
let flags=store.get('flags',{}),seen=store.get('seen',{}),qsave=store.get('qsave',{});
const saveQ=(kind,data)=>{qsave[day]=data?{kind,...data}:undefined;if(!data)delete qsave[day];store.set('qsave',qsave)};
const secs=()=>[...$('learn').querySelectorAll('.lc,.rule,.combo')].filter(el=>!el.parentElement.closest('.lc,.rule,.combo'));
const secLabel=el=>{const g=el.querySelector('.glyph');if(g)return g.textContent.replace(/\s+/g,' ').trim();
 const c=el.querySelector('.c');if(c)return 'pair '+c.textContent.trim();const h=el.querySelector('h3');return h?h.textContent.trim():'a lesson card'};
let secObs=null;
const decorate=()=>{const ss=secs(),f=flags[day];
 ss.forEach((el,k)=>{el.dataset.sec=k;let r=el.querySelector(':scope > .flagrow');if(!r){r=document.createElement('div');r.className='flagrow';el.append(r)}
  const on=f&&f.i===k;el.classList.toggle('flagged',!!on);
  r.innerHTML=`<button class="flag ${on?'on':''}" data-flag="${k}" aria-pressed="${!!on}">${FLAG_I}${on?'Your place is saved here':'I got here'}</button>`});
 if(secObs)secObs.disconnect();
 secObs=new IntersectionObserver(es=>{es.forEach(e=>{if(!e.isIntersecting)return;const k=+e.target.dataset.sec,s=seen[day];
  if(!s||k>s.i){seen[day]={i:k,label:secLabel(e.target)};store.set('seen',seen)}})},{threshold:.6});
 ss.forEach(el=>secObs.observe(el))};
const goSec=k=>{const el=secs()[k];if(el)el.scrollIntoView({behavior:'smooth',block:'start'})};
$('learn').addEventListener('click',e=>{const b=e.target.closest('[data-flag]');if(!b)return;const k=+b.dataset.flag;
 if(flags[day]&&flags[day].i===k)delete flags[day];else flags[day]={i:k,label:secLabel(secs()[k])};store.set('flags',flags);decorate();renderSession()});
// The block at the top of the session card: timer choice and "continue where you left off".
const KN={warm:'warm-up',test:'session test',adv:'advanced exam'};
const placeHTML=()=>{let h='<div class="tbox">';
 h+=tmr?`<span>Session timer</span>${tmrHTML()}<button class="pill" data-tnew>New timer</button>`
  :`<span>Session length</span><button class="pill" data-tm="15">15 min</button><button class="pill" data-tm="30">30 min</button>`;
 h+='</div>';
 const q=qsave[day],f=flags[day],s=seen[day];
 if(q&&q.list)h+=`<div class="resume"><b>Continue where you left off</b><span>You stopped the ${KN[q.kind]} at question ${q.i+1} of ${q.list.length} (${q.score} right so far).</span><div class="row"><button class="play" data-resq>Continue the ${KN[q.kind]}</button><button class="pill" data-resq0>Start it again</button></div></div>`;
 else if(f||s)h+=`<div class="resume"><b>${f?'Your flagged place':'Where you were last time'}</b><span>${esc((f||s).label)}</span><div class="row"><button class="pill" data-gosec="${(f||s).i}">${FLAG_I}Go to my place</button></div></div>`;
 return h};
document.addEventListener('click',e=>{const g=e.target.closest('[data-gosec]');if(g)goSec(+g.dataset.gosec);
 if(e.target.closest('[data-resq]')){const q=qsave[day];if(q.kind==='warm')runWarm(q);else if(q.kind==='adv')runAdv(q.list,q);else runTest(q.list,q.pass,q)}
 if(e.target.closest('[data-resq0]')){const q=qsave[day];saveQ();if(q.kind==='warm')runWarm();else if(q.kind==='adv')runAdv(advList(DAYS[day-1][3]));else runTest(testList(DAYS[day-1][3]),q.pass)}});
