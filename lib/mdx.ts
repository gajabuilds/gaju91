import fs from "fs";
import path from "path";
import matter from "gray-matter";

const WORK_DIR = path.join(process.cwd(), "content/work");

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudyMedia {
  src: string;
  alt: string;
  kind: "phone" | "wide";
  /** Shown on the case study's card only, when the page itself shows it another way. */
  cardOnly?: boolean;
}

export interface CaseStudyVideo {
  youtubeId: string;
  label: string;
  title: string;
  length: string;
  cover: string;
}

export interface CaseStudyFrontmatter {
  title: string;
  summary: string;
  badge: "client" | "personal";
  role: string;
  status: string;
  order: number;
  stack: string[];
  metrics: CaseStudyMetric[];
  media: CaseStudyMedia[];
  videosHeading?: string;
  videos: CaseStudyVideo[];
  githubUrl?: string;
}

export interface CaseStudy extends CaseStudyFrontmatter {
  slug: string;
  content: string;
}

function readCaseStudy(slug: string): CaseStudy {
  const raw = fs.readFileSync(path.join(WORK_DIR, `${slug}.mdx`), "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title,
    summary: data.summary,
    badge: data.badge,
    role: data.role,
    status: data.status,
    order: data.order ?? 99,
    stack: data.stack || [],
    metrics: data.metrics || [],
    media: data.media || [],
    videosHeading: data.videosHeading,
    videos: data.videos || [],
    githubUrl: data.githubUrl,
    content,
  };
}

export function getAllCaseStudies(): CaseStudy[] {
  try {
    return fs
      .readdirSync(WORK_DIR)
      .filter((file) => file.endsWith(".mdx"))
      .map((file) => readCaseStudy(file.replace(/\.mdx$/, "")))
      .sort((a, b) => a.order - b.order);
  } catch {
    return [];
  }
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  try {
    return readCaseStudy(slug);
  } catch {
    return undefined;
  }
}
