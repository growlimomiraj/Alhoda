import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Target } from "lucide-react";
import PageHero from "@/components/PageHero";
import FeaturesGrid from "@/components/FeaturesGrid";
import TeamCarousel from "@/components/TeamCarousel";
import WhyChoose from "@/components/WhyChoose";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Alhuda Tutors began in 2015 with a simple mission: to make quality Quran education accessible to every home. Meet our founder and Qari instructors.",
  alternates: { canonical: "/about-us/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Alhuda Tutors"
        subtitle="A trusted online platform dedicated to teaching the Quran with clarity, care, and authentic guidance since 2015."
      />

      {/* Our Story */}
      <section className="py-20">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="font-display text-[14px] font-semibold text-orange">The Journey Begins</p>
            <h2 className="mt-2 font-display text-[30px] font-bold text-brand">Our Story</h2>
            <div className="mt-5 space-y-5 text-justify text-[15px] leading-[1.7] text-ink">
              <p>Alhuda Tutors began in 2015 with a simple mission: to make quality Quran education accessible to every home.</p>
              <p>
                What started as a small group of dedicated tutors soon grew into a trusted online platform serving
                students worldwide. Over the years, we have expanded our team, refined our teaching methods, and
                developed structured courses for learners of all ages. Our focus has always remained the same.
                Authentic teaching, personalized guidance, and helping every student build a strong connection with the
                Quran.
              </p>
            </div>
          </div>
          <video
            src="/videos/our-story.mp4#t=0.1"
            controls
            preload="metadata"
            playsInline
            className="aspect-video w-full rounded-xl bg-black shadow-lg"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#f3f1e4] py-16">
        <div className="container-site grid gap-6 md:grid-cols-2">
          {[
            {
              Icon: Target,
              title: "Our Mission",
              text: "To turn the desire to learn the Quran into a lifelong journey of knowledge, connection, and practice — by bringing personal Quran guidance to learners of every age, wherever life takes them.",
            },
            {
              Icon: Eye,
              title: "Our Vision",
              text: "A world where distance is never a barrier to Quran learning, no generation grows disconnected from the Book of Allah, and every home has the opportunity to nurture a meaningful Quranic connection.",
            },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="flex gap-5 rounded-2xl bg-white p-8 shadow-sm">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand text-white">
                <Icon className="size-7" />
              </span>
              <div>
                <h3 className="font-display text-[22px] font-bold text-brand">{title}</h3>
                <p className="mt-2 text-[15px] leading-[1.65] text-ink">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FeaturesGrid />

      {/* Founder */}
      <section className="py-20">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[365/333] overflow-hidden rounded-xl">
            <Image src="/images/founder.jpeg" alt="Hafiz Muhammad Saleem, founder of Alhuda Tutors" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover object-top" />
          </div>
          <div>
            <p className="font-display text-[14px] font-semibold text-orange">Meet Our Founder</p>
            <h2 className="mt-2 font-display text-[30px] font-bold text-brand">Hafiz Muhammad Saleem</h2>
            <div className="mt-5 space-y-5 text-justify text-[15px] leading-[1.75] text-ink">
              <p>
                Hafiz Muhammad Saleem brings together <strong>academic excellence and over 15 years of experience</strong>{" "}
                in <strong>Quranic education</strong>. Holding a <strong>Ph.D. in Arabic</strong>, he has dedicated his
                life to nurturing a deeper understanding of the Holy Quran through authentic knowledge, thoughtful
                guidance, and dedicated teaching.
              </p>
              <p>
                Under his leadership, Al Huda Tutors has grown into a team of <strong>20+ qualified Alims, Qaris, and Islamic educators</strong>,
                each bringing expertise across different areas of Quranic and Islamic studies.
              </p>
              <p>
                His vision is to make <strong>high-quality Quranic education accessible to learners worldwide</strong>,
                empowering children and adults to develop a meaningful, lifelong connection with the Holy Quran and
                their faith.
              </p>
            </div>
          </div>
        </div>
      </section>

      <TeamCarousel />
      <WhyChoose />
    </>
  );
}
