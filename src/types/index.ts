// ─────────────────────────────────────────────────────────────────────────────
// All TypeScript interfaces for the yanivp personal website.
// Edit this file to add new content types.
// ─────────────────────────────────────────────────────────────────────────────

// ── Profile ──────────────────────────────────────────────────────────────────

export interface SocialLinks {
  github?: string;
  linkedin?: string;
  email?: string;
}

export interface Profile {
  nameHe: string;
  title: string;
  description: string;
  bio: string;
  location: string;
  social: SocialLinks;
  cvUrl?: string;
  photoUrl?: string;
}

// ── Skills ────────────────────────────────────────────────────────────────────

export interface SkillItem {
  name: string;
  level?: "מתחיל" | "בינוני" | "מתקדם" | "מומחה";
}

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  icon: string;
  items: string[];
}

// ── Projects ──────────────────────────────────────────────────────────────────

export type ProjectStatus = "פעיל" | "הושלם" | "בתהליך" | "מתוכנן";

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  status: ProjectStatus;
  startDate?: string;
  endDate?: string;
  tags: string[];
  featured?: boolean;
  githubUrl?: string;
  demoUrl?: string;
}

// ── Certifications ────────────────────────────────────────────────────────────

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  category: string;
  featured?: boolean;
  notes?: string;
}

// ── Blog ─────────────────────────────────────────────────────────────────────

export interface BlogFrontmatter {
  title: string;
  description: string;
  date: string;
  tags: string[];
  featured?: boolean;
  draft?: boolean;
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  readingTimeMin?: number;
}
