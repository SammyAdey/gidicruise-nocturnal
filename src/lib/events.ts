export const ticketReleases = [
  { name: "Early Bird", price: 30_000, quantity: 10 },
  { name: "First Release", price: 40_000, quantity: 50 },
  { name: "Final Release", price: 50_000, quantity: 240 },
];

export const naira = (amount: number) => `₦${amount.toLocaleString("en-NG")}`;

export function bookingUrl(value: string | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
}

/** Parse an EXA public event URL into embed checkout inputs. */
export function exaTicketCheckout(value: string | undefined) {
  const href = bookingUrl(value);
  if (!href) return undefined;
  try {
    const url = new URL(href);
    const match = url.pathname.match(/^\/events\/([^/]+)\/?$/);
    if (!match?.[1]) return undefined;
    return {
      href,
      eventId: decodeURIComponent(match[1]),
      origin: url.origin,
    };
  } catch {
    return undefined;
  }
}

export const rsvpIsOpen = (now = Date.now()) => now >= Date.parse("2026-12-10T00:00:00+01:00");
