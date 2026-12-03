import {test} from "node:test";
import assert from "node:assert/strict";
import {planSession,evaluateSession,recoveryFor} from "../assets/js/boost-session.js";
test("short sessions select one set only",()=>{const a={level:1,items:[{}, {}, {}, {}]},b={level:1,items:[{},{}]};const p=planSession({sets:[a,b]},1,0);assert.equal(p.items.length,4);assert.equal(p.items[0].phase,"discover");assert.equal(p.items[3].phase,"master");assert.equal(planSession({sets:[a,b]},1,1).set,b);});
test("supported answer is not independent mastery",()=>{assert.equal(evaluateSession([{phase:"master",firstCorrect:true,supported:true}]).mastery,false);assert.equal(evaluateSession([{phase:"master",firstCorrect:true,supported:false}]).mastery,true);});
test("productive practice does not invent a score",()=>{assert.equal(evaluateSession([{phase:"master",firstCorrect:null}]).mastery,null);});
test("no fabricated recovery question",()=>{assert.equal(recoveryFor({explain:"Hint"}).item,null);});
