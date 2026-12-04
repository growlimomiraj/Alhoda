import { ChevronRight, MapPin } from "lucide-react";
import { site, testimonials } from "@/lib/site";
import Carousel from "./Carousel";
import SectionHeading from "./SectionHeading";

// "Watch Real Time, Students Learning" video testimonials.
export default function Testimonials() {
  return (
    <section className="relative isolate overflow-hidden bg-ivory py-20">
      <div className="absolute inset-0 -z-10 bg-[url('/images/pattern.avif')] bg-[length:520px] opacity-[0.04]" aria-hidden="true" />
      <div className="container-site">
        <SectionHeading
          label="Student Videos"
          title="Watch Real Time,"
          highlight="Students Learning"
          subtitle="Watch how our students are learning the Quran with confidence, guidance and the support of our expert teachers."
        />

        <div className="mt-12">
          <Carousel label="Student videos" slideClass="basis-full">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="grid h-full items-center gap-6 rounded-[14px] border-2 border-orange bg-cream p-5 md:grid-cols-[1fr_328px]"
              >
                <div className="px-2 md:px-0">
                  <p className="text-[18px] tracking-[0.1em] text-orange" aria-label="5 stars">
                    ★★★★★
                  </p>
                  <h3 className="mt-2 font-display text-[19px] font-bold text-brand">{t.name}</h3>
                  <p className="mt-3 text-[16px] leading-[1.65] text-ink">
                    “{t.before} <strong className="font-semibold">{t.teacher}</strong>. With focused attention and
                    structured lessons, he is steadily improving his recitation and confidence.”
                  </p>
                  <p className="mt-8 flex items-center gap-2 text-[15px] font-semibold text-brand">
                    <MapPin className="size-4 text-orange" fill="currentColor" stroke="white" /> {t.country}
                  </p>
                </div>
                <video
                  src={`${t.video}#t=0.1` /* show the first frame instead of a black box */}
                  controls
                  preload="metadata"
                  playsInline
                  className="aspect-[9/16] max-h-[583px] w-full rounded-xl bg-black object-contain"
                />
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
