import { profile } from "@/content/profile";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "צור קשר",
  description: "פרטי קשר וקישורים מקצועיים.",
};

export default function ContactPage() {
  return (
    <div className="section-gap">
      <div className="container-page max-w-2xl">
        <h1 className="section-heading">צור קשר</h1>
        <p className="section-sub">
          בין אם מדובר באתגר טכני, שיתוף פעולה מקצועי או פשוט חיבור — אפשר לפנות אלי דרך אחד מהערוצים הבאים.
        </p>

        <div className="grid gap-4">
          {/* LinkedIn */}
          {profile.social.linkedin && (
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="card block group"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
                  style={{ background: "var(--accent-light)", color: "var(--accent)" }}
                >
                  in
                </div>
                <div>
                  <p className="font-semibold group-hover:text-[var(--accent)] transition-colors">
                    LinkedIn
                  </p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    התחבר מקצועית
                  </p>
                </div>
              </div>
            </a>
          )}

          {/* Email */}
          {profile.social.email && (
            <a
              href={`mailto:${profile.social.email}`}
              className="card block group"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
                  style={{ background: "var(--surface-2)", color: "var(--muted)" }}
                >
                  @
                </div>
                <div>
                  <p className="font-semibold group-hover:text-[var(--accent)] transition-colors">
                    אימייל
                  </p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {profile.social.email}
                  </p>
                </div>
              </div>
            </a>
          )}

          {/* GitHub */}
          {profile.social.github && (
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card block group"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
                  style={{ background: "var(--surface-2)", color: "var(--muted)" }}
                >
                  gh
                </div>
                <div>
                  <p className="font-semibold group-hover:text-[var(--accent)] transition-colors">
                    GitHub
                  </p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    פרויקטים וקוד
                  </p>
                </div>
              </div>
            </a>
          )}

          {/* CV */}
          {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card block group"
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
                  style={{ background: "var(--surface-2)", color: "var(--muted)" }}
                >
                  CV
                </div>
                <div>
                  <p className="font-semibold group-hover:text-[var(--accent)] transition-colors">
                    קורות חיים
                  </p>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    הורד PDF — TODO: הוסף קובץ ל-public/cv/
                  </p>
                </div>
              </div>
            </a>
          )}
        </div>

        <p className="mt-8 text-sm" style={{ color: "var(--muted-light)" }}>
          אני בדרך כלל מגיב תוך 24–48 שעות.
        </p>
      </div>
    </div>
  );
}
