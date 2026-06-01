import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProjectDetails } from "@/components/projectDetails";
import { projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static parameters for all rich projects at build time
export async function generateStaticParams() {
  return projects.map((proj) => ({
    slug: proj.slug,
  }));
}

// Generate dynamic SEO metadata matching the loaded project slug
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    return {
      title: "Project Not Found | Sunny Kumar Portfolio",
    };
  }

  return {
    title: `${project.title} | Case Study Portfolio`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Case Study Details`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative min-h-screen w-full bg-neutral-50 text-stone-900 dark:bg-[#030303] dark:text-neutral-50 transition-colors duration-300">
      {/* Background visual blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="bg-glow bg-glow-indigo top-20 left-10" />
        <div className="bg-glow bg-glow-rose bottom-20 right-10" />
      </div>

      <Navbar />

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-8">
        <ProjectDetails project={project} />
      </main>

      <Footer />
    </div>
  );
}
