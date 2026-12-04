import { ChevronRight } from "lucide-react";
import { features, site } from "@/lib/site";
import { FeatureIcon } from "./icons";
import SectionHeading from "./SectionHeading";

const iconBgs = ["bg-[#fbf6e9]", "bg-[#eef3f7]", "bg-[#fbf6e9]", "bg-[#eef3f7]", "bg-[#fbf6e9]", "bg-[#eef3f7]"];

// "A Better Way to Learn the Quran" section.
export default function FeaturesGrid() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20">
      <div className="absolute inset-0 -z-10 bg-[url('/images/pattern.avif')] bg-[length:520px] opacity-[0.04]" aria-hidden="true" />
      <div className="container-site">
        <SectionHeading
          label="Why Families Choose Us?"
          title="A Better Way to Learn"
          highlight="the Quran"
          subtitle="We combine qualified teachers, modern technology and a caring approach to give you the best Quran learning experience."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <li
              key={f.title}
              className="flex gap-4 rounded-lg border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className={`grid size-14 shrink-0 place-items-center rounded-full ${iconBgs[i]}`}>
                <FeatureIcon name={f.icon} className="size-6 text-teal" strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="font-display text-[19px] font-bold text-teal">{f.title}</h3>
                <p className="mt-1 text-[14px] leading-[1.35] text-teal">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <a href={site.trialHref} target="_blank" rel="noopener noreferrer" className="btn-orange">
            Book Free Trial Class <ChevronRight className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
