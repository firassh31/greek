// "All the ways to read a letter" as a game: first see one way (marked letters + sound),
// then find the letters that make that sound in a word yourself. A miss shows it again.
const bch=c=>c.toLowerCase().normalize('NFD').replace(/\u0301/g,'').normalize('NFC');
const base=s=>[...s].map(bch).join('');
// Where the sound's letters are in a word: {i, n, s} (s as written, lower case).
const findSp=(g,keys)=>{const b=base(g);for(const k of keys){const kb=base(k),i=b.indexOf(kb);if(i>=0)return{i,n:kb.length,s:g.slice(i,i+kb.length).toLowerCase()}}return{i:0,n:0,s:keys[0]}};
const hl=(g,m)=>esc(g.slice(0,m.i))+'<mark>'+esc(g.slice(m.i,m.i+m.n))+'</mark>'+esc(g.slice(m.i+m.n));
const itemHL=(w,m)=>item(w).replace(`<span class="w">${w.g}</span>`,`<span class="w">${hl(w.g,m)}</span>`);
const LU=U=>L.findIndex(x=>x.U===U);
// One "which letters make this sound" question, shared by the game and the advanced exam.
const spQ=(U,k,e)=>{const v=V[U][k],vk=VK[U][k],w=v[3][e]||v[3][0],m=findSp(w.g,vk.k),ans=m.s;
 return{v,vk,w,m,ans,snd:vk.s||v[0],opts:shuf([ans,...vk.o.filter(o=>o!==ans)].slice(0,4))}};

