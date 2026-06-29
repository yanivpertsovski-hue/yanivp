import type { SkillCategory } from "@/types";

// ── ערוך כאן את הכישורים שלך ─────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
  {
    id: "microsoft",
    label: "Microsoft",
    description: "ניהול סביבות Microsoft ארגוניות — ענן, זהות ותקשורת.",
    icon: "Monitor",
    items: [
      "Microsoft 365",
      "Exchange Online",
      "Microsoft Entra ID",
      "Active Directory",
      "Group Policy",
      "Windows Server",
    ],
  },
  {
    id: "fortinet",
    label: "Fortinet",
    description: "תשתיות אבטחה ורשת מבית Fortinet.",
    icon: "Shield",
    items: [
      "FortiGate",
      "FortiSwitch",
      "FortiNAC",
      "FortiAnalyzer",
    ],
  },
  {
    id: "virtualization",
    label: "וירטואליזציה",
    description: "ניהול סביבות וירטואליות ותשתיות שרתים.",
    icon: "Layers",
    items: [
      "VMware ESXi",
      "VMware vSphere",
    ],
  },
  {
    id: "security",
    label: "אבטחת מידע",
    description: "מערכות הגנה, DLP ואבטחת תחנות קצה.",
    icon: "Lock",
    items: [
      "Forcepoint DLP",
      "SentinelOne",
      "Endpoint Security",
      "Cyber Security",
    ],
  },
  {
    id: "networking",
    label: "רשתות ותקשורת",
    description: "תכנון וניהול תשתיות רשת ארגוניות.",
    icon: "Network",
    items: [
      "Networking",
      "VLAN",
      "DNS",
      "DHCP",
    ],
  },
  {
    id: "automation",
    label: "אוטומציה וסקריפטים",
    description: "כתיבת סקריפטים ואוטומציה של תהליכים.",
    icon: "Terminal",
    items: [
      "PowerShell",
      "Automation",
    ],
  },
  {
    id: "operations",
    label: "תפעול ופתרון תקלות",
    description: "ניטור, תחקור ופתרון בעיות בסביבות ייצור.",
    icon: "Activity",
    items: [
      "Enterprise Troubleshooting",
    ],
  },
];

// רשימת כל הטכנולוגיות — לתצוגת Hero בדף הבית
export const techStack = [
  "Microsoft 365",
  "Fortinet",
  "VMware",
  "Active Directory",
  "PowerShell",
  "Cyber Security",
];
