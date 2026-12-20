// Session timer: 15 or 30 minutes, pause/resume. It pauses itself when the app is left
// and keeps the time left, so a session can be finished later.
const PAUSE_I='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
const PLAY_I='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
let tmr=store.get('tmr',null);
const tLeft=()=>!tmr?0:Math.max(0,Math.round(tmr.run?(tmr.endAt-Date.now())/1000:tmr.left));
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
const tSave=()=>store.set('tmr',tmr);
const tPref=()=>+store.get('tlen',15)||15;
const tStart=m=>{m=m||tPref();store.set('tlen',m);tmr={mins:m,run:true,endAt:Date.now()+m*60000,left:m*60,up:false};tSave();$('tup').hidden=true;tTick()};
const tPause=()=>{if(!tmr||!tmr.run)return;tmr.left=tLeft();tmr.run=false;tSave();tTick()};
const tResume=()=>{if(!tmr||tmr.run||tLeft()<=0)return;tmr.endAt=Date.now()+tmr.left*1000;tmr.run=true;tSave();tTick()};
const tAdd=m=>{if(!tmr)return;const l=tLeft()+m*60;tmr.left=l;tmr.endAt=Date.now()+l*1000;tmr.run=true;tmr.up=false;tSave();$('tup').hidden=true;tTick()};
const tStop=()=>{tmr=null;store.set('tmr',null);$('tup').hidden=true;tTick()};
const tUsed=()=>tmr?tmr.mins*60-tLeft():0;
const tmrHTML=()=>`<span class="tmr" hidden><svg class="clk" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm-1 3v6l5 3 1-1.7-4-2.3V7h-2z"/></svg><b class="tt" aria-live="off">0:00</b><button class="tp" aria-label="Pause timer">${PAUSE_I}</button></span>`;
const tTick=()=>{const l=tLeft();
 document.querySelectorAll('.tmr').forEach(el=>{el.hidden=!tmr;if(!tmr)return;el.classList.toggle('paused',!tmr.run);el.classList.toggle('low',l<=60);
  el.querySelector('.tt').textContent=tmr.run||l>0?fmt(l):'Time’s up';const b=el.querySelector('.tp');b.hidden=l<=0;
  const want=tmr.run?'Pause timer':'Resume timer';if(b.getAttribute('aria-label')!==want){b.setAttribute('aria-label',want);b.innerHTML=tmr.run?PAUSE_I:PLAY_I}});
 if(tmr&&tmr.run&&l<=0&&!tmr.up){tmr.up=true;tmr.run=false;tmr.left=0;tSave();$('tup').hidden=false;try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}}};
document.querySelectorAll('[data-tmr-slot]').forEach(s=>s.outerHTML=tmrHTML());
setInterval(tTick,1000);
document.addEventListener('click',e=>{if(e.target.closest('.tp')){tmr&&tmr.run?tPause():tResume()}
 const m=e.target.closest('[data-tm]');if(m){tStart(+m.dataset.tm);renderSession()}
 if(e.target.closest('[data-tnew]')){tStop();renderSession()}});
$('tAdd5').onclick=()=>tAdd(5);
$('tEnd').onclick=()=>{tStop();if(!$('qsheet').hidden)closeSheet();renderSession()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&tmr&&tmr.run)tPause()});
