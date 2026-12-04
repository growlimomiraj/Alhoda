import Link from "next/link";
import { CircleCheck } from "lucide-react";
import type { Plan } from "@/lib/site";
import SectionHeading from "./SectionHeading";

// "Affordable Price Plans" — three monthly plans per course.
export default function PricingPlans({ plans }: { plans: Plan[] }) {
  return (
    <section id="pricing" className="scroll-mt-24 bg-brand-soft py-20">
      <div className="container-site">
        <SectionHeading
          title="Affordable"
          highlight="Price Plans"
          subtitle="A complete range of Quran courses to support every learner at every level."
        />
        <div className="mx-auto mt-14 grid max-w-[1140px] items-start gap-8 md:grid-cols-3 md:gap-5">
          {plans.map((p) => (
            <article
              key={p.name}
              className={`relative flex h-full flex-col rounded-2xl border-2 px-6 pt-7 pb-6 ${
                p.popular ? "border-orange bg-[#f7f2df] md:-mt-1" : "border-brand bg-white"
              }`}
            >
              {p.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-orange px-7 py-1.5 font-display text-[13px] font-bold tracking-wider text-brand uppercase">
                  Popular
                </span>
              )}
              <h3 className={`font-display text-[22px] font-bold text-brand uppercase ${p.popular ? "mt-2" : ""}`}>{p.name}</h3>
              <p className="mt-5 min-h-[44px] text-[14px] leading-[1.5] text-ink">{p.blurb}</p>
              <p className="mt-7 font-display text-[30px] font-bold text-brand">
                {p.price}
                <span className="sr-only"> per month</span>
              </p>
              <ul className="mt-4 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px] leading-snug text-ink">
                    <CircleCheck className="mt-px size-5 shrink-0 text-white" fill="var(--color-orange)" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  href="/contact/"
                  className={`block rounded-lg py-3 text-center font-display text-[15px] font-bold tracking-wide text-white uppercase transition ${
                    p.popular ? "bg-orange hover:bg-brand" : "bg-brand hover:bg-orange"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
