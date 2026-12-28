import { NavItem } from '@/types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Security', href: '#security' },
  { label: 'How we work', href: '#how-we-work' },
  { label: 'Technology', href: '#technology' },
  { label: 'What we do', href: '#services' },
  { label: 'Products', href: '#products' },
];

export const WHATSAPP_PHONE_NUMBER = '94776629403';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello HandySof team! I would like to discuss a technology project.';

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SOCIAL_LINKS = {
  email: 'mailto:handysof@outlook.com',
  whatsapp: getWhatsAppUrl(),
  linkedin: 'https://www.linkedin.com/company/handysof/',
  github: 'https://github.com/handysof',
};

