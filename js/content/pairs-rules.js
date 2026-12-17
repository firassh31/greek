// Letter pairs and reading rules.
// Letter pairs: [pair, sound, EN, AR, examples]
const COMBOS=[
 {h:'Vowel pairs: one sound, not two',items:[
  ['αι','e','Like ε: “e” in bed','مثل ε: «إِ»',[W('και','ke','and','و'),W('είμαι','íme','I am','أنا (أكون)')]],
  ['ει','i','Like ι: “ee” in see','ياء طويلة',[W('είναι','íne','is','هو / هي'),W('ειρήνη','iríni','peace','سلام')]],
  ['οι','i','Also “ee” in see','ياء طويلة أيضاً',[W('οικογένεια','ikoyénia','family','عائلة'),W('φοιτητής','fititís','student','طالب جامعي')]],
  ['ου','u','“oo” as in food','واو طويلة',[W('ουρανός','uranós','sky','سماء'),W('μουσική','musikí','music','موسيقى')]],
  ['υι','i (rare)','Rare; “ee” in see','نادر: ياء طويلة',[W('υιοθεσία','iothesía','adoption','تبنّي')]]]},
 {h:'αυ and ευ: a vowel plus v or f',items:[
  ['αυ','av / af','“av” before vowels and β γ δ ζ λ μ ν ρ; “af” before θ κ ξ π σ τ φ χ ψ','«اڤ» قبل حروف العلة والحروف المجهورة، «اف» قبل θ κ ξ π σ τ φ χ ψ',[W('αύριο','ávrio','tomorrow','غداً'),W('αυτός','aftós','he, this one','هو، هذا')]],
  ['ευ','ev / ef','Same rule: “ev” or “ef”','نفس القاعدة: «إڤ» أو «إف»',[W('Ευρώπη','Evrópi','Europe','أوروبا'),W('ευχαριστώ','efharistó','thank you','شكراً')]]]},
 {h:'Consonant pairs: b, d and g',items:[
  ['μπ','b / mb','“b” at the start of a word, “mb” inside','باء في أول الكلمة، «مب» في وسطها',[W('μπανάνα','banána','banana','موز'),W('λάμπα','lámba','lamp','مصباح')]],
  ['ντ','d / nd','“d” at the start, “nd” inside','دال في البداية، «ند» في الوسط',[W('ντομάτα','domáta','tomato','طماطم، بندورة'),W('πέντε','pénde','five','خمسة')]],
  ['γκ','g / ng','“g” at the start, “ng” inside','g (كالجيم المصرية) في البداية، «نغ» في الوسط',[W('γκαράζ','garáz','garage','مرآب'),W('άγκυρα','ángira','anchor','مرساة')]],
  ['γγ','ng','“ng” as in finger','«نغ»',[W('Αγγλία','Anglía','England','إنجلترا'),W('φεγγάρι','fengári','moon','قمر')]],
  ['γχ','nh','“n” plus the throaty χ','نون + خاء',[W('έλεγχος','élenhos','check, control','فحص، رقابة')]],
  ['τσ','ts','“ts” as in cats','«تس»',[W('τσάι','tsái','tea','شاي'),W('τσάντα','tsánda','bag','حقيبة')]],
  ['τζ','dz','“dz”, or j in jam','«دز»، أو جيم',[W('τζάμι','dzámi','window glass','زجاج النافذة'),W('τζατζίκι','dzadzíki','tzatziki','تزاتزيكي')]]]},
 {h:'Sounds that shift',items:[
  ['γι / γε','y','γ before ι, ε, or an “ee” sound is a “y”','γ قبل e أو i تُلفظ ياء',[W('γιαγιά','yayá','grandma','جدّة'),W('γεια','ya','hi','مرحباً')]],
  ['ια / ιο','ya / yo','After a consonant, ι often glides: “ya”, “yo”','بعد حرف ساكن تنزلق ι: «يا»، «يو»',[W('ποιος','pyos','who','مَن'),W('παιδιά','pedhyá','children','أطفال')]],
  ['σμ / σβ','zm / zv','σ sounds like “z” before μ, β, γ, δ','σ تُلفظ زاياً قبل μ β γ δ',[W('κόσμος','kózmos','world, people','عالم، ناس'),W('σβήνω','zvíno','I switch off','أُطفئ')]]]}
];
const CALL=COMBOS.flatMap(g=>g.items);
const CM=Object.fromEntries(CALL.map(c=>[c[0],c]));

const RULES={
 stress:['The stress mark ´ (τόνος)','Every word of two or more syllables has one stress mark showing the loud syllable. Moving it changes the meaning.','كل كلمة من مقطعين أو أكثر عليها علامة نبر تبيّن المقطع القوي، وتغييرها يغيّر المعنى.',[W('πότε','póte','when?','متى؟'),W('ποτέ','poté','never','أبداً')]],
 all:['Read every letter','Apart from the pairs, Greek is read exactly as written: no silent letters.','ما عدا الثنائيات، تُقرأ اليونانية كما تُكتب تماماً: لا حروف صامتة.',[W('τηλέφωνο','tiléfono','telephone','هاتف'),W('πατάτα','patáta','potato','بطاطا')]],
 q:['The question mark is ;','A Greek question ends with “;”, which looks like a semicolon.','علامة السؤال في اليونانية هي «;».',[W('Τι κάνεις;','Ti kánis?','How are you?','كيف حالك؟')]],
 ee:['Five ways to write “ee”','η, ι, υ, ει, οι all sound “ee”. ο and ω both sound “o”. ε and αι both sound “e”.','خمس كتابات تُلفظ ياء طويلة: η ι υ ει οι. واثنتان «أو»: ο ω. واثنتان «إِ»: ε αι.',[W('ήλιος','ílios','sun','شمس'),W('οικογένεια','ikoyénia','family','عائلة')]],
 bdg:['No letters for b, d, g','β is v, δ is dh, γ is gh or y. To write b, d and g, Greek uses μπ, ντ, γκ.','لا حروف للباء والدال وg: تُكتب μπ و ντ و γκ.',[W('μπύρα','bíra','beer','بيرة'),W('ντους','dus','shower','دُش')]],
 dots:['The two dots ¨ (διαλυτικά)','Two dots over ι or υ break a pair apart, so each letter is said on its own.','النقطتان فوق ι أو υ تفصلان الثنائي فيُلفظ كل حرف وحده.',[W('καΐκι','kaíki','fishing boat','قارب صيد'),W('κοροϊδεύω','koroidhévo','I tease','أسخر من')]],
 join:['Words join together','A final ν on τον, την, δεν joins the next word: π→b, τ→d, κ→g.','ν في آخر τον و την و δεν تتصل بالكلمة التالية: π تصبح باء، τ دال، κ تصبح g.',[W('τον πατέρα','tom batéra','the father (object)','الأبَ'),W('τον καφέ','ton gafé','the coffee (object)','القهوةَ'),W('δεν τρώω','dhen dróo','I don’t eat','لا آكل')]]
};
