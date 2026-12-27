import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "@/components/new-tab-link";

export function HeroSection() {
  return (
    <section className="-mt-[4.5rem] pt-[4.5rem] min-h-[78vh] flex flex-col justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-transparent" />

      <div className="container relative z-10 py-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-border/80 px-3.5 py-1.5 text-sm text-muted-foreground mb-8">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          AI agents · Backend · 6+ years in production
        </p>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-[1.08] max-w-4xl">
          I build AI agents that do real work, and prove it.
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mt-6">
          They run your business 24/7, at a cost you can see. I run the machine, you get the
          results. Every agent is tested on real cases before it touches your work.
        </p>

        <div className="flex flex-wrap gap-3 mt-10">
          <Button asChild size="lg" className="gap-2 text-base">
            <Link href="/contact">
              Send the Brief
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2 text-base">
            <Link href="/contact#call">Book 20 minutes</Link>
          </Button>
          <Button asChild variant="ghost" size="lg" className="gap-2 text-base">
            <Link href="/projects">See the agents</Link>
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mt-12">
          Clients in Australia, the UAE and the US · Based in India (IST)
        </p>
      </div>
    </section>
  );
}
