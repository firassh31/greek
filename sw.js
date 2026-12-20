// Offline support: network first, cached copy when offline.
// Bump C when the file list changes.
const C='greek-v5';
const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','css/app.css',
 'js/core.js','js/sheets.js','js/content/letters.js','js/content/pairs-rules.js','js/content/dialogues.js','js/content/days.js',
 'js/speech.js','js/progress.js','js/timer.js','js/place.js','js/ui.js','js/quiz.js','js/vgame.js','js/adv.js','js/tips.js','js/content/spell.js','js/views/today.js','js/views/letters.js','js/views/talk.js',
 'js/views/practice.js','js/views/grammar.js','js/backup.js','js/onboarding.js','js/app.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
