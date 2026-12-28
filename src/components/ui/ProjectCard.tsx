import React from 'react';
import Image from 'next/image';
import { ProjectItem } from '@/types';

const STATUS_LABELS: Record<ProjectItem['status'], string> = {
  coming_soon: 'In development, coming soon',
  in_development: 'In development',
  active: 'Available now',
};

export default function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="rounded-[1.75rem] bg-white p-8 sm:p-12 lg:p-16 grid md:grid-cols-2 gap-10 items-center">
      <div>
        <h3 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-2 text-2xl font-bold">{project.subtitle}</p>
        <p className="mt-5 text-lg sm:text-xl text-slate-600 leading-relaxed">
          {project.description}
        </p>
        <p className="mt-6 text-lg font-bold text-brand-teal-700">
          {STATUS_LABELS[project.status]}
        </p>
      </div>
      {project.logoSrc && (
        <div className="relative h-64 sm:h-80 lg:h-96 order-first md:order-none">
          <Image
            src={project.logoSrc}
            alt={project.logoAlt || project.title}
            fill
            sizes="(max-width: 768px) 80vw, 480px"
            className="object-contain"
          />
        </div>
      )}
    </article>
  );
}
