// Today: warm-up, lesson, session test and mistake drills.
/* =============== TODAY =============== */
const firstOpen=()=>{for(let d=1;d<=30;d++)if(!passed[d])return d;return 30};
let day=store.get('day',firstOpen()),warm=store.get('warm',{});
const unlocked=d=>d===1||!!passed[d-1];
const seenTo=d=>[...new Set(DAYS.slice(0,d).flatMap(x=>x[3].L||[]))];
const setOP=d=>{const s=seenTo(d);OP=s.length>=4?s:ALLL};
const testList=s=>{const ids=dayIds(s),n=s.n||Math.min(15,Math.max(10,ids.length));const list=sample(ids,n);while(list.length<n)list.push(rnd(ids));return shuf(list)};
const passOf=(s,n)=>s.pass||Math.ceil(n*.9);
const warmList=d=>{const m=sample(Object.keys(miss),4),y=sample(dayIds(DAYS[d-2][3]),d>2?4:8),e=d>2?sample([...new Set(DAYS.slice(0,d-2).flatMap(x=>dayIds(x[3])))],4):[];
 return shuf([...new Set([...m,...y,...e])]).slice(0,10)};
const STEP=(a,b,c)=>`<ol class="steps">${[['Warm-up review',a],['Study the lesson',b],['Session test',c]].map(([t,st])=>`<li class="${st}">${t}</li>`).join('')}</ol>`;
const W1=()=>day>1?'ok':'skip';
const renderDays=()=>{renderDaysH();const c=$('days').querySelector('[aria-pressed=true]');if(c)$('days').scrollLeft=c.offsetLeft-$('days').clientWidth/2+24};
const renderDaysH=()=>$('days').innerHTML=DAYS.map((_,k)=>{const d=k+1;return `<button data-d="${d}" class="${passed[d]?'pass':''} ${unlocked(d)?'':'lock'}" aria-pressed="${d===day}" aria-label="Day ${d}${passed[d]?', passed':''}${advP[d]?', advanced exam passed':''}${unlocked(d)?'':', locked'}">${d}${advP[d]?'<i class="star" aria-hidden="true">★</i>':''}</button>`}).join('');
const renderDay=()=>{const [t,en,ar,s]=DAYS[day-1];renderDays();
 $('dayHd').innerHTML=`<h2><span class="num">Day ${day}</span> · ${t}</h2><p class="lead">${en}</p><p class="ar" lang="ar" style="color:var(--mute);font-size:17px">${ar}</p>${passed[day]?`<p class="note" style="color:var(--ok);font-weight:700">Passed with ${passed[day]} — you can move on or repeat it.</p>`:''}`;
 let h='';
 if(s.R)h+=`<div class="rules">${s.R.map(ruleCard).join('')}</div>`;
 if(s.L&&(!s.review||s.vq&&s.L.length<=12))h+=s.L.map(i=>letterCard(i,!!s.vq)).join('');
 else if(s.L)h+=`<div><h3>The alphabet</h3><p class="note">Press a letter to open it in Letters with every sound.</p><div class="minitiles">${s.L.map(i=>`<a href="#letters" data-li="${i}" class="gk" aria-label="${L[i].nameT}">${L[i].U}${L[i].l}</a>`).join('')}</div><div class="row"><button class="play" id="sayAll">${SPK}Say all 24 letter names</button></div></div>`;
 if(s.C&&!s.review)h+=`<div class="cgrid" style="margin-top:0">${s.C.map(k=>comboCard(CM[k])).join('')}</div>`;
 else if(s.C)h+=`<div><h3>Letter pairs</h3><div class="minitiles">${s.C.map(k=>`<a href="#sounds" class="gk" style="width:auto;padding:0 12px">${k}</a>`).join('')}</div></div>`;
 if(s.D&&s.D.length===1)h+=`<div class="lc">${dlgHTML(LM[s.D[0]])}</div>`;
 else if(s.D)h+=`<div><h3>Dialogues</h3><div class="row">${s.D.map(id=>`<a class="pill" style="display:inline-flex;align-items:center;text-decoration:none;color:var(--ink)" href="#talk" data-les="${id}">${LM[id].t}</a>`).join('')}</div></div>`;
 $('learn').innerHTML=h;$('abDay').textContent=day;
 const sa=$('sayAll');if(sa)sa.onclick=()=>speak(L.map(x=>x.name).join(', '),'','',sa);
 renderSession()};
const openSheet=t=>{$('qsT').textContent=t;openS('qsheet');const b=$('qsB');b.scrollTop=0;return b};
const closeSheet=()=>closeS('qsheet');
$('qsheet').addEventListener('click',e=>{if(e.target.closest('[data-close]')||e.target===$('qsheet')){closeSheet();renderSession()}});
$('setBtn').onclick=()=>openS('settings');
const top0=el=>{el.scrollTop=0};
const renderSession0=()=>{const s=DAYS[day-1][3],C=$('sess');setOP(day);const mc=Object.keys(miss).length;
 if(day>1&&!warm[day]){C.innerHTML=STEP('now','','')+`<h3>Step 1 · Warm-up review</h3><p class="note">Up to 10 questions on earlier lessons${mc?`, including your past mistakes (${mc} still to fix)`:''}. Wrong answers keep coming back until you get each one right twice.</p><button class="play big" id="startW">Start warm-up</button>`;
  $('startW').onclick=()=>runWarm();return}
 const n=testList(s).length,pass=passOf(s,n),pd=passed[day];
 C.innerHTML=STEP(W1(),pd?'ok':'now',pd?'ok':'')+(pd?`<h3>Day ${day} passed with ${pd}</h3><p class="note">Retake the test any time, or move on.</p>`:`<h3>Step 2 · Study the lesson below</h3><p class="note">Press every speaker and repeat out loud. Then take the test: ${n} questions, ${pass} right to pass (90%). If you score less, you study and drill your mistakes, then retake.</p>`)
  +`<div class="row"><button class="play big" id="startT">${pd?'Retake the test':'Start the test'}</button>${pd&&day<30?`<button class="pill" id="nextD">Go to Day ${day+1}</button>`:''}</div>`;
 $('startT').onclick=()=>runTest(testList(s),pass);const nd=$('nextD');if(nd)nd.onclick=()=>{setDay(day+1);scrollTo(0,0)}};
