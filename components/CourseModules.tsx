import { ChevronRight } from "lucide-react";
import { site, type Course } from "@/lib/site";
import SectionHeading from "./SectionHeading";

// "What You'll Learn in This Course" — six numbered module cards.
export default function CourseModules({ course }: { course: Course }) {
  return (
    <section className="bg-[#fffdf6] py-16">
      <div className="container-site">
        <SectionHeading
          label={course.sectionLabel}
          title="What You'll Learn in"
          highlight="This Course"
          subtitle="Everything you need for a focused, friendly and flexible learning experience."
        />
        <ol className="mx-auto mt-10 grid max-w-[1120px] gap-5 md:grid-cols-2">
          {course.modules.map((m, i) => (
            <li key={m.title} className="rounded-lg border border-[#ece6d2] bg-[#fffbec] px-9 py-7">
              <p className="font-display text-[28px] font-bold text-orange">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-5 font-display text-[17px] font-bold text-[#0a005d]">{m.title}</h3>
              <p className="mt-1 text-[14px] leading-[1.45] text-[#0a005d]">{m.text}</p>
              <p className="mt-4 text-[14px] font-semibold text-brand">Outcome: {m.outcome}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 text-center">
          <a href={site.trialHref} target="_blank" rel="noopener noreferrer" className="btn-orange">
            Book Free Trial Class <ChevronRight className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
