import { Instagram, Youtube, type LucideIcon } from "lucide-react";

export interface SocialAccount {
  name: string;
  handle: string;
  href: string;
  icon: LucideIcon;
}

/** The video accounts, where each build is filmed as it happens. */
export const videoAccounts: SocialAccount[] = [
  {
    name: "Instagram",
    handle: "@gaja.builds",
    href: "https://www.instagram.com/gaja.builds/",
    icon: Instagram,
  },
  {
    name: "YouTube",
    handle: "@gaja.builds",
    href: "https://www.youtube.com/@gaja.builds",
    icon: Youtube,
  },
];
