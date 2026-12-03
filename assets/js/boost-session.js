// Pure session planner. No accounts, network, or student identifiers.
// Each set is a short session; first-attempt evidence is distinct from supported practice.
export function planSession(pack, level=1, variant=0) {
  const sets=pack.sets.filter(s=>s.level===level);
  if(!sets.length) throw new Error("Missing level "+level);
  const set=sets[((variant%sets.length)+sets.length)%sets.length];
  return {set, items:set.items.map((item,index)=>({item,index,phase:index===0?"discover":index===set.items.length-1?"master":"play"}))};
}
export function evaluateSession(records) {
  const objective=records.filter(r=>typeof r.firstCorrect==="boolean");
  const firstCorrect=objective.filter(r=>r.firstCorrect).length;
  const independent=objective.filter(r=>r.phase==="master");
  const mastered=independent.length>0 && independent.every(r=>r.firstCorrect===true && !r.supported);
  return {completed:records.length, objectiveCount:objective.length, firstCorrect, mastery:independent.length?mastered:null, next:mastered?"advance":independent.length?"practice":"self-review"};
}
export function recoveryFor(item) {
  // A recovery question must be authored separately, never repeat the same answer as proof.
  return item.recovery ? {hint:item.hint||item.explain||"",item:item.recovery} : {hint:item.hint||item.explain||"",item:null};
}
