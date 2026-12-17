// Pairs and Talk tabs.
/* =============== SOUNDS + TALK =============== */
$('combos').innerHTML=COMBOS.map(g=>`<div class="cgroup"><h3>${g.h}</h3><div class="cgrid">${g.items.map(comboCard).join('')}</div></div>`).join('');
$('rules').innerHTML=Object.keys(RULES).map(ruleCard).join('');
let les=store.get('les','hello');
const renderTalk=()=>{$('lessons').innerHTML=LESSONS.map(l=>`<button data-l="${l.id}" aria-pressed="${l.id===les}"><b>${l.t}</b><span class="gk">${l.s}</span></button>`).join('');$('talkBody').innerHTML=dlgHTML(LM[les]||LESSONS[0])};
$('lessons').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(b){les=b.dataset.l;store.set('les',les);renderTalk()}});
