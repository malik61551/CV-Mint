import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { LogosMarquee } from "@/components/home/LogosMarquee";
import { Stats } from "@/components/home/Stats";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { Features } from "@/components/home/Features";
import { Testimonials } from "@/components/home/Testimonials";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "Premium ATS Resume Writing & Career Services",
  description:
    "CV Mint crafts ATS-optimized resumes, LinkedIn profiles, cover letters and career coaching for professionals across India and the world.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogosMarquee />
      <Stats />
      <ServicesPreview />
      <ProcessSteps />
      <Features />
      <Testimonials compact />
      <CTASection />
    </>
  );
}
