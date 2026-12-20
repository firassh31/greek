// Tap to reveal: tap any Greek word, letter, letter pair or sound badge to see the Latin spelling,
// the meaning or the explanation in English and Arabic, in a small card next to it.
/* --- Greek → Latin, used when a word is not in the course lists (for example inside a dialogue line) --- */
const T_ACC={'ά':'α','έ':'ε','ή':'η','ί':'ι','ό':'ο','ύ':'υ','ώ':'ω','ΐ':'ϊ','ΰ':'ϋ'};
const T_LAT={α:'a',β:'v',γ:'gh',δ:'dh',ε:'e',ζ:'z',η:'i',θ:'th',ι:'i',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'ks',ο:'o',π:'p',ρ:'r',σ:'s',ς:'s',τ:'t',υ:'i',φ:'f',χ:'h',ψ:'ps',ω:'o',ϊ:'i',ϋ:'i'};
const T_DI={ου:'u',αι:'e',ει:'i',οι:'i',υι:'i',γγ:'ng',γχ:'nh',τσ:'ts',τζ:'dz'};
const T_AC={a:'á',e:'é',i:'í',o:'ó',u:'ú'};
const translit=word=>{const cs=[...word.toLowerCase()],b=cs.map(c=>T_ACC[c]||c),acc=cs.map(c=>c in T_ACC&&c!=='ϊ'&&c!=='ϋ'),V='αεηιουω',isV=c=>c&&V.includes(c);
 let out='',i=0;const put=(p,a)=>{out+=a?p.replace(/[aeiou]/,m=>T_AC[m]):p};
 while(i<b.length){const c=b[i],n=b[i+1],two=c+(n||'');
  if(n&&!acc[i]&&n!=='ϊ'&&n!=='ϋ'){
   if(T_DI[two]){put(T_DI[two],acc[i+1]);i+=2;continue}
   if(two==='αυ'||two==='ευ'){put((c==='α'?'a':'e')+('θκξπσςτφχψ'.includes(b[i+2]||'')||!b[i+2]?'f':'v'),acc[i+1]);i+=2;continue}
   if(two==='μπ'||two==='ντ'||two==='γκ'){const s={μπ:'b',ντ:'d',γκ:'g'}[two];put(i===0?s:{b:'mb',d:'nd',g:'ng'}[s]);i+=2;continue}}
  if(c==='γ'&&(('εηιυ'.includes(n||'')&&!(n==='υ'))||['αι','ει','οι'].includes((n||'')+(b[i+2]||'')))){put('y');if(n==='ι'&&!acc[i+1]&&isV(b[i+2]))i++;i++;continue}
  if(c==='ι'&&!acc[i]&&i>0&&!isV(b[i-1])&&isV(n)){put('y');i++;continue}
  if(c==='σ'&&'βγδμνρλ'.includes(n||'')){put('z');i++;continue}
  if(c===n&&'λσμνπτκρ'.includes(c)){i++;continue}
  put(T_LAT[c]||c,acc[i]);i++}
 return word[0]!==word[0].toLowerCase()?out[0].toUpperCase()+out.slice(1):out};

/* --- every word the course knows: Latin and meaning --- */
const wkey=g=>base(g).replace(/[^\p{L}\s]/gu,'').trim();
const DICT={};[...ALLM,...ALLW,...L.map(x=>x.w)].forEach(w=>{const k=wkey(w.g);if(k&&!DICT[k])DICT[k]=w});
const wordInfo=g=>DICT[wkey(g)]||{g,t:translit(g.replace(/[^\p{L}]/gu,'')),en:'',ar:''};
// Wrap every Greek word of a sentence so each one can be tapped. line = "lessonId|lineIndex".
const gwords=(g,line)=>g.replace(/[\p{Script=Greek}\u0300-\u036f]+/gu,m=>`<span class="gw" tabindex="0" role="button" data-g="${esc(m)}"${line?` data-line="${line}"`:''}>${esc(m)}</span>`);

