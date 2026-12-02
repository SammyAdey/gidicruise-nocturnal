"use client";

import { useState, type FormEvent } from "react";
import { tablePackages, type EventDate } from "@/lib/events";

export function TableEnquiryForm({ eventDate, available }: { eventDate: EventDate; available: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/table-enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), eventDate }),
        signal: AbortSignal.timeout(25_000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) throw new Error(result?.error || "We couldn’t save your enquiry. Please try again.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setError(err instanceof Error && err.name !== "TimeoutError" ? err.message : "We couldn’t confirm your enquiry. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") return <div className="enquiry-success" role="status"><h3>We’ve received your enquiry.</h3><p>We’ll reach out by email or WhatsApp to discuss and confirm your table reservation.</p><p>This is an enquiry, not a confirmed reservation or RSVP.</p></div>;

  return (
    <form className="enquiry-form" onSubmit={submit} aria-describedby="enquiry-note" aria-busy={status === "sending"}>
      <p id="enquiry-note">Leave your details. We’ll reach out to discuss and confirm your table reservation.</p>
      <div className="form-name-row">
        <label>First name<input name="firstName" autoComplete="given-name" maxLength={80} required /></label>
        <label>Last name<input name="lastName" autoComplete="family-name" maxLength={80} required /></label>
      </div>
      <label>Email address<input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      <label>WhatsApp number<input name="whatsapp" type="tel" autoComplete="tel" placeholder="e.g. +234 801 234 5678" maxLength={40} required /><span className="field-hint">Include your country code.</span></label>
      {eventDate === "2026-12-21" && <label>Table preference <span className="field-hint">(optional)</span><select name="tablePackage" defaultValue=""><option value="">Help me choose</option>{tablePackages.map(pkg => <option value={pkg.id} key={pkg.id}>{pkg.name} · {pkg.guests} people</option>)}</select></label>}
      <div className="form-honeypot" aria-hidden="true"><label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
      <p className="enquiry-disclosure">We’ll use these details to contact you about this table enquiry. Submitting does not confirm a reservation or join the RSVP list.</p>
      {!available && <p className="form-message" role="status">Online table enquiries are opening soon. Please check back to submit your details.</p>}
      <div role="alert">{error && <p className="form-message">{error}</p>}</div>
      <button className="outline-button enquiry-submit" type="submit" disabled={!available || status === "sending"}>{status === "sending" ? "SENDING…" : "SEND TABLE ENQUIRY"}</button>
    </form>
  );
}
