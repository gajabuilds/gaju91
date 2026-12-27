import Link from "@/components/new-tab-link";
import Image from "next/image";
import { ArrowLeft, Download, Github, BookOpen } from "lucide-react";
import { getLatestRelease } from "@/lib/github";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FocusStation — macOS Menu Bar Task Timer",
  description:
    "A native macOS menu bar task timer. Plan your day, focus on one task and see where the time went. Free, open source, no accounts.",
  alternates: {
    canonical: "https://gajanand.info/open-source/focusstation",
  },
};

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const features = [
  {
    title: "Lives in the menu bar",
    description: "No dock icon and no window to manage. Your current task is always one glance away.",
  },
  {
    title: "One timer at a time",
    description: "Starting a task pauses the one before it, so your attention stays on one thing.",
  },
  {
    title: "Time-box your work",
    description: "Give a task a target. Elapsed time turns red once you pass it. No alarms, just data.",
  },
  {
    title: "Accurate through sleep",
    description: "Close the lid mid-task. Time is counted from when you started, so it catches up on wake.",
  },
  {
    title: "One workspace per day",
    description: "Run today, plan future days and review past ones. Carry unfinished work forward on purpose.",
  },
  {
    title: "History and CSV export",
    description: "Look back at any day, or export one day or your whole history to a spreadsheet.",
  },
];

const code = "px-1.5 py-0.5 rounded bg-muted text-sm font-mono";

export default async function FocusStationPage() {
  const release = await getLatestRelease();
  const downloadUrl = release
    ? release.asset.browser_download_url
    : "https://github.com/gajabuilds/focusStation/releases/latest";

  return (
    <div className="container pt-16 sm:pt-24 pb-12">
      <Link
        href="/open-source"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Open Source
      </Link>

      <header className="max-w-3xl">
        <div className="flex items-center gap-4 mb-6">
          <Image
            src="/focusstation/icon.png"
            alt="FocusStation app icon"
            width={72}
            height={72}
            priority
            className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-2xl"
          />
          <div>
            <p className="text-sm text-muted-foreground mb-1">macOS app · Open source · MIT license</p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em]">FocusStation</h1>
          </div>
        </div>
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
          A menu bar timer that helps you plan your day, focus on one task and stop one job from
          eating your whole schedule. No accounts, no cloud.
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-8">
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-foreground text-background font-medium hover:opacity-90 transition-opacity"
          >
            <Download className="h-4 w-4" />
            Download for Mac
          </a>
          <a
            href="https://github.com/gajabuilds/focusStation"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md border font-medium hover:bg-muted transition-colors"
          >
            <Github className="h-4 w-4" />
            Source
          </a>
          <Link
            href="/open-source/focusstation/guide"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md border font-medium hover:bg-muted transition-colors"
          >
            <BookOpen className="h-4 w-4" />
            User guide
          </Link>
        </div>
        <p className="text-sm text-muted-foreground mt-3">
          {release ? `${release.version} · ${formatSize(release.asset.size)} · ` : ""}
          macOS 14 or later, Apple Silicon and Intel
        </p>
      </header>

      <div className="mt-12 rounded-2xl border bg-muted/30 px-6 py-10 sm:py-14 flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/focusstation/guide/focus.png"
          alt="FocusStation's Today view with running, paused and completed tasks"
          className="w-full max-w-md rounded-xl shadow-2xl ring-1 ring-black/10"
        />
      </div>

      <section className="mt-16">
        <h2 className="text-2xl md:text-3xl font-bold tracking-[-0.02em] mb-8">What it does</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          {features.map((feature) => (
            <div key={feature.title} className="border-t border-border pt-5">
              <h3 className="font-semibold mb-1.5">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 rounded-2xl border border-border bg-muted/20 p-6 sm:p-10">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground mb-3">
          How I built it
        </p>
        <h2 className="text-2xl md:text-3xl font-bold tracking-[-0.02em] mb-5 max-w-2xl">
          The first version came quickly. The reliable one was the real work.
        </h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed max-w-3xl">
          <p>
            I wasn&apos;t a macOS developer, so I built FocusStation with an AI coding agent. A
            working prototype arrived quickly. Then real use broke it: timers drifted after sleep,
            tasks needed clear rules at midnight, and saving twice could create a duplicate.
          </p>
          <p>
            What fixed it was working in small steps. For each change I described one behaviour,
            what must not change, and the test that proves it. The app now has 66 automated tests
            covering sleep, day boundaries and editing.
          </p>
          <p>
            It&apos;s the same approach I use for AI agents: let the model move fast, and make the
            code prove the result.
          </p>
        </div>
      </section>

      <section className="mt-16 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold tracking-[-0.02em] mb-6">Install</h2>
        <ol className="divide-y border-y">
          <li className="flex gap-4 py-5">
            <span className="font-semibold text-muted-foreground">1</span>
            <div>
              <p className="font-medium">Download and unzip</p>
              <p className="text-muted-foreground mt-1">
                Open the <code className={code}>.zip</code> and drag{" "}
                <code className={code}>FocusStation.app</code> into{" "}
                <code className={code}>Applications</code>.
              </p>
            </div>
          </li>
          <li className="flex gap-4 py-5">
            <span className="font-semibold text-muted-foreground">2</span>
            <div className="min-w-0">
              <p className="font-medium">Allow it the first time</p>
              <p className="text-muted-foreground mt-1 leading-relaxed">
                FocusStation isn&apos;t notarized by Apple yet, so macOS stops the first launch. Open
                it once, then go to <strong className="font-medium text-foreground">System Settings → Privacy &amp; Security</strong>{" "}
                and click <strong className="font-medium text-foreground">Open Anyway</strong>. You
                only do this once.
              </p>
              <p className="text-sm text-muted-foreground mt-3">
                Prefer Terminal? <code className={code}>xattr -cr /Applications/FocusStation.app</code>{" "}
                does the same. Or read the source and build it yourself in Xcode.
              </p>
            </div>
          </li>
          <li className="flex gap-4 py-5">
            <span className="font-semibold text-muted-foreground">3</span>
            <div>
              <p className="font-medium">Find it in your menu bar</p>
              <p className="text-muted-foreground mt-1">
                Look for the brain icon. If it&apos;s missing, your menu bar may be full; quit
                another menu bar app to make room.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <a
          href="https://github.com/gajabuilds/focusStation/releases"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          All releases →
        </a>
        <Link
          href="/open-source/focusstation/guide"
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          Full user guide →
        </Link>
      </section>
    </div>
  );
}
