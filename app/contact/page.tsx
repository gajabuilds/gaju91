import { ContactOptions } from "@/components/contact/contact-options";
import { Github, Mail, MessageCircle, Newspaper, Phone } from "lucide-react";
import { videoAccounts } from "@/lib/data/social";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send the brief or book a call. You get a one-page plan with scope, timeline and cost within 24 hours.",
  alternates: {
    canonical: "https://gajanand.info/contact",
  },
};

const steps = [
  {
    title: "A plan within 24 hours",
    description: "A one-page plan with scope, timeline and cost, based on your brief.",
  },
  {
    title: "A short call",
    description: "We go over the plan together and adjust it. Nothing starts until you approve it.",
  },
  {
    title: "Weekly demos",
    description: "You see working software every week, with a short daily status note.",
  },
];

const direct = [
  { href: "mailto:gajanand742@gmail.com", label: "gajanand742@gmail.com", icon: Mail },
  { href: "tel:+919875763585", label: "+91 98757 63585", icon: Phone },
  { href: "https://wa.me/919875763585", label: "WhatsApp", icon: MessageCircle },
  { href: "https://github.com/gajabuilds", label: "GitHub", icon: Github },
  { href: "https://gajuhere.medium.com", label: "Medium", icon: Newspaper },
  ...videoAccounts.map(({ name, handle, href, icon }) => ({
    href,
    label: `${handle} on ${name}`,
    icon,
  })),
];

export default function ContactPage() {
  return (
    <div className="container pt-16 pb-12 sm:pt-24">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-x-16 gap-y-10">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground mb-3">
            Contact
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mb-5">Send the brief</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            Three lines is enough: the problem, who it&apos;s for and your deadline. Rather talk it
            through? Book a call instead.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-muted/20 p-6 sm:p-8 h-fit lg:col-start-2 lg:row-start-1 lg:row-span-2">
          <ContactOptions />
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground/80 mb-5">
            What happens next
          </h2>
          <ol className="space-y-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-sm font-semibold">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-semibold mb-1">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground/80 mt-12 mb-4">
            Or reach me directly
          </h2>
          <ul className="space-y-3">
            {direct.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <p className="text-sm text-muted-foreground mt-10 leading-relaxed">
            Based in India (IST), working with teams in Australia, the UAE and the US.
            <br />
            Confidential by default, NDA on request.
          </p>
        </div>
      </div>
    </div>
  );
}
