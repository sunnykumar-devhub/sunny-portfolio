"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/sectionHeader";
import { Calendar, Briefcase, ChevronRight } from "lucide-react";

interface TimelineItem {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export const ExperienceSection: React.FC = () => {
  const experiences: TimelineItem[] = [
    {
      role: "Senior Frontend Developer",
      company: "Freelance & Agency Solutions",
      period: "2023 - Present",
      description: [
        "Architecting complex single-page apps using Next.js App Router and TypeScript strict mode.",
        "Developing robust influencer marketing and client management SaaS software (e.g., Influency Project).",
        "Optimizing performance to achieve 95+ Core Web Vitals audit scores, significantly decreasing bounce rate.",
      ],
    },
    {
      role: "Frontend Engineer",
      company: "TechSolutions India",
      period: "2022 - 2023",
      description: [
        "Collaborated closely with backend engineers and UI designers to engineer scalable React interfaces.",
        "Integrated Redux Toolkit and REST APIs for complex data synchronization and state management flow.",
        "Refactored legacy HTML/CSS codes into clean Tailwind CSS reusable components with strict TypeScript types.",
      ],
    },
    {
      role: "Junior Web Developer",
      company: "WebCraft Studio",
      period: "2021 - 2022",
      description: [
        "Built fully responsive layouts and corporate websites matching high-fidelity Figma visual mockups.",
        "Developed Bihar Sanskrit Shiksha Board education portal system serving millions of student results query.",
        "Maintained version control (Git & GitHub) and handled deployment pipelines across production clouds.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 bg-stone-50/50 dark:bg-stone-900/10"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <SectionHeader
          badge="Career Timeline"
          title="Professional Experience"
          subtitle="My professional path and contributions in modern frontend development, engineering values, and client projects."
        />

        {/* Timeline wrapper */}
        <div className="relative mt-20 border-l border-stone-200 dark:border-stone-800 pl-6 sm:pl-8 space-y-12 max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role + exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Timeline marker node dot */}
              <span className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-stone-950 border-2 border-indigo-500 shadow-sm z-10">
                <Briefcase className="h-3 w-3 text-indigo-500" />
              </span>

              {/* Box Details Card */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 transition-transform hover:-translate-y-1 duration-300">
                {/* Header detail */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {exp.company}
                    </p>
                  </div>
                  {/* Period tag */}
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-stone-400 dark:text-stone-500 self-start sm:self-center bg-stone-100 dark:bg-stone-900/60 px-3.5 py-1 rounded-full border border-stone-200/20 dark:border-stone-800/20">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-2.5 text-sm text-stone-500 dark:text-stone-400">
                  {exp.description.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-2">
                      <ChevronRight className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
