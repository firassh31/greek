// Advanced exam: an optional extra test for every letter and letter-pair day.
// Tricky questions on which letters make a sound inside real words, and on spellings that sound the same.
G.sp=(U,k,e)=>{k=+k;e=+e;const q=spQ(U,k,e);return{id:`sp|${U}|${k}|${e}`,ask:`Which letters make the sound “${q.snd}” in this word?`,big:q.w.g,word:1,revealH:hl(q.w.g,q.m),gk:1,ans:q.ans,opts:q.opts,say:q.w,li:LU(U)}};
const sameWord=(...ss)=>{for(const s of ss){const w=ALLW.find(w=>base(w.g).includes(base(s)));if(w)return w}return{g:ss[0]}};
G.same=k=>{const [ask,shown,ans,o]=SAME[+k];return{id:'same|'+k,ask,big:shown,word:shown.length>3?1:0,gk:1,ans,opts:[ans,...o],say:sameWord(shown,ans)}};
LEARN.sp=(U,k,e)=>{const q=spQ(U,+k,+e);return `<p><b class="gk">${q.ans} → ${q.snd}</b> · ${q.v[1]}</p><p class="ar" lang="ar">${q.v[2]}</p>${q.v[3].map(w=>itemHL(w,findSp(w.g,q.vk.k))).join('')}`};
LEARN.same=k=>{const [,shown,ans]=SAME[+k],w=sameWord(ans,shown);return `<p><b class="gk">${shown} = ${ans}</b></p>${w.t?itemHL(w,findSp(w.g,[ans,shown])):''}`};

/* --- word lists the tricky questions are built from --- */
const latN=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const WORDS=(()=>{const seen=new Set,out=[];[...L.map(x=>x.w),...ALLW,...ALLM].forEach(w=>{if(/^\p{Script=Greek}+$/u.test(w.g)&&w.t&&!seen.has(w.g)){seen.add(w.g);out.push(w)}});return out})();
const WG=Object.fromEntries(WORDS.map(w=>[w.g,w]));
const unacc=s=>[...s].map(c=>c==='ΐ'?'ϊ':c==='ΰ'?'ϋ':T_ACC[c]||c).join('');
const DIG=['ου','αυ','ευ','ει','οι','αι','υι'];
const units=g=>{const u=[];for(let i=0;i<g.length;){const two=g.slice(i,i+2);if(two.length===2&&DIG.includes(unacc(two))&&!/[ϊϋΐΰ]/.test(two)&&!T_ACC[two[0]]){u.push(two);i+=2}else{u.push(g[i]);i++}}return u};
// Misspellings that sound the same: η ι υ ει οι all say "ee", ο ω say "o", ε αι say "e".
const SPG=[['η','ι','υ','ει','οι'],['ο','ω'],['ε','αι']];
const ACCD={η:'ή',ι:'ί',υ:'ύ',ει:'εί',οι:'οί',ο:'ό',ω:'ώ',ε:'έ',αι:'αί'};
const misspell=g=>{const u=units(g),out=new Set;u.forEach((x,i)=>{const p=unacc(x),a=p!==x,gr=SPG.find(G=>G.includes(p));if(!gr)return;
 gr.forEach(alt=>{if(alt===p)return;const v=[...u];v[i]=a?ACCD[alt]:alt;out.add(v.join(''))})});out.delete(g);return [...out]};
const LSPW=WORDS.filter(w=>/^\p{Ll}/u.test(w.g)&&!/[ϊϋΐΰ]/.test(w.g)&&misspell(w.g).length>=3);
const ACC1={α:'ά',ε:'έ',η:'ή',ι:'ί',ο:'ό',υ:'ύ',ω:'ώ'};
const stressForms=g=>{const u=units(unacc(g)),f=[];u.forEach((x,i)=>{if(!/[αεηιουω]/.test(x))return;const v=[...u];v[i]=x.length===2?x[0]+ACC1[x[1]]:ACC1[x];f.push(v.join(''))});return f};
const STRW=WORDS.filter(w=>/^\p{Ll}/u.test(w.g)&&!/[ϊϋΐΰ]/.test(w.g)&&[...w.g].filter(c=>T_ACC[c]).length===1&&stressForms(w.g).length>=3&&stressForms(w.g).includes(w.g));
const SMO=[];WORDS.forEach(w=>{const b=base(w.g),lt=latN(w.t);for(const p of ['μπ','ντ','γκ']){let i=b.indexOf(p);while(i>=0){const st=i===0,e=st?{μπ:'b',ντ:'d',γκ:'g'}[p]:{μπ:'mb',ντ:'nd',γκ:'ng'}[p];
 if(st?lt.startsWith(e):lt.includes(e))SMO.push([w.g,i]);i=b.indexOf(p,i+1)}}});
