// Practice tab.
/* =============== PRACTICE =============== */
const MODES=[['ls','Letter → sound'],['ln','Letter → name'],['hear','Listen → letter'],['var','Every sound of a letter'],['pair','Letter pairs'],['word','Read the word'],['mean','Meanings'],['adv','★ Advanced: tricky sounds'],['miss','My mistakes']];
let mode='ls';const sess={r:0,a:0,st:0,best:0};
const pracGen=()=>{OP=ALLL;const wl=()=>rnd(ALLL.flatMap(i=>Array(mastered(i)?1:4).fill(i)));const mk=Object.keys(miss);
 if(mode==='miss'&&mk.length)return fromId(rnd(mk));
 if(mode==='ln'||mode==='hear')return G[mode](wl());
 if(mode==='var')return G.var(rnd(ALLL.filter(i=>V[L[i].U].length>1)));
 if(mode==='adv'){const b=advBank({L:ALLL});return fromId(Math.random()<.7?rnd(b.sp):rnd(b.same))}
 if(mode==='pair')return G.pair(rnd(CALL)[0]);if(mode==='word')return G.word(rnd(ALLW).g);if(mode==='mean')return G.mean(rnd(ALLM).g);return G.ls(wl())};
const startPrac=()=>{const mc=Object.keys(miss).length;$('modes').innerHTML=MODES.map(([k,n])=>`<button class="pill" data-m="${k}" aria-pressed="${k===mode}">${n}${k==='miss'?` (${mc})`:''}</button>`).join('');
 if(mode==='miss'&&!mc){$('pracQuiz').innerHTML='<div class="qcard"><div class="res">No mistakes to fix right now. Well done!</div></div>';return}
 Quiz($('pracQuiz'),{gen:pracGen,onAns:ok=>{sess.a++;if(ok){sess.r++;sess.st++;sess.best=Math.max(sess.best,sess.st)}else sess.st=0;$('sRight').textContent=sess.r;$('sAsked').textContent=sess.a;$('sStreak').textContent=sess.best}})};
$('modes').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){mode=b.dataset.m;startPrac()}});
$('reset').onclick=()=>{const r=$('reset');if(r.dataset.c){prog={};passed={};miss={};warm={};['prog','days','miss','warm','flags','seen','qsave','vg','adv'].forEach(k=>store.set(k,{}));flags={};seen={};qsave={};vgDone={};advP={};tStop();day=1;store.set('day',1);renderProg();renderDay();renderGrid();r.textContent='Progress cleared';delete r.dataset.c}else{r.dataset.c=1;r.textContent='Tap again to erase everything'}};
