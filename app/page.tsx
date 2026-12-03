import Hero from "@/components/Hero";
import SubjectsGrid from "@/components/SubjectsGrid";
import TutorsSection from "@/components/TutorsSection";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";
import StatsStrip from "@/components/StatsStrip";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <SubjectsGrid />
      <TutorsSection />
      <Testimonials />
      <FAQ />
      <CTABanner />
    </>
  );
}