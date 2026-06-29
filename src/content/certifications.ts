import type { Certification } from "@/types";

// ── ערוך כאן את ההסמכות והקורסים שלך ────────────────────────────────────────
export const certifications: Certification[] = [
  {
    id: "cert-01",
    name: "Certified Ethical Hacker (CEH)",
    issuer: "EC-Council",
    issueDate: "2020-07",
    category: "cybersecurity",
    featured: true,
  },
  {
    id: "cert-02",
    name: "Cyber Security & Ethical Hacking",
    issuer: "HackerU",
    issueDate: "2020",
    category: "cybersecurity",
    featured: true,
    notes: "590 שעות אקדמיות",
  },
  {
    id: "cert-03",
    name: "מומחה תשתיות ותמיכה טכנית",
    issuer: "SQLabs / SQLink Group",
    issueDate: "2021",
    category: "other",
    featured: true,
    notes: "40 שעות אקדמיות",
  },
];
