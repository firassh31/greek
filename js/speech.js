// Text-to-speech: Greek voice plus optional English or Arabic meaning.
/* =============== SPEECH =============== */
const VO={};
const pickVoices=()=>{try{const vs=speechSynthesis.getVoices();for(const k of['el','en','ar'])VO[k]=vs.find(v=>v.lang.toLowerCase().startsWith(k))||null;
 const miss=[!VO.el&&'Greek',$('readMean').value==='ar'&&!VO.ar&&'Arabic'].filter(Boolean);
 $('voiceNote').style.display=vs.length&&miss.length?'block':'none';
 $('voiceNote').textContent=`Your device has no ${miss.join(' or ')} voice installed, so audio may be silent or sound wrong. Add one in your device's language or speech settings, and use the Latin spelling as your guide meanwhile.`}catch(e){}};
const hasTTS='speechSynthesis' in window;
if(hasTTS){pickVoices();speechSynthesis.onvoiceschanged=pickVoices}else{$('voiceNote').style.display='block';$('voiceNote').textContent='This browser cannot read text aloud. Try Chrome, Edge or Safari.'}
let lit=null;
const utt=(t,lang,rate)=>{const u=new SpeechSynthesisUtterance(t);u.lang={el:'el-GR',en:'en-US',ar:'ar-SA'}[lang];if(VO[lang])u.voice=VO[lang];u.rate=rate;return u};
const speak=(g,en,ar,btn,done)=>{if(!hasTTS)return;try{speechSynthesis.cancel();if(lit)lit.classList.remove('on');lit=btn||null;if(lit)lit.classList.add('on');
 const slow=$('slow').checked,list=[utt(g,'el',slow?.55:.9)],m=$('readMean').value;
 if(m==='en'&&en)list.push(utt(en,'en',.95));if(m==='ar'&&ar)list.push(utt(ar,'ar',.95));
 const last=list[list.length-1];last.onend=last.onerror=()=>{if(btn)btn.classList.remove('on');if(done)done()};
 list.forEach(u=>speechSynthesis.speak(u))}catch(e){}};
const spk=(g,en,ar,label)=>`<button class="spk" data-say="${esc(g)}" data-en="${esc(en||'')}" data-ar="${esc(ar||'')}" aria-label="Listen: ${esc(label||g)}" title="Listen">${SPK}</button>`;
const item=(w,inner)=>`<div class="it peek">${spk(w.g,w.en,w.ar,w.t)}<div style="flex:1"><span class="w gw" tabindex="0" role="button" data-g="${esc(w.g)}" data-t="${esc(w.t||'')}" data-en="${esc(w.en||'')}" data-ar="${esc(w.ar||'')}">${inner||w.g}</span><span class="tr">${w.t}</span><div class="mean"><span class="en">${w.en}</span><span class="ar" lang="ar">${w.ar}</span></div></div></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(b){speak(b.dataset.say,b.dataset.en,b.dataset.ar,b);return}
 const p=e.target.closest('.peek');if(p&&!e.target.closest('.gw,#tip'))p.classList.toggle('show')});