/* --- the card --- */
const tip=document.createElement('div');tip.id='tip';tip.className='tip';tip.setAttribute('role','dialog');tip.hidden=true;document.body.append(tip);
let tipFor=null;
const tipHide=()=>{if(!tip.hidden){tip.hidden=true;if(tipFor)tipFor.classList.remove('tipon');tipFor=null}};
const tipShow=(el,html)=>{if(tipFor===el){tipHide();return}tipHide();tip.innerHTML=html+'<button class="tipx" aria-label="Close">×</button>';tip.hidden=false;tipFor=el;el.classList.add('tipon');tipPlace()};
const mean=(en,ar)=>(en||ar)?`<div class="tipm">${en?`<span>${esc(en)}</span>`:''}${ar?`<span class="ar" lang="ar">${esc(ar)}</span>`:''}</div>`:'';
const tipWord=el=>{const w=el.dataset.t?{g:el.dataset.g,t:el.dataset.t,en:el.dataset.en,ar:el.dataset.ar}:wordInfo(el.dataset.g);
 let h=`<div class="tiph">${spk(w.g,w.en,w.ar,w.t)}<div><div class="tipg gk">${esc(el.dataset.g)}</div><div class="tipt">${esc(w.t)}</div></div></div>${mean(w.en,w.ar)}`;
 if(el.dataset.line){const [id,k]=el.dataset.line.split('|'),d=LM[id].d[+k];h+=`<div class="tipl"><small>Whole line</small><div class="tipt">${esc(d[2])}</div>${mean(d[3],d[4])}</div>`}
 return h};
const tipLetter=i=>{const x=L[i];return `<div class="tiph">${spk(x.name,'','','letter name '+x.nameT)}<div><div class="tipg gk">${x.U} ${x.l}${x.U==='Σ'?' ς':''}</div><div class="tipt">${x.name} · ${x.nameT}</div></div></div>
 <p class="tips"><b>Sound “${x.s}”</b></p>${mean(x.en,x.ar)}${V[x.U].length>1?`<p class="tipn">It has ${V[x.U].length} ways to read: see the game below.</p>`:''}`};
const tipCombo=k=>{const c=CM[k];return `<div class="tiph">${spk(c[4][0].g,c[4][0].en,c[4][0].ar)}<div><div class="tipg gk">${c[0]}</div><div class="tipt">sounds “${c[1]}”</div></div></div>${mean(c[2],c[3])}`};
const tipVar=(U,k)=>{const v=V[U][+k];return `<p class="tips"><b class="gk">${U} ${L[LU(U)].l} → “${v[0]}”</b></p>${mean(v[1],v[2])}`};
document.addEventListener('click',e=>{if(e.target.closest('.tipx')){tipHide();return}if(e.target.closest('#tip'))return;
 const w=e.target.closest('.gw'),l=e.target.closest('[data-tipl]'),c=e.target.closest('[data-tipc]'),v=e.target.closest('[data-tipv]');
 if(w)tipShow(w,tipWord(w));else if(l)tipShow(l,tipLetter(+l.dataset.tipl));else if(c)tipShow(c,tipCombo(c.dataset.tipc));else if(v){const [U,k]=v.dataset.tipv.split('|');tipShow(v,tipVar(U,k))}else tipHide()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!tip.hidden){tipHide();e.stopImmediatePropagation()}
 if((e.key==='Enter'||e.key===' ')&&e.target.matches('.gw,[data-tipl],[data-tipc],[data-tipv]')){e.preventDefault();e.target.click()}},true);
const tipPlace=()=>{if(tip.hidden||!tipFor)return;const r=tipFor.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight||!tipFor.isConnected){tipHide();return}
 const w=tip.offsetWidth,h=tip.offsetHeight;let top=r.top-h-10;if(top<70)top=r.bottom+10;if(top+h>innerHeight-8)top=Math.max(8,innerHeight-h-8);
 tip.style.top=top+'px';tip.style.left=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8)+'px'};
addEventListener('scroll',tipPlace,true);addEventListener('resize',tipHide);addEventListener('hashchange',tipHide);
