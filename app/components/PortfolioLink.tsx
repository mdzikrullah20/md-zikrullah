"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

export const quoteEvent = "portfolio:open-quote";

export function requestQuote(service: string | null = null) {
  window.dispatchEvent(new CustomEvent(quoteEvent, { detail: service }));
}

export default function PortfolioLink({ href, ...props }: ComponentProps<typeof Link>) {
  if (typeof href !== "string" || (href !== "/quote" && !href.startsWith("/quote?"))) {
    return <Link href={href} {...props} />;
  }

  return (
    <Link
      {...props}
      href={href}
      aria-haspopup="dialog"
      prefetch={false}
      onNavigate={(event) => {
        event.preventDefault();
        const service = new URL(href, window.location.origin).searchParams.get("service");
        requestQuote(service);
      }}
    />
  );
}
