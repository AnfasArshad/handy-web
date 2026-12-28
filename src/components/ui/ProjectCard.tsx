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
    <article className="bg-white rounded-2xl p-6 sm:p-10 lg:p-14 grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
      {project.logoSrc && (
        <div className="md:col-span-4 relative h-44 sm:h-56 lg:h-72">
          <Image
            src={project.logoSrc}
            alt={project.logoAlt || project.title}
            fill
            sizes="(max-width: 768px) 80vw, 380px"
            className="object-contain object-left md:object-center"
          />
        </div>
      )}
      <div className={project.logoSrc ? 'md:col-span-8' : 'md:col-span-12'}>
        <h3 className="text-3xl sm:text-4xl font-semibold font-stretch-expanded text-brand-blue-800 leading-tight">
          {project.title}
        </h3>
        <p className="mt-1 text-xl text-slate-700">{project.subtitle}</p>
        <p className="mt-5 max-w-2xl text-lg text-slate-600 leading-relaxed">
          {project.description}
        </p>
        {project.highlights && (
          <ul className="mt-5 pl-5 list-disc marker:text-brand-teal-500 space-y-1.5 text-lg text-slate-600">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        <p className="mt-6 font-semibold text-brand-teal-700">
          {STATUS_LABELS[project.status]}
        </p>
      </div>
    </article>
  );
}
