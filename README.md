# HandySof Corporate Website

A modern, simple, responsive company website for **HandySof** — a technology company with security at its heart.

Built with [Next.js](https://nextjs.org) (App Router), [TypeScript](https://www.typescriptlang.org), and [Tailwind CSS v4](https://tailwindcss.com).

---

## 🎨 Brand Identity & Color System

The design system strictly adheres to the official HandySof brand identity:

- **Primary Brand Blue**: `#00608E` — Used for main headings, navbar accents, primary buttons, and key structural elements.
- **Brand Teal Accent**: `#00A69C` — Used for highlights, feature icons, hover states, and tech badges.
- **Backgrounds**: White (`#FFFFFF`) and soft off-white (`#F8FAFC`, `#F9FBFC`) with generous whitespace.
- **Typography**: Anek Latin throughout; its expanded width is used for headlines.
- **Signature**: The teal stroke of the logo slides between its two posts like a bolt when the hero loads (`BoltMark.tsx`).

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### 3. Production Build
```bash
npm run build
npm run start
```

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts         # Contact form API endpoint with validation & email hook
│   ├── favicon.ico              # Browser favicon
│   ├── globals.css              # Tailwind CSS theme & brand color configuration
│   ├── icon.png                 # Dynamic App icon
│   ├── layout.tsx               # Root layout, SEO metadata, OpenGraph, viewport settings
│   └── page.tsx                 # Home page assembling all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky responsive navbar with mobile drawer
│   │   └── Footer.tsx           # Footer with logo, nav links, social icons & copyright
│   ├── sections/
│   │   ├── HeroSection.tsx      # Headline, CTAs and the animated mark
│   │   ├── AboutSection.tsx     # What being a technology company means here
│   │   ├── SecuritySection.tsx  # Security practice at each project stage
│   │   ├── ProcessSection.tsx   # How we work, from first version to full product
│   │   ├── TechnologySection.tsx # How we choose technology
│   │   ├── ServicesSection.tsx  # What we do
│   │   ├── ProjectsSection.tsx  # Our own products, featuring AIN
│   │   └── ContactSection.tsx   # Contact form with direct WhatsApp, Email, & LinkedIn
│   └── ui/
│       ├── BoltMark.tsx         # Vector HandySof mark with the bolt animation
│       ├── Button.tsx           # Reusable button with brand variants
│       ├── Icons.tsx            # Crisp vector icons for LinkedIn, GitHub, WhatsApp
│       ├── ProjectCard.tsx      # Reusable product card with status
│       └── SectionHeading.tsx   # Reusable section heading
├── data/
│   ├── navigation.ts            # Nav links & social channels
│   ├── process.ts               # How we work steps ("within days" is a promise)
│   ├── projects.ts              # Projects data (easily extensible)
│   ├── security.ts              # Security commitments by stage (keep these true)
│   ├── services.ts              # Services data
│   └── technology.ts            # Technology principles
└── types/
    └── index.ts                 # TypeScript interfaces
```

---

## 📧 Contact Form & Email Integration

The contact form is currently wired to `POST /api/contact`.

To integrate an email delivery service (such as [Resend](https://resend.com), [SendGrid](https://sendgrid.com), or [Nodemailer](https://nodemailer.com)), open `src/app/api/contact/route.ts` and replace the placeholder block with your provider's SDK.

---

## 🛠 Adding New Projects

To add more projects to the **"Products of our own"** section, simply append new entries to the `PROJECTS` array in `src/data/projects.ts`:

```typescript
export const PROJECTS: ProjectItem[] = [
  // ... existing projects
  {
    id: 'your-project-id',
    title: 'Project Title',
    subtitle: 'Project Subtitle',
    description: 'Detailed description...',
    logoSrc: '/images/your-logo.png',
    highlights: ['Key feature 1', 'Key feature 2'],
    status: 'in_development', // or 'coming_soon', 'active'
  },
];
```

---

## 🌐 SEO & Social Sharing

SEO metadata is configured in `src/app/layout.tsx`:
- **Title**: `HandySof | Technology with security at its heart`
- **Description**: `HandySof is a technology company. We build digital platforms that are secure from day one and easy to use, starting with a version you can try within days.`
- **OpenGraph & Twitter Cards**: Configured with the official HandySof stacked logo.
