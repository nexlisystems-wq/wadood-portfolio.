// ─────────────────────────────────────────────────────────
// Shared type definitions for the entire site.
// Every section component consumes these shapes from
// `src/data/portfolio.ts` — never hardcode content in a
// component, always add/edit an object in the data file.
// ─────────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string;
  firstName: string;
  title: string;
  roles: string[];
  tagline: string;
  bio: string[];
  location: string;
  profileImage: string;
  resumeUrl?: string;
  availability: string;
}

export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon name
  features: string[];
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Design"
  | "Marketing"
  | "Tools"
  | "Soft Skills";

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  category: SkillCategory;
}

export type ProjectCategory =
  | "Web Development"
  | "UI/UX Design"
  | "E-Commerce"
  | "SEO"
  | "Digital Marketing";

export interface Project {
  id: string;
  name: string;
  slug: string;
  screenshot: string;
  gallery?: string[];
  description: string;
  longDescription?: string;
  category: ProjectCategory;
  technologies: string[];
  client: string;
  year: string;
  websiteUrl?: string;
  caseStudyUrl?: string;
  featured?: boolean;
  isDemo?: boolean;
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  duration: string;
  points: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  field?: string;
}

export interface Client {
  id: string;
  name: string;
  logo?: string;
  industry?: string;
  url?: string;
  description?: string;
  group?: "Active Brands" | "Non Active" | "Web + Marketing";
}

export interface MarketingMetric {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  prefix?: string;
  change?: string; // e.g. "+42%"
  trend?: "up" | "down";
}

export interface MarketingCaseStudy {
  id: string;
  client: string;
  period: string;
  metrics: MarketingMetric[];
  isDemo?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  review: string;
  rating: number;
  isDemo?: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  availability: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceOption {
  id: string;
  label: string;
}

export interface BudgetOption {
  id: string;
  label: string;
}