let vgDone=store.get('vg',{});
const vgCount=U=>{const n=V[U].length,d=(vgDone[U]||[]).length;return d>=n?'✓ all learned':d?`${d} / ${n} learned`:'game'};
const vgBody=(U,k,m,e)=>{const vs=V[U],n=vs.length,dn=vgDone[U]||[],x=L[LU(U)];
 if(k==null){k=vs.findIndex((_,j)=>!dn.includes(j));m=k<0?'done':'show';if(k<0)k=0}
 const dots=`<div class="vgdots">${vs.map((v,j)=>`<button data-vk="${j}" class="${dn.includes(j)?'ok':''} ${j===k&&(m==='show'||m==='try')?'cur':''}" aria-label="Way ${j+1}: ${esc(v[0])}${dn.includes(j)?', learned':''}">${dn.includes(j)?'✓':j+1}</button>`).join('')}<button class="vgl" data-vlist aria-pressed="${m==='list'}">See all</button></div>`;
 if(m==='list')return dots+`<ol class="vars">${vs.map(([s,en,ar,ex],j)=>`<li><span class="vs gk">${s}</span><div><p>${en}</p><p class="ar" lang="ar">${ar}</p>${ex.map(w=>itemHL(w,findSp(w.g,VK[U][j].k))).join('')}</div></li>`).join('')}</ol><div class="row"><button class="pill" data-vk="0">Back to the game</button></div>`;
 if(m==='done')return dots+`<div class="vgcard done"><p class="vgbig" aria-hidden="true">★</p><p><b>You found all ${n} way${n>1?'s':''} to read ${U} ${x.l}.</b></p><p class="ar" lang="ar">أحسنت! عرفت كل طرق قراءة هذا الحرف.</p><div class="row"><button class="play" data-vagain>Play again</button><button class="pill" data-vlist>See all ways</button></div></div>`;
 const v=vs[k],snd=VK[U][k].s||v[0];
 if(m==='show')return dots+`<div class="vgcard"><p class="vgk">Way ${k+1} of ${n} · look and listen</p><div class="vgsnd"><span class="vs gk">${snd}</span><div><p>${v[1]}</p><p class="ar" lang="ar">${v[2]}</p></div></div>${v[3].map(w=>itemHL(w,findSp(w.g,VK[U][k].k))).join('')}<p class="note">The <mark>marked letters</mark> make the sound. Press the speakers, then find them yourself.</p><p class="note ar" lang="ar">الحروف المظلّلة هي التي تصنع الصوت. استمع، ثم جرّب بنفسك.</p><button class="play" data-vtry="${k}">Now you try →</button></div>`;
 if(e==null)e=Math.floor(Math.random()*v[3].length);const q=spQ(U,k,e);
 return dots+`<div class="vgcard try" data-k="${k}" data-e="${e}"><p class="vgk">Your turn · way ${k+1} of ${n}</p><p>Which letters make the sound <span class="vs gk">${q.snd}</span> in this word?</p><p class="ar" lang="ar">أي حروف تصنع هذا الصوت في الكلمة؟</p>
  <div class="vgw"><span class="gk">${esc(q.w.g)}</span>${spk(q.w.g,q.w.en,q.w.ar,q.w.t)}</div>
  <div class="vgo">${q.opts.map(o=>`<button class="gk" data-va="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="vgfb" aria-live="polite"></div></div>`};
const vgHTML=(x,open)=>`<details class="vgd" ${open?'open':''}><summary>All the ways to read ${x.U} ${x.l} (${V[x.U].length}) <span class="vgc">${vgCount(x.U)}</span></summary><div class="vg" data-u="${x.U}">${vgBody(x.U)}</div></details>`;
document.addEventListener('click',ev=>{const g=ev.target.closest('.vg');if(!g)return;const U=g.dataset.u;let b;
 const set=(k,m)=>{g.innerHTML=vgBody(U,k,m);const c=g.parentElement.querySelector('.vgc');if(c)c.textContent=vgCount(U)};
 if(b=ev.target.closest('[data-vk]'))return set(+b.dataset.vk,'show');
 if(ev.target.closest('[data-vlist]'))return set(0,'list');
 if(ev.target.closest('[data-vagain]')){vgDone[U]=[];store.set('vg',vgDone);return set()}
 if(b=ev.target.closest('[data-vtry]'))return set(+b.dataset.vtry,'try');
 if(ev.target.closest('[data-vnext]'))return set();
 if(!(b=ev.target.closest('[data-va]')))return;
 const c=b.closest('.vgcard'),k=+c.dataset.k,e=+c.dataset.e;if(c.dataset.done)return;c.dataset.done=1;
 const q=spQ(U,k,e),ok=b.dataset.va===q.ans,li=LU(U);
 c.querySelectorAll('[data-va]').forEach(o=>{o.disabled=true;if(o.dataset.va===q.ans)o.classList.add('right')});if(!ok)b.classList.add('wrong');
 c.querySelector('.vgw .gk').innerHTML=hl(q.w.g,q.m);
 touch();credit(li,ok);missUpd(`sp|${U}|${k}|${e}`,ok);renderProg();
 if(ok){const dn=vgDone[U]=vgDone[U]||[];if(!dn.includes(k))dn.push(k);store.set('vg',vgDone)}else try{navigator.vibrate&&navigator.vibrate(120)}catch(_){}
 const left=V[U].some((_,j)=>!(vgDone[U]||[]).includes(j)),cnt=g.parentElement.querySelector('.vgc');if(cnt)cnt.textContent=vgCount(U);
 c.querySelector('.vgfb').innerHTML=ok?`<p class="okm">Σωστά! <b class="gk">${q.ans}</b> makes “${q.snd}” in ${esc(q.w.g)} (${q.w.t}).</p><button class="play" data-vnext>${left?'Next way →':'Finish'}</button>`
  :`<p class="badm">Not this one. In ${esc(q.w.g)}, <b class="gk">${q.ans}</b> makes “${q.snd}”, not <s class="gk">${esc(b.dataset.va)}</s>.</p><p class="note">It goes into your mistakes and comes back in the warm-up.</p><button class="play" data-vk="${k}">Show me again</button>`;
 speak(q.w.g,q.w.en,q.w.ar)});