const TAP={αι:['e','a + i','ai (as in eye)'],οι:['ee','o + i','oi (as in boy)'],ει:['ee','e + i','ei (as in day)']};
const TAO=[];WORDS.forEach(w=>{const g=w.g.toLowerCase();for(let i=0;i<g.length-1;i++){const P=(T_ACC[g[i]]||g[i])+({ϊ:'ι',ΐ:'ι',ί:'ι'}[g[i+1]]||g[i+1]);if(TAP[P])TAO.push([w.g,i])}});
const taApart=(g,i)=>{g=g.toLowerCase();return !!T_ACC[g[i]]||/[ϊΐ]/.test(g[i+1])};

/* --- the question types --- */
const hasS=(w,S)=>SOUNDS[S][1].test(latN(w.t));
const sLab=S=>SOUNDS[S][0].split(' — ');
G.odd=(S,neg,ps)=>{const ws=[neg,...ps.split('~')],[en,ar]=sLab(S);return{id:`odd|${S}|${neg}|${ps}`,ask:`Three of these words have the sound ${en}. Which one does not?`,big:`${en}${ar?`<span class="ar bigar" lang="ar">${ar}</span>`:''}`,word:1,gk:1,ans:neg,opts:ws,say:{g:ws.join(', ')}}};
G.lsp=g=>{const w=WG[g];return{id:'lsp|'+g,ask:'Listen. How is this word written?',big:'?',reveal:g,gk:1,ans:g,opts:[g,...sample(misspell(g),3)],say:w,auto:1}};
G.fix=(bad,real,os)=>({id:`fix|${bad}|${real}|${os}`,ask:'One of these words is spelled wrong. Which one?',big:'✎',word:1,gk:1,ans:bad,opts:[bad,...os.split('~')],revealH:`<s>${esc(bad)}</s> → ${esc(real)}`,say:WG[real]});
const SMO_O={μπ:['b','mb','m','p'],ντ:['d','nd','n','t'],γκ:['g','ng','n','k']};
G.sm=(g,i)=>{i=+i;const O=SMO_O[base(g).slice(i,i+2)];return{id:`sm|${g}|${i}`,ask:'How do the marked letters sound in this word?',big:hl(g,{i,n:2}),word:1,ans:i===0?O[0]:O[1],opts:O,say:WG[g]}};
G.ta=(g,i)=>{i=+i;const P=base(g).slice(i,i+2).replace('ϊ','ι'),m=TAP[P],a=taApart(g,i),o=[`Together · one sound “${m[0]}”`,`Apart · two sounds “${m[1]}”`,`Together · one sound “${m[2]}”`];
 return{id:`ta|${g}|${i}`,ask:'Are the marked letters said together (one sound) or apart?',big:hl(g,{i,n:2}),word:1,ans:a?o[1]:o[0],opts:o,say:WG[g]}};
G.str=g=>({id:'str|'+g,ask:'Listen. Where is the stress?',big:unacc(g),word:1,gk:1,auto:1,ans:g,opts:[g,...sample(stressForms(g).filter(x=>x!==g),3)],say:WG[g]});
G.jn=k=>{const [g,said,d,en,ar]=JOIN[+k];return{id:'jn|'+k,ask:'How do you say this out loud?',big:g,word:1,ans:said,opts:[said,...d],say:{g,en,ar}}};

