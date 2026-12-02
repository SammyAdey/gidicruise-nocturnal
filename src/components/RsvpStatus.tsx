"use client";

import { useEffect, useState } from "react";

import { rsvpIsOpen } from "@/lib/events";

export function RsvpStatus({ url }: { url?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => setOpen(rsvpIsOpen());
    update();
    const timer = setInterval(update, 30_000);
    return () => clearInterval(timer);
  }, []);

  return <aside className="rsvp-notice" aria-labelledby="rsvp-label"><p className="kicker" id="rsvp-label">LIMITED RSVP / 16 DECEMBER</p><h3>{open ? "Limited RSVP" : <>Opens <em className="accent-fact">10 December</em>.</>}</h3><p>{open ? (url ? "Limited RSVP is now open. Availability is confirmed on the RSVP page." : "RSVP was scheduled to open on 10 December. The booking link will be available here soon.") : <>Limited RSVP opens on <em className="accent-fact">10 December 2026</em>. Table enquiries are separate from RSVP.</>}</p>{open && url && <a className="outline-button" href={url}>RSVP FOR 16 DECEMBER</a>}</aside>;
}
