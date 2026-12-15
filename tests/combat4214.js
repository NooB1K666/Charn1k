// Exercise actual application script and loaded catalogs in an isolated Node VM.
// This is markup/logic smoke coverage only, not a browser or DOM layout test.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),a=require('node:assert/strict');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const main=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).sort((a,b)=>b.length-a.length)[0];
const nodes=new Map(),storage=new Map(),errors=[];
const makeNode=()=>({innerHTML:'',textContent:'',value:'',dataset:{},style:{},hidden:true,classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},setAttribute(){},appendChild(){},remove(){},focus(){},querySelectorAll(){return[]},querySelector(){return null}});
const document={getElementById(id){if(!nodes.has(id))nodes.set(id,makeNode());return nodes.get(id)},querySelectorAll(){return[]},querySelector(){return null},documentElement:makeNode(),body:makeNode(),addEventListener(){},createElement:makeNode};
const ctx=vm.createContext({document,console:{...console,error(...v){errors.push(v.map(String).join(' '))}},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},setTimeout:()=>0,clearTimeout(){},matchMedia:()=>({matches:false,addEventListener(){}}),navigator:{},performance,structuredClone});ctx.window=ctx;
for(const name of ['classes','races','bestiary'])vm.runInContext(fs.readFileSync(path.join(root,'data',name+'.js'),'utf8'),ctx,{filename:name+'.js'});
vm.runInContext(main,ctx,{filename:'index.html',timeout:15000});
const run=s=>vm.runInContext(s,ctx,{timeout:15000});
const outcomes=run(`(()=>{
 const c=getActiveChar();state.activeRoute='heroes';c.classes=[{classId:'fighter',level:4}];c.abilities={STR:16,DEX:10,CON:12,INT:10,WIS:16,CHA:10};c.customRace={name:'Audit',speed:30};c.hp={max:30,current:0,temp:0};c.inventory=[];c.feats=[];c.activeInfusions=[];c.attunedItems=[];c.hpPendingLevels=[];c.conditions=[];c.exhaustion=0;c.stabilized=false;c.deathSaves={successes:0,failures:0};
 const oldRandom=Math.random;let queue=[0];Math.random=()=>queue.shift()??0.5;
 rollCharDeathSave();closeModal();const doubleFail=c.deathSaves.failures;
 queue=[0.99];rollCharDeathSave();closeModal();const revive=c.hp.current;
 c.hp.current=0;c.exhaustion=3;queue=[0.99,0.2];rollCharDeathSave();closeModal();const disadvantage=c.deathSaves.failures;
 c.deathSaves={successes:2,failures:0};c.exhaustion=0;queue=[0.6];rollCharDeathSave();closeModal();const stable=c.stabilized;Math.random=oldRandom;
 c.hp.current=10;c.classes=[{classId:'barbarian',level:2,subclass:'Путь буревестника'}];const stale=getSubclassMechanicOptions(c,'barbarian').length;
 const oldShow=showRollModal, oldAttack=openAttackResolutionModal, rolls=[],attacks=[];showRollModal=(...args)=>rolls.push(args);openAttackResolutionModal=(...args)=>attacks.push(args);
 c.rageActive=true;for(const level of [3,4,5,9,10,14,15,19,20]){c.classes[0].level=level;useSubclassFeature('storm-desert');}
 c.classes=[{classId:'barbarian',level:5,subclass:'Путь зверя'}];c.inventory=[{id:'sword',name:'Меч',itemCategory:'weapon',damageFormula:'1d8',equipped:true,quantity:1}];useSubclassFeature('beast-bite');useSubclassFeature('beast-claws');useSubclassFeature('beast-tail');useSubclassFeature('beast-tail-defense');
 c.classes=[{classId:'druid',level:10,subclass:'Круг звёзд'}];c.starryForm={kind:'archer'};useSubclassFeature('druid-starry-archer-attack');
 showRollModal=oldShow;openAttackResolutionModal=oldAttack;
 return {doubleFail,revive,disadvantage,stable,stale,rolls:rolls.map(x=>x[1]),attacks:attacks.map(x=>[x[1],x[2],x[5]]),crit:doubleDamageDiceFormula('1к8+d6+3'),weapon:[featureWeapon4214({itemCategory:'weapon',damageFormula:'1d8',quantity:0,equipped:true}),featureWeapon4214({itemCategory:'weapon',damageFormula:'1d8',quantity:1,equipped:true,slotLoc:'bag'}),featureWeapon4214({itemCategory:'weapon',damageFormula:'1d8',quantity:1,slotLoc:'hands'})]};})()`);
console.log(outcomes);a.equal(JSON.stringify(outcomes),JSON.stringify({doubleFail:2,revive:1,disadvantage:1,stable:true,stale:0,rolls:['2','2','3','3','4','4','5','5','6','1d8'],attacks:[['1d20+6','1d8+5','Колющий'],['1d20+6','1d6+5','Рубящий'],['1d20+6','1d8+5','Колющий'],['1d20+7','2d8+3','Излучение']],crit:'2d8+2d6+3',weapon:[false,false,true]}));a.deepEqual(errors,[]);console.log('live death saves commit, subclass level gate, storm scaling, natural attacks, starry archer and critical formula checks passed');
const forms=run(`(()=>{
 const c=getActiveChar();c.classes=[{classId:'druid',level:10,subclass:'Круг звёзд'}];c.starryForm=null;c.classResources=[];c.gameMinutes30=0;syncMartialResources(c);
 const count=()=>c.classResources.find(x=>x.id==='wild-shape').current;const initial=count();useSubclassFeature('druid-starry-form');closeModal();selectDruidStarryForm('dragon');const canceled=count();
 useSubclassFeature('druid-starry-form');selectDruidStarryForm('archer');selectDruidStarryForm('dragon');const confirmed=count(),kind=c.starryForm.kind;advanceSummonClock30(c,9);const still=Boolean(c.starryForm);advanceSummonClock30(c,1);const expired=!c.starryForm;
 c.classes=[{classId:'monk',level:6,subclass:'Путь открытой ладони'}];c.hp={max:50,current:10,temp:0};c.wholenessBodyUsed=false;useSubclassFeature('monk-wholeness-body');const healed=c.hp.current;useSubclassFeature('monk-wholeness-body');const repeated=c.hp.current;return {initial,canceled,confirmed,kind,still,expired,healed,repeated};})()`);
a.equal(JSON.stringify(forms),JSON.stringify({initial:2,canceled:2,confirmed:1,kind:'archer',still:true,expired:true,healed:28,repeated:28}));a.deepEqual(errors,[]);console.log('starry form atomic selection, expiry and monk healing passed');
