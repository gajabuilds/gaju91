import { ProjectsGrid } from "@/components/projects/projects-grid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work",
  description:
    "AI agents I've designed and shipped, with full case studies, and the production systems behind them.",
  alternates: {
    canonical: "https://gajanand.info/projects",
  },
};

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-16">
        <h1 className="text-4xl font-bold mb-3 tracking-[-0.02em]">
          Work
        </h1>
        <p className="text-muted-foreground max-w-xl">
          AI agents I&apos;ve built, and the production systems behind
          them.
        </p>
      </div>
      <ProjectsGrid />
    </div>
  );
}
