import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

type InquiryPayload = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
};

// Lightweight per-process throttle. For multi-instance production deployments,
// replace this with a shared rate limiter (for example, Redis/Upstash).
const recentRequests = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (recentRequests.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    recentRequests.set(key, recent);
    return true;
  }
  recent.push(now);
  recentRequests.set(key, recent);
  return false;
}

function clean(value: string, max: number) {
  return value.trim().slice(0, max);
}

export async function POST(request: NextRequest) {
  let body: InquiryPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 });
  }

  // Honeypot: silently accept bot submissions without sending email.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? clean(body.name, 80) : "";
  const email = typeof body.email === "string" ? clean(body.email, 254) : "";
  const subject = typeof body.subject === "string" ? clean(body.subject, 120) : "Website inquiry";
  const message = typeof body.message === "string" ? clean(body.message, 5000) : "";

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (name.length < 2 || !emailPattern.test(email) || message.length < 10) {
    return NextResponse.json({ error: "Please check your name, email, and message." }, { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many inquiries. Please try again later." }, { status: 429 });
  }

  const requiredEnv = ["SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD", "INQUIRY_TO_EMAIL", "INQUIRY_FROM_EMAIL"];
  const missing = requiredEnv.filter((key) => !process.env[key]);
  if (missing.length) {
    console.error("Inquiry email is not configured. Missing:", missing.join(", "));
    return NextResponse.json({ error: "The inquiry service is not configured yet. Please email us directly." }, { status: 503 });
  }

  try {
    const port = Number(process.env.SMTP_PORT || 587);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: process.env.SMTP_SECURE === "true" || port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
    });

    await transporter.sendMail({
      from: process.env.INQUIRY_FROM_EMAIL,
      to: process.env.INQUIRY_TO_EMAIL,
      replyTo: { name, address: email },
      subject: `[Website inquiry] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <h2>New website inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to send inquiry email:", error);
    return NextResponse.json({ error: "We couldn't send your inquiry right now. Please try again or email us directly." }, { status: 500 });
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character] ?? character);
}
