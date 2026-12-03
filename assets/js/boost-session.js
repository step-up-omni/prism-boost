// Pure session planner. No accounts, network, or student identifiers.
// Each set is a short session; first-attempt evidence is distinct from supported practice.
// Phases: item 0 = Discover (diagnostic), middle items = Play, last item = Master (new independent application).
export const PHASES = ["discover", "learn", "play", "master", "shine"];
export const OBJECTIVE = ["mcq", "gap_fill", "true_false", "order", "match", "categorize", "spot"];
export const PRODUCTIVE = ["speak", "write"];
export const MAX_SESSION_ATTEMPTS = 2; // after this, the path moves on (no endless loop)

export function planSession(pack, level = 1, variant = 0) {
  const sets = pack.sets.filter((s) => s.level === level);
  if (!sets.length) throw new Error("Missing level " + level);
  const set = sets[((variant % sets.length) + sets.length) % sets.length];
  return { set, items: set.items.map((item, index) => ({ item, index, phase: index === 0 ? "discover" : index === set.items.length - 1 ? "master" : "play" })) };
}

// records: { phase, type, firstCorrect: true|false|null, supported: bool, correct: bool|null, reviewed: bool|null }
export function evaluateSession(records) {
  const objective = records.filter((r) => typeof r.firstCorrect === "boolean");
  const firstCorrect = objective.filter((r) => r.firstCorrect).length;
  const independent = objective.filter((r) => r.phase === "master");
  const play = objective.filter((r) => r.phase === "play");
  const playFirst = play.filter((r) => r.firstCorrect && !r.supported).length;
  // Independent mastery: the Master item right on the first try with no help, and at least half of Play right first time.
  const mastered = independent.length > 0 && independent.every((r) => r.firstCorrect === true && !r.supported) && playFirst >= Math.ceil(play.length / 2);
  const productive = records.filter((r) => r.firstCorrect === null);
  const reviewed = productive.length > 0 && productive.every((r) => r.reviewed === true);
  const anyCorrect = objective.some((r) => r.correct === true);
  let status;
  if (independent.length) status = mastered ? "mastered" : anyCorrect ? "supported" : "completed";
  else status = reviewed ? "self" : "completed";
  return {
    completed: records.length, objectiveCount: objective.length, firstCorrect,
    mastery: independent.length ? mastered : null,
    status, // mastered | supported | completed | self
    next: status === "mastered" || status === "self" ? "advance" : independent.length ? "practice" : "self-review",
  };
}

export const STATUS = {
  mastered: { stars: 3, en: "Independently demonstrated mastery", ar: "إتقان مستقل" },
  supported: { stars: 2, en: "Practised with support", ar: "تدرّب بمساعدة" },
  completed: { stars: 1, en: "Activity completed", ar: "أكمل النشاط" },
  self: { stars: 0, en: "Self-reviewed practice", ar: "تدرّب ومراجعة ذاتية" },
};
const rank = { mastered: 3, self: 3, supported: 2, completed: 1 };
export const better = (a, b) => (!a ? b : !b ? a : rank[b] > rank[a] ? b : a);

// Recommendation rules (documented in docs/term1-review.md):
// 1. Go through sessions in order (Start 1, Start 2, Grow 1, …).
// 2. A session is done when its best result is "mastered" (objective) or "self" (speaking / writing).
// 3. A session that is not done is recommended again, at most MAX_SESSION_ATTEMPTS times; then the path moves on
//    and marks it "practised with support" for the teacher conversation — never an endless loop.
export function recommend(pack, progress = {}) {
  const ordered = pack.sets.slice().sort((a, b) => a.level - b.level);
  for (const s of ordered) {
    const p = progress[s.id] || {};
    if (p.best === "mastered" || p.best === "self") continue;
    if ((p.attempts || 0) >= MAX_SESSION_ATTEMPTS) continue;
    return { set: s, reason: p.attempts ? "practice" : "next" };
  }
  return { set: null, reason: "complete" };
}

export function recordAttempt(progress, setId, status) {
  const p = progress[setId] || { attempts: 0 };
  return { ...progress, [setId]: { attempts: (p.attempts || 0) + 1, best: better(p.best, status), last: status } };
}

export function recoveryFor(item) {
  // A recovery question must be authored separately, never repeat the same answer as proof.
  return item.recovery ? { hint: item.hint || item.explain || "", item: item.recovery } : { hint: item.hint || item.explain || "", item: null };
}
