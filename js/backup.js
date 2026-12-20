// Backup and restore of everything saved on this device.
const BK_KEYS=['ver','prog','days','miss','warm','act','day','cur','les','tog2','onb','tmr','tlen','flags','seen','qsave','vg','adv'];
const bkMsg=t=>{$('bkMsg').textContent=t};
const backupJSON=()=>JSON.stringify({app:'greek-step-by-step',v:2,at:new Date().toISOString(),data:Object.fromEntries(BK_KEYS.map(k=>[k,store.get(k,null)]))});
const restoreJSON=txt=>{txt=txt.trim();if(!txt.startsWith('{'))txt=decodeURIComponent(escape(atob(txt)));
 const o=JSON.parse(txt);if(o.app!=='greek-step-by-step'||!o.data)throw new Error('not a backup');
 BK_KEYS.forEach(k=>{if(o.data[k]!=null)store.set(k,o.data[k])});bkMsg('Progress restored. Reloading…');setTimeout(()=>location.reload(),600)};
$('bkSave').onclick=()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([backupJSON()],{type:'application/json'}));
 a.download='greek-progress-'+new Date().toLocaleDateString('en-CA')+'.json';document.body.append(a);a.click();a.remove();bkMsg('Backup file saved to your downloads.')}catch(e){bkMsg('Saving a file is not possible here. Use “Copy backup code” instead.')}};
$('bkCopy').onclick=async()=>{const code=btoa(unescape(encodeURIComponent(backupJSON())));
 try{await navigator.clipboard.writeText(code);bkMsg('Backup code copied. Paste it somewhere safe, such as your notes.')}catch(e){$('bkCode').value=code;bkMsg('Copy the code from the box above and keep it somewhere safe.')}};
$('bkFile').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{restoreJSON(await f.text())}catch(err){bkMsg('That file is not a backup from this app.')}};
$('bkLoad').onclick=()=>{try{restoreJSON($('bkCode').value)}catch(err){bkMsg('That code is not a valid backup.')}};
