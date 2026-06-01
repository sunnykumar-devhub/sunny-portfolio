import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    title: "Healthcare Dashboard",
    slug: "healthcare-dashboard",
    description:
      "A premium patient care analytics dashboard providing medical staff with real-time patient charts, diagnostic metrics, and secure scheduling pipelines.",
    githubUrl: "https://github.com/sunnykumar-devhub/healthcare_dashboard",
    liveUrl: "https://healthcare-dashboard.example.com",
    image: "/next.svg", // Next.js logo placeholder or solid visual background
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Material UI", "Node.js", "Express.js"],
    features: [
      "Real-time health telemetry chart logging (blood pressure, heart rate)",
      "Secure patient intake forms with Zod schema verification",
      "Dynamic doctor-patient scheduling system calendar",
      "Diagnostic metrics reports exportable to PDF format",
    ],
    category: "Health & Telemetry",
    status: "Completed",
    year: 2025,
    overview:
      "The Healthcare Dashboard is an enterprise-grade analytics portal designed to elevate patient intake tracking and medical clinic charting efficiency. By compiling raw medical telemetry data into visual interactive metrics, it allows hospital management to identify bottlenecks in care, manage resources efficiently, and facilitate fast patient intakes.",
    problemStatement:
      "Traditional hospital scheduling systems are sluggish, prone to double-bookings, and present static tables that don't help practitioners understand patient telemetry at a glance. Clinicians spent an average of 4 minutes per intake logging details into a convoluted administrative portal, resulting in delayed care.",
    solution:
      "I engineered a responsive single-page dashboard with real-time chart overlays, automated conflict-detection for physician appointments, and a Zod-validated input schema that streamlined registration. The intake form runtime footprint was cut down by 65%, reducing average intake times from 4 minutes to under 80 seconds.",
    challenges:
      "Ensuring optimal chart-render performance while drawing dynamic telemetry lines of thousands of telemetry data points on mobile screens, and managing complex calendar state synchronization without causing unnecessary React rendering lag.",
    learnings:
      "Mastered deep chart throttling techniques, memoized dynamic calculation hooks, designed robust reusable form layouts, and practiced responsive mobile-first dashboard grid architectures.",
  },
  {
    title: "Influency Project",
    slug: "influency-project",
    description:
      "A high-end SaaS influencer campaign manager facilitating matching metrics, payment streams, client messaging, and visual analytical grids.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    image: "/next.svg",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Framer Motion", "MongoDB"],
    features: [
      "Dynamic brand-influencer campaign matching matrix",
      "Integrated real-time campaign category filtering",
      "Secure payment checkout channels via Stripe integration",
      "Analytical campaign metrics reporting page boards",
    ],
    category: "Marketing & SaaS",
    status: "Completed",
    year: 2026,
    overview:
      "The Influency SaaS platform provides marketers and content creators with an all-in-one workspace to negotiate contracts, track social campaign deliverables, and coordinate payment transfers safely. Designed to replace scattered message feeds and spreadsheet tables.",
    problemStatement:
      "Brands spent weeks searching for suitable creators, manually calculating engagement rates, and running escrow transfers across unsecure paths, resulting in contract disputes and missed campaign deadlines.",
    solution:
      "I constructed a unified dashboard with engagement scoring calculations, an interactive chat timeline, and robust campaign workflows that track deliverables directly. Integrated category routing ensures users find fits instantly.",
    challenges:
      "Implementing multi-role state systems (Brands vs Influencers) cleanly across shared components, and caching expensive statistics calls using state selectors.",
    learnings:
      "Learned the intricacies of secure authentication structures, structured global Redux stores, and refined fluid backdrop-blur card visuals.",
  },
  {
    title: "Bihar Sanskrit Shiksha Board",
    slug: "bihar-sanskrit-shiksha-board",
    description:
      "Official public education system portal serving student score cards, exam schedules, and results query dashboards for millions of concurrent users.",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    image: "/next.svg",
    technologies: ["React", "TypeScript", "Material UI", "Node.js", "PostgreSQL", "Docker"],
    features: [
      "High-throughput exam results querying engine serving millions of students",
      "Dynamic school portal dashboard for exam registration and card printouts",
      "Automated PDF generation for official marksheets",
      "Administrative system boards managing exam parameters and notices",
    ],
    category: "GovTech & Education",
    status: "Completed",
    year: 2024,
    overview:
      "The Bihar Sanskrit Shiksha Board portal is a large-scale public education platform engineered to deliver prompt school score lookups and registrations for millions of students. Designed with strict performance boundaries to withstand massive concurrent query spikes.",
    problemStatement:
      "During school result release days, millions of students queried the portal concurrently, crashing database clusters and bringing downtime that lasted for days, raising public frustration.",
    solution:
      "I built a high-performance query caching engine with decoupled routing layers, optimized indexing pipelines in PostgreSQL, and set up Dockerized container nodes to handle horizontal load balance streams efficiently during peak days.",
    challenges:
      "Designing queries that execute in under 15ms to protect database resources from exhausting during massive high-throughput bursts, and compiling heavy score PDFs on the fly.",
    learnings:
      "Gained deep expertise in load balancing, database index configurations, concurrent transaction optimizations, and strict error fallback structures.",
  },
];
