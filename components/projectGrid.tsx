"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "./projectCard";
import { ProjectSearch } from "./projectSearch";
import { ProjectFilters } from "./projectFilters";
import { Project } from "@/types/project";
import { BookOpen } from "lucide-react";

interface ProjectGridProps {
  initialProjects: Project[];
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ initialProjects }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState("All");

  // Collect all unique technologies
  const availableTechs = useMemo(() => {
    const techs = new Set<string>();
    initialProjects.forEach((proj) => {
      proj.technologies.forEach((tech) => techs.add(tech));
    });
    return Array.from(techs);
  }, [initialProjects]);

  // Compute filtered list
  const filteredProjects = useMemo(() => {
    return initialProjects.filter((proj) => {
      const matchesSearch =
        proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase())) ||
        proj.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTech = selectedTech === "All" || proj.technologies.includes(selectedTech);

      return matchesSearch && matchesTech;
    });
  }, [initialProjects, searchQuery, selectedTech]);

  return (
    <div className="space-y-12">
      {/* Search & Filters Controls */}
      <div className="space-y-6">
        <ProjectSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <ProjectFilters
          selectedTech={selectedTech}
          setSelectedTech={setSelectedTech}
          availableTechs={availableTechs}
        />
      </div>

      {/* Grid container with entry scaling */}
      <div className="relative">
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={project} index={index} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="glass-card rounded-3xl p-12 text-center max-w-md mx-auto flex flex-col items-center justify-center border border-stone-200/50 dark:border-stone-800/50"
            >
              <div className="rounded-2xl bg-indigo-50 p-4 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 mb-4">
                <BookOpen className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                No projects found
              </h3>
              <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                We couldn't find any projects matching your search term or technology badge. Try resetting your filters!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
