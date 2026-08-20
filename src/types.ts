export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Design & Branding' | 'Digital Marketing & SEO' | 'Content Strategy' | 'HR & Talent Ops';
  coverGradient: string;
  accentColor: string;
  summary: string;
  timeline: string;
  role: string;
  clientOrOrg: string;
  impactMetrics: {
    label: string;
    value: string;
    sublabel?: string;
  }[];
  challenge: string;
  solution: string;
  deliverables: string[];
  keyTools: string[];
  featuresOrHighlights: string[];
  visuals?: {
    title: string;
    description: string;
    type: 'mockup' | 'analytics' | 'workflow' | 'gallery';
  }[];
  testimonialOrQuote?: {
    quote: string;
    author: string;
    designation: string;
  };
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
  skills: string[];
  highlightBadge?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  highlights: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  event: string;
  rank: string;
  year?: string;
  description: string;
  category: 'Marketing' | 'HR & Leadership' | 'Excellence';
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string; // e.g., 'Advanced', 'Specialized', 'Proficient'
    tags: string[];
  }[];
}
