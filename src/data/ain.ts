// Case study content for /ain. Every statement here was checked against the
// Ain code and deployment repositories (v1.3.1). Keep it true as Ain changes,
// and leave out hosting providers, internal hostnames and version numbers.

export const AIN_LINKS = {
  website: 'https://ain.handysof.com',
  app: 'https://console.ain.handysof.com',
};

export const AIN_CAPABILITIES = [
  {
    title: 'Members and families',
    description:
      'One record for each member, with their dependants linked to them and the details that masjid chooses to keep.',
  },
  {
    title: 'Dues and payments',
    description:
      'Subscription plans, dues worked out by period, bank transfers checked against their slips, and a receipt for every payment.',
  },
  {
    title: 'Announcements',
    description:
      'News reaches every member in the app, with a phone notification for those who turn it on.',
  },
  {
    title: 'Committee',
    description:
      'A clear record of who holds each position, and who held it before.',
  },
];

/** Each business need and the product or engineering decision it led to. */
export const AIN_DECISIONS = [
  {
    need: 'Every masjid keeps different details about its people.',
    answer:
      'Each masjid has its own registration form. We set it up as configuration, so a new field needs no new code.',
  },
  {
    need: 'Dues arrive as cash or bank transfers.',
    answer:
      'Members upload their bank slip, an admin approves it, and the payment and receipt are recorded in one step.',
  },
  {
    need: 'Communities speak Tamil, Sinhala and English.',
    answer:
      'The app and its notifications work in all three languages.',
  },
  {
    need: 'Nobody wants another password.',
    answer:
      'Members sign in with their phone number and a code we text them.',
  },
  {
    need: 'A committee has to be able to trust the books.',
    answer:
      'Payments can’t be edited or deleted. A mistake is voided with a reason, so the history stays complete.',
  },
];

export const AIN_API_MODULES = [
  'Members',
  'Families',
  'Plans and dues',
  'Payments',
  'Announcements',
  'Committee',
  'Forms',
  'Audit log',
];

/** What people notice when they use Ain. */
export const AIN_SIMPLE = [
  {
    title: 'Only what’s needed',
    description: 'Adding a member asks for the essentials. The rest can wait.',
  },
  {
    title: 'Only what’s yours',
    description:
      'Members see their own dues, payments and news. Admin tools stay with admins.',
  },
  {
    title: 'Made for a phone',
    description: 'The main screens sit in a bar at the bottom, one tap away.',
  },
];

/** The foundation underneath. */
export const AIN_FOUNDATION = [
  {
    title: 'Each masjid’s data stays separate',
    description:
      'The server works out which masjid you belong to from your verified sign-in, never from what the browser sends. Every record is stored and looked up under its own masjid.',
  },
  {
    title: 'Permissions, not job titles',
    description:
      'Access is granted for specific actions, such as recording a payment. New roles are combinations of permissions, not new code.',
  },
  {
    title: 'Every change leaves a trace',
    description:
      'A change to a masjid’s records and its audit entry are saved together, or not at all.',
  },
  {
    title: 'Money is handled exactly',
    description:
      'Amounts are stored as whole cents, never decimals that can drift. Sending the same payment twice records it once.',
  },
];

export const AIN_DELIVERY = [
  {
    title: 'Check',
    description:
      'Every change goes through linting, type checks and automated tests, including tests against a real database.',
  },
  {
    title: 'Build once',
    description:
      'Each release is packaged a single time. What we test is exactly what goes live.',
  },
  {
    title: 'Prove it',
    description:
      'The release runs in a separate staging environment before it is approved for production.',
  },
  {
    title: 'Release',
    description:
      'The database is backed up first. The service goes out, reports its version, and only then do the apps follow.',
  },
];

/** Taken from the release history. Dates are 2026. */
export const AIN_TIMELINE = [
  {
    date: 'October',
    title: 'Members and families',
    description: 'The records everything else depends on, with each masjid’s own form.',
  },
  {
    date: 'Early November',
    title: 'Dues, payments and receipts',
    description: 'Plans, what each member owes, and a receipt for what they pay.',
  },
  {
    date: 'Mid November',
    title: 'Sign in by text message',
    description: 'No password for members to remember, and an app they can install.',
  },
  {
    date: 'Late November',
    title: 'Tamil and Sinhala',
    description: 'The whole app in the languages its communities speak.',
  },
  {
    date: 'December',
    title: 'Bank slips, committee and announcements',
    description: 'Version 1.0, 15 weeks after the first line of code.',
  },
];

export const AIN_CHOICES = [
  {
    title: 'ThunderID, for sign-in',
    description:
      'We didn’t build another password system. Sign-in is where a small mistake hurts most, so we gave the job to a dedicated identity platform. Ain never stores a password.',
  },
  {
    title: 'Go, for the core',
    description:
      'We wrote the core ourselves instead of assembling it from a ready-made backend. Go catches many mistakes before release, runs fast on modest servers and stays easy to read years later.',
  },
  {
    title: 'PostgreSQL, for the records',
    description:
      'A payment, its receipt and its audit entry are saved together or not at all. We write the queries by hand, so we know what each one does.',
  },
];

export const AIN_STACK = [
  { area: 'Service', tools: 'Go, PostgreSQL, OpenAPI' },
  { area: 'Apps', tools: 'React, TypeScript, Vite, Tailwind CSS' },
  { area: 'Identity', tools: 'ThunderID, OpenID Connect' },
  { area: 'Delivery', tools: 'Docker, GitHub Actions, Caddy, Cloudflare' },
];
