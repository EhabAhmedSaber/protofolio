export type Language = 'en' | 'ar';

export interface Project {
  id: string;
  title: string;
  titleAr: string;
  category: 'Clean Architecture' | 'Enterprise & Gov' | 'AI & Educational' | 'Offline & Caching' | 'E-Commerce';
  shortDesc: string;
  shortDescAr: string;
  fullDesc: string;
  fullDescAr: string;
  tags: string[];
  features: string[];
  featuresAr: string[];
  metrics: { label: string; labelAr: string; value: string }[];
  githubUrl: string;
  demoUrl?: string;
  iconName: string;
  gradient: string;
  stars?: number;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  titleAr: string;
  icon: string;
  skills: {
    name: string;
    level: number;
    description: string;
    descriptionAr: string;
    highlight?: boolean;
  }[];
}

export interface ExperienceItem {
  period: string;
  periodAr: string;
  role: string;
  roleAr: string;
  company: string;
  companyAr: string;
  location: string;
  locationAr: string;
  bullets: string[];
  bulletsAr: string[];
  technologies: string[];
}
