export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  email: string;
  phone: string;
  github: string;
  //location: string;
  status: string;
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
}

export interface ProjectFeature {
  id: number;
  title: string;
  description: string;
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  type: 'mobile' | 'backend' | 'microservice' | 'fullstack';
  client?: string;
  year: string;
  originStory?: string;
  description: string;
  architectureDetails?: string[];
  features?: ProjectFeature[];
  stack: string[];
  highlights: string[];
  screenshots?: string[];
  downloadUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
  badge?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string;
  summary: string;
  architectureStack: string[];
  responsibilities: string[];
  technicalSolutions: {
    challenge: string;
    solution: string;
    impact: string;
  }[];
}

export interface SkillCategory {
  category: string;
  description: string;
  iconName: string;
  skills: {
    name: string;
    level?: string;
    highlight?: boolean;
    description?: string;
  }[];
}

export interface NavItem {
  id: string;
  label: string;
  labelEn: string;
  href: string;
}
