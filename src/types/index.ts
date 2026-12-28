export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  logoSrc?: string;
  logoAlt?: string;
  highlights?: string[];
  status: 'coming_soon' | 'active' | 'in_development';
}

export interface SecurityStage {
  title: string;
  description: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface TechnologyPrinciple {
  title: string;
  description: string;
}
