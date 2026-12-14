import type { Metadata } from "next";
import { RequestDemo } from "@/components/sections/architecture-diagram";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <RequestDemo />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
