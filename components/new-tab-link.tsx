import NextLink, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes } from "react";

type NewTabLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>;

/**
 * Site-wide navigation link.
 *
 * Every destination opens in a separate tab so visitors never lose the page
 * they are currently reading.
 */
export default function NewTabLink({
  rel,
  ...props
}: NewTabLinkProps) {
  return (
    <NextLink
      {...props}
      target="_blank"
      rel={rel ?? "noopener noreferrer"}
    />
  );
}
