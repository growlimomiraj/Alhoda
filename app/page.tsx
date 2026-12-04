import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import FeaturesGrid from "@/components/FeaturesGrid";
import CoursesSection from "@/components/CoursesSection";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";
import Faq from "@/components/Faq";

export default function HomePage() {
  return (
    <>
      <Hero
        badge="Learn Quran Online from anywhere in the World"
        headlineStart="Learn Quran Online with"
        intro="We provide expert one-on-one Quran tuition, helping students not only memorize but also comprehend the teachings of the Holy Quran in an engaging and structured way."
        showWhatsApp
        formSource="home"
      />
      <StatsBar />
      <FeaturesGrid />
      <CoursesSection />
      <Testimonials />
      <WhyChoose />
      <Faq />
    </>
  );
}
