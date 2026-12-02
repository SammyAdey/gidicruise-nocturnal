export const ticketReleases = [
  { name: "Early Bird", price: 30_000 },
  { name: "First Release", price: 40_000 },
  { name: "Final Release", price: 50_000 },
];

export const tablePackages = [
  { id: "cabana", name: "Cabana", total: 2_000_000, spend: 1_600_000, reservation: 400_000, guests: 12 },
  { id: "terrace", name: "Terrace", total: 1_750_000, spend: 1_400_000, reservation: 350_000, guests: 10 },
  { id: "poolside-8", name: "Pool Side", total: 1_500_000, spend: 1_200_000, reservation: 300_000, guests: 8 },
  { id: "poolside-6", name: "Pool Side", total: 1_000_000, spend: 800_000, reservation: 200_000, guests: 6 },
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
