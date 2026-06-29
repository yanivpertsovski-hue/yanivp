import Link from "next/link";
import Image from "next/image";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { techStack } from "@/content/skills";
import { getAllPosts } from "@/lib/mdx";
import { formatDateHe } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `${profile.nameHe} | ${profile.title}`,
  description: profile.description,
  openGraph: {
    title: `${profile.nameHe} | ${profile.title}`,
    description: profile.description,
    locale: "he_IL",
    type: "profile",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.nameHe,
  jobTitle: profile.title,
  url: "https://yanivp.vercel.app",
  sameAs: [profile.social.linkedin, profile.social.github].filter(Boolean),
  email: profile.social.email,
};

export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const latestPosts = getAllPosts().slice(0, 2);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex items-end border-b overflow-hidden"
        style={{ borderColor: "var(--border)" }}
      >
        {/* Background photo */}
        {profile.photoUrl && (
          <Image
            src={profile.photoUrl}
            alt={profile.nameHe}
            fill
            style={{ objectFit: "cover", objectPosition: "center top" }}
            priority
            sizes="100vw"
          />
        )}

        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.70) 40%, rgba(0,0,0,0.30) 75%, rgba(0,0,0,0.10) 100%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 container-page w-full pb-16 pt-32">
          <div className="max-w-2xl">
            <h1
              className="text-5xl sm:text-6xl font-bold mb-3 leading-tight text-white"
              style={{ color: "#ffffff", textShadow: "0 2px 12px rgb(255 255 255 / 80%), 0 1px 3px rgb(0 0 0 / 90%)" }}
            >
              {profile.nameHe}
            </h1>
            <h2
              className="text-xl sm:text-2xl font-light mb-8"
              style={{
                color: "rgba(255,255,255,0.90)",
                textShadow: "0 1px 8px rgba(0,0,0,0.8)",
              }}
            >
              {profile.title}
            </h2>

            {/* Tech stack pills */}
            <div className="flex flex-wrap gap-2 mb-10">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{
                    background: "rgba(255,255,255,0.12)",
                    border: "1px solid rgba(255,255,255,0.25)",
                    color: "rgba(255,255,255,0.90)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/about" className="btn-primary">
                אודותיי
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md font-semibold text-sm transition-all"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.30)",
                  color: "#fff",
                  backdropFilter: "blur(4px)",
                }}
              >
                הפרויקטים שלי
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Projects ────────────────────────────────────────────── */}
      <section
        className="section-gap border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="container-page">
          <h2 className="section-heading">הפרויקטים שלי</h2>
          <p className="section-sub">עבודות ופרויקטים נבחרים</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="card block group"
              >
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-semibold text-base leading-snug group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>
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
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="tag text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <Link href="/projects" className="btn-outline">
              כל הפרויקטים ←
            </Link>
          </div>
        </div>
      </section>

      {/* ── Latest Posts ─────────────────────────────────────────────────── */}
      {latestPosts.length > 0 && (
        <section className="section-gap">
          <div className="container-page">
            <h2 className="section-heading">כתיבה מקצועית</h2>
            <p className="section-sub">מאמרים ותובנות מהשטח</p>

            <div className="flex flex-col gap-4">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="card block group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold mb-1 group-hover:text-[var(--accent)] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-sm" style={{ color: "var(--muted)" }}>
                        {post.description}
                      </p>
                    </div>
                    <div
                      className="shrink-0 text-xs text-right"
                      style={{ color: "var(--muted-light)" }}
                    >
                      <div>{formatDateHe(post.date)}</div>
                      <div className="mt-1">{post.readingTimeMin} דק׳</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/blog" className="btn-outline">
                כל הפוסטים ←
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
