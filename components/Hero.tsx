import { ChevronRight, Clock3, Star, Users, UsersRound } from "lucide-react";
import { site } from "@/lib/site";
import RotatingWords from "./RotatingWords";
import TrialForm from "./TrialForm";
import { WhatsAppIcon } from "./icons";

type Props = {
  badge: string;
  headlineStart: string;
  intro: string;
  showWhatsApp?: boolean;
  formSource: string;
};

const highlights = [
  { Icon: Users, title: "1-to-1 Live Class", sub: "(Private Sessions)" },
  { Icon: UsersRound, title: "Male and Female", sub: "Tutors" },
  { Icon: Clock3, title: "Flexible", sub: "Class Timings" },
];

// Full-width photo hero with headline, key points, buttons and the free-trial form.
export default function Hero({ badge, headlineStart, intro, showWhatsApp = false, formSource }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-deep">
      <div
        className="absolute inset-0 -z-10 bg-[url('/images/hero.jpeg')] bg-cover bg-center"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#031b10]/90 via-[#031b10]/55 to-[#031b10]/10"
        aria-hidden="true"
      />

      <div className="container-site grid items-center gap-10 py-16 lg:min-h-[740px] lg:grid-cols-[1fr_315px] lg:py-24">
        <div className="text-white">
          <span className="inline-block rounded-full border border-white/80 bg-brand px-3 py-0.5 text-[14px] font-medium">
            {badge}
          </span>
          <h1 className="mt-1 font-display text-[34px] leading-[1.15] font-bold tracking-tight sm:text-[44px]">
            {headlineStart} <RotatingWords words={["Expert Tutors", "Muslim Scholars"]} />
          </h1>
          <p className="mt-6 max-w-[520px] text-[16px] leading-[1.65] text-white/95">{intro}</p>

          <ul className="mt-7 flex flex-wrap gap-y-4">
            {highlights.map(({ Icon, title, sub }, i) => (
              <li
                key={title}
                className={`flex items-center gap-3 pr-6 ${i > 0 ? "sm:border-l sm:border-white/40 sm:pl-5" : ""}`}
              >
                <Icon className="size-8 shrink-0" strokeWidth={1.5} />
                <span className="leading-tight">
                  <span className="block text-[15px] font-semibold">{title}</span>
                  <span className="text-[13px] text-white/90">{sub}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-4">
            <a href={site.trialHref} target="_blank" rel="noopener noreferrer" className="btn-orange">
              Book Free Trial Class <ChevronRight className="size-5" />
            </a>
            <a href="#course-curriculum" className="btn-outline-light">
              Explore Courses
            </a>
            {showWhatsApp && (
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-green">
                <WhatsAppIcon className="size-5" /> WhatsApp <ChevronRight className="size-5" />
              </a>
            )}
          </div>

          <div className="mt-3">
            <div className="flex gap-0.5 text-sun" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4" fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-1 text-[15px]">Trusted by 1000+ Students</p>
          </div>
        </div>

        <TrialForm source={formSource} />
      </div>
    </section>
  );
}
