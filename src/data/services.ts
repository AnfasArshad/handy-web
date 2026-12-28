import { ServiceItem } from '@/types';

// The first two are the headline offers and are shown on coloured tiles.
export const SERVICES: ServiceItem[] = [
  {
    id: 'digital-transformation',
    title: 'Digital transformation',
    description:
      'Move your organisation off paper, spreadsheets and disconnected tools, and onto one platform built around how you work.',
    capabilities: 'Process redesign, workflow automation, data migration',
  },
  {
    id: 'ai-transformation',
    title: 'AI transformation',
    description:
      'Put AI to work where it saves real time, inside the systems your team already uses and with people in control.',
    capabilities: 'AI assistants, document processing, intelligent search',
  },
  {
    id: 'product-engineering',
    title: 'Product engineering',
    description:
      'Take an idea from first version to a product people rely on, one release at a time.',
    capabilities: 'Product design, web platforms, continuous delivery',
  },
  {
    id: 'cloud-integration',
    title: 'Cloud and integration',
    description:
      'Modernise ageing systems, connect them through APIs, and keep them running as you grow.',
    capabilities: 'Cloud architecture, API platforms, monitoring and support',
  },
];
