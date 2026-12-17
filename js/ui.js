// Reusable card renderers: letters, pairs, rules, dialogues.
/* =============== RENDERERS =============== */
const varsHTML=(x,open)=>{const vs=V[x.U];return `<details ${open?'open':''}><summary>All the ways to read ${x.U} ${x.l} (${vs.length})</summary><ol class="vars">${vs.map(([s,en,ar,ex])=>`<li><span class="vs gk">${s}</span><div><p>${en}</p><p class="ar" lang="ar">${ar}</p>${ex.map(item).join('')}</div></li>`).join('')}</ol></details>`};
const letterCard=(i,open)=>{const x=L[i];return `<div class="lc"><div class="lh"><div class="glyph gk">${x.U}<small>${x.l}${x.U==='Σ'?' ς':''}</small></div>
 <div style="flex:1;min-width:200px"><div class="nm">${spk(x.name,'','','letter name '+x.nameT)}${x.name} <span class="tr">· ${x.nameT}</span></div>
 <div class="snd peek"><b>Sound: ${x.s}</b><div class="en">${x.en}</div><div class="ar" lang="ar">${x.ar}</div></div></div></div>
 ${item(x.w)}${varsHTML(x,open)}</div>`};
const comboCard=c=>`<div class="combo"><div class="hd">${spk(c[4][0].g,c[4][0].en,c[4][0].ar)}<span class="c gk">${c[0]}</span><div><div class="s">sounds <em>${c[1]}</em></div><div class="d">${c[2]}</div><div class="d ar" lang="ar">${c[3]}</div></div></div><div class="exs">${c[4].map(item).join('')}</div></div>`;
const ruleCard=k=>{const [h,en,ar,ex]=RULES[k];return `<div class="rule"><h3>${h}</h3><p>${en}</p><p class="ar" lang="ar">${ar}</p>${ex.map(item).join('')}</div>`};
const dlgHTML=l=>`<div class="row" style="margin-top:0"><button class="play" data-play="${l.id}">${SPK}Play whole dialogue</button></div>
 <h3 style="margin-top:14px">${l.t}</h3><p class="note">${l.note}</p><p class="note ar" lang="ar">${l.noteAr}</p>
 <div class="dlg">${l.d.map(([w,g,t,en,ar])=>`<div class="line ${w==='B'?'b':''}"><span class="who">${w==='A'?'Α':'Β'}</span><div class="bub peek">${spk(g,en,ar,t)}<div style="flex:1"><span class="g">${g}</span><span class="tr">${t}</span><span class="en">${en}</span><span class="ar" lang="ar">${ar}</span></div></div></div>`).join('')}</div>
 <h3 style="margin-top:24px">Key words</h3>
 <div style="overflow-x:auto"><table class="vtable"><thead><tr><th></th><th>Greek</th><th>Say it</th><th>English</th><th>Arabic</th></tr></thead><tbody>${l.v.map(w=>`<tr class="peek"><td>${spk(w.g,w.en,w.ar,w.t)}</td><td>${w.g}</td><td class="tr">${w.t}</td><td class="en">${w.en}</td><td class="ar" lang="ar">${w.ar}</td></tr>`).join('')}</tbody></table></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-play]');if(!b)return;const l=LM[b.dataset.play],bs=[...b.parentElement.parentElement.querySelectorAll('.dlg .spk')];
 const step=i=>{if(i>=l.d.length)return;const [,g,,en,ar]=l.d[i];speak(g,en,ar,bs[i],()=>setTimeout(()=>step(i+1),400))};step(0)});
