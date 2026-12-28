import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { SERVICES } from '@/data/services';

export default function ServicesSection() {
  return (
    <section id="services" className="pb-20 sm:pb-28 lg:pb-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="What we do" />
        <ul className="mt-10 sm:mt-14 border-t border-brand-blue-200">
          {SERVICES.map((service) => (
            <li
              key={service.id}
              className="py-7 sm:py-9 grid md:grid-cols-12 gap-2 md:gap-12 border-b border-brand-blue-200"
            >
              <h3 className="md:col-span-5 text-2xl font-semibold text-brand-blue-600 leading-snug">
                {service.title}
              </h3>
              <p className="md:col-span-7 max-w-2xl text-lg text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
