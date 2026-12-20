// Advanced exam: an optional extra test for every letter and letter-pair day.
// Tricky questions on which letters make a sound inside real words, and on spellings that sound the same.
G.sp=(U,k,e)=>{k=+k;e=+e;const q=spQ(U,k,e);return{id:`sp|${U}|${k}|${e}`,ask:`Which letters make the sound “${q.snd}” in this word?`,big:q.w.g,word:1,revealH:hl(q.w.g,q.m),gk:1,ans:q.ans,opts:q.opts,say:q.w,li:LU(U)}};
const sameWord=(...ss)=>{for(const s of ss){const w=ALLW.find(w=>base(w.g).includes(base(s)));if(w)return w}return{g:ss[0]}};
G.same=k=>{const [ask,shown,ans,o]=SAME[+k];return{id:'same|'+k,ask,big:shown,word:shown.length>3?1:0,gk:1,ans,opts:[ans,...o],say:sameWord(shown,ans)}};
LEARN.sp=(U,k,e)=>{const q=spQ(U,+k,+e);return `<p><b class="gk">${q.ans} → ${q.snd}</b> · ${q.v[1]}</p><p class="ar" lang="ar">${q.v[2]}</p>${q.v[3].map(w=>itemHL(w,findSp(w.g,q.vk.k))).join('')}`};
LEARN.same=k=>{const [,shown,ans]=SAME[+k],w=sameWord(ans,shown);return `<p><b class="gk">${shown} = ${ans}</b></p>${w.t?itemHL(w,findSp(w.g,[ans,shown])):''}`};

// The questions that fit a day: its letters, its letter pairs and its rules.
const advBank=s=>{const Ls=new Set(s.L||[]),tags=new Set([...(s.C||[]),...(s.R||[])]),sp=[],same=[];
 for(const U in VK)VK[U].forEach((vk,k)=>{if(Ls.has(LU(U))||tags.has(vk.c))V[U][k][3].forEach((_,e)=>sp.push(`sp|${U}|${k}|${e}`))});
 const lc=new Set([...[...Ls].map(i=>L[i].l),...(s.C||[]).join('')]);
 SAME.forEach((x,k)=>{if([...(x[1]+x[2])].some(c=>lc.has(c)))same.push('same|'+k)});
 return{sp,same}};
const hasAdv=s=>advBank(s).sp.length>0;
const advList=s=>{const {sp,same}=advBank(s);const a=sample(sp,7);a.push(...sample(same,10-a.length));
 if(a.length<10)a.push(...sample(sp.filter(x=>!a.includes(x)),10-a.length));return shuf(a)};
let advP=store.get('adv',{});
const advHTML=()=>{const s=DAYS[day-1][3];if(!hasAdv(s))return '';const n=advList(s).length,p=Math.ceil(n*.9),b=advP[day];
 return `<div class="advbox"><div class="advh"><b>★ Advanced exam</b><span class="tag">optional</span></div>
 <p class="note">${n} tricky questions: which letters make each sound inside real words, and spellings that sound the same. ${p} right to pass. Mistakes go into your warm-up like any other.</p>
 <p class="note ar" lang="ar">اختبار إضافي للمتقدمين: أي حروف تصنع الصوت في كلمات حقيقية، وأي كتابات لها نفس الصوت.</p>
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
