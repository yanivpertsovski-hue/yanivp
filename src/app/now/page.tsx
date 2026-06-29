import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "על מה אני עובד עכשיו",
  description: "מה מעסיק אותי מקצועית כרגע — טכנולוגיות, פרויקטים ונושאי לימוד.",
};

export default function NowPage() {
  return (
    <div className="section-gap">
      <div className="container-page max-w-2xl">
        <h1 className="section-heading">על מה אני עובד עכשיו</h1>
        <p className="section-sub">יומן מקצועי קצר</p>

        <div className="prose mb-10" style={{ direction: "rtl", maxWidth: "none" }}>
          <p>
            אני מאמין בלמידה מתמדת ובהתפתחות מקצועית. בעמוד זה אפרסם מעת
            לעת את הטכנולוגיות שאני לומד, הפרויקטים שאני בונה, המחקרים שאני
            מבצע והנושאים שמעסיקים אותי בתקופה הנוכחית.
          </p>
        </div>

        {/* Placeholder card */}
        <div
          className="card py-12 text-center"
          style={{ borderStyle: "dashed" }}
        >
          <p
            className="text-base font-semibold mb-1"
            style={{ color: "var(--fg)" }}
          >
            עדכון בדרך
          </p>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            הפוסט הראשון יתווסף בקרוב.
          </p>
        </div>
      </div>
    </div>
  );
}
