import Link from "next/link";
import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { notFound } from "next/navigation";
import { formatDateHe } from "@/lib/utils";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { frontmatter, content, readingTimeMin } = post;

  return (
    <div className="section-gap">
      <div className="container-page max-w-3xl">
        <Link
          href="/blog"
          className="text-sm mb-6 inline-block transition-colors hover:text-[var(--accent)]"
          style={{ color: "var(--muted)" }}
        >
          ← חזרה לבלוג
        </Link>

        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
            {frontmatter.title}
          </h1>
          <p
            className="text-base mb-4"
            style={{ color: "var(--muted)" }}
          >
            {frontmatter.description}
          </p>
          <div
            className="flex items-center gap-4 text-sm"
            style={{ color: "var(--muted-light)" }}
          >
            <span>{formatDateHe(frontmatter.date)}</span>
            <span>·</span>
            <span>{readingTimeMin} דקות קריאה</span>
          </div>
          {frontmatter.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {frontmatter.tags.map((tag) => (
                <span key={tag} className="tag text-xs">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div
          className="prose"
          style={{ direction: "rtl", maxWidth: "none" }}
        >
          <MDXRemote source={content} />
        </div>
      </div>
    </div>
  );
}
