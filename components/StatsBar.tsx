import { stats } from "@/lib/site";
import { FeatureIcon } from "./icons";

export default function StatsBar() {
  return (
    <section className="container-site relative z-10 -mt-0 py-8">
      <div className="relative overflow-hidden rounded-[22px] border-2 border-sun/80 bg-gradient-to-b from-brand to-brand-deep px-6 pt-8 pb-12 text-white shadow-lg">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {stats.map((s, i) => (
            <li key={s.label} className={`lg:px-5 ${i > 0 ? "lg:border-l lg:border-white/10" : ""}`}>
              <div className="flex items-start gap-3">
                <FeatureIcon name={s.icon} className="size-10 shrink-0 text-sun" strokeWidth={1.5} />
                <div>
                  <p className="font-display text-[20px] leading-none font-bold text-sun">{s.value}</p>
                  <p className="mt-1 text-[14px] text-sun">{s.label}</p>
                </div>
              </div>
              <p className="mt-3 text-[15px] leading-6 font-medium">{s.text}</p>
            </li>
          ))}
        </ul>
        {/* Brush-stroke edge at the bottom of the card */}
        <svg className="absolute right-0 bottom-0 left-0 h-6 w-full text-white" viewBox="0 0 1140 24" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" d="M0 24V14c120-6 260 4 400-2s250-12 380-4 240 10 360 2v14z" />
        </svg>
      </div>
    </section>
  );
}
