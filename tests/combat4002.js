const fs=require('fs'),assert=require('assert/strict'),s=fs.readFileSync('index.html','utf8');
let window={},rolls=0,closed=0,rendered=0,logs=[];const addCombatLog=x=>logs.push(x),closeModal=()=>closed++,render=()=>rendered++,rollFormula=()=>{rolls++;return {total:5,details:''}},doubleDamageDiceFormula=x=>x,openModal=()=>{},esc=x=>x;
const a=s.indexOf('    function resolvePendingAttack('),b=s.indexOf('    function openCustomModRollModal(',a);
eval(s.slice(a,b)+`window._pendingAttackResolution={title:'test',damageFormula:'1d6',natural1:true};resolvePendingAttack(true);assert.equal(rolls,0);assert.equal(closed,1);assert.equal(rendered,1);assert.equal(window._pendingAttackResolution,null);window._pendingAttackResolution={title:'test',damageFormula:'1d6'};resolvePendingAttack(true);assert.equal(rolls,1);resolvePendingAttack(true);assert.equal(rolls,1);`);
assert.ok(s.includes('function closeModal() {\n      window._pendingAttackResolution = null;'));
