import { SectionHeading } from "./section-heading";

const steps = [
  {
    title: "A plan you approve",
    description:
      "Within 24 hours of your brief you get a one-page plan with scope, timeline and cost. I build only after you approve it.",
  },
  {
    title: "Weekly milestones",
    description:
      "A working demo each week and a short daily status note, so you always see progress without extra meetings.",
  },
  {
    title: "Checks before deploy",
    description:
      "Automated tests and evals run on every change, and a release goes out only when they pass.",
  },
];

export function HowIWork() {
  return (
    <section className="py-12 sm:py-16">
      <SectionHeading eyebrow="How I work" title="Simple, visible and low on meetings" />

      <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, i) => (
          <li key={step.title}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-sm font-semibold mb-4">
              {i + 1}
            </span>
            <h3 className="text-lg font-semibold mb-2 tracking-[-0.01em]">{step.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{step.description}</p>
          </li>
        ))}
      </ol>

      <p className="text-sm text-muted-foreground mt-10">
        Confidential by default, NDA on request. You own the code from day one.
      </p>
    </section>
  );
}
