"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, ArrowRight, Folder, Star, Award, Calendar } from "lucide-react";
import Link from "next/link";
import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.1, 0.4) }}
      whileHover={{ y: -6 }}
      className="glass-card flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 group hover:shadow-xl dark:hover:shadow-indigo-500/5 h-full"
    >
      <div>
        {/* Card Header decoration */}
        <div className="mb-5 flex items-center justify-between">
          <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300">
            <Folder className="h-5.5 w-5.5" />
          </div>

          {/* Status Badge */}
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border ${
              project.status === "Completed"
                ? "bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30"
                : "bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30"
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Project Name */}
        <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors uppercase tracking-wide">
          {project.title}
        </h3>

        {/* Short Description */}
        <p className="mt-3 text-sm text-stone-500 dark:text-stone-400 leading-relaxed line-clamp-3">
          {project.description}
        </p>
      </div>

      {/* Footer Info */}
      <div className="mt-6 pt-5 border-t border-stone-200/50 dark:border-stone-800/40 space-y-4">
        {/* Technologies Badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-semibold text-stone-600 dark:bg-stone-900/60 dark:text-stone-300 border border-stone-200/40 dark:border-stone-800/30"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Link & Meta Date */}
        <div className="flex items-center justify-between text-xs text-stone-400 dark:text-stone-500">
          <div className="flex items-center gap-1 font-mono">
            <Calendar className="h-3.5 w-3.5 text-stone-400" />
            <span>{project.year}</span>
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 group/link transition-colors"
          >
            <span>Case Study</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