// Wrap: timer + resume block on top, flags on the lesson cards.
const renderSession=()=>{renderSession0();$('sess').insertAdjacentHTML('afterbegin',placeHTML());if($('startT'))$('sess').insertAdjacentHTML('beforeend',advHTML());tTick();decorate()};
const runWarm=res=>{if(!tmr)tStart();const list=res?res.list:warmList(day),R=openSheet('Warm-up review · Day '+day);if(!res)saveQ('warm',{list,i:0,score:0,wrong:[]});
 R.innerHTML=STEP('now','','')+'<div id="sq"></div>';
 Quiz($('sq'),{list,resume:res,onProgress:st=>saveQ('warm',{list,...st}),onEnd:(sc,wr)=>{saveQ();warm[day]=1;store.set('warm',warm);
  R.innerHTML=STEP('ok','now','')+`<div class="qcard"><div class="res"><big>${sc} / ${list.length}</big>Warm-up done.</div><button class="play" id="cont">Continue to today’s lesson</button></div>`+(wr.length?`<h3 style="margin-top:18px">Look at these again</h3>${wrongList(wr)}`:'');top0(R);
  $('cont').onclick=()=>{closeSheet();renderSession();$('dayHd').scrollIntoView({behavior:'smooth'})}}})};
const runTest=(list,pass,res)=>{if(!tmr)tStart();const R=openSheet('Session test · Day '+day),n=list.length;if(!res)saveQ('test',{list,pass,i:0,score:0,wrong:[]});
 R.innerHTML=STEP(W1(),'ok','now')+`<p class="note">Pass mark: ${pass} of ${n}.</p><div id="sq"></div>`;
 Quiz($('sq'),{list,resume:res,onProgress:st=>saveQ('test',{list,pass,...st}),onEnd:(sc,wr)=>{top0(R);saveQ();
  if(sc>=pass){passed[day]=sc+' / '+n;store.set('days',passed);delete flags[day];store.set('flags',flags);renderProg();renderDays();
   R.innerHTML=STEP(W1(),'ok','ok')+`<div class="qcard"><div class="res"><big>${sc} / ${n}</big>Passed! Μπράβο!${tmr?`<small class="tused">Session time: ${fmt(tUsed())}</small>`:''}</div>${day<30?`<button class="play" id="goNext">Go to Day ${day+1}</button>`:'<p>You finished the month! Grammar opens once all 24 letters are mastered.</p>'}</div>`+(wr.length?`<h3 style="margin-top:18px">Your mistakes — they come back in the next warm-up</h3>${wrongList(wr)}`:'');
   tPause();const g=$('goNext');if(g)g.onclick=()=>{tStop();closeSheet();setDay(day+1);scrollTo(0,0)}}
  else{const ids=[...new Set(wr.map(w=>w.q.id))];
   R.innerHTML=STEP(W1(),'ok','now')+`<div class="qcard"><div class="res"><big>${sc} / ${n}</big>Not yet — you need ${pass}. Let’s fix what you missed.</div></div>
   <h3 style="margin-top:18px">Learn these again</h3><p class="note">Read each one, press the speaker and say it aloud.</p>${wrongList(wr)}
   <button class="play big" id="drill" style="margin-top:14px">I’ve studied them — drill my mistakes</button>`;
   $('drill').onclick=()=>drill(ids,()=>{R.innerHTML=STEP(W1(),'ok','now')+`<div class="qcard"><div class="res">All your mistakes are fixed.</div><p>Now retake the full test with new questions.</p><button class="play" id="retake">Retake the test</button></div>`;top0(R);
    $('retake').onclick=()=>runTest(testList(DAYS[day-1][3]),pass)})}}})};
const drill=(ids,done)=>{const R=$('qsB');top0(R);
 R.innerHTML=STEP(W1(),'ok','now')+`<h3>Drill your mistakes</h3><p class="note">Answer every one correctly. Any you miss come round again.</p><div id="sq"></div>`;
 Quiz($('sq'),{list:shuf(ids),onEnd:(sc,wr)=>wr.length?drill([...new Set(wr.map(w=>w.q.id))],done):done()})};
const setDay=d=>{day=d;store.set('day',d);renderDay()};
$('days').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(b&&unlocked(+b.dataset.d))setDay(+b.dataset.d)});
$('learn').addEventListener('click',e=>{const a=e.target.closest('[data-li]');if(a){sel(+a.dataset.li)}const l=e.target.closest('[data-les]');if(l){les=l.dataset.les;store.set('les',les);renderTalk()}});
