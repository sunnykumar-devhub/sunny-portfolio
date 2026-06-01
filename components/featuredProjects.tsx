"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./sectionHeader";
import { ProjectCard } from "./projectCard";
import { Project } from "@/types/project";

interface FeaturedProjectsProps {
  projectsList: Project[];
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ projectsList }) => {
  const featured = projectsList.slice(0, 3); // Take top 3 projects

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 bg-stone-50/50 dark:bg-stone-900/10"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="My Creative Work"
          title="Featured Projects"
          subtitle="Explore some of the primary software systems I've built, complete with rich problem-solution studies and code metrics."
        />

        {/* Grid listing */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400 transition-colors shadow-sm shadow-indigo-500/10 group cursor-pointer"
          >
            <span>View All Projects Archive</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};
