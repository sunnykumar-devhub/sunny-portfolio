"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/sectionHeader";
import { Sparkles, GraduationCap, MapPin, Briefcase } from "lucide-react";

export const AboutSection: React.FC = () => {
  const stats = [
    { value: "3+", label: "Years Experience" },
    { value: "15+", label: "Projects Delivered" },
    { value: "99.9%", label: "Client Satisfaction" },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 bg-stone-50/50 dark:bg-stone-900/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="About Me"
          title="My Journey & Philosophy"
          subtitle="Get to know the developer behind the code, my career trajectory, and professional design principles."
        />

        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16 items-center mt-16">
          {/* Visual card showing Stats & details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
              {/* Dynamic light gradient effect overlay */}
              <div className="absolute top-0 right-0 h-40 w-40 bg-radial from-indigo-500/10 to-transparent blur-xl pointer-events-none" />

              <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-indigo-500" />
                Who is Sunny Kumar?
              </h3>
              <p className="mt-4 text-stone-500 dark:text-stone-400 leading-relaxed text-base">
                I am a dedicated Frontend Developer based in India with a strong love for crafting robust web architectures. Over the past 3+ years, I've had the pleasure of building complex single-page apps, responsive interfaces, and interactive software that users love.
              </p>
              <p className="mt-4 text-stone-500 dark:text-stone-400 leading-relaxed text-base">
                My approach focuses on clean coding practices, modern layouts, robust testing, and keeping accessibility (WCAG compliance) at the forefront of the user experience.
              </p>

              {/* Mini details grid */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-stone-200/50 dark:border-stone-800/40 pt-6 text-sm text-stone-600 dark:text-stone-300">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-indigo-500" />
                  <span>Based in Patna, India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-indigo-500" />
                  <span>Open to Remote Roles</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-indigo-500" />
                  <span>Bachelor of Computer Science</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Display grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center space-y-8 lg:pl-8"
          >
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
                Striving for Digital Excellence
              </h3>
              <p className="text-stone-500 dark:text-stone-400 leading-relaxed">
                I don't just build websites; I design functional assets that deliver real-world outcomes. Whether working with Next.js Server Components, optimizing rendering speed for Core Web Vitals, or engineering highly structured state management schemas, I aim to provide excellence.
              </p>
            </div>

            {/* Visual numbers stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 pt-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="glass-card rounded-2xl p-6 text-center border border-stone-200/50 dark:border-stone-800/50"
                >
                  <div className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 md:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
