// First-run welcome screen.
const showOnb=()=>{const m=$('readMean').value;$('onbLang').querySelectorAll('[data-ml]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ml===m));openS('onb')};
$('onbLang').addEventListener('click',e=>{const b=e.target.closest('[data-ml]');if(!b)return;$('readMean').value=b.dataset.ml;applyT();
 $('onbLang').querySelectorAll('[data-ml]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('onbHear').onclick=e=>speak('Καλημέρα','Good morning','صباح الخير',e.currentTarget);
$('onbGo').onclick=()=>{store.set('onb',1);closeS('onb')};
$('onbAgain').onclick=()=>{closeS('settings');showOnb()};
