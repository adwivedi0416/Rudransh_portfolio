export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  process: string;
  outcome: string;
  stack: string[];
  color: string;
  gradient: string;
  year: string;
  category: string;
  metrics: { label: string; value: string }[];
  link?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  abstract: string;
  tags: string[];
  status: "Published" | "In Progress" | "Concept";
  year: string;
  venue?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  period: string;
  description: string;
  tags: string[];
  type: "work" | "leadership" | "research";
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  year: string;
  color: string;
  icon: string;
}

export interface SkillNode {
  name: string;
  category: string;
  level: number;
  x: number;
  y: number;
}

export interface MousePosition {
  x: number;
  y: number;
}
