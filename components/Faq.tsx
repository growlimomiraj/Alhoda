import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site";
import SectionHeading from "./SectionHeading";

// Two accordion columns, built on <details> so they work without JavaScript.
export default function Faq() {
  return (
    <section className="bg-cream pt-20 pb-24">
      <div className="container-site">
        <SectionHeading
          label="Frequently Asked Questions"
          title="Common Questions,"
          highlight="Clear Answers"
          subtitle="A complete range of Quran courses to support every learner at every level."
        />
        <div className="mx-auto mt-12 grid max-w-[1120px] items-start gap-6 md:grid-cols-2 md:gap-12">
          {faqs.map((col, i) => (
            <div key={i} className="rounded-2xl border-2 border-orange bg-[#fff8e6] px-5 py-2">
              {col.map(({ q, a }) => (
                <details key={q} className="group py-2.5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[16px] font-semibold text-brand">
                    {q}
                    <ChevronDown className="faq-chevron size-5 shrink-0 transition" strokeWidth={2.5} />
                  </summary>
                  <p className="pt-2 pb-1 text-[15px] leading-6 text-ink">{a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
