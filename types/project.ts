export interface Project {
  title: string;
  slug: string;
  description: string;
  githubUrl: string;
  liveUrl?: string;
  image: string;
  technologies: string[];
  features: string[];
  category: string;
  status: "Completed" | "In Progress";
  year: number;

  // Rich Recruiter case-study content
  overview: string;
  problemStatement: string;
  solution: string;
  challenges: string;
  learnings: string;
  gallery?: string[];
}
