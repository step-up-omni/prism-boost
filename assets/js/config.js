// Prism Boost — shared configuration (no content here; content lives in /content).
export const GRADES = [7, 8, 9];

// Skill ids MUST match the links produced by Skill Prism: ?grade=8&skill=comprehension
export const SKILLS = {
  listening:        { en: "Listening",             ar: "الاستماع",     exp: "Sound Explorer",        expAr: "مستكشف الأصوات", color: "#0A7373", tint: "#E3F4F4", icon: "🎧" },
  speaking:         { en: "Speaking",              ar: "التحدث",       exp: "Speak with Confidence", expAr: "تحدّث بثقة",     color: "#7B3FE4", tint: "#EFE8FD", icon: "🎙️" },
  comprehension:    { en: "Reading Comprehension", ar: "الفهم القرائي", exp: "Reading Detective",     expAr: "محقق القراءة",   color: "#1F5FD1", tint: "#E7EEFB", icon: "📖" },
  vocabulary:       { en: "Vocabulary",            ar: "المفردات",     exp: "Word Builder",          expAr: "بنّاء الكلمات",  color: "#8E1E4A", tint: "#F7E7EE", icon: "🔤" },
  grammar:          { en: "Grammar",               ar: "القواعد",      exp: "Grammar Lab",           expAr: "مختبر القواعد",  color: "#8A5300", tint: "#FBF0DE", icon: "🧪" },
  "writing-prompt": { en: "Writing",               ar: "الكتابة",      exp: "Writing Studio",        expAr: "استوديو الكتابة", color: "#B04A1C", tint: "#FBEAE2", icon: "✍️" },
};

// Prism Power spectrum: Burgundy · Sapphire · Teal · Violet · Amber (one band per session phase).
export const SPECTRUM = ["#8E1E4A", "#1F5FD1", "#0E8C8C", "#7B3FE4", "#E0A21B"];

export const SKILL_IDS = Object.keys(SKILLS);
export const CONTENT_ROOT = "content";
export const packPath = (grade, skill) => `${CONTENT_ROOT}/g${grade}/${skill}.json`;