/* --- what to study again after a mistake --- */
const its=gs=>gs.map(g=>WG[g]?item(WG[g]):'').join('');
LEARN.odd=(S,neg,ps)=>`<p><b class="gk">${esc(neg)}</b> has no ${sLab(S)[0]} sound. Read the Latin under each word:</p>${its([neg,...ps.split('~')])}`;
const SPN='<p class="note">Same sound, different letters: η ι υ ει οι = “ee” · ο ω = “o” · ε αι = “e”.</p><p class="note ar" lang="ar">نفس الصوت بحروف مختلفة: η ι υ ει οι = «إي»، ο ω = «أو»، ε αι = «إِ».</p>';
LEARN.lsp=g=>its([g])+SPN;
LEARN.fix=(bad,real)=>`<p><s class="gk">${esc(bad)}</s> ✗ → <b class="gk">${esc(real)}</b> ✓</p>${its([real])}${SPN}`;
LEARN.sm=(g,i)=>{const p=base(g).slice(+i,+i+2),O=SMO_O[p];return `<p><b class="gk">${p}</b> says “${O[0]}” at the start of a word and “${O[1]}” inside a word.</p><p class="ar" lang="ar">في أول الكلمة «${O[0]}»، وفي وسطها «${O[1]}».</p>${its([g])}`};
LEARN.ta=(g,i)=>{const P=base(g).slice(+i,+i+2).replace('ϊ','ι'),m=TAP[P];return `<p><b class="gk">${P}</b> together is one sound, “${m[0]}”. A stress mark on the first letter or two dots on the ι split them: “${m[1]}”.</p><p class="ar" lang="ar">معاً تُلفظ صوتاً واحداً «${m[0]}»، والنبر على الحرف الأول أو النقطتان على ι تفصلانهما: «${m[1]}».</p>${its([g])}`};
LEARN.str=g=>`<p>The stress mark ´ shows the loud syllable. Moving it can change the word: πότε = when?, ποτέ = never.</p><p class="ar" lang="ar">علامة النبر تبيّن المقطع القوي، وتغيير مكانها قد يغيّر المعنى.</p>${its([g])}`;
LEARN.jn=k=>{const [g,said,,en,ar]=JOIN[+k];return `<p>A final ν joins the next word: π → b, τ → d, κ → g, ψ → bz, ξ → gz, τσ → dz. Other letters (like θ) do not change.</p><p class="ar" lang="ar">ν في آخر الكلمة تتصل بالكلمة التالية: π ← b، τ ← d، κ ← g. الحروف الأخرى لا تتغير.</p>${item(W(g,said,en,ar))}`};

// The questions that fit a day: its letters, its letter pairs and its rules.
const advBank=s=>{const Ls=new Set(s.L||[]),tags=new Set([...(s.C||[]),...(s.R||[])]),sp=[],same=[];
 for(const U in VK)VK[U].forEach((vk,k)=>{if(Ls.has(LU(U))||tags.has(vk.c))V[U][k][3].forEach((_,e)=>sp.push(`sp|${U}|${k}|${e}`))});
 const lc=new Set([...[...Ls].map(i=>L[i].l),...(s.C||[]).join('')]);
 SAME.forEach((x,k)=>{if([...(x[1]+x[2])].some(c=>lc.has(c)))same.push('same|'+k)});
 return{sp,same}};
const hasAdv=s=>advBank(s).sp.length>0;
const MAKE={
 odd:()=>{for(let t=0;t<30;t++){const S=rnd(Object.keys(SOUNDS)),pos=WORDS.filter(w=>hasS(w,S)),neg=WORDS.filter(w=>!hasS(w,S));if(pos.length<3||!neg.length)continue;
  const tr=neg.filter(w=>[...SOUNDS[S][2]].some(c=>base(w.g).includes(c))),n=rnd(tr.length?tr:neg);return `odd|${S}|${n.g}|${sample(pos,3).map(w=>w.g).join('~')}`}},
 lsp:()=>'lsp|'+rnd(LSPW).g,
 fix:()=>{const r=rnd(LSPW);return `fix|${rnd(misspell(r.g))}|${r.g}|${sample(LSPW.filter(w=>w.g!==r.g),3).map(w=>w.g).join('~')}`},
 sm:()=>{const [g,i]=rnd(SMO);return `sm|${g}|${i}`},ta:()=>{const [g,i]=rnd(TAO);return `ta|${g}|${i}`},
 str:()=>'str|'+rnd(STRW).g,jn:()=>'jn|'+Math.floor(Math.random()*JOIN.length)};
