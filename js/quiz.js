// Question generators, mistake bank and the quiz engine.
/* =============== QUIZ ENGINE =============== */
const ALLW=[...L.map(x=>x.w),...Object.values(V).flat().flatMap(v=>v[3]),...CALL.flatMap(c=>c[4]),...Object.values(RULES).flatMap(r=>r[3])];
const ALLM=LESSONS.flatMap(l=>[...l.d.map(d=>W(d[1],d[2],d[3],d[4])),...l.v]);
const WM={},MM={};ALLW.forEach(w=>WM[w.g]=WM[w.g]||w);ALLM.forEach(w=>MM[w.g]=MM[w.g]||w);
let OP=ALLL;const P=f=>OP.map(j=>f(L[j]));
const opts=(ans,pool)=>shuf([ans,...shuf([...new Set(pool)].filter(p=>p!==ans)).slice(0,3)]);
const G={
 ls:i=>{const x=L[i];return{id:'ls|'+i,ask:'What sound does this letter make?',big:x.U+x.l,ans:x.s,opts:opts(x.s,P(y=>y.s)),say:x.w,li:i}},
 ln:i=>{const x=L[i];return{id:'ln|'+i,ask:'What is this letter called?',big:x.U+x.l,ans:x.nameT,opts:opts(x.nameT,P(y=>y.nameT)),say:{g:x.name},li:i}},
 hear:i=>{const x=L[i];return{id:'hear|'+i,ask:'Listen. Which letter does the word start with?',big:'?',reveal:x.w.g,ans:x.U+x.l,opts:opts(x.U+x.l,P(y=>y.U+y.l)),say:x.w,li:i,auto:1}},
 word:g=>{const w=WM[g];return{id:'word|'+g,ask:'How do you read this word?',big:w.g,word:1,ans:w.t,opts:opts(w.t,ALLW.map(x=>x.t)),say:w}},
 mean:g=>{const w=MM[g];return{id:'mean|'+g,ask:'What does it mean?',big:w.g,word:1,ans:w.en,opts:opts(w.en,ALLM.map(x=>x.en)),lab:Object.fromEntries(ALLM.map(x=>[x.en,x.ar])),say:w}},
 pair:k=>{const c=CM[k];return{id:'pair|'+k,ask:'How does this pair sound?',big:c[0],ans:c[1],opts:opts(c[1],CALL.map(x=>x[1])),say:c[4][0]}},
 var:(i,g)=>{const x=L[i],vs=V[x.U];let v=g&&vs.find(z=>z[3].some(e=>e.g===g)),w=v&&v[3].find(e=>e.g===g);if(!v){v=rnd(vs);w=rnd(v[3])}
  return{id:'var|'+i+'|'+w.g,ask:`How is ${x.U} ${x.l} read in this word?`,big:w.g,word:1,ans:v[0],opts:[...new Set(vs.map(z=>z[0]))].slice(0,4),say:w,li:i}}
};
const fromId=id=>{const [t,a,b,c]=id.split('|');if(t==='var')return G.var(+a,b);if(['ls','ln','hear'].includes(t))return G[t](+a);return G[t](a,b,c)};
const fixOpts=q=>{if(!q.opts.includes(q.ans))q.opts[0]=q.ans;q.opts=shuf([...new Set(q.opts)]);return q};

/* mistakes bank: a wrong answer must be answered right twice to leave it */
let miss=store.get('miss',{});
const missUpd=(id,ok)=>{if(!id)return;if(!ok)miss[id]=2;else if(miss[id]&&!--miss[id])delete miss[id];store.set('miss',miss);const m=$('missN');if(m)m.textContent=Object.keys(miss).length};

