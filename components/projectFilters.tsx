"use client";

import React from "react";
import { motion } from "framer-motion";

interface ProjectFiltersProps {
  selectedTech: string;
  setSelectedTech: (tech: string) => void;
  availableTechs: string[];
}

export const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  selectedTech,
  setSelectedTech,
  availableTechs,
}) => {
  // Sort techs so primary ones come first
  const filterList = ["All", ...availableTechs.sort()];

  return (
    <div className="flex flex-wrap gap-2 justify-center py-4">
      {filterList.map((tech) => {
        const isActive = selectedTech === tech;

        return (
          <button
            key={tech}
            onClick={() => setSelectedTech(tech)}
            className={`relative rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
              isActive
                ? "text-white"
                : "bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-900/60 dark:text-stone-300 dark:hover:bg-stone-850/60 border border-stone-200/50 dark:border-stone-800/40"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeFilterBg"
                className="absolute inset-0 rounded-full bg-linear-to-r from-indigo-600 to-rose-500 z-0"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tech}</span>
          </button>
        );
      })}
    </div>
  );
};
