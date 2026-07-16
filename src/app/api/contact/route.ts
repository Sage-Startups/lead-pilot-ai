import { NextResponse } from "next/server";
import { brand } from "@/config/brand";

/**
 * Contact-form handler. Sends the enquiry via the Resend API using
 * server-only environment variables (RESEND_API_KEY, EMAIL_FROM,
 * CONTACT_TO_EMAIL). No key or address is ever exposed to the browser.
 */

const MAX_LENGTHS = {
  name: 120,
  email: 200,
  company: 160,
  website: 200,
  message: 4000,
} as const;

/** Minimum interval between submissions from the same IP (best-effort). */
const RATE_LIMIT_MS = 30_000;
const lastSubmissionByIp = new Map<string, number>();

function cleanString(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const body = (raw ?? {}) as Record<string, unknown>;

  const name = cleanString(body.name, MAX_LENGTHS.name);
  const email = cleanString(body.email, MAX_LENGTHS.email);
  const company = cleanString(body.company, MAX_LENGTHS.company);
  const website = cleanString(body.website, MAX_LENGTHS.website);
  const message = cleanString(body.message, MAX_LENGTHS.message);
  const consent = body.consent === true;
  const honeypot = cleanString(body.confirm_email, 200);

  // Bots that fill the hidden field get a quiet "success" and no email.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !message || !consent) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    return NextResponse.json(
      {
        error:
          "The contact form isn't fully configured yet. Please get in touch through the Flippa listing instead.",
      },
      { status: 503 },
    );
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "unknown")
    .split(",")[0]
    .trim();
  const now = Date.now();
  const last = lastSubmissionByIp.get(ip);
  if (last !== undefined && now - last < RATE_LIMIT_MS) {
    return NextResponse.json(
      { error: "Please wait a moment before sending another enquiry." },
      { status: 429 },
    );
  }
  lastSubmissionByIp.set(ip, now);

  // Plain-text email — no HTML, so submitted content can't inject markup.
  const text = [
    `New enquiry from the ${brand.productName} website`,
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Company: ${company || "—"}`,
    `Website: ${website || "—"}`,
    "",
    "Message:",
    message,
    "",
    "Consent to respond: yes",
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `${brand.productName} enquiry from ${name}`,
      text,
    }),
  });

  if (!response.ok) {
    return NextResponse.json(
      {
        error:
          "Sorry — your enquiry could not be sent right now. Please try again shortly, or get in touch through the Flippa listing.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
