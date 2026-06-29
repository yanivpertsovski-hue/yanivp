import Link from "next/link";
import { projects } from "@/content/projects";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="section-gap">
      <div className="container-page max-w-3xl">
        <Link
          href="/projects"
          className="text-sm mb-6 inline-block transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--muted)" }}
        >
          ← חזרה לפרויקטים
        </Link>

        <div className="flex items-start justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold leading-tight">{project.title}</h1>
          <span
            className="tag shrink-0"
            style={{
              background:
                project.status === "פעיל" ? "var(--accent-light)" : "var(--surface-2)",
              color: project.status === "פעיל" ? "var(--accent)" : "var(--muted)",
            }}
          >
            {project.status}
          </span>
        </div>

        <p
          className="text-base leading-relaxed mb-8"
          style={{ color: "var(--muted)" }}
        >
          {project.description}
        </p>

        {project.longDescription && (
          <div
            className="prose mb-8"
            style={{ direction: "rtl" }}
          >
            {project.longDescription.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}

        <div className="card mb-6">
          <h2 className="font-semibold mb-3 text-sm uppercase tracking-wide" style={{ color: "var(--muted)" }}>
            טכנולוגיות
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
              GitHub
            </a>
          )}
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              הדגמה חיה
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
