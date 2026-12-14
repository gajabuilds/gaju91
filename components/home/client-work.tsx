import Link from "@/components/new-tab-link";
import { ArrowRight } from "lucide-react";
import { clientProjects } from "@/lib/data/projects";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "./section-heading";

export function ClientWork() {
  return (
    <section className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="The backends behind them"
        title="Six years of production systems"
        description="Agents are only as reliable as the systems around them. Before AI, I built and ran these for clients."
      />

      <div className="divide-y divide-border border-y border-border">
        {clientProjects.slice(0, 2).map((project) => (
          <div
            key={project.title}
            className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-3 md:gap-10 py-7"
          >
            <div>
              <h3 className="text-lg font-semibold tracking-[-0.01em]">{project.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{project.role}</p>
            </div>
            <div>
              <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 mt-8 font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        All full-stack work
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
