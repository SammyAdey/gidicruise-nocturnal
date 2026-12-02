"use client";

import Script from "next/script";
import type { MouseEvent, ReactNode } from "react";

type ExaTicketsApi = {
  open: (options: { eventId: string; origin: string }) => void;
};

export function ExaTicketButton({
  href,
  eventId,
  origin,
  className,
  children,
}: {
  href: string;
  eventId: string;
  origin: string;
  className?: string;
  children: ReactNode;
}) {
  function openCheckout(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const checkout = (window as Window & { ExaTickets?: ExaTicketsApi }).ExaTickets;
    if (!checkout) return;
    try {
      checkout.open({ eventId, origin });
      event.preventDefault();
    } catch {
      // Keep the event page available if the embed cannot open.
    }
  }

  return (
    <>
      <Script src={`${origin}/embed/tickets.js`} strategy="afterInteractive" />
      <a href={href} className={className} onClick={openCheckout}>
        {children}
      </a>
    </>
  );
}
