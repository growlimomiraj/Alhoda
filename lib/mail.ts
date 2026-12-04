// Sends form submissions by email through Resend (https://resend.com).
// Env: RESEND_API_KEY (required), CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export function mailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export async function sendMail({
  subject,
  rows,
  replyTo,
}: {
  subject: string;
  rows: [label: string, value: string][];
  replyTo?: string;
}) {
  const html =
    `<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><td style="font-weight:bold;vertical-align:top;white-space:nowrap">${escape(k)}</td>` +
          `<td>${escape(v || "-").replace(/\n/g, "<br>")}</td></tr>`,
      )
      .join("") +
    `</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Alhuda Tutors <onboarding@resend.dev>",
      to: (process.env.CONTACT_TO_EMAIL || "contact@alhudatutors.com").split(",").map((s) => s.trim()),
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
