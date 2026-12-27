import Link from "@/components/new-tab-link";
import Image from "next/image";
import { ArrowRight, Github, Mail, Newspaper } from "lucide-react";
import { videoAccounts } from "@/lib/data/social";
import { getAllCaseStudies } from "@/lib/mdx";

const siteLinks = [
  { href: "/projects", label: "Work" },
  { href: "/open-source", label: "Open Source" },
  { href: "/contact", label: "Contact" },
];

const elsewhere = [
  ...videoAccounts.map(({ name, href, icon }) => ({ href, label: name, icon })),
  { href: "https://github.com/gajabuilds", label: "GitHub", icon: Github },
  { href: "https://gajuhere.medium.com", label: "Medium", icon: Newspaper },
  { href: "mailto:gajanand742@gmail.com", label: "Email", icon: Mail },
];

const linkClass = "text-muted-foreground hover:text-foreground transition-colors";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground/80 mb-4">
        {title}
      </h4>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

export function Footer() {
  const caseStudies = getAllCaseStudies();

  return (
    <footer className="border-t mt-24">
      <div className="container py-14">
        <div className="grid grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" aria-label="Gajanand Sharma, home" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt=""
                width={160}
                height={160}
                className="h-10 w-10 rounded-full ring-1 ring-border"
              />
              <span className="text-lg font-semibold tracking-[-0.02em]">Gajanand Sharma</span>
            </Link>
            <p className="text-muted-foreground mt-4 max-w-xs leading-relaxed">
              AI agents that do real work, and the backends behind them.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 mt-5 font-medium hover:opacity-80 transition-opacity"
            >
              Send the Brief
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Column title="AI Work">
            {caseStudies.map((study) => (
              <li key={study.slug}>
                <Link href={`/projects/${study.slug}`} className={linkClass}>
                  {study.slug === "agentic-commerce" ? "Agentic Commerce" : study.title}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Site">
            {siteLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Elsewhere">
            {elsewhere.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </a>
              </li>
            ))}
          </Column>
        </div>

        <div className="border-t mt-12 pt-6 flex flex-col sm:flex-row gap-2 justify-between text-sm text-muted-foreground">
          <span>&copy; {new Date().getFullYear()} Gajanand Sharma</span>
          <span>Based in India (IST) · Working with clients worldwide</span>
        </div>
      </div>
    </footer>
  );
}
