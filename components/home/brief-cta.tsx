import Link from "@/components/new-tab-link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BriefCta() {
  return (
    <section className="py-12 sm:py-16">
      <div className="rounded-2xl border border-border bg-muted/30 px-6 py-12 sm:px-12 sm:py-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.02em] max-w-2xl">
          Have an agent in mind?
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mt-4">
          Send three lines: the problem, who it&apos;s for and your deadline. You get a plan and an
          estimate within 24 hours.
        </p>
        <Button asChild size="lg" className="gap-2 text-base mt-8">
          <Link href="/contact">
            Send the Brief
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
