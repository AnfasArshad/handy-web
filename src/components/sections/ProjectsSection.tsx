import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import Highlight from '@/components/ui/Highlight';
import ProjectCard from '@/components/ui/ProjectCard';
import { PROJECTS } from '@/data/projects';

export default function ProjectsSection() {
  return (
    <section id="products" className="py-24 sm:py-32 lg:py-40 bg-brand-blue-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading>
          We build <Highlight>our own,</Highlight> too.
        </SectionHeading>
        <div className="mt-14 sm:mt-20 space-y-5">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
