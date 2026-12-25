import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Github } from "lucide-react";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/mdx";
import { MDXContent } from "@/components/mdx-content";
import { VideoStrip } from "@/components/projects/video-strip";
import { WorkBadge } from "@/components/projects/work-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const study = getCaseStudyBySlug(params.slug);
  if (!study) return { title: "Not Found" };

  return {
    title: `${study.title} — case study`,
    description: study.summary,
    openGraph: {
      title: study.title,
      description: study.summary,
      type: "article",
      url: `https://gajanand.info/projects/${params.slug}`,
    },
    alternates: {
      canonical: `https://gajanand.info/projects/${params.slug}`,
    },
  };
}

export default function CaseStudyPage({ params }: Props) {
  const study = getCaseStudyBySlug(params.slug);

  if (!study) {
    notFound();
  }

  const media = study.media.filter((m) => !m.cardOnly);
  const wide = media.filter((m) => m.kind === "wide");
  const phones = media.filter((m) => m.kind === "phone");

  return (
    <article className="container pt-24 pb-16 max-w-4xl">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Work
      </Link>

      <header className="mb-12">
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <WorkBadge badge={study.badge} />
          <span className="whitespace-nowrap text-xs px-2 py-0.5 rounded-full font-medium bg-green-500/10 text-green-600 dark:text-green-400">
            {study.status}
          </span>
          <span className="text-xs text-muted-foreground">{study.role}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-tight mb-4">
          {study.title}
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">{study.summary}</p>

        {study.githubUrl && (
          <Button variant="outline" size="sm" className="mt-6" asChild>
            <a href={study.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="h-3.5 w-3.5 mr-1.5" />
              Source on GitHub
            </a>
          </Button>
        )}
      </header>

      <section className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 mb-12 border-y border-border/60">
        {study.metrics.map((metric) => (
          <div key={metric.label}>
            <div className="text-2xl font-bold tracking-[-0.02em]">{metric.value}</div>
            <div className="text-sm text-muted-foreground mt-1">{metric.label}</div>
          </div>
        ))}
      </section>

      {study.videos.length > 0 && (
        <VideoStrip heading={study.videosHeading ?? "Watch the build"} videos={study.videos} />
      )}

      {wide.map((media) => (
        <figure key={media.src} className="mb-12 rounded-xl overflow-hidden border border-border/60">
          {/* eslint-disable-next-line @next/next/no-img-element -- an animated SVG needs a plain img */}
          <img src={media.src} alt={media.alt} className="w-full h-auto" />
        </figure>
      ))}

      {phones.length > 0 && (
        <section className="mb-14 -mx-4 px-4 overflow-x-auto">
          <div className="flex gap-4 w-max">
            {phones.map((media) => (
              <figure key={media.src} className="w-56 sm:w-60 shrink-0">
                <Image
                  src={media.src}
                  alt={media.alt}
                  width={540}
                  height={960}
                  className="w-full h-auto rounded-2xl border border-border/60"
                />
                <figcaption className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  {media.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="max-w-2xl">
        <MDXContent source={study.content} />

        <div className="flex flex-wrap gap-1.5 mt-2">
          {study.stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </article>
  );
}
