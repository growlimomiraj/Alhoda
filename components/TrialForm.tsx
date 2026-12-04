"use client";

import { useState } from "react";
import { site } from "@/lib/site";

type Variant = "card" | "gold";

// Free-trial / contact form. Posts to /api/contact, which emails the enquiry.
export default function TrialForm({ variant = "card", source }: { variant?: Variant; source: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const gold = variant === "gold";
  const input =
    "w-full rounded-md border bg-white px-4 py-2.5 text-[15px] text-ink placeholder:text-[#6e6b9a] outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 " +
    (gold ? "border-transparent" : "border-line");
  const label = gold ? "mb-1.5 block text-[14px] font-semibold text-ink" : "sr-only";

  return (
    <div
      className={
        gold
          ? "rounded-2xl bg-gold p-6 sm:p-7"
          : "rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)] sm:p-7"
      }
    >
      <h2
        className={
          gold
            ? "mb-5 font-display text-[24px] font-bold tracking-tight text-brand"
            : "mb-5 text-center font-display text-[20px] leading-snug font-bold text-ink"
        }
      >
        Start Your Beautiful Quran Journey Now!
      </h2>

      {status === "sent" ? (
        <p className="rounded-lg bg-brand-soft p-4 text-center font-medium text-brand" role="status">
          JazakAllah khair! We received your request and will contact you shortly.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="space-y-3.5">
          <div>
            <label htmlFor={`${source}-name`} className={label}>
              Name
            </label>
            <input id={`${source}-name`} name="name" required placeholder="Name" autoComplete="name" className={input} />
          </div>
          <div>
            <label htmlFor={`${source}-email`} className={label}>
              Email
            </label>
            <input id={`${source}-email`} name="email" type="email" required placeholder="Email" autoComplete="email" className={input} />
          </div>
          <div>
            <label htmlFor={`${source}-phone`} className={label}>
              {gold ? "Phone Number" : "WhatsApp No."}
            </label>
            <input
              id={`${source}-phone`}
              name="phone"
              type="tel"
              placeholder={gold ? "+1234567890" : "WhatsApp No."}
              autoComplete="tel"
              className={input}
            />
          </div>
          <div>
            <label htmlFor={`${source}-message`} className={label}>
              Message
            </label>
            <textarea
              id={`${source}-message`}
              name="message"
              rows={gold ? 4 : 1}
              placeholder="Message"
              className={`${input} resize-y`}
            />
          </div>
          {/* Honeypot field to catch spam bots; hidden from people. */}
          <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          <button
            type="submit"
            disabled={status === "sending"}
            className={`w-full rounded-lg bg-gradient-to-r from-brand to-brand-deep px-6 py-3.5 font-display text-[16px] font-bold text-white transition hover:brightness-110 disabled:opacity-70 ${
              gold ? "uppercase" : ""
            }`}
          >
            {status === "sending" ? "Sending…" : "Claim Free Trial Class"}
          </button>

          {status === "error" && (
            <p className="text-center text-[14px] text-red-700" role="alert">
              {error}{" "}
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                Message us on WhatsApp
              </a>
            </p>
          )}
        </form>
      )}
    </div>
  );
}
