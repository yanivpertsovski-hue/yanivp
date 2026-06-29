import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "המעבדה שלי",
  description: "סביבת המחקר והניסויים האישית שלי — שרתים, Fortinet, VMware, Docker ועוד.",
};

const LAB_ITEMS = [
  { icon: "🖥", label: "שרתים" },
  { icon: "🔥", label: "FortiGate" },
  { icon: "🔀", label: "FortiSwitch" },
  { icon: "⚡", label: "VMware" },
  { icon: "🐳", label: "Docker" },
  { icon: "🖥", label: "PowerShell" },
  { icon: "📡", label: "ציוד תקשורת" },
  { icon: "🔬", label: "פרויקטי בדיקות" },
  { icon: "📦", label: "ציוד חדש" },
  { icon: "🧪", label: "ניסויים" },
];

export default function LabPage() {
  return (
    <div className="section-gap">
      <div className="container-page max-w-3xl">
        <h1 className="section-heading">המעבדה שלי</h1>
        <p className="section-sub">
          סביבת המחקר והניסויים האישית שלי
        </p>

        {/* Placeholder */}
        <div
          className="card text-center py-16 mb-10"
          style={{ borderStyle: "dashed" }}
        >
          <div
            className="text-5xl mb-5"
            role="img"
            aria-label="מעבדה"
          >
            🧪
          </div>
          <p
            className="text-lg font-semibold mb-2"
            style={{ color: "var(--fg)" }}
          >
            התוכן יתווסף בקרוב
          </p>
          <p
            className="text-sm max-w-sm mx-auto"
            style={{ color: "var(--muted)" }}
          >
            בעמוד זה אציג את הציוד, הסביבות והניסויים שאני מריץ במעבדה האישית שלי.
          </p>
        </div>

        {/* Preview of what's coming */}
        <h2
          className="text-sm font-semibold uppercase tracking-widest mb-4"
          style={{ color: "var(--muted)" }}
        >
          מה יופיע כאן בעתיד
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {LAB_ITEMS.map((item) => (
            <div
              key={item.label}
              className="card flex flex-col items-center gap-2 text-center py-4"
              style={{ padding: "1rem" }}
            >
              <span className="text-2xl" role="img" aria-label={item.label}>
                {item.icon}
              </span>
              <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
