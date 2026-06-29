import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { BlogPost, BlogFrontmatter } from "@/types";
import { estimateReadingTime } from "./utils";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];

  const files = fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const posts: BlogPost[] = files
    .map((file) => {
      const slug = file.replace(/\.(mdx|md)$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
      const { data, content } = matter(raw);
      const fm = data as BlogFrontmatter;

      if (fm.draft) return null;

      return {
        ...fm,
        slug,
        readingTimeMin: estimateReadingTime(content),
      } satisfies BlogPost;
    })
    .filter(Boolean) as BlogPost[];

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): {
  frontmatter: BlogFrontmatter;
  content: string;
  readingTimeMin: number;
} | null {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  const altPath = path.join(BLOG_DIR, `${slug}.md`);
  const resolvedPath = fs.existsSync(filePath)
    ? filePath
    : fs.existsSync(altPath)
    ? altPath
    : null;

  if (!resolvedPath) return null;

  const raw = fs.readFileSync(resolvedPath, "utf-8");
  const { data, content } = matter(raw);

  return {
    frontmatter: data as BlogFrontmatter,
    content,
    readingTimeMin: estimateReadingTime(content),
  };
}
