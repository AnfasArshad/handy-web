import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { SECURITY_STAGES } from '@/data/security';

export default function SecuritySection() {
  return (
    <section id="security" className="py-20 sm:py-28 lg:py-32 bg-brand-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            className="lg:sticky lg:top-32"
            title="Security is the first requirement"
            subtitle="It is never a feature we add at the end. It shapes our decisions at every stage, from the first conversation to the years after launch."
          />
        </div>

        <ol className="lg:col-span-7 border-l-4 border-brand-teal-500">
          {SECURITY_STAGES.map((stage) => (
            <li
              key={stage.title}
              className="pl-6 sm:pl-10 pb-12 last:pb-0 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-6"
            >
              <h3 className="text-2xl font-semibold font-stretch-expanded text-brand-blue-800 leading-tight">
                {stage.title}
              </h3>
              <p className="mt-2 sm:mt-0 text-lg text-slate-700 leading-relaxed">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
