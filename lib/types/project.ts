export interface Project {
  title: string;
  description: string;
  role: string;
  badge: "client" | "personal";
  /** The heading for result, when the project is a lesson rather than a result. */
  resultLabel?: string;
  challenge: string;
  result: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}
