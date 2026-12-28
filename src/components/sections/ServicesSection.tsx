import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import Highlight from '@/components/ui/Highlight';
import { SERVICES } from '@/data/services';

const LIGHT = {
  tile: 'bg-brand-blue-50',
  description: 'text-slate-600',
  capabilities: 'text-brand-blue-600',
};

const TONES = [
  {
    tile: 'bg-brand-blue-800 text-white md:min-h-[26rem]',
    description: 'text-brand-blue-100',
    capabilities: 'text-brand-teal-300',
  },
  {
    tile: 'bg-brand-teal-400 md:min-h-[26rem]',
    description: 'text-brand-blue-950',
    capabilities: 'text-brand-blue-900',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-32 lg:py-40 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading subtitle="We help organisations rethink how they run, then engineer the technology that makes it happen.">
          Transform <Highlight>how you work.</Highlight>
        </SectionHeading>
        <ul className="mt-14 sm:mt-20 grid md:grid-cols-2 gap-4 sm:gap-5">
          {SERVICES.map((service, index) => {
            const tone = TONES[index] ?? LIGHT;
            return (
              <li
                key={service.id}
                className={`rounded-[1.75rem] p-8 sm:p-10 lg:p-12 flex flex-col ${tone.tile}`}
              >
                <h3 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-balance leading-[1.08]">
                  {service.title}
                </h3>
                <p className={`mt-5 text-lg sm:text-xl leading-relaxed ${tone.description}`}>
                  {service.description}
                </p>
                <p className={`mt-auto pt-8 text-lg font-bold leading-snug ${tone.capabilities}`}>
                  {service.capabilities}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
