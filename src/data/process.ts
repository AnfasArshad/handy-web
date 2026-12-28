import { ProcessStep } from '@/types';

// "Within days" is a public promise. Change it here, in HeroSection.tsx and in
// layout.tsx if it stops being true. Order matters: shown as a sequence.
export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: 'Start small',
    description:
      'We agree on the one thing your product must do well, and build that first.',
  },
  {
    title: 'Try it early',
    description:
      'Within days, you have a first version to click through and use.',
  },
  {
    title: 'Learn from real use',
    description:
      'We watch where people hesitate or get stuck, and fix that before adding more.',
  },
  {
    title: 'Grow step by step',
    description:
      'Features arrive one at a time, each tested and secured before release.',
  },
];
