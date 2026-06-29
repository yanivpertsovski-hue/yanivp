export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
  type: "education" | "career" | "personal";
}

// ── ערוך כאן את ציר הזמן המקצועי שלך ────────────────────────────────────────
export const timeline: TimelineItem[] = [
  {
    id: "t-01",
    year: "גיל 15",
    title: "תחילת הדרך",
    description:
      "כניסה לעולם המחשבים — הקמת מעבדת מחשבים פרטית, תיקון מחשבים, התקנת מערכות הפעלה ולמידה עצמאית של רשתות ואבטחת מידע.",
    type: "personal",
  },
  {
    id: "t-02",
    year: "2020",
    title: "סיום לימודי סייבר ואבטחת מידע — HackerU",
    description:
      "סיום קורס מקיף של 590 שעות אקדמיות בתחום Cyber Security & Ethical Hacking.",
    type: "education",
  },
  {
    id: "t-03",
    year: "2020",
    title: "הסמכת CEH — EC-Council",
    description:
      "קבלת הסמכת Certified Ethical Hacker מטעם EC-Council.",
    type: "education",
  },
  {
    id: "t-04",
    year: "2020",
    title: "תחילת הקריירה המקצועית",
    description:
      "כניסה לתפקיד ראשון בתחום התשתיות ואבטחת המידע — תחילת עבודה עם Microsoft 365, Active Directory ומוצרי Fortinet.",
    type: "career",
  },
  {
    id: "t-05",
    year: "2021",
    title: "קורס מומחה תשתיות ותמיכה טכנית — SQLabs",
    description:
      "סיום קורס מומחה תשתיות ותמיכה טכנית של SQLabs / SQLink Group, 40 שעות אקדמיות.",
    type: "education",
  },
  {
    id: "t-06",
    year: "היום",
    title: "מנהל תשתיות, מערכות ואבטחת מידע",
    description:
      "עבודה כמנהל תשתיות בארגון, אחריות על Microsoft 365, Active Directory, VMware, Fortinet, DLP, Endpoint Security ואוטומציה. לצד העבודה — למידה מתמדת, מחקר ובניית פרויקטים אישיים.",
    type: "career",
  },
];
