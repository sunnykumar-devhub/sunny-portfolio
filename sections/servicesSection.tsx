"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/sectionHeader";
import { Monitor, Cpu, Paintbrush, Gauge } from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  colorClass: string;
}

export const ServicesSection: React.FC = () => {
  const services: ServiceItem[] = [
    {
      title: "Custom Web App Development",
      description:
        "Building responsive, rich single-page applications and multi-page web applications from the ground up using React and Next.js, with rigid business logic schemas.",
      icon: <Monitor className="h-6 w-6" />,
      colorClass: "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400",
    },
    {
      title: "Frontend Architecture",
      description:
        "Structuring scalable repository patterns, implementing strict TypeScript types, establishing unit test schemas, and configuring deployment pipes for longevity.",
      icon: <Cpu className="h-6 w-6" />,
      colorClass: "text-purple-500 bg-purple-50 dark:bg-purple-950/40 dark:text-purple-400",
    },
    {
      title: "UI/UX Implementation",
      description:
        "Translating high-fidelity Figma and Adobe XD creative mockups into pixel-perfect, interactive, accessible (WCAG certified) styles using Tailwind and motion engines.",
      icon: <Paintbrush className="h-6 w-6" />,
      colorClass: "text-rose-500 bg-rose-50 dark:bg-rose-950/40 dark:text-rose-400",
    },
    {
      title: "Performance Optimization",
      description:
        "Auditing slow pages, fixing memory leaks, configuring Next.js dynamic chunks, optimizing layouts for Core Web Vitals to elevate user conversions and SEO SEO scores.",
      icon: <Gauge className="h-6 w-6" />,
      colorClass: "text-amber-500 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400",
    },
  ];

  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="What I Offer"
          title="My Professional Services"
          subtitle="Providing custom web engineering solutions tailored for high conversions, strict system reliability, and elegant styling."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card flex flex-col items-start rounded-3xl p-6 sm:p-8 transition-all duration-300 border border-stone-200/50 dark:border-stone-800/50 hover:shadow-lg dark:hover:shadow-indigo-500/5"
            >
              {/* Icon Container */}
              <div className={`rounded-2xl p-4 mb-6 ${service.colorClass}`}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
