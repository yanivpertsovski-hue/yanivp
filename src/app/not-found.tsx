import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-gap flex flex-col items-center justify-center text-center min-h-[60vh]">
      <p
        className="text-8xl font-bold mb-4"
        style={{ color: "var(--border)" }}
      >
        404
      </p>
      <h1 className="text-2xl font-bold mb-2">הדף לא נמצא</h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        הדף שחיפשת לא קיים או הועבר.
      </p>
      <Link href="/" className="btn-primary">
        חזרה לדף הבית
      </Link>
    </div>
  );
}
