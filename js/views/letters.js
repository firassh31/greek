// Letters tab.
/* =============== LETTERS VIEW =============== */
let cur=store.get('cur',0),grp='all';
const GROUPS=[['all','All 24'],['v','Vowels'],['c','Consonants'],['same','Look like English'],['trap','Tricky look-alikes'],['many','Change with neighbours']];
const inGrp=x=>grp==='all'||(grp==='same'?'ΑΒΕΖΙΚΜΟΤ'.includes(x.U):grp==='trap'?'ΗΡΝΧΥΒ'.includes(x.U):grp==='many'?V[x.U].length>1:x.type===grp);
const renderGrid=()=>{$('groups').innerHTML=GROUPS.map(([k,n])=>`<button class="pill" data-g="${k}" aria-pressed="${k===grp}">${n}</button>`).join('');
 $('grid').innerHTML=L.map((x,i)=>inGrp(x)?`<button class="tile" data-i="${i}" aria-pressed="${i===cur}" aria-label="${x.nameT}"><b class="gk">${x.U}${x.l}</b><span>${x.nameT}</span></button>`:'').join('');renderProg()};
const narrow=()=>innerWidth<860;
const renderFocus=()=>{const h=letterCard(cur,true)+`<div class="row"><button class="pill" data-go="-1">← Previous</button><button class="pill" data-go="1">Next →</button></div>`;
 $('focus').innerHTML=h;if(!$('lsheet').hidden){$('lsB').innerHTML=h;$('lsB').scrollTop=0;$('lsT').textContent=L[cur].name+' · '+L[cur].nameT}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(+b.dataset.go)});
const sel=i=>{cur=(i+24)%24;store.set('cur',cur);renderFocus();document.querySelectorAll('.tile').forEach(t=>t.setAttribute('aria-pressed',+t.dataset.i===cur))};
const go=d=>{sel(cur+d);speak(L[cur].name)};
$('grid').addEventListener('click',e=>{const t=e.target.closest('.tile');if(t){if(narrow())openS('lsheet');sel(+t.dataset.i);speak(L[cur].name,'','',null)}});
$('groups').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b){grp=b.dataset.g;renderGrid()}});
