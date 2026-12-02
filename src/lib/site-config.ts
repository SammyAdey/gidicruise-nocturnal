/** Temporary hardcoded production fallbacks. Prefer real env vars when present. */
export const siteConfig = {
  enquiriesUrl:
    process.env.GIDICRUISE_ENQUIRIES_URL
    || "https://script.google.com/macros/s/AKfycby0CrQrSIIlGMSPnYm4tvDF9AC8LQ7F3EoRhnOYe_q6gELxGZzv9OB0cJw-xp9LpEl7/exec",
  enquiriesSecret:
    process.env.GIDICRUISE_ENQUIRIES_SECRET
    || "81c57a8db70543589e05ec9be19ef13cc2c6374ab156476dbba9824c1d92c037",
  ticketsUrl:
    process.env.GIDICRUISE_DEC21_TICKETS_URL
    || "https://exa.theexhibit.co/events/LL-2026-y0civ94vp",
  rsvpUrl: process.env.GIDICRUISE_DEC16_RSVP_URL,
};

export function enquiryEnvironment(env: Record<string, string | undefined> = process.env) {
  return {
    GIDICRUISE_ENQUIRIES_URL: env.GIDICRUISE_ENQUIRIES_URL || siteConfig.enquiriesUrl,
    GIDICRUISE_ENQUIRIES_SECRET: env.GIDICRUISE_ENQUIRIES_SECRET || siteConfig.enquiriesSecret,
  };
}
