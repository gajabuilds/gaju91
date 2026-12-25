import { projects } from "@/lib/data/projects";
import { getAllCaseStudies } from "@/lib/mdx";
import { ProjectCard } from "./project-card";
import { CaseStudyCard } from "./case-study-card";

export function ProjectsGrid() {
  const caseStudies = getAllCaseStudies();

  return (
    <div className="space-y-20">
      {caseStudies.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold tracking-[-0.01em] mb-2">AI Work</h2>
          <p className="text-muted-foreground mb-8 max-w-xl">
            Agents I&apos;ve designed and built. Open one for the full case study: how it works,
            how it&apos;s checked, and the numbers.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold tracking-[-0.01em] mb-2">Other Full-Stack Work</h2>
        <p className="text-muted-foreground mb-8 max-w-xl">
          Production systems I&apos;ve built for clients, and one of my own that taught me the most.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} featured />
          ))}
        </div>
      </section>
    </div>
  );
}
