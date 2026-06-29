import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t mt-16"
      style={{ borderColor: "var(--border)", background: "var(--surface)" }}
    >
      <div className="container-page py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <p style={{ color: "var(--muted)" }}>
          © {year} {profile.nameHe}. כל הזכויות שמורות.
        </p>

        <nav className="flex items-center gap-4" aria-label="קישורים">
          {profile.social.linkedin && (
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--muted)" }}
              className="hover:text-[var(--accent)] transition-colors"
            >
              LinkedIn
            </a>
          )}
          {profile.social.github && (
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--muted)" }}
              className="hover:text-[var(--accent)] transition-colors"
            >
              GitHub
            </a>
          )}
          {profile.social.email && (
            <a
              href={`mailto:${profile.social.email}`}
              style={{ color: "var(--muted)" }}
              className="hover:text-[var(--accent)] transition-colors"
            >
              אימייל
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
