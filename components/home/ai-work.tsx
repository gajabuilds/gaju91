import Link from "@/components/new-tab-link";
import { ArrowRight } from "lucide-react";
import { getAllCaseStudies } from "@/lib/mdx";
import { CaseStudyCard } from "@/components/projects/case-study-card";
import { SectionHeading } from "./section-heading";

export function AiWork() {
  const caseStudies = getAllCaseStudies();

  return (
    <section className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="AI Work"
        title="Agents I've built"
        description="One built for a client and live with shoppers, and two of my own that are open source. Each has a full case study: the problem, how it works, how it's checked, and the numbers."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>

      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 mt-8 font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        All work
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
