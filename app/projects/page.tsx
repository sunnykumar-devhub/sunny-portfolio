import React from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SectionHeader } from "@/components/sectionHeader";
import { ProjectGrid } from "@/components/projectGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects Portfolio | Sunny Kumar",
  description:
    "Explore the professional developer projects and detailed case studies built by Sunny Kumar, specializing in React, Next.js, and TypeScript.",
  openGraph: {
    title: "Projects Portfolio | Sunny Kumar",
    description: "Explore the professional developer projects and detailed case studies built by Sunny Kumar.",
    type: "website",
  },
};

export default function ProjectsPage() {
  // Create JSON-LD structured data for Google Rich Snippets search listing
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Sunny Kumar Developer Projects Portfolio",
    "description": "Public developer repositories and software projects by Sunny Kumar",
    "itemListElement": projects.map((proj, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "url": `https://sunnykumar.dev/projects/${proj.slug}`,
      "name": proj.title,
      "description": proj.description,
    })),
  };

  return (
    <div className="relative min-h-screen w-full bg-neutral-50 text-stone-900 dark:bg-[#030303] dark:text-neutral-50 transition-colors duration-300">
      {/* Background radial overlays */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="bg-glow bg-glow-indigo top-20 left-10" />
        <div className="bg-glow bg-glow-rose bottom-20 right-10" />
      </div>

      {/* Structured data injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <SectionHeader
          badge="Portfolio Showcase"
          title="Case Studies & Systems"
          subtitle="A comprehensive list of dynamic systems, custom web dashboards, and scalable architectures designed for performance and clarity."
        />

        <div className="mt-16">
          <ProjectGrid initialProjects={projects} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
