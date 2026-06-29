"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "בית" },
  { href: "/about", label: "אודות" },
  { href: "/experience", label: "ניסיון" },
  { href: "/skills", label: "כישורים" },
  { href: "/projects", label: "פרויקטים" },
  { href: "/certifications", label: "הסמכות" },
  { href: "/blog", label: "בלוג" },
  { href: "/lab", label: "המעבדה" },
  { href: "/now", label: "עכשיו" },
  { href: "/contact", label: "צור קשר" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background: "color-mix(in srgb, var(--bg) 92%, transparent)",
        borderColor: "var(--border)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div className="container-page flex items-center justify-between h-14">
        {/* Logo */}
        <Link
          href="/"
          className="font-bold text-base tracking-tight shrink-0"
          style={{ color: "var(--accent)" }}
          onClick={() => setOpen(false)}
        >
          י.פ
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden lg:flex items-center gap-0.5 overflow-x-auto"
          aria-label="ניווט ראשי"
        >
          {NAV_ITEMS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "px-2.5 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap",
                  active
                    ? "text-[var(--accent)] bg-[var(--accent-light)]"
                    : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-2)]"
                )}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 rounded-md"
          style={{ color: "var(--muted)" }}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "סגור תפריט" : "פתח תפריט"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden border-t"
          style={{ borderColor: "var(--border)", background: "var(--bg)" }}
        >
          <nav
            className="container-page py-3 grid grid-cols-2 gap-1"
            aria-label="ניווט נייד"
          >
            {NAV_ITEMS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                    active
                      ? "text-[var(--accent)] bg-[var(--accent-light)]"
                      : "text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-2)]"
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
