"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { videoAccounts } from "@/lib/data/social";
import type { CaseStudyVideo } from "@/lib/mdx";

interface VideoStripProps {
  heading: string;
  videos: CaseStudyVideo[];
}

/**
 * A row of vertical videos. Only the covers load with the page: YouTube's
 * player loads when a visitor opens a video.
 */
export function VideoStrip({ heading, videos }: VideoStripProps) {
  const [active, setActive] = useState<CaseStudyVideo | null>(null);

  function open(event: MouseEvent, video: CaseStudyVideo) {
    // Cmd or Ctrl click still opens the video on YouTube in a new tab.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setActive(video);
  }

  return (
    <section className="mb-14">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 mb-5">
        <h2 className="text-xl font-semibold tracking-[-0.01em]">{heading}</h2>
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span>{videoAccounts[0].handle}</span>
          {videoAccounts.map((account) => (
            <a
              key={account.name}
              href={account.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <account.icon className="h-4 w-4" />
              {account.name}
            </a>
          ))}
        </p>
      </div>

      <div className="-mx-4 px-4 overflow-x-auto pb-2">
        <ul className="flex gap-4 w-max">
          {videos.map((video) => (
            <li key={video.youtubeId} className="w-44 sm:w-48 shrink-0">
              <a
                href={`https://www.youtube.com/shorts/${video.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => open(event, video)}
                className="group block"
              >
                <div className="relative overflow-hidden rounded-2xl border border-border/60">
                  <Image
                    src={video.cover}
                    alt=""
                    width={540}
                    height={960}
                    className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg">
                    <Play className="h-4 w-4 translate-x-[1px] fill-current" />
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-md bg-black/75 px-1.5 py-0.5 text-xs font-medium text-white tabular-nums">
                    {video.length}
                  </span>
                </div>
                <span className="block text-xs text-muted-foreground mt-3">{video.label}</span>
                <span className="block text-sm font-medium leading-snug mt-0.5">{video.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={active !== null} onOpenChange={(isOpen) => !isOpen && setActive(null)}>
        <DialogContent
          aria-describedby={undefined}
          // Focus the dialog, not the player: Escape pressed inside YouTube's frame never reaches the page.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            (event.currentTarget as HTMLElement).focus();
          }}
          className="w-[min(92vw,calc(80vh*9/16))] max-w-none gap-0 border-0 bg-transparent p-0 shadow-none focus:outline-none [&>button]:-top-11 [&>button]:right-0 [&>button]:rounded-full [&>button]:bg-white/15 [&>button]:p-2 [&>button]:text-white [&>button]:opacity-100"
        >
          <DialogTitle className="sr-only">{active?.title}</DialogTitle>
          {active && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?autoplay=1&playsinline=1&rel=0`}
              title={active.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="aspect-[9/16] w-full rounded-2xl border-0 bg-black"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
