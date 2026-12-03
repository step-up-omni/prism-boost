// Prism Boost — shared configuration (no content here; content lives in /content).
export const GRADES = [7, 8, 9];

// Skill ids MUST match the links produced by Skill Prism: ?grade=8&skill=comprehension
export const SKILLS = {
  listening:        { en: "Listening",            ar: "الاستماع",      color: "#0FA6A6", tint: "#E6F6F6", icon: "🎧" },
  speaking:         { en: "Speaking",             ar: "التحدث",        color: "#8A3FFC", tint: "#F1EAFF", icon: "🎙️" },
  comprehension:    { en: "Reading Comprehension",ar: "الفهم القرائي",  color: "#1E64D8", tint: "#E8EFFB", icon: "📖" },
  vocabulary:       { en: "Vocabulary",           ar: "المفردات",      color: "#1E64D8", tint: "#E8EFFB", icon: "🔤" },
  grammar:          { en: "Grammar",              ar: "القواعد",       color: "#B8790A", tint: "#FEF4E4", icon: "🧩" },
  "writing-prompt": { en: "Writing Prompt",       ar: "الكتابة",       color: "#B8790A", tint: "#FEF4E4", icon: "✍️" },
};

export const SKILL_IDS = Object.keys(SKILLS);
export const CONTENT_ROOT = "content";
export const packPath = (grade, skill) => `${CONTENT_ROOT}/g${grade}/${skill}.json`;
