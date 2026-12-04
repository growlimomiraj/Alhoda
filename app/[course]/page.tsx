import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import CourseModules from "@/components/CourseModules";
import PricingPlans from "@/components/PricingPlans";
import WhyChoose from "@/components/WhyChoose";
import CoursesSection from "@/components/CoursesSection";
import Faq from "@/components/Faq";
import { courses, getCourse } from "@/lib/site";

// The six courses are prerendered; any other top-level slug hits notFound() below.
export function generateStaticParams() {
  return courses.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[course]">): Promise<Metadata> {
  const course = getCourse((await params).course);
  if (!course) return {};
  return {
    title: `${course.name} Online Course`,
    description: course.intro,
    alternates: { canonical: `/${course.slug}/` },
    openGraph: { images: [{ url: course.image }] },
  };
}

export default async function CoursePage({ params }: PageProps<"/[course]">) {
  const course = getCourse((await params).course);
  if (!course) notFound();

  return (
    <>
      <Hero badge={course.badge} headlineStart={course.headlineStart} intro={course.intro} formSource={course.slug} />
      <CourseModules course={course} />
      <PricingPlans plans={course.plans} />
      <WhyChoose />
      <CoursesSection />
      <Faq />
    </>
  );
}
