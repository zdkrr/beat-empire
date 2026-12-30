const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const storage={};const c=vm.createContext({console,assert,localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}});
vm.runInContext(fs.readFileSync('src/assets/game.js','utf8'),c);
vm.runInContext(`{
  const rng=Math.random;
  function use(...numbers){Math.random=()=>numbers.length?numbers.shift():.5;}
  let small,large;
  function setup(){
    Math.random=rng;S=fresh();S.money=20000;
    const list=[...S.artists].sort((x,y)=>audience(x)-audience(y));small=list[0];large=list.at(-1);
    signArtist(small,'Test',100,15,1800,180);signArtist(large,'Test',100,15,1800,180);
    return S.money;
  }
  const start=setup();use(.5,0);assert(requestAdvance(small));const lo=small.request;
  small.request=0;use(.5,.95);requestAdvance(small);assert(small.request>lo);
  use(.5,.5);requestAdvance(large);assert(large.request>small.request*4);
  answerAdvance(small.id,false);assert.equal(S.money,start);assert.equal(small.debt||0,0);
  assert(S.ledger.some(x=>x.text.includes('Отказ в авансе')));
  setup();use(.01,.8,.9);assert(requestAdvance(small));assert(small.request>=500);
  assert.equal(advanceAssessment(small).risk,'high');let id=small.id,amount=small.request;
  saveGame();loadGame();small=artistBy(id);assert.equal(advanceAssessment(small).risk,'high');
  use(.4,.02,.4);const cash=S.money;assert(answerAdvance(id,true).ok);assert.equal(S.money,cash-amount);
  assert(small.advanceFlightAt>0);S.t=small.advanceFlightAt;small.recovery=12.34;
  saveGame();loadGame();small=artistBy(id);advanceTick();assert(!small.signed);
  assert.equal(small.advanceLoss,amount-12.34);assert.equal(S.money,cash-amount+12.34);assert.equal(small.debt,0);
  payRoyalties();assert.equal(S.money,cash-amount+12.34);assert.equal(financialSummary().advanceLoss,amount-12.34);
  setup();use(.5,.5);requestAdvance(small);let normal=small.request;answerAdvance(small.id,true);
  assert(!small.advanceFlightAt);small.recovery=normal;const paid=S.money;
  payRoyalties();assert.equal(small.debt,0);assert.equal(S.money,paid+normal);assert(small.signed);Math.random=rng;
  console.log('PASS variable advances, popularity, outlier, refusal, reload, partial loss and regular repayment');
}`,c);
