"use client";

import React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ExternalLink,
  Code2,
  Calendar,
  AlertCircle,
  HelpCircle,
  Info,
  CheckCircle2,
  Award,
  BookOpen,
} from "lucide-react";
import { Project } from "@/types/project";
import { Button } from "./button";

interface ProjectDetailsProps {
  project: Project;
}

export const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project }) => {
  return (
    <div className="space-y-12">
      {/* Back to archive link */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-500 hover:text-indigo-600 dark:text-stone-400 dark:hover:text-indigo-400 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Projects Archive</span>
        </Link>
      </div>

      {/* Main Grid detail */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Core Case Study */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header Card */}
          <div className="glass-card rounded-3xl p-8 space-y-6">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30">
                  {project.category}
                </span>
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
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-stone-900 dark:text-stone-50 uppercase">
                {project.title}
              </h1>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2 border-b border-stone-250/20 dark:border-stone-800/40 pb-2">
                <BookOpen className="h-5 w-5 text-indigo-500" />
                Project Overview
              </h3>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed text-sm">
                {project.overview}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2 border-b border-stone-250/20 dark:border-stone-800/40 pb-2">
                <AlertCircle className="h-5 w-5 text-rose-500" />
                The Problem
              </h3>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed text-sm">
                {project.problemStatement}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2 border-b border-stone-250/20 dark:border-stone-800/40 pb-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                The Solution & Contribution
              </h3>
              <p className="text-stone-600 dark:text-stone-300 leading-relaxed text-sm">
                {project.solution}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-stone-200/50 dark:border-stone-800/40">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">
                  <Button variant="primary">
                    Visit Live Demo <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </a>
              )}
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <Button variant={project.liveUrl ? "outline" : "primary"}>
                  Source Code
                </Button>
              </a>
            </div>
          </div>

          {/* Technical Obstacles & Learnings */}
          <div className="glass-card rounded-3xl p-8 space-y-6">
            <h2 className="text-xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50 border-b border-stone-200/50 dark:border-stone-800/40 pb-4 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-indigo-500" />
              Challenges & Learnings
            </h2>

            <div className="space-y-6">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="h-4 w-4 text-rose-500 shrink-0" />
                  Technical Challenge
                </h4>
                <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">
                  {project.challenges}
                </p>
              </div>

              <div className="space-y-2 border-t border-stone-200/40 dark:border-stone-850/30 pt-4">
                <h4 className="text-sm font-bold text-stone-700 dark:text-stone-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-emerald-500 shrink-0" />
                  Key Takeaway & Learnings
                </h4>
                <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed">
                  {project.learnings}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Specifications */}
        <div className="space-y-8">
          {/* Tech Specs */}
          <div className="glass-card rounded-3xl p-6 space-y-6">
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Code2 className="h-5 w-5 text-indigo-500" />
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2 pt-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-stone-100 px-3.5 py-1 text-xs font-bold text-stone-600 dark:bg-stone-900/60 dark:text-stone-300 border border-stone-200/40 dark:border-stone-800/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Project features */}
          <div className="glass-card rounded-3xl p-6 space-y-6">
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Award className="h-5 w-5 text-purple-500" />
              Key Features
            </h3>
            <ul className="space-y-3 pt-2 text-sm text-stone-500 dark:text-stone-400">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Metadata details */}
          <div className="glass-card rounded-3xl p-6 space-y-6">
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-rose-500" />
              Project Metrics
            </h3>
            <div className="divide-y divide-stone-200/50 dark:divide-stone-850/40 text-sm space-y-3 pt-2">
              <div className="flex items-center justify-between pb-3">
                <span className="text-stone-400 dark:text-stone-500">Year Built</span>
                <span className="font-mono font-bold">{project.year}</span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-stone-400 dark:text-stone-500">Status</span>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  {project.status}
                </span>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="text-stone-400 dark:text-stone-500">Repository</span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono font-bold text-xs hover:text-indigo-500 transition-colors"
                >
                  GitHub Link
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
