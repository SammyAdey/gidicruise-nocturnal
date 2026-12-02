export type Enquiry = {
  firstName: string;
  lastName: string;
  email: string;
  whatsapp: string;
  eventDate: "2026-12-16" | "2026-12-21";
  tablePackage: string;
};

type EnquiryEnvironment = Record<string, string | undefined>;
const packages = ["cabana", "terrace", "poolside-8", "poolside-6"];

export function validateEnquiry(body: unknown): Enquiry | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const data = body as Record<string, unknown>;
  const fields = ["firstName", "lastName", "email", "whatsapp", "eventDate"];
  if (fields.some(key => typeof data[key] !== "string") || (data.website !== undefined && data.website !== "")) return null;
  if (data.tablePackage !== undefined && typeof data.tablePackage !== "string") return null;
  if (data.eventDate !== "2026-12-16" && data.eventDate !== "2026-12-21") return null;
  const value: Enquiry = {
    firstName: (data.firstName as string).trim(),
    lastName: (data.lastName as string).trim(),
    email: (data.email as string).trim().toLowerCase(),
    whatsapp: (data.whatsapp as string).trim(),
    eventDate: data.eventDate,
    tablePackage: typeof data.tablePackage === "string" ? data.tablePackage : "",
  };
  const digits = value.whatsapp.replace(/\D/g, "");
  if (!value.firstName || value.firstName.length > 80 || !value.lastName || value.lastName.length > 80 ||
    value.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email) ||
    value.whatsapp.length > 40 || !/^\+?[\d\s().-]+$/.test(value.whatsapp) || digits.length < 7 || digits.length > 15 ||
    Object.values(value).some(v => /[\u0000-\u001f\u007f]/.test(v)) ||
    (value.tablePackage !== "" && !packages.includes(value.tablePackage)) ||
    (value.eventDate === "2026-12-16" && value.tablePackage !== "")) return null;
  return value;
}

export function enquiriesConfigured(env: EnquiryEnvironment) {
  try {
    const url = new URL(env.GIDICRUISE_ENQUIRIES_URL || "");
    return url.protocol === "https:" && !url.username && !url.password && !!env.GIDICRUISE_ENQUIRIES_SECRET && env.GIDICRUISE_ENQUIRIES_SECRET.length >= 32;
  } catch {
    return false;
  }
}

export async function submitEnquiry(body: unknown, env: EnquiryEnvironment, send: typeof fetch = fetch) {
  const value = validateEnquiry(body);
  if (!value) return { status: 400, body: { error: "Enter your first name, last name, a valid email address and WhatsApp number." } };
  if (!enquiriesConfigured(env)) return { status: 503, body: { error: "Table enquiries are not available online yet. Please check back soon." } };
  try {
    const response = await send(env.GIDICRUISE_ENQUIRIES_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...value, secret: env.GIDICRUISE_ENQUIRIES_SECRET, source: "gidicruise-website", type: "table-enquiry" }),
      signal: AbortSignal.timeout(20_000),
    });
    const result = await response.json();
    if (!response.ok || result?.ok !== true || !["saved", "existing"].includes(result.status)) throw new Error("Save not confirmed");
    return { status: 200, body: { ok: true } };
  } catch {
    return { status: 502, body: { error: "We couldn’t confirm your enquiry was saved. Please try again." } };
  }
}
