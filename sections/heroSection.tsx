"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Award } from "lucide-react";
import { Button } from "@/components/button";

export const HeroSection: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const offset = 80;
      const targetPosition = targetElement.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden py-24 md:py-32"
    >
      {/* Decorative backdrop glows */}
      <div className="bg-glow bg-glow-indigo top-1/4 left-1/10" />
      <div className="bg-glow bg-glow-rose bottom-1/4 right-1/10" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        {/* Badge Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/30"
        >
          <Award className="h-4 w-4" />
          <span>Available for Freelance & Full-time Roles</span>
        </motion.div>

        {/* Hello Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg font-mono font-medium text-stone-500 dark:text-stone-400"
        >
          Hi, my name is
        </motion.p>

        {/* Big Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="text-stone-900 dark:text-stone-50 block">Sunny Kumar</span>
          <span className="text-gradient block mt-2">Frontend Developer</span>
        </motion.h1>

        {/* Intro sentence */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-8 max-w-2xl text-lg md:text-xl text-stone-500 dark:text-stone-400 leading-relaxed"
        >
          I build premium digital experiences with high performance. Specializing in{" "}
          <strong className="text-indigo-600 dark:text-indigo-400 font-semibold">
            React.js, Next.js, and TypeScript
          </strong>{" "}
          to turn complex ideas into highly-accessible, pixel-perfect web products.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button variant="primary" size="lg" onClick={() => handleScrollTo("projects")}>
            View Projects <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button variant="outline" size="lg" onClick={() => handleScrollTo("contact")}>
            Contact Me
          </Button>
        </motion.div>
      </div>

      {/* Down arrow link indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <button
            onClick={() => handleScrollTo("about")}
            className="flex h-10 w-10 items-center justify-center rounded-full glass-card border border-stone-200/50 dark:border-stone-800/50 text-stone-400 hover:text-indigo-500 transition-colors cursor-pointer"
            aria-label="Scroll down to About section"
          >
            <ChevronDown className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
