const fs=require('fs'),assert=require('assert'),vm=require('vm');
const s=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8');
const start=s.indexOf('function consumeCharacterTurnAction('),end=s.indexOf('\n    }',start)+6;
const ctx={state:{combat:{active:true,turnResources:{action:false,bonus:false},combatants:[],activeTurnIndex:0}}};vm.createContext(ctx);vm.runInContext(s.slice(start,end),ctx);
for(const type of ['action','bonus','reaction'])assert.equal(ctx.consumeCharacterTurnAction({reactionUsed:true},type,'test'),true);
assert.equal(ctx.state.combat.turnResources.action,false);
console.log('tabletop action economy OK');
