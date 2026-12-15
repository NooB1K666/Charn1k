const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../index.html','utf8');const getAllItems=()=>[],replicaSpell3814=()=>null;eval(s.slice(s.indexOf('    function parseRechargeFormula'),s.indexOf('    function getAttunementLimit'))+`
const wand=getItemChargeSpec({desc:'У этой волшебной палочки 7 зарядов. Палочка ежедневно восстанавливает 1к6 + 1 заряд на рассвете.'});assert.equal(wand.max,7);assert.equal(wand.recharge.die,6);assert.equal(wand.recharge.modifier,1);assert(wand.dawn);
assert.equal(getItemChargeSpec({desc:'Можно потратить 2 заряда.'}),null);
assert.equal(getItemChargeSpec({desc:'У этого посоха есть 10 зарядов. Посох ежедневно восстанавливает 1к6 + 4 заряда на рассвете.'}).max,10);
assert.equal(currentItemCharges3807({chargesCurrent:null},wand),7);assert.equal(currentItemCharges3807({chargesCurrent:0},wand),0);assert.equal(currentItemCharges3807({chargesCurrent:99},wand),7);assert.equal(currentItemCharges3807({chargesCurrent:-2},wand),0);
const c={inventory:[{desc:'У этой волшебной палочки 7 зарядов. Палочка ежедневно восстанавливает 1к6 + 1 заряд на рассвете.',chargesCurrent:0}]};rechargeItemChargesOnRest(c,'long');assert.equal(c.inventory[0].chargesCurrent,0);
`);console.log('charges3807 OK');
