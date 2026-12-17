// Saved progress: letters mastered, days passed.
/* =============== PROGRESS =============== */
let prog=store.get('prog',{}),passed=store.get('days',{});
const mastered=i=>(prog[i]||0)>=3;
const nMast=()=>L.filter((_,i)=>mastered(i)).length;
const nDays=()=>Object.keys(passed).length;
const gramOpen=()=>passed[30]&&nMast()===24;
const credit=(li,ok)=>{if(li==null)return;prog[li]=ok?(prog[li]||0)+1:Math.max(0,(prog[li]||0)-1);store.set('prog',prog)};
// Streak and daily goal: local dates, counted when a question is answered.
const GOAL=20;
const ymd=(off=0)=>{const d=new Date();d.setDate(d.getDate()+off);return d.toLocaleDateString('en-CA')};
let act=store.get('act',{last:'',streak:0,best:0,date:'',n:0});
const touch=()=>{const t=ymd();if(act.last!==t){act.streak=act.last===ymd(-1)?act.streak+1:1;act.best=Math.max(act.best,act.streak);act.last=t}
 if(act.date!==t){act.date=t;act.n=0}act.n++;store.set('act',act)};
const streak=()=>act.last===ymd()||act.last===ymd(-1)?act.streak:0;
const todayN=()=>act.date===ymd()?act.n:0;
const renderProg=()=>{const n=nMast(),d=nDays();$('mCount').textContent=n;$('mBar').style.width=n/24*100+'%';$('dCount').textContent=d;$('dBar').style.width=d/30*100+'%';
 const st=streak(),tn=todayN();$('stk').textContent=st;$('hStreak').textContent=st;$('hMiss').textContent=Object.keys(store.get('miss',{})).length;
 $('hToday').textContent=Math.min(tn,GOAL);$('gBar').style.width=Math.min(1,tn/GOAL)*100+'%';$('gBar').parentElement.classList.toggle('done',tn>=GOAL);
 $('mini').innerHTML=L.map((x,i)=>`<span class="${mastered(i)?'k':''}">${x.l}</span>`).join('');
 document.querySelectorAll('.tile').forEach(t=>t.classList.toggle('done',mastered(+t.dataset.i)));
 $('gNav').innerHTML=gramOpen()?'Grammar':LOCK+'Grammar';const ad=$('abDay');if(ad)ad.textContent=day};
