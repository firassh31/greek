// Grammar tab (locked until the basics are mastered).
/* =============== GRAMMAR =============== */
const renderGram=()=>{const a=!!passed[30],b=nMast()===24;
 $('gramBody').innerHTML=gramOpen()?`<h2>Grammar is unlocked</h2><p class="lead">You have finished the month and mastered every letter. Next we build Unit 1 together: the articles ο / η / το, and the verbs είμαι (to be) and έχω (to have).</p><p class="ar" lang="ar" style="font-size:17px">أحسنت! أنهيت الشهر وأتقنت كل الحروف. الخطوة التالية: أدوات التعريف ο / η / το، والفعلان είμαι (يكون) و έχω (يملك).</p>`
 :`<div class="lockbox"><h2>${LOCK.replace('<svg','<svg style="width:26px;height:26px;fill:currentColor;vertical-align:-3px"')} Grammar opens when you control the basics</h2>
  <p class="lead">Grammar and verbs come after your first month, once reading is automatic.</p><p class="ar" lang="ar">تُفتح القواعد والأفعال بعد الشهر الأول، عندما تصبح القراءة سهلة عليك.</p>
  <ul><li class="${a?'ok':''}">Pass the Day 30 final test ${a?'— done':`— ${nDays()} of 30 days passed`}</li><li class="${b?'ok':''}">Master all 24 letters ${b?'— done':`— ${nMast()} of 24 so far (3 right answers each)`}</li></ul>
  <p class="note">What comes next: the articles ο / η / το, the verbs είμαι “to be” and έχω “to have”, then present-tense verbs.</p></div>`};
