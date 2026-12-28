import React from 'react';
import { PROCESS_STEPS } from '@/data/process';

export default function ProcessSection() {
  return (
    <section id="how-we-work" className="py-20 sm:py-28 lg:py-32 bg-brand-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-2xl text-3xl sm:text-4xl lg:text-5xl font-semibold font-stretch-expanded tracking-tight text-balance leading-[1.1]">
          Use it in days, then shape it with us
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-brand-blue-100 leading-relaxed">
          You shouldn&apos;t have to wait months to find out whether an idea
          works.
        </p>
        <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {PROCESS_STEPS.map((step, index) => (
            <li key={step.title}>
              {/* The product grows by one piece at each step */}
              <div className="flex gap-1.5" aria-hidden="true">
                {PROCESS_STEPS.map((piece, pieceIndex) => (
                  <span
                    key={piece.title}
                    className={`h-3 flex-1 ${
                      pieceIndex <= index ? 'bg-brand-teal-500' : 'bg-brand-blue-600'
                    }`}
                  />
                ))}
              </div>
              <h3 className="mt-6 text-2xl font-semibold leading-snug">
                {step.title}
              </h3>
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
