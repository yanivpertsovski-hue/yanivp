import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import { formatDateHe } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "בלוג",
  description:
    "מאמרים מקצועיים, מדריכים ותובנות בתחומי אבטחת מידע, תשתיות IT, Microsoft, Fortinet ו-PowerShell.",
};

const CATEGORIES = [
  "אבטחת מידע",
  "תשתיות IT",
  "Microsoft",
  "Fortinet",
  "PowerShell",
  "רשתות",
  "פתרון תקלות",
  "מדריכים",
  "פרויקטים אישיים",
  "מחקרים",
];

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="section-gap">
      <div className="container-page max-w-3xl">
        <h1 className="section-heading">בלוג</h1>
        <p className="section-sub">
          מאמרים, מדריכים ותובנות מהעבודה היומיומית בעולם התשתיות ואבטחת המידע.
        </p>

        {posts.length > 0 ? (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card block group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h2 className="font-semibold text-lg mb-1 group-hover:text-[var(--accent)] transition-colors">
                      {post.title}
                    </h2>
                    <p
                      className="text-sm leading-relaxed mb-3"
                      style={{ color: "var(--muted)" }}
                    >
                      {post.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span key={tag} className="tag text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div
                    className="shrink-0 text-xs text-right"
                    style={{ color: "var(--muted-light)" }}
                  >
                    <div>{formatDateHe(post.date)}</div>
                    <div className="mt-1">{post.readingTimeMin} דק׳ קריאה</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Empty state — categories preview */
          <div>
            <div
              className="card mb-8 text-center py-10"
              style={{ borderStyle: "dashed" }}
            >
              <p
                className="text-base font-medium mb-1"
                style={{ color: "var(--fg)" }}
              >
                פוסטים בדרך
              </p>
              <p className="text-sm" style={{ color: "var(--muted)" }}>
                הבלוג יתחיל להתמלא בקרוב במאמרים, מדריכים ותובנות מקצועיות.
              </p>
            </div>

            <h2
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: "var(--muted)" }}
            >
              קטגוריות עתידיות
            </h2>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1.5 rounded-lg text-sm border"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                    color: "var(--muted)",
                  }}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
