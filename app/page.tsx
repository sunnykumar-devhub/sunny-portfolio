import React from "react";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/sections/heroSection";
import { AboutSection } from "@/sections/aboutSection";
import { SkillsSection } from "@/sections/skillsSection";
import { ExperienceSection } from "@/sections/experienceSection";
import { ServicesSection } from "@/sections/servicesSection";
import { ContactSection } from "@/sections/contactSection";
import { Footer } from "@/components/footer";

import { FeaturedProjects } from "@/components/featuredProjects";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-neutral-50 text-stone-900 dark:bg-[#030303] dark:text-neutral-50 transition-colors duration-300">
      {/* Dynamic Background Glow Layer */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="bg-glow bg-glow-indigo top-10 left-10" />
        <div className="bg-glow bg-glow-rose top-[30%] right-10" />
        <div className="bg-glow bg-glow-purple bottom-[20%] left-20" />
      </div>

      {/* Main navigation */}
      <Navbar />

      {/* Page Sections */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <FeaturedProjects projectsList={projects} />
        <ServicesSection />
        <ContactSection />
      </main>

      {/* Global interactive footer */}
      <Footer />
    </div>
  );
}
