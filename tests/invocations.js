const fs=require('fs'),assert=require('assert');
const src=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const fn=new Function(src.slice(src.indexOf('    function invocationOptions364('),src.indexOf('    function getSelectableLevelFeatures('))+'\nreturn invocationOptions364;')();
const c={spellsKnown:[],selectedFeatures:{}};
for(const [name,l] of [['Шёпот могил',9],['Видения далёких миров',15],['Мастер бесчисленных обликов',15],['Знак дурного предзнаменования',5],['Ужасный разум',7],['Одно с тенями',5]]){assert(!fn(c,l-1).includes(name));assert(fn(c,l).includes(name));}
assert(!fn(c,20).includes('Жаждущий клинок'));c.selectedFeatures['warlock-pact-3']='Договор клинка';assert(fn(c,5).includes('Жаждущий клинок'));assert(!fn(c,4).includes('Жаждущий клинок'));assert(!fn(c,20).includes('Мучительный взрыв'));c.spellsKnown.push('eldritch-blast');assert(fn(c,2).includes('Мучительный взрыв'));console.log('17 invocation assertions passed');
