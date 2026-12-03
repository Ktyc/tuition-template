import Hero from "@/components/Hero";
import SubjectsGrid from "@/components/SubjectsGrid";
import TutorsSection from "@/components/TutorsSection";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <SubjectsGrid />
      <TutorsSection />
      <Testimonials />
      <FAQ />
      <CTABanner />
    </>
  );
}