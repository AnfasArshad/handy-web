import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/data/projects';

export default function ProjectsSection() {
  return (
    <section id="products" className="py-20 sm:py-28 lg:py-32 bg-brand-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Products of our own"
          subtitle="We also build and run our own platforms, to the same standard we hold for clients."
        />
        <div className="mt-12 space-y-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
