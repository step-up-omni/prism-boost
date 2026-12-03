import {test} from "node:test";
import assert from "node:assert/strict";
import {planSession,evaluateSession,recoveryFor,recommend,recordAttempt,MAX_SESSION_ATTEMPTS,STATUS} from "../assets/js/boost-session.js";
test("short sessions select one set only",()=>{const a={level:1,items:[{}, {}, {}, {}]},b={level:1,items:[{},{}]};const p=planSession({sets:[a,b]},1,0);assert.equal(p.items.length,4);assert.equal(p.items[0].phase,"discover");assert.equal(p.items[3].phase,"master");assert.equal(planSession({sets:[a,b]},1,1).set,b);});
test("supported answer is not independent mastery",()=>{assert.equal(evaluateSession([{phase:"master",firstCorrect:true,supported:true}]).mastery,false);assert.equal(evaluateSession([{phase:"master",firstCorrect:true,supported:false}]).mastery,true);});
test("productive practice does not invent a score",()=>{assert.equal(evaluateSession([{phase:"master",firstCorrect:null}]).mastery,null);});
test("no fabricated recovery question",()=>{assert.equal(recoveryFor({explain:"Hint"}).item,null);});

const R=(phase,firstCorrect,supported=false,correct=firstCorrect)=>({phase,firstCorrect,supported,correct});
test("mastery needs master unaided AND half of play right first time",()=>{
  assert.equal(evaluateSession([R("discover",false),R("play",true),R("play",false,true,true),R("master",true)]).status,"mastered");
  assert.equal(evaluateSession([R("discover",true),R("play",false,true,true),R("play",false,true,true),R("master",true)]).status,"supported");
});
test("correct after hint or second try is support, not mastery",()=>{
  const e=evaluateSession([R("discover",true),R("play",true),R("play",true),R("master",false,true,true)]);
  assert.equal(e.mastery,false);assert.equal(e.status,"supported");assert.equal(STATUS[e.status].stars,2);
});
test("all wrong is only 'completed' (1 star)",()=>{assert.equal(evaluateSession([R("discover",false),R("play",false,true,false),R("play",false,true,false),R("master",false,true,false)]).status,"completed");});
test("speaking/writing: finishing is not mastery; full checklist = self-reviewed, 0 stars",()=>{
  const self=evaluateSession([R("discover",true),{phase:"play",firstCorrect:null,reviewed:true},{phase:"master",firstCorrect:null,reviewed:true}]);
  assert.equal(self.status,"self");assert.equal(self.mastery,null);assert.equal(STATUS.self.stars,0);
  assert.equal(evaluateSession([R("discover",true),{phase:"master",firstCorrect:null,reviewed:false}]).status,"completed");
});
test("recommendation advances on mastery and never loops forever",()=>{
  const pack={sets:[{id:"start-1",level:1},{id:"start-2",level:1},{id:"grow-1",level:2}]};
  assert.equal(recommend(pack,{}).set.id,"start-1");
  let p=recordAttempt({},"start-1","mastered");assert.equal(recommend(pack,p).set.id,"start-2");
  for(let i=0;i<MAX_SESSION_ATTEMPTS;i++) p=recordAttempt(p,"start-2","supported");
  assert.equal(recommend(pack,p).set.id,"grow-1");
  p=recordAttempt(p,"grow-1","mastered");assert.equal(recommend(pack,p).reason,"complete");
  assert.equal(p["start-2"].best,"supported");
});
test("best result is kept",()=>{let p=recordAttempt({},"s","mastered");p=recordAttempt(p,"s","completed");assert.equal(p.s.best,"mastered");assert.equal(p.s.last,"completed");});
