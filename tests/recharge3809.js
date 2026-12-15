const fs=require('fs'),assert=require('assert');const s=fs.readFileSync(__dirname+'/../index.html','utf8');const getAllItems=()=>[];eval(s.slice(s.indexOf('    function parseRechargeFormula'),s.indexOf('    function getAttunementLimit'))+`
const spec={max:7,recharge:{count:1,die:6,modifier:1}};
assert.equal(rechargeAmount3809({chargesCurrent:5},spec,4),7);
assert.equal(rechargeAmount3809({chargesCurrent:0},spec,2),2);
for(const x of [0,1,8,2.5,NaN])assert.equal(rechargeAmount3809({chargesCurrent:0},spec,x),null);
assert.equal(rechargeAmount3809({chargesCurrent:0},{max:7,rechargeFixed:3},3),3);
assert.equal(rechargeAmount3809({chargesCurrent:0},{max:7},3),null);
`);console.log('recharge3809 OK');
