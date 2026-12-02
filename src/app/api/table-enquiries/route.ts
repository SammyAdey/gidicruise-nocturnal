import { NextResponse } from "next/server";
import { enquiryEnvironment } from "@/lib/site-config";
import { submitEnquiry } from "@/lib/table-enquiries";

export async function POST(request: Request) {
  const respond = (body: object, status: number) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return respond({ error: "Please submit this form from the Gidicruise website." }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return respond({ error: "Send JSON." }, 415);
  // Bound the streamed body as well as Content-Length, which can be omitted.
  const reader = request.body?.getReader();
  if (!reader) return respond({ error: "Missing form details." }, 400);
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 4096) {
        await reader.cancel();
        return respond({ error: "Submission is too large." }, 413);
      }
      chunks.push(value);
    }
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    const result = await submitEnquiry(body, enquiryEnvironment());
    return respond(result.body, result.status);
  } catch {
    return respond({ error: "Couldn’t read your form. Please try again." }, 400);
  }
}
