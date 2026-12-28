import { SecurityStage } from '@/types';

// These are public commitments. Only list practices the team actually follows.
// Order matters: the stages are shown as a sequence.
export const SECURITY_STAGES: SecurityStage[] = [
  {
    title: 'Design',
    description:
      'Before any code, we work out what data the system holds, who should reach it and what could go wrong. We collect only what is needed.',
  },
  {
    title: 'Build',
    description:
      'Access is denied unless it is granted. Data is encrypted in transit, passwords and keys stay out of the code, and every change is reviewed.',
  },
  {
    title: 'Release',
    description:
      'We check third-party packages for known vulnerabilities and test each release before it reaches your users.',
  },
  {
    title: 'Run',
    description:
      'After launch we keep systems patched and backed up. If something needs your attention, we tell you plainly and quickly.',
  },
];
