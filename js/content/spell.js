// Which letters make each sound: used by the "ways to read" game and the advanced exams.
// VK[letter][n] matches V[letter][n]: k = the letters that make the sound (one per example word, first that fits),
// o = tricky wrong choices, s = the sound to ask about (when different from V), c = the letter pair or rule it belongs to.
const VK={
'Α':[{k:['α'],o:['αι','αυ','ε']},{k:['αι'],o:['ε','ει','α'],c:'αι'},{k:['αυ'],o:['ευ','αι','α'],c:'αυ'},{k:['αι','αϊ'],o:['αι','ει','οι'],s:'a + i (two sounds)',c:'dots'}],
'Β':[{k:['β'],o:['μπ','φ','π']}],
'Γ':[{k:['γ'],o:['γκ','χ','γγ']},{k:['γ'],o:['ι','χ','ει'],c:'γι / γε'},{k:['γκ'],o:['γ','κ','γγ'],c:'γκ'},{k:['γγ','γκ'],o:['γ','νγ','γχ'],c:'γγ'},{k:['γ'],o:['ν','γκ','χ'],c:'γχ'}],
'Δ':[{k:['δ'],o:['θ','ντ','τ']}],
'Ε':[{k:['ε'],o:['αι','ει','η']},{k:['ει'],o:['ε','η','αι'],c:'ει'},{k:['ευ'],o:['αυ','ε','ου'],c:'ευ'}],
'Ζ':[{k:['ζ'],o:['σ','τζ','ξ']},{k:['τζ'],o:['ζ','τσ','ντ'],c:'τζ'}],
'Η':[{k:['η'],o:['ι','ε','ει']}],
'Θ':[{k:['θ'],o:['δ','τ','φ']}],
'Ι':[{k:['ι'],o:['η','ει','υ']},{k:['ια'],o:['α','ει','γι'],s:'ya',c:'ια / ιο'},{k:['νι','λι'],o:['ν','λ','γι'],c:'ια / ιο'},{k:['αι','οι','ει'],o:['ι','α','ο'],s:'e / ee (one sound)',c:'ει'},{k:['ϊ'],o:['ι','αι','ί'],s:'i (said on its own)',c:'dots'}],
'Κ':[{k:['κ'],o:['γκ','χ','ξ']},{k:['κ'],o:['χ','γκ','ξ']},{k:['γκ','ν κ'],o:['κ','γγ','χ'],c:'γκ'}],
'Λ':[{k:['λ'],o:['ρ','ν','δ']},{k:['λι'],o:['λ','γι','ι'],c:'ια / ιο'}],
'Μ':[{k:['μ'],o:['ν','μπ','π']},{k:['μπ'],o:['β','π','ντ'],c:'μπ'},{k:['μπ'],o:['β','π','μ'],c:'μπ'}],
'Ν':[{k:['ν'],o:['μ','υ','ντ']},{k:['ντ'],o:['δ','τ','μπ'],c:'ντ'},{k:['ντ'],o:['δ','τ','ν'],c:'ντ'},{k:['νι'],o:['ν','γι','ι'],c:'ια / ιο'},{k:['ν π'],o:['μπ','π','ν'],s:'m + b',c:'join'}],
'Ξ':[{k:['ξ'],o:['κσ','ψ','χ']}],
'Ο':[{k:['ο'],o:['ου','οι','α']},{k:['οι'],o:['ει','ο','ου'],c:'οι'},{k:['ου'],o:['υ','ο','οι'],c:'ου'},{k:['οϊ'],o:['οι','ου','ϊ'],c:'dots'}],
'Π':[{k:['π'],o:['μπ','φ','β']},{k:['μπ'],o:['π','β','ντ'],c:'μπ'},{k:['ν π'],o:['π','μπ','β'],c:'join'}],
'Ρ':[{k:['ρ'],o:['λ','π','ν']}],
'Σ':[{k:['σ'],o:['ζ','ξ','τσ']},{k:['ς'],o:['σ','ζ','ξ'],s:'s at the end of a word'},{k:['σ'],o:['ζ','ξ','τζ'],c:'σμ / σβ'},{k:['τσ'],o:['σ','ζ','τζ'],c:'τσ'}],
'Τ':[{k:['τ'],o:['θ','δ','ντ']},{k:['ντ'],o:['δ','τ','μπ'],c:'ντ'},{k:['τσ'],o:['τζ','σ','ξ'],c:'τσ'},{k:['τζ'],o:['ζ','τσ','ντ'],c:'τζ'}],
'Υ':[{k:['υ'],o:['ου','ι','ν']},{k:['ου'],o:['υ','ο','ευ'],c:'ου'},{k:['αυ','ευ'],o:['υ','β','φ'],c:'αυ'},{k:['υι'],o:['οι','ει','υ'],c:'υι'}],
'Φ':[{k:['φ'],o:['θ','π','β']}],
'Χ':[{k:['χ'],o:['κ','γ','ξ']},{k:['χ'],o:['γ','κ','ι']},{k:['γχ'],o:['χ','γγ','γκ'],s:'nh',c:'γχ'}],
'Ψ':[{k:['ψ'],o:['πσ','ξ','φ']}],
'Ω':[{k:['ω'],o:['ο','ου','οι']}]
};
// Advanced "same sound" and "how is this sound written" questions: [question, shown, answer, tricky wrong choices]
const SAME=[
 ['Which one sounds exactly like this?','αι','ε',['ει','α','η']],
 ['Which one sounds exactly like this?','ει','ι',['ε','αι','ευ']],
 ['Which one sounds exactly like this?','οι','η',['ο','ου','ω']],
 ['Which one sounds exactly like this?','υ','ι',['ου','β','ν']],
 ['Which one sounds exactly like this?','ω','ο',['ου','οι','υ']],
 ['Which one sounds exactly like this?','ξ','κσ',['χ','ζ','ψ']],
 ['Which one sounds exactly like this?','ψ','πσ',['φ','ξ','β']],
 ['Which one sounds exactly like this?','η','ει',['ε','αι','ευ']],
 ['How does Greek write this sound at the start of a word?','b','μπ',['β','π','ντ']],
 ['How does Greek write this sound at the start of a word?','d','ντ',['δ','τ','θ']],
 ['How does Greek write this sound at the start of a word?','g (as in go)','γκ',['γ','κ','χ']],
 ['Which letters write this sound?','v','β',['μπ','φ','υ']],
 ['Which letters write this sound?','ng (as in finger)','γγ',['νγ','ν','μπ']],
 ['Which letters write this sound?','dh — ذ','δ',['θ','ντ','τ']],
 ['Which letters write this sound?','th — ث','θ',['δ','τ','φ']],
 ['Which letters write this sound?','ts','τσ',['τζ','ξ','σ']],
 ['Which letters write this sound?','dz','τζ',['ζ','τσ','ντ']],
 ['Which letters write this sound?','oo — و','ου',['υ','ο','ω']],
 ['Which letters write this sound?','h — خ','χ',['κ','γ','η']],
 ['Which letters write this sound?','e — as in bed','αι',['ει','οι','η']]
];
// Words that join: a final ν changes the next word's first sound. [phrase, how it is said, wrong readings, EN, AR]
const JOIN=[
 ['τον πατέρα','tom batéra',['ton patéra','tom patéra','ton batéra'],'the father','الأبَ'],
 ['τον καφέ','ton gafé',['ton kafé','tong kafé','tom gafé'],'the coffee','القهوةَ'],
 ['δεν τρώω','dhen dróo',['dhen tróo','dhem dróo','then tróo'],'I don’t eat','لا آكل'],
 ['την πόλη','tim bóli',['tin póli','tim póli','tin bóli'],'the city','المدينةَ'],
 ['τον παππού','tom babú',['ton papú','tom papú','ton babú'],'grandpa','الجدَّ'],
 ['δεν πειράζει','dhem birázi',['dhen pirázi','dhem pirázi','dhen birázi'],'it doesn’t matter','لا يهم'],
 ['δεν καταλαβαίνω','dhen gatalavéno',['dhen katalavéno','dheng katalavéno','dhem gatalavéno'],'I don’t understand','لا أفهم'],
 ['δεν ξέρω','dhen gzéro',['dhen kséro','dhen zéro','dheng kséro'],'I don’t know','لا أعرف'],
 ['την τσάντα','tin dzánda',['tin tsánda','tin tsánta','tim dzánda'],'the bag','الحقيبةَ'],
 ['δεν θέλω','dhen thélo',['dhen dhélo','dhem thélo','dhen délo'],'I don’t want (θ does not change)','لا أريد (θ لا تتغير)'],
 ['δεν πίνω','dhem bíno',['dhen píno','dhem píno','dhen bíno'],'I don’t drink','لا أشرب'],
 ['τον ψαρά','tom bzará',['ton psará','tom psará','ton bsará'],'the fisherman','الصيادَ']
];
// Sounds for "odd one out": [label, how it shows in the Latin spelling, letters that look like they make it but may not]
const SOUNDS={ee:['“ee” — ي طويلة',/i/,'ιυ'],e:['“e” — إِ',/e/,'ε'],o:['“o”',/o/,'ο'],u:['“oo” — و',/u/,'υ'],v:['“v” — ڤ',/v/,'υ'],
 b:['“b” — ب',/b/,'βπ'],d:['“d” — د',/d(?![hz])/,'δτ'],z:['“z” — ز',/(?<!d)z/,'σ'],th:['“th” — ث',/th/,'δτ'],dh:['“dh” — ذ',/dh/,'θ'],
 gh:['“gh” — غ',/gh/,'γ'],f:['“f” — ف',/f/,'υπ'],ks:['“ks”',/ks/,'κχ'],ps:['“ps”',/ps/,'πσ'],ts:['“ts”',/ts/,'τζ'],h:['“h” — خ',/(?<![tdg])h/,'ηκ']};