// 20 questions: every kind of tricky question, letter questions from the day's own material first.
const ADV_MIX=[['sp',4],['same',2],['odd',2],['lsp',2],['fix',2],['sm',2],['ta',2],['str',2],['jn',2]];
const advList=s=>{const {sp,same}=advBank(s),all=advBank({L:ALLL}),out=new Set;
 const take=(pool,n)=>{for(const id of shuf(pool)){if(n<=0)break;if(!out.has(id)){out.add(id);n--}}return n};
 for(const [t,n] of ADV_MIX){if(t==='sp')take(all.sp,take(sp,n));else if(t==='same')take(SAME.map((_,k)=>'same|'+k),take(same,n));
  else{let k=n,tries=0;while(k>0&&tries++<60){const id=MAKE[t]();if(id&&!out.has(id)){out.add(id);k--}}}}
 return shuf([...out])};
const advRandom=()=>{const t=rnd(ADV_MIX)[0];if(t==='sp')return rnd(advBank({L:ALLL}).sp);if(t==='same')return 'same|'+Math.floor(Math.random()*SAME.length);return MAKE[t]()};
let advP=store.get('adv',{});
const advHTML=()=>{const s=DAYS[day-1][3];if(!hasAdv(s))return '';const n=advList(s).length,p=Math.ceil(n*.9),b=advP[day];
 return `<div class="advbox"><div class="advh"><b>★ Advanced exam</b><span class="tag">optional</span></div>
 <p class="note">${n} tricky questions of 9 kinds: which letters make a sound, sounds that are spelled differently, odd one out, listen and spell, fix the spelling, start or middle of a word, together or apart, where the stress is, and words that join. ${p} right to pass. Mistakes go into your warm-up like any other.</p>
 <p class="note ar" lang="ar">اختبار إضافي للمتقدمين بعشرين سؤالاً من تسعة أنواع، والنجاح بـ٩٠٪.</p>
 ${b?`<p class="note advok">Passed with ${b} ★</p>`:''}<button class="pill" id="startA">${b?'Take it again':'Start the advanced exam'}</button></div>`};
const runAdv=(list,res)=>{if(!tmr)tStart();const R=openSheet('★ Advanced exam · Day '+day),n=list.length,pass=Math.ceil(n*.9);if(!res)saveQ('adv',{list,pass,i:0,score:0,wrong:[]});
 R.innerHTML=`<p class="note">Tricky questions. Pass mark: ${pass} of ${n}.</p><div id="sq"></div>`;
 Quiz($('sq'),{list,resume:res,onProgress:st=>saveQ('adv',{list,pass,...st}),onEnd:(sc,wr)=>{top0(R);saveQ();
  if(sc>=pass){advP[day]=sc+' / '+n;store.set('adv',advP);renderDays();
   R.innerHTML=`<div class="qcard"><div class="res"><big>${sc} / ${n}</big>Advanced exam passed! ★ Εξαιρετικά!</div><button class="play" data-close>Back to the lesson</button></div>`+(wr.length?`<h3 style="margin-top:18px">Your mistakes — they come back in the next warm-up</h3>${wrongList(wr)}`:'')}
  else{const ids=[...new Set(wr.map(w=>w.q.id))];
   R.innerHTML=`<div class="qcard"><div class="res"><big>${sc} / ${n}</big>Not yet — you need ${pass}. These are hard ones: study them and try again.</div></div>
   <h3 style="margin-top:18px">Learn these again</h3><p class="note">Look at the marked letters, press the speaker and say each word aloud.</p>${wrongList(wr)}
   <button class="play big" id="drill" style="margin-top:14px">I’ve studied them — drill my mistakes</button>`;
   $('drill').onclick=()=>drill(ids,()=>{R.innerHTML=`<div class="qcard"><div class="res">All your mistakes are fixed.</div><p>Now take the advanced exam again with new questions.</p><button class="play" id="retakeA">Retake the advanced exam</button></div>`;top0(R);
    $('retakeA').onclick=()=>runAdv(advList(DAYS[day-1][3]))})}}})};
document.addEventListener('click',e=>{if(e.target.closest('#startA'))runAdv(advList(DAYS[day-1][3]))});
