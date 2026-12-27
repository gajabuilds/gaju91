import Link from "@/components/new-tab-link";
import Image from "next/image";
import { ArrowRight, Github } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Code you can read and run: Casefile, an agent that checks ID documents and shows its proof, Kinfolk, an outreach agent that fact-checks its own drafts, and FocusStation, a native macOS menu bar timer.",
  alternates: {
    canonical: "https://gajanand.info/open-source",
  },
};

interface Project {
  name: string;
  kind: string;
  summary: string;
  points: string[];
  stack: string[];
  github: string;
  page: { href: string; label: string };
  cover: { src: string; alt: string; fit: "contain" | "cover" };
  icon?: string;
}

const projects: Project[] = [
  {
    name: "Casefile",
    kind: "AI agent · Python and React · MIT license",
    summary:
      "Checks a customer's ID and papers against the regulator's own rules, and shows the page and exact words behind every finding. Built in seven days, on camera.",
    points: [
      "A fact whose quote isn't on the page is dropped",
      "Plain code runs the rules, and a person makes every decision",
      "Seven eval sets, one for each AI step, and about 470 automated tests",
    ],
    stack: ["Python", "MCP", "Evals", "React"],
    github: "https://github.com/gajabuilds/casefile",
    page: { href: "/projects/casefile", label: "Case study and videos" },
    cover: {
      src: "/work/casefile/clip-approve.webp",
      alt: "Casefile's review page: passed checks, one open to show its page and quote",
      fit: "cover",
    },
  },
  {
    name: "Kinfolk",
    kind: "AI agent · Python · MIT license",
    summary:
      "Reads Gulf startup funding news, researches each company on its own website and drafts an outreach message where every claim traces back to a quote.",
    points: [
      "A Checker flags any claim it can't match to the source: 12 of 12 caught in evals",
      "Every step that calls a model has its own labelled eval set",
      "It never contacts anyone: drafts arrive in Telegram and you send them yourself",
    ],
    stack: ["Python", "Claude", "Evals", "Telegram"],
    github: "https://github.com/gajabuilds/kinfolk",
    page: { href: "/projects/kinfolk", label: "Read the case study" },
    cover: {
      src: "/work/kinfolk/pipeline.svg",
      alt: "Kinfolk pipeline from funding news to a checked draft",
      fit: "contain",
    },
  },
  {
    name: "FocusStation",
    kind: "macOS app · Swift · MIT license",
    summary:
      "A native menu bar timer for planning a day, focusing on one task and seeing where the time went. Built with an AI coding agent, then hardened with 66 tests.",
    points: [
      "Timers stay accurate through sleep and lid-close",
      "One workspace per day, with history and CSV export",
      "No accounts, no cloud, no third-party libraries",
    ],
    stack: ["SwiftUI", "AppKit", "SwiftData"],
    github: "https://github.com/gajabuilds/focusStation",
    page: { href: "/open-source/focusstation", label: "Download and details" },
    cover: {
      src: "/focusstation/guide/focus.png",
      alt: "FocusStation's Today view with a running task",
      fit: "contain",
    },
    icon: "/focusstation/icon.png",
  },
];

export default function OpenSourcePage() {
  return (
    <div className="container pt-16 sm:pt-24 pb-12">
      <header className="mb-12 max-w-2xl">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground mb-3">
          Open Source
        </p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mb-5">
          Code you can read and run
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Client work stays private, so these are the projects where you can see exactly how I
          build: the structure, the tests and the commit history.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <article
            key={project.name}
            className="flex flex-col rounded-2xl border border-border overflow-hidden bg-muted/10"
          >
            <Link href={project.page.href} className="block bg-muted/40 aspect-[16/10] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.cover.src}
                alt={project.cover.alt}
                className={`h-full w-full ${
                  project.cover.fit === "contain" ? "object-contain p-4" : "object-cover object-top"
                }`}
              />
            </Link>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-3 mb-3">
                {project.icon && (
                  <Image src={project.icon} alt="" width={36} height={36} className="h-9 w-9 rounded-lg" />
                )}
                <div>
                  <h2 className="text-xl font-semibold tracking-[-0.01em]">{project.name}</h2>
                  <p className="text-sm text-muted-foreground">{project.kind}</p>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-4">{project.summary}</p>

              <ul className="space-y-1.5 mb-5">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-md bg-secondary px-2 py-0.5 text-xs font-medium">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-md border text-sm font-medium hover:bg-muted transition-colors"
                >
                  <Github className="h-4 w-4" />
                  Source on GitHub
                </a>
                <Link
                  href={project.page.href}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {project.page.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <a
        href="https://github.com/gajabuilds"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 mt-10 font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        Everything else on GitHub
        <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}
