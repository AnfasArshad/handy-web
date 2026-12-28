import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import Highlight from '@/components/ui/Highlight';
import { TECHNOLOGY_PRINCIPLES } from '@/data/technology';

export default function TechnologySection() {
  return (
    <section id="technology" className="py-24 sm:py-32 lg:py-40 bg-brand-blue-50">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading>
          The latest technology. <Highlight>Chosen with care.</Highlight>
        </SectionHeading>
        <div className="mt-14 sm:mt-20 grid sm:grid-cols-2 gap-4 sm:gap-5">
          {TECHNOLOGY_PRINCIPLES.map((principle) => (
            <div key={principle.title} className="rounded-[1.75rem] bg-white p-8 sm:p-10 lg:p-12">
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{principle.title}</h3>
              <p className="mt-3 text-lg sm:text-xl text-slate-600 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
