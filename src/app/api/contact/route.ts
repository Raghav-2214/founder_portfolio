import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown; message?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (!body || typeof body.name !== "string" || typeof body.email !== "string" ||
      typeof body.message !== "string") {
    return NextResponse.json({ error: "Enter your name, email and message." }, { status: 400 });
  }
  const name = body.name.trim();
  const email = body.email.trim();
  const message = body.message.trim();
  if (!name || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 || !message || message.length > 10000) {
    return NextResponse.json({ error: "Enter a valid name, email and message." }, { status: 400 });
  }
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || "raghav@ragasgroups.com";
  if (!apiKey || !from) {
    return NextResponse.json({ error: "Email delivery is temporarily unavailable. Please use WhatsApp or the email link." }, { status: 503 });
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [to], reply_to: email,
        subject: "Portfolio contact inquiry",
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Mail delivery failed");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Email could not be sent. Please try again or use WhatsApp." }, { status: 502 });
  }
}
