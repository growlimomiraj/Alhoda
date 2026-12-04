import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, GraduationCap, Star, Users } from "lucide-react";
import { courses } from "@/lib/site";
import Carousel from "./Carousel";
import SectionHeading from "./SectionHeading";

// "A Clear Path, Step by Step" featured-courses carousel.
export default function CoursesSection() {
  return (
    <section id="courses" className="scroll-mt-24 bg-brand-soft py-20">
      <span id="course-curriculum" className="block scroll-mt-24" aria-hidden="true" />
      <div className="container-site">
        <SectionHeading
          label="Our Featured Courses"
          title="A Clear Path,"
          highlight="Step by Step"
          subtitle="Follow the proven journey from your very first letter to fluent, beautiful recitation."
          className="!max-w-3xl"
        />

        <div className="mt-12">
          <Carousel label="Featured courses" slideClass="basis-full px-2 sm:basis-1/2 lg:basis-1/3">
            {courses.map((c, i) => (
              <article key={c.slug} className="flex h-full flex-col rounded-2xl bg-white p-4 shadow-sm">
                <div className="relative aspect-[335/130] overflow-hidden rounded-xl">
                  <Image src={c.image} alt={c.name} fill sizes="(min-width:1024px) 340px, 90vw" className="object-cover" />
                  {i === 0 && (
                    <span className="absolute top-2.5 left-2 rounded-full border border-white/80 bg-black/20 px-2.5 py-0.5 text-[13px] text-white backdrop-blur-sm">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="mt-3 flex gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-soft">
                    <GraduationCap className="size-7 text-brand" fill="currentColor" strokeWidth={1.2} />
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] font-bold text-brand">{c.name}</h3>
                    <p className="mt-1 text-[14px] leading-[1.35] text-ink">{c.cardText}</p>
                  </div>
                </div>
                <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-brand">
                  <li className="flex items-center gap-1.5">
                    <Clock className="size-4 text-orange" /> 30 mins/session
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Users className="size-4 text-orange" fill="currentColor" /> {c.students}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Star className="size-4 text-orange" fill="currentColor" strokeWidth={0} /> {c.rating}
                  </li>
                </ul>
                <Link
                  href={`/${c.slug}/`}
                  className="mt-auto flex items-center justify-center gap-2 pt-7 pb-3 font-display text-[15px] font-bold tracking-wide text-orange uppercase transition hover:text-brand"
                >
                  Learn More <ArrowRight className="size-4" />
                </Link>
              </article>
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
}
