"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/sectionHeader";
import { Code, Palette, Settings, CheckCircle2 } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // percentage
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

export const SkillsSection: React.FC = () => {
  const skillGroups: SkillCategory[] = [
    {
      title: "Core Languages & Frameworks",
      icon: <Code className="h-5 w-5 text-indigo-500" />,
      skills: [
        { name: "React.js", level: 95 },
        { name: "Next.js", level: 92 },
        { name: "TypeScript", level: 90 },
        { name: "JavaScript", level: 95 },
      ],
    },
    {
      title: "Styling & UI Systems",
      icon: <Palette className="h-5 w-5 text-rose-500" />,
      skills: [
        { name: "Tailwind CSS", level: 95 },
        { name: "Material UI", level: 85 },
        { name: "CSS3", level: 90 },
        { name: "HTML5", level: 95 },
      ],
    },
    {
      title: "State & Version Control",
      icon: <Settings className="h-5 w-5 text-purple-500" />,
      skills: [
        { name: "Redux Toolkit", level: 88 },
        { name: "Git", level: 90 },
        { name: "GitHub", level: 92 },
      ],
    },
  ];

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="My Tech Stack"
          title="Skills & Expertise"
          subtitle="A comprehensive list of core technologies, frontend packages, and version control environments that I specialize in."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.1 }}
              className="glass-card rounded-3xl p-6 border border-stone-200/50 dark:border-stone-800/50 flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="mb-6 flex items-center gap-3">
                  <div className="rounded-xl bg-stone-100 dark:bg-stone-900/60 p-2.5">
                    {group.icon}
                  </div>
                  <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                    {group.title}
                  </h3>
                </div>

                {/* Skills levels */}
                <div className="space-y-5">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-indigo-500 shrink-0" />
                          {skill.name}
                        </span>
                        <span className="font-mono text-stone-400 dark:text-stone-500">
                          {skill.level}%
                        </span>
                      </div>
                      {/* Custom progress slider */}
                      <div className="h-2 w-full rounded-full bg-stone-100 dark:bg-stone-900/60 overflow-hidden border border-stone-200/20 dark:border-stone-800/20">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full rounded-full bg-linear-to-r from-indigo-500 to-rose-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
