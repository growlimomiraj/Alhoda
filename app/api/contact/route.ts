import { site } from "@/lib/site";

// Receives the free-trial / contact form and emails it to the team via Resend (https://resend.com).
// Required environment variable: RESEND_API_KEY
// Optional: CONTACT_TO_EMAIL (default: site email), CONTACT_FROM_EMAIL (a sender on a domain verified in Resend)

const MAX = { name: 100, email: 200, phone: 40, message: 4000, source: 60 };

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const field = (k: keyof typeof MAX) => String(body[k] ?? "").trim().slice(0, MAX[k]);
  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const message = field("message");
  const source = field("source") || "website";

  // Honeypot: real visitors never fill the hidden "website" field.
  if (String(body.website ?? "").trim()) return Response.json({ ok: true });

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter your name and a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set; enquiry not sent:", { name, email, phone, source });
    return Response.json(
      { error: "Our form is temporarily unavailable. Please contact us on WhatsApp." },
      { status: 503 },
    );
  }

  const rows = [
    ["Name", name],
    ["Email", email],
    ["WhatsApp / Phone", phone || "—"],
    ["Page", source],
    ["Message", message || "—"],
  ];
  const html = `<h2>New free trial request</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escapeHtml(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Alhuda Tutors Website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL || site.email],
      reply_to: email,
      subject: `Free trial request from ${name}`,
      html,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return Response.json({ error: "Sorry, we couldn't send your request. Please contact us on WhatsApp." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
