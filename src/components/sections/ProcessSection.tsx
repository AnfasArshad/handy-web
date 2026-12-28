import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import Highlight from '@/components/ui/Highlight';
import { PROCESS_STEPS } from '@/data/process';

export default function ProcessSection() {
  return (
    <section id="how-we-work" className="py-24 sm:py-32 lg:py-40 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading subtitle="You shouldn’t have to wait months to find out whether an idea works.">
          Use it <Highlight>in days.</Highlight> Then shape it with us.
        </SectionHeading>
        <ol className="mt-14 sm:mt-20 rounded-[1.75rem] bg-brand-blue-800 text-white p-8 sm:p-12 lg:p-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.title}>
              {/* The product grows by one piece at each step */}
              <div className="flex gap-1.5" aria-hidden="true">
                {PROCESS_STEPS.map((piece, pieceIndex) => (
                  <span
                    key={piece.title}
                    className={`h-3 flex-1 rounded-full ${
                      pieceIndex <= index ? 'bg-brand-teal-400' : 'bg-brand-blue-600'
                    }`}
                  />
                ))}
              </div>
              <h3 className="mt-7 text-2xl font-bold leading-snug">{step.title}</h3>
              <p className="mt-2 text-lg text-brand-blue-100 leading-relaxed">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
