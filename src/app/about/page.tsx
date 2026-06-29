import Link from "next/link";
import { profile } from "@/content/profile";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "אודות",
  description: `אני יניב פרצובסקי — איש תשתיות, רשתות ואבטחת מידע עם ניסיון מקצועי משנת 2020.`,
};

export default function AboutPage() {
  const paragraphs = profile.bio.split("\n\n");

  return (
    <div className="section-gap">
      <div className="container-page max-w-3xl">
        <h1 className="section-heading">אודות</h1>
        <p className="section-sub">קצת עליי</p>

        {/* Bio */}
        <div className="prose mb-12" style={{ direction: "rtl", maxWidth: "none" }}>
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Info cards */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div className="card">
            <h2 className="font-semibold mb-3">תחומי עיסוק עיקריים</h2>
            <ul className="space-y-2">
              {[
                "Microsoft 365 ו-Active Directory",
                "Fortinet — FortiGate, FortiSwitch, FortiNAC",
                "VMware ESXi ו-vSphere",
                "אבטחת מידע — DLP ו-Endpoint Security",
                "PowerShell ואוטומציה",
                "ניהול רשתות ותקשורת ארגונית",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "var(--muted)" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ background: "var(--accent)" }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 className="font-semibold mb-3">גישה מקצועית</h2>
            <ul className="space-y-3">
              {[
                {
                  title: "הבנת שורש הבעיה",
                  desc: "לא עוצר בסימפטום — מחפש את הגורם האמיתי.",
                },
                {
                  title: "חקירה טכנית",
                  desc: "ניתוח לוגים, עקבות ומקורות מידע לפני כל מסקנה.",
                },
                {
                  title: "פתרונות לטווח ארוך",
                  desc: "מעדיף פתרון יציב על פני תיקון מהיר שיחזור.",
                },
                {
                  title: "תיעוד ברור",
                  desc: "מה שלא מתועד — לא קיים לאחרים.",
                },
              ].map((v) => (
                <li key={v.title} className="text-sm">
                  <span className="font-medium">{v.title}</span>
                  <span style={{ color: "var(--muted)" }}> — {v.desc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <h2 className="font-semibold mb-3">פרטי קשר</h2>
            <ul className="space-y-2 text-sm">
              <li style={{ color: "var(--muted)" }}>
                מיקום:{" "}
                <span style={{ color: "var(--fg)" }}>{profile.location}</span>
              </li>
              {profile.social.email && (
                <li>
                  <a
                    href={`mailto:${profile.social.email}`}
                    style={{ color: "var(--accent)" }}
                    className="hover:underline"
                  >
                    {profile.social.email}
                  </a>
                </li>
              )}
              {profile.social.linkedin && (
                <li>
                  <a
                    href={profile.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--accent)" }}
                    className="hover:underline"
                  >
                    LinkedIn ←
                  </a>
                </li>
              )}
              {profile.social.github && (
                <li>
                  <a
                    href={profile.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--accent)" }}
                    className="hover:underline"
                  >
                    GitHub ←
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="card">
            <h2 className="font-semibold mb-3">קישורים מהירים</h2>
            <div className="flex flex-col gap-2">
              <Link href="/experience" className="btn-outline text-sm justify-start">
                ציר זמן מקצועי
              </Link>
              <Link href="/certifications" className="btn-outline text-sm justify-start">
                הסמכות וקורסים
              </Link>
              <Link href="/projects" className="btn-outline text-sm justify-start">
                הפרויקטים שלי
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
