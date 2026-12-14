import { ShieldCheck, Gauge, UserCheck } from "lucide-react";
import { SectionHeading } from "./section-heading";

const principles = [
  {
    icon: ShieldCheck,
    title: "The model proposes, code verifies",
    description:
      "Facts, prices and quotes are checked by code against their source before anyone sees them. Kinfolk saves a fact only if its exact quote is on the page; the shopping agent computes prices in plain code, never in the model.",
  },
  {
    icon: Gauge,
    title: "Evals before trust",
    description:
      "Every step that calls a model gets a labelled test set and a score, so a change is measured, not guessed. A demo that works on three examples is where testing starts, not where it ends.",
  },
  {
    icon: UserCheck,
    title: "People stay in control",
    description:
      "Agents research, rank, draft and explain. When they can't confirm something, they say so instead of guessing, and a person approves anything that leaves the system.",
  },
];

export function AgentPrinciples() {
  return (
    <section className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="How I build agents"
        title="Useful is easy to demo. Reliable is the work."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {principles.map((principle) => (
          <div key={principle.title} className="border-t border-border pt-6">
            <principle.icon className="h-6 w-6 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2 tracking-[-0.01em]">{principle.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
