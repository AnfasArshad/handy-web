# HandySof Corporate Website

A modern, simple, responsive company website for **HandySof** — a technology company that builds modern, secure platforms people enjoy using.

Built with [Next.js](https://nextjs.org) (App Router), [TypeScript](https://www.typescriptlang.org), and [Tailwind CSS v4](https://tailwindcss.com).

---

## 🎨 Brand Identity & Color System

The design system strictly adheres to the official HandySof brand identity:

- **Primary Brand Blue**: `#00608E` — Used for main headings, navbar accents, primary buttons, and key structural elements.
- **Brand Teal Accent**: `#00A69C` — Used for highlights, feature icons, hover states, and tech badges.
- **Backgrounds**: White (`#FFFFFF`) and soft off-white (`#F8FAFC`, `#F9FBFC`) with generous whitespace.
- **Typography**: Anek Latin throughout; extra bold for headlines.
- **Signature**: The logo mark in 3D, built from small blocks that scatter around the pointer and reassemble (`HeroMark.tsx`, plain canvas, no 3D library).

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
│   ├── ain/page.tsx             # Ain case study: business, decisions, architecture, delivery
│   └── page.tsx                 # Home page assembling all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky responsive navbar with mobile drawer
│   │   └── Footer.tsx           # Footer with logo, nav links, social icons & copyright
│   ├── sections/
│   │   ├── HeroSection.tsx      # Headline, CTAs and the animated mark
│   │   ├── HeroMark.tsx         # Interactive 3D logo mark
│   │   ├── ProcessSection.tsx   # How we work, from first version to full product
│   │   ├── TechnologySection.tsx # How we choose technology
│   │   ├── ServicesSection.tsx  # What we do
│   │   ├── ProjectsSection.tsx  # Our own products, featuring Ain
│   │   └── ContactSection.tsx   # Contact form with direct WhatsApp, Email, & LinkedIn
│   └── ui/
│       ├── Highlight.tsx        # Highlighter block for one key phrase per headline
│       ├── Button.tsx           # Reusable button with brand variants
│       ├── Icons.tsx            # Crisp vector icons for LinkedIn, GitHub, WhatsApp
│       ├── ProjectCard.tsx      # Reusable product card with status
│       └── SectionHeading.tsx   # Reusable section heading
├── data/
│   ├── ain.ts                   # Ain case study content (keep it true to the real system)
│   ├── navigation.ts            # Nav links & social channels
│   ├── process.ts               # How we work steps ("within days" is a promise)
│   ├── projects.ts              # Projects data (easily extensible)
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
    caseStudyHref: '/your-project', // optional
    status: 'in_development', // or 'coming_soon', 'active'
  },
];
```

---

## 🌐 SEO & Social Sharing

SEO metadata is configured in `src/app/layout.tsx`:
- **Title**: `HandySof | Technology that feels simple`
- **Description**: `HandySof is a technology company. We build modern, secure platforms that people enjoy using, with a first version you can try within days.`
- **OpenGraph & Twitter Cards**: Configured with the official HandySof stacked logo.
