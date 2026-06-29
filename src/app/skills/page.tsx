import { skillCategories } from "@/content/skills";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "כישורים",
  description: "כישורים ויכולות — תשתיות IT, רשתות, אבטחת מידע וניהול מערכות.",
};

export default function SkillsPage() {
  return (
    <div className="section-gap">
      <div className="container-page">
        <h1 className="section-heading">כישורים ויכולות</h1>
        <p className="section-sub">
          תחומי מומחיות ועבודה — תשתיות IT, רשתות, אבטחת מידע וניהול מערכות.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillCategories.map((cat) => (
            <div key={cat.id} className="card">
              <h2 className="font-semibold text-base mb-1">{cat.label}</h2>
              <p
                className="text-sm mb-4 leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                {cat.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
