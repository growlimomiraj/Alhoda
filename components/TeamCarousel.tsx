import Image from "next/image";
import { Briefcase, ChevronRight, CircleCheck, GraduationCap } from "lucide-react";
import { site, team } from "@/lib/site";
import Carousel from "./Carousel";
import SectionHeading from "./SectionHeading";

// "Meet Our Qari Instructors" carousel on the About page.
export default function TeamCarousel() {
  return (
    <section className="bg-cream py-20">
      <div className="container-site">
        <SectionHeading
          label="OUR TEAM"
          title="Meet Our"
          highlight="Qari Instructors"
          subtitle="Our team of experienced Qari instructors are dedicated to teaching the Quran with authenticity, proper Tajweed and a deep understanding of Islamic values."
        />
        <div className="mt-12">
          <Carousel label="Qari instructors" slideClass="basis-full px-1">
            {team.map((t) => (
              <article key={t.name} className="grid gap-8 rounded-xl bg-[#fdfbf3] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.12)] md:grid-cols-[280px_1fr] md:p-8">
                <div className="relative aspect-[4/5] overflow-hidden rounded border-4 border-orange">
                  <Image src={t.image} alt={t.name} fill sizes="280px" className="object-cover" />
                </div>
                <div>
                  <h3 className="font-display text-[20px] font-bold text-brand">{t.name}</h3>
                  <p className="mt-1 text-[14px] font-medium text-orange">{t.role}</p>

                  <h4 className="mt-6 flex items-center gap-2 font-display text-[15px] font-bold text-brand">
                    <GraduationCap className="size-5" /> Qualifications
                  </h4>
                  <ul className="mt-3 space-y-2 pl-3">
                    {t.qualifications.map((q) => (
                      <li key={q} className="flex items-start gap-2 text-[14px] text-brand">
                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-white" fill="var(--color-orange)" /> {q}
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-6 flex items-center gap-2 font-display text-[15px] font-bold text-brand">
                    <Briefcase className="size-5" /> Experience
                  </h4>
                  <ul className="mt-3 space-y-2 pl-3">
                    {t.experience.map((x) => (
                      <li key={x} className="flex items-start gap-2 text-[14px] text-brand">
                        <CircleCheck className="mt-0.5 size-4 shrink-0 text-white" fill="var(--color-orange)" /> {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
        <div className="mt-10 text-center">
          <a href={site.trialHref} target="_blank" rel="noopener noreferrer" className="btn-orange">
            Book Free Trial Class <ChevronRight className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
