import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { TECHNOLOGY_PRINCIPLES } from '@/data/technology';

export default function TechnologySection() {
  return (
    <section id="technology" className="py-20 sm:py-28 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="The latest technology, chosen with care"
          subtitle="We start on the latest stable releases and keep upgrading. New tools earn their place by making your system safer, faster or easier to use."
        />
        <div className="mt-14 grid md:grid-cols-3 gap-10 lg:gap-14">
          {TECHNOLOGY_PRINCIPLES.map((principle) => (
            <div key={principle.title}>
              <h3 className="text-xl font-semibold text-brand-blue-800 leading-snug">
                {principle.title}
              </h3>
              <p className="mt-3 text-lg text-slate-600 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
