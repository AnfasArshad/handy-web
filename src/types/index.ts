export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  /** Short, comma-separated list of what the work involves. */
  capabilities: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  logoSrc?: string;
  logoAlt?: string;
  /** Page on this site that explains how it was built. */
  caseStudyHref?: string;
  websiteHref?: string;
  status: 'coming_soon' | 'active' | 'in_development';
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface TechnologyPrinciple {
  title: string;
  description: string;
}
