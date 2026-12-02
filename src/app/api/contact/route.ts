import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { MAX_FIELD, validateInquiry, type Inquiry } from "@/lib/inquiry";

/**
 * Project inquiry endpoint.
 * - Validates input and drops obvious bots (honeypot field `website`).
 * - Sends via Resend when RESEND_API_KEY is set (CONTACT_TO overrides the inbox).
 * - In development without a key, logs the inquiry so the form can be tested.
 * - In production without a key, fails with 503 so the visitor sees the error
 *   message (with the email fallback) instead of a false success.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const str = (v: unknown) => (typeof v === "string" ? v.slice(0, MAX_FIELD).trim() : undefined);
  const inquiry: Inquiry = {
    name: str(body.name) ?? "",
    email: str(body.email) ?? "",
    company: str(body.company),
    service: str(body.service),
    budget: str(body.budget),
    message: str(body.message) ?? "",
    locale: str(body.locale),
  };

  const errors = validateInquiry(inquiry);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey && process.env.NODE_ENV === "production") {
    // Never tell a visitor their inquiry was sent when it cannot be delivered.
    console.error("[contact] RESEND_API_KEY is not set; inquiry could not be delivered");
    return NextResponse.json({ ok: false, error: "delivery_unconfigured" }, { status: 503 });
  }
  if (!apiKey) {
    console.info("[contact] RESEND_API_KEY not set; inquiry received:", {
      ...inquiry,
      email: "[redacted]",
    });
    return NextResponse.json({ ok: true, delivered: false });
  }

  const text = [
    `Name: ${inquiry.name}`,
    `Email: ${inquiry.email}`,
    `Company: ${inquiry.company || "—"}`,
    `Service: ${inquiry.service || "—"}`,
    `Budget: ${inquiry.budget || "—"}`,
    `Locale: ${inquiry.locale || "—"}`,
    "",
    inquiry.message,
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? `Mori Website <website@${new URL(siteConfig.url).hostname}>`,
      to: [process.env.CONTACT_TO ?? siteConfig.email],
      reply_to: inquiry.email,
      subject: `New project inquiry — ${inquiry.name}${inquiry.company ? ` (${inquiry.company})` : ""}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
