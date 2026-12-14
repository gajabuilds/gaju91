import { HeroSection } from "@/components/home/hero-section";
import { AiWork } from "@/components/home/ai-work";
import { AgentPrinciples } from "@/components/home/agent-principles";
import { ClientWork } from "@/components/home/client-work";
import { HowIWork } from "@/components/home/how-i-work";
import { BriefCta } from "@/components/home/brief-cta";
import { ScrollFocusSection } from "@/components/home/scroll-focus-section";
import { personSchema } from "@/lib/structured-data";
import type { Metadata } from "next";

const description =
  "I build AI agents that do real work, and prove it: checked against real evidence and measured with evals, from the first brief to production. 6+ years building production systems.";

export const metadata: Metadata = {
  title: "Gajanand Sharma — AI agents and the backends behind them",
  description,
  openGraph: {
    title: "Gajanand Sharma — AI agents and the backends behind them",
    description,
    url: "https://gajanand.info",
  },
  alternates: {
    canonical: "https://gajanand.info",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema()),
        }}
      />
      <div>
        <ScrollFocusSection>
          <HeroSection />
        </ScrollFocusSection>
        <ScrollFocusSection>
          <div className="container">
            <AiWork />
          </div>
        </ScrollFocusSection>
        <ScrollFocusSection>
          <div className="container">
            <AgentPrinciples />
          </div>
        </ScrollFocusSection>
        <ScrollFocusSection>
          <div className="container">
            <ClientWork />
          </div>
        </ScrollFocusSection>
        <ScrollFocusSection>
          <div className="container">
            <HowIWork />
          </div>
        </ScrollFocusSection>
        <ScrollFocusSection>
          <div className="container">
            <BriefCta />
          </div>
        </ScrollFocusSection>
      </div>
    </>
  );
}
