"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/sectionHeader";
import { Button } from "@/components/button";
import { Mail, Send, CheckCircle, AlertCircle } from "lucide-react";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  subject: z.string().min(3, { message: "Subject must be at least 3 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export const ContactSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Mock API call to simulate form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Contact form submitted data:", data);
      setSubmitStatus("success");
      reset();
    } catch (err) {
      console.error(err);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactDetails = [
    {
      icon: <Mail className="h-6 w-6 text-indigo-500" />,
      title: "Email Me",
      value: "sunnykumar@example.com",
      href: "mailto:sunnykumar@example.com",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      title: "LinkedIn Profile",
      value: "linkedin.com/in/sunnykumar",
      href: "https://linkedin.com",
    },
    {
      icon: (
        <svg className="h-6 w-6 text-indigo-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      title: "GitHub Handle",
      value: "github.com/sunnykumar",
      href: "https://github.com",
    },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="Get In Touch"
          title="Contact Me"
          subtitle="Have a project in mind, a job opportunity, or just want to say hello? Drop a line below."
        />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 items-stretch">
          {/* Social info grid */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="glass-card rounded-3xl p-8 space-y-8 flex-1 flex flex-col justify-center">
              <div>
                <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                  Let's create something together
                </h3>
                <p className="mt-4 text-stone-500 dark:text-stone-400 leading-relaxed text-sm">
                  I am always excited about collaborating on innovative web systems. Reach out via email, social links, or submit the contact form directly!
                </p>
              </div>

              {/* Detail cards list */}
              <div className="space-y-6">
                {contactDetails.map((detail) => (
                  <a
                    key={detail.title}
                    href={detail.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:bg-stone-50/50 dark:hover:bg-stone-900/50 border border-transparent hover:border-stone-200/50 dark:hover:border-stone-850/50 group"
                  >
                    <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/40 p-3 group-hover:scale-110 transition-transform duration-300">
                      {detail.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500">
                        {detail.title}
                      </h4>
                      <p className="mt-1 text-sm font-bold text-stone-700 dark:text-stone-300">
                        {detail.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-8 h-full flex flex-col justify-between">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-stone-600 dark:text-stone-400">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 transition-all ${
                        errors.name
                          ? "border-rose-500 focus:ring-rose-500"
                          : "border-stone-200 dark:border-stone-800"
                      }`}
                      placeholder="Sunny Kumar"
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="text-xs font-semibold text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-stone-600 dark:text-stone-400">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 transition-all ${
                        errors.email
                          ? "border-rose-500 focus:ring-rose-500"
                          : "border-stone-200 dark:border-stone-800"
                      }`}
                      placeholder="sunny@example.com"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-xs font-semibold text-rose-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-semibold text-stone-600 dark:text-stone-400">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 transition-all ${
                      errors.subject
                        ? "border-rose-500 focus:ring-rose-500"
                        : "border-stone-200 dark:border-stone-800"
                    }`}
                    placeholder="Freelance Project Opportunity"
                    {...register("subject")}
                  />
                  {errors.subject && (
                    <p className="text-xs font-semibold text-rose-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-stone-600 dark:text-stone-400">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className={`w-full rounded-xl border bg-transparent px-4 py-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 transition-all resize-none ${
                      errors.message
                        ? "border-rose-500 focus:ring-rose-500"
                        : "border-stone-200 dark:border-stone-800"
                    }`}
                    placeholder="Hi Sunny, I would love to collaborate with you on building..."
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-xs font-semibold text-rose-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Status Banners */}
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 p-4 text-emerald-700 dark:text-emerald-400 text-sm font-semibold"
                  >
                    <CheckCircle className="h-5 w-5 shrink-0" />
                    <span>Thank you! Your message was submitted successfully. I will get back to you shortly.</span>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-250 p-4 text-rose-700 dark:text-rose-400 text-sm font-semibold"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <span>Oops! Something went wrong while submitting the form. Please try again.</span>
                  </motion.div>
                )}

                {/* Submit button */}
                <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? (
                    "Sending Message..."
                  ) : (
                    <>
                      Send Message <Send className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
