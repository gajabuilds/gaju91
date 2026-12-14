import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { WorkBadge } from "./work-badge";
import type { CaseStudy } from "@/lib/mdx";

interface CaseStudyCardProps {
  study: CaseStudy;
}

export function CaseStudyCard({ study }: CaseStudyCardProps) {
  const cover = study.media[0];
  const phones = study.media.filter((m) => m.kind === "phone").slice(0, 3);

  return (
    <Link href={`/projects/${study.slug}`} className="group block h-full">
      <Card className="flex flex-col h-full overflow-hidden border-border/60 group-hover:border-border transition-colors duration-200">
        {cover && (
          <div className="relative h-56 bg-muted/40 border-b border-border/60 overflow-hidden">
            {cover.kind === "phone" ? (
              <div className="flex justify-center gap-3 px-6 pt-6">
                {phones.map((media) => (
                  <Image
                    key={media.src}
                    src={media.src}
                    alt={media.alt}
                    width={540}
                    height={960}
                    className="w-[30%] h-auto rounded-xl border border-border/60 transition-transform duration-300 group-hover:-translate-y-1"
                  />
                ))}
              </div>
            ) : (
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
              />
            )}
          </div>
        )}

        <div className="flex flex-col flex-grow p-6">
          <div className="flex items-center gap-2 mb-3">
            <WorkBadge badge={study.badge} />
            <span className="text-xs text-muted-foreground">{study.status}</span>
          </div>

          <h3 className="text-xl font-semibold mb-2 tracking-[-0.01em]">{study.title}</h3>

          <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-grow">
            {study.summary}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-5">
            {study.metrics.slice(0, 2).map((metric) => (
              <div key={metric.label}>
                <div className="text-lg font-semibold tracking-[-0.01em]">{metric.value}</div>
                <div className="text-xs text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 text-sm font-medium">
            Read the case study
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Card>
    </Link>
  );
}