// One question at a time: progress bar, answer buttons (keys 1–4), feedback bar with Continue (Enter).
let activeQ=null;
const Quiz=(root,{list,gen,onEnd,onAns,resume,onProgress})=>{
 let i=resume?resume.i:0,score=resume?resume.score:0,q,done;const n=list?list.length:0,wrong=resume?resume.wrong.map(w=>({q:fromId(w.id),given:w.given})):[];
 const draw=()=>{q=fixOpts(list?fromId(list[i]):gen());done=false;i++;
  const one=!!q.lab||q.opts.some(o=>o.length>14);
  root.innerHTML=`${n?`<div class="qprog" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i-1}"><i style="width:${(i-1)/n*100}%"></i></div>`:''}
  <div class="qcard"><div class="qtop"><span>${q.ask}</span><span>${n?`${i} / ${n}`:''}</span></div>
  <div class="big gk ${q.word?'word':''}">${q.big}</div>
  <button class="play" data-h>${SPK}Hear it</button>
  <div class="opts ${one?'one':''} ${q.gk?'gko':''}">${q.opts.map((o,k)=>`<button data-o="${esc(o)}"><span class="key" aria-hidden="true">${k+1}</span>${o}${q.lab&&q.lab[o]?`<span class="ar" lang="ar">${q.lab[o]}</span>`:''}</button>`).join('')}</div></div>
  <div class="qfoot" hidden><div class="fbm" aria-live="polite"></div><button class="play big" data-n>${n&&i>=n?'See result':'Continue'}</button></div>`;
  if(q.auto)setTimeout(()=>speak(q.say.g,'','',root.querySelector('[data-h]')),200)};
 const next=()=>{if(n&&i>=n){activeQ=null;onEnd(score,wrong)}else draw()};
 const pick=o=>{if(done)return;done=true;const ok=o.dataset.o===q.ans;if(ok)score++;else wrong.push({q,given:o.dataset.o});
  root.querySelectorAll('[data-o]').forEach(c=>{c.disabled=true;if(c.dataset.o===q.ans)c.classList.add('right')});if(!ok)o.classList.add('wrong');
  if(q.reveal){const b=root.querySelector('.big');b.textContent=q.reveal;b.classList.add('word')}if(q.revealH)root.querySelector('.big').innerHTML=q.revealH;
  const f=root.querySelector('.qfoot');f.hidden=false;f.className='qfoot '+(ok?'ok':'bad');
  f.querySelector('.fbm').innerHTML=ok?'Σωστά! Correct!':`Correct answer: <b>${q.ans}</b>`;
  if(!ok)try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}
  const pb=root.querySelector('.qprog i');if(pb)pb.style.width=i/n*100+'%';
  touch();credit(q.li,ok);missUpd(q.id,ok);renderProg();onAns&&onAns(ok);onProgress&&onProgress({i,score,wrong:wrong.map(w=>({id:w.q.id,given:w.given}))});speak(q.say.g,q.say.en,q.say.ar);
  setTimeout(()=>f.querySelector('[data-n]').focus({preventScroll:true}),30);f.scrollIntoView({block:'nearest'})};
 root.onclick=e=>{const h=e.target.closest('[data-h]');if(h){speak(q.say.g,q.say.en,q.say.ar,h);return}
  if(e.target.closest('[data-n]')){next();return}const o=e.target.closest('[data-o]');if(o)pick(o)};
 activeQ={root,key:k=>{const os=root.querySelectorAll('[data-o]');if(done&&k==='Enter'){next();return true}
  if(!done&&/^[1-9]$/.test(k)&&os[k-1]){pick(os[k-1]);return true}return false}};
 if(n&&i>=n){activeQ=null;setTimeout(()=>onEnd(score,wrong))}else draw()};
document.addEventListener('keydown',e=>{if(!activeQ||!activeQ.root.isConnected||!activeQ.root.offsetParent)return;
 if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.target.tagName==='BUTTON'&&e.key==='Enter')return;if(activeQ.key(e.key))e.preventDefault()});

/* what to study again for a wrong answer */
const LEARN={};
const learnHTML=q=>{const [t,a,b,c]=q.id.split('|');if(LEARN[t])return LEARN[t](a,b,c);
 if(['ls','ln','hear'].includes(t)){const x=L[+a];return `<div class="it peek">${spk(x.name,'','',x.nameT)}<div style="flex:1"><span class="w gk">${x.U} ${x.l}</span> <span class="w">${x.name}</span><span class="tr">${x.nameT}</span><div class="en">Sound “${x.s}”: ${x.en}</div><div class="ar" lang="ar">${x.ar}</div></div></div>${item(x.w)}`}
 if(t==='var'){const x=L[+a],v=V[x.U].find(z=>z[3].some(e=>e.g===b));return `<p><b>${x.U} ${x.l} → ${v[0]}</b> · ${v[1]}</p><p class="ar" lang="ar">${v[2]}</p>${v[3].map(item).join('')}`}
 if(t==='pair'){const c=CM[a];return `<p><b>${c[0]} → ${c[1]}</b> · ${c[2]}</p><p class="ar" lang="ar">${c[3]}</p>${c[4].map(item).join('')}`}
 return item(t==='mean'?MM[a]:WM[a])};
const wrongList=wr=>{const seen=new Set;return wr.filter(w=>!seen.has(w.q.id)&&seen.add(w.q.id)).map(({q,given})=>`<div class="wr"><p class="note">${q.ask}</p><p><span class="gk" style="font-size:22px;font-weight:700">${q.revealH||q.reveal||q.big}</span> — you chose <s>${esc(given)}</s>, correct: <b>${q.ans}</b></p>${learnHTML(q)}</div>`).join('')};

/* question ids covering a day's material */
const varIds=Ls=>(Ls||[]).filter(i=>V[L[i].U].length>1).flatMap(i=>V[L[i].U].map(v=>'var|'+i+'|'+v[3][0].g));
const wordIds=s=>[...(s.L||[]).map(i=>'word|'+L[i].w.g),...(s.C||[]).flatMap(k=>CM[k][4].map(w=>'word|'+w.g)),...(s.R||[]).flatMap(k=>RULES[k][3].map(w=>'word|'+w.g))];
const meanIds=Ds=>(Ds||[]).flatMap(id=>[...LM[id].d.map(d=>'mean|'+d[1]),...LM[id].v.map(w=>'mean|'+w.g)]);
const dayIds=s=>{let ids=[];
 if(s.q)s.q.forEach(t=>{if(['ls','ln','hear'].includes(t))s.L.forEach(i=>ids.push(t+'|'+i));if(t==='word')ids.push(...wordIds(s));if(t==='var')ids.push(...varIds(s.L));if(t==='mean')ids.push(...meanIds(s.D))});
 else{if(s.L)s.L.forEach(i=>s.review?ids.push(rnd(['ls','ln','hear'])+'|'+i):ids.push('ls|'+i,'ln|'+i,'hear|'+i,'word|'+L[i].w.g));
  if(s.vq)ids.push(...varIds(s.L));
  if(s.C)s.C.forEach(k=>ids.push('pair|'+k,...CM[k][4].map(w=>'word|'+w.g)));
  if(s.R)ids.push(...wordIds({R:s.R}));
  if(s.D)ids.push(...meanIds(s.D))}
 return [...new Set(ids)]};
const sample=(a,k)=>shuf(a).slice(0,k);
