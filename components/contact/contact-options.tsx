"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { CalendarDays, FileText } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { cn } from "@/lib/utils";

const CALENDLY_URL = "https://calendly.com/gajabuilds/20min";

type Option = "brief" | "call";

const options: { id: Option; label: string; icon: typeof FileText }[] = [
  { id: "brief", label: "Send a brief", icon: FileText },
  { id: "call", label: "Book 20 minutes", icon: CalendarDays },
];

// Calendly's free plan ignores embed colors, so dark mode inverts the light
// calendar and turns the hues back, which keeps its blue accents blue.
const DARK_FILTER = "invert(0.92) hue-rotate(180deg)";
const MIN_HEIGHT = 640;

function CalendlyEmbed() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  const [height, setHeight] = useState(MIN_HEIGHT);

  // Calendly reports its content height; size the frame to it so it never scrolls inside.
  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      if (event.data?.event !== "calendly.page_height") return;
      const reported = parseInt(event.data.payload?.height, 10);
      if (reported >= MIN_HEIGHT) setHeight(reported);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const params = new URLSearchParams({
    embed_type: "Inline",
    embed_domain: "gajanand.info",
    hide_gdpr_banner: "1",
  });

  return (
    <iframe
      // Calendly's page loads only when someone opens this tab.
      src={`${CALENDLY_URL}?${params.toString()}`}
      title="Book 20 minutes with Gajanand Sharma"
      scrolling="no"
      className="w-full rounded-xl border-0 bg-white transition-[height] duration-300"
      style={{ height, filter: dark ? DARK_FILTER : undefined }}
      loading="lazy"
    />
  );
}

export function ContactOptions() {
  const [active, setActive] = useState<Option>("brief");

  useEffect(() => {
    if (window.location.hash === "#call") setActive("call");
  }, []);

  return (
    <div>
      <div role="tablist" className="grid grid-cols-2 gap-1 rounded-xl bg-muted/60 p-1 mb-6">
        {options.map((option) => (
          <button
            key={option.id}
            role="tab"
            type="button"
            aria-selected={active === option.id}
            onClick={() => setActive(option.id)}
            className={cn(
              "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active === option.id
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <option.icon className="h-4 w-4" />
            {option.label}
          </button>
        ))}
      </div>

      {active === "brief" ? (
        <ContactForm />
      ) : (
        <div>
          <p className="text-sm text-muted-foreground mb-4">
            Twenty minutes on Google Meet, evenings IST. Bring one thing in your business you would hand to an agent.
          </p>
          <CalendlyEmbed />
        </div>
      )}
    </div>
  );
}
