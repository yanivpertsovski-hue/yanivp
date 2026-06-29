import Link from "next/link";
import { projects } from "@/content/projects";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "פרויקטים",
  description: "הפרויקטים שלי — עבודות, יוזמות ופרויקטים אישיים.",
};

export default function ProjectsPage() {
  return (
    <div className="section-gap">
      <div className="container-page">
        <h1 className="section-heading">הפרויקטים שלי</h1>
        <p className="section-sub">עבודות, יוזמות ופרויקטים אישיים</p>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="card block group"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-semibold text-base leading-snug group-hover:text-[var(--accent)] transition-colors">
                  {project.title}
                </h2>
                <span
                  className="tag shrink-0"
                  style={{
                    background:
                      project.status === "פעיל"
                        ? "var(--accent-light)"
                        : "var(--surface-2)",
                    color:
                      project.status === "פעיל"
                        ? "var(--accent)"
                        : "var(--muted)",
                  }}
                >
                  {project.status}
                </span>
              </div>

              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "var(--muted)" }}
              >
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tag text-xs">
                    {tech}
                  </span>
                ))}
              </div>

              {project.startDate && (
                <p
                  className="mt-3 text-xs"
                  style={{ color: "var(--muted-light)" }}
                >
                  {project.startDate}
                  {project.endDate ? ` — ${project.endDate}` : " — היום"}
                </p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
