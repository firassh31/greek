// Bottom sheets and full-screen panels: open, close, Escape key, focus.
const openS=id=>{const s=$(id);if(!s.hidden)return s;s._ret=document.activeElement;s.hidden=false;document.body.classList.add('lock');
 setTimeout(()=>(s.querySelector('[data-close]')||s.querySelector('button'))?.focus({preventScroll:true}),40);return s};
const closeS=id=>{const s=$(id);if(s.hidden)return;s.hidden=true;if(!document.querySelector('.sheet:not([hidden])'))document.body.classList.remove('lock');
 try{speechSynthesis.cancel()}catch(e){};try{s._ret&&s._ret.focus({preventScroll:true})}catch(e){}};
// Sheets other than the session panel and the welcome screen close on ✕, a tap outside, or a link inside.
document.addEventListener('click',e=>{const s=e.target.closest('.sheet');if(!s||s.id==='qsheet'||s.id==='onb')return;
 if(e.target===s||e.target.closest('[data-close]')||e.target.closest('a[href^="#"]'))closeS(s.id)});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const s=[...document.querySelectorAll('.sheet:not([hidden])')].pop();if(!s||s.id==='onb')return;
 e.preventDefault();if(s.id==='qsheet'){closeSheet();renderSession()}else closeS(s.id)});
