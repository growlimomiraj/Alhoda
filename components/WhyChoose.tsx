import Image from "next/image";
import { ChevronRight, Clock3, Globe, Users, UsersRound } from "lucide-react";
import { site } from "@/lib/site";
import SectionHeading from "./SectionHeading";

const points = [
  { Icon: Users, title: "1-to-1 Live Class", sub: "(Private Sessions)" },
  { Icon: UsersRound, title: "Male and Female", sub: "Tutors" },
  { Icon: Clock3, title: "Flexible", sub: "Class Timings" },
  { Icon: Globe, title: "Global Reach", sub: "USA, UK, Canada, Middle East" },
];

// "Why Does Choosing the Right Quran Tutor Matter?" section.
export default function WhyChoose() {
  return (
    <section className="border-y border-line bg-white py-16 lg:py-14">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div className="lg:pl-5">
          <SectionHeading
            align="left"
            label="Why Choose Al Huda"
            title="Why Does Choosing the"
            highlight="Right Quran Tutor"
            titleEnd="Matter?"
          />
          <p className="mt-6 text-[16px] leading-[1.7] text-ink">
            Selecting the right Quran tutor can make a significant difference in a student’s learning journey. Studies
            show that one-on-one instruction can improve retention and recitation accuracy by up to 60% compared to
            group lessons.
          </p>
          <ul className="mt-10 grid gap-x-6 gap-y-7 sm:grid-cols-2">
            {points.map(({ Icon, title, sub }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#d5eadc]">
                  <Icon className="size-6 text-brand" strokeWidth={1.6} />
                </span>
                <span className="pt-1">
                  <span className="block font-display text-[18px] font-bold text-brand">{title}</span>
                  <span className="text-[14px] text-brand">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
          <a href={site.trialHref} target="_blank" rel="noopener noreferrer" className="btn-orange mt-10">
            Book Free Trial Class <ChevronRight className="size-5" />
          </a>
        </div>
        <div className="relative aspect-[550/736] overflow-hidden rounded-2xl">
          <Image
            src="/images/why-choose.jpeg"
            alt="Quran tutor teaching an online class"
            fill
            sizes="(min-width:1024px) 550px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
