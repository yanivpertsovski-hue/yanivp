import type { Project } from "@/types";

// ── ערוך כאן את הפרויקטים שלך ────────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "proj-01",
    slug: "fortinet-enterprise",
    title: "ניהול סביבת Fortinet ארגונית",
    description:
      "ניהול ותפעול שוטף של תשתית אבטחת הרשת הארגונית המבוססת על מוצרי Fortinet — FortiGate, FortiSwitch, FortiNAC ו-FortiAnalyzer.",
    longDescription: `ניהול מלא של תשתית Fortinet בסביבה ארגונית, הכוללת:

FortiGate — ניהול מדיניות Firewall, NAT, VPN ו-SSL Inspection. הגדרת Zones, Policies ו-Security Profiles בהתאם לצרכי הארגון.

FortiSwitch — ניהול תשתית ה-Switching הארגונית, כולל הגדרת VLANs, Port Profiles ו-STP.

FortiNAC — ניהול גישת רשת (Network Access Control), אכיפת מדיניות אבטחה על תחנות קצה ומכשירים המתחברים לרשת.

FortiAnalyzer — ריכוז לוגים, ניתוח אירועים, בניית דוחות ומעקב אחר אירועי אבטחה בזמן אמת.

העבודה כוללת תחזוקה שוטפת, עדכוני Firmware, פתרון תקלות ואופטימיזציה של ביצועים ואבטחה.`,
    technologies: ["FortiGate", "FortiSwitch", "FortiNAC", "FortiAnalyzer", "VPN", "Firewall Policy"],
    status: "פעיל",
    startDate: "2020",
    tags: ["fortinet", "firewall", "networking", "security"],
    featured: true,
  },
  {
    id: "proj-02",
    slug: "microsoft-365-ad",
    title: "ניהול Microsoft 365 ו-Active Directory",
    description:
      "ניהול שוטף של סביבת Microsoft 365 הארגונית ותשתית הזהות — Exchange Online, Teams, SharePoint, Active Directory ו-Entra ID.",
    longDescription: `ניהול מלא של סביבת Microsoft 365 ארגונית:

Active Directory & Entra ID — ניהול משתמשים, קבוצות, הרשאות, Sync בין on-prem לענן ומדיניות סיסמאות.

Exchange Online — ניהול תיבות דואר, Distribution Lists, Shared Mailboxes, הגדרות Anti-Spam ו-Mail Flow Rules.

Microsoft Teams & SharePoint — ניהול Tenant, הרשאות, Teams Policies ו-SharePoint Sites.

Group Policy — בניית ועדכון מדיניות GPO לניהול תחנות קצה, הגדרות אבטחה, Software Deployment ו-Logon Scripts.

PowerShell — אוטומציה של משימות ניהול יומיומיות: יצירת משתמשים, הקצאת רישיונות, דוחות ובדיקות תפעוליות.`,
    technologies: ["Microsoft 365", "Active Directory", "Entra ID", "Exchange Online", "Group Policy", "PowerShell"],
    status: "פעיל",
    startDate: "2020",
    tags: ["microsoft", "active-directory", "cloud", "identity"],
    featured: true,
  },
  {
    id: "proj-03",
    slug: "dlp-endpoint-security",
    title: "מערכות DLP ואבטחת מידע",
    description:
      "ניהול ותפעול מערכות הגנת מידע (DLP) ואבטחת תחנות קצה — Forcepoint DLP ו-SentinelOne.",
    longDescription: `ניהול מערכות אבטחת מידע ארגוניות:

Forcepoint DLP — הגדרת מדיניות מניעת דליפת מידע (Data Loss Prevention), ניהול Policies, ניתוח אירועים ותחקור הפרות. ניטור ערוצי תקשורת: Email, Web, Endpoint ו-Cloud.

SentinelOne — ניהול פלטפורמת Endpoint Security מבוססת AI, ניתוח איומים, תחקור אירועים (Threat Hunting), בידוד תחנות נגועות ותגובה לאירועים.

עבודה שוטפת כוללת: כתיבת ועדכון Policies, טיפול ב-False Positives, תחקור מקרים חשודים ובניית דוחות להנהלה.`,
    technologies: ["Forcepoint DLP", "SentinelOne", "Endpoint Security", "DLP Policy", "Threat Hunting"],
    status: "פעיל",
    startDate: "2020",
    tags: ["security", "dlp", "endpoint", "sentinelone"],
    featured: true,
  },
  {
    id: "proj-04",
    slug: "powershell-automation",
    title: "אוטומציה באמצעות PowerShell",
    description:
      "כתיבת סקריפטים ב-PowerShell לאוטומציה של משימות IT שוטפות — ניהול משתמשים, הפקת דוחות, תחזוקה ומשימות ארגוניות.",
    longDescription: `פיתוח סקריפטים לאוטומציה של תהליכי IT יומיומיים:

ניהול משתמשים — יצירה, עדכון והשבתת חשבונות ב-Active Directory ו-Microsoft 365 בצורה אוטומטית ועקבית.

הקצאת רישיונות — אוטומציה של תהליך הקצאת ועדכון רישיונות Microsoft 365 לפי קבוצות ותפקידים.

דוחות תפעוליים — סקריפטים לאיסוף מידע ובניית דוחות: מצב חשבונות, Last Logon, רישיונות לא בשימוש, ועוד.

תחזוקה שוטפת — אוטומציה של משימות כגון: ניקוי חשבונות לא פעילים, בדיקת תוקף סיסמאות, ניטור שירותים.

Microsoft Graph API — שימוש ב-API לניהול Tenant ואוטומציה של פעולות שאינן זמינות דרך הממשק הגרפי.`,
    technologies: ["PowerShell", "Microsoft Graph API", "Active Directory", "Microsoft 365", "Automation"],
    status: "פעיל",
    startDate: "2020",
    tags: ["powershell", "automation", "scripting", "microsoft"],
    featured: false,
  },
];
