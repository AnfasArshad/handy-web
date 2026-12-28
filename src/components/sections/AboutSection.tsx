import React from 'react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12">
        <h2 className="lg:col-span-7 text-3xl sm:text-4xl font-semibold font-stretch-expanded tracking-tight text-balance text-brand-blue-800 leading-[1.15]">
          Writing the software is only part of the job
        </h2>
        <div className="lg:col-span-5 space-y-5 text-lg text-slate-600 leading-relaxed">
          <p>
            Your organisation depends on the whole system: the technology
            underneath it, the people who use it and the data it holds. We take
            responsibility for all of it.
          </p>
          <p>
            That means choosing the right technology, securing it from the
            start, and keeping it working long after launch.
          </p>
        </div>
      </div>
    </section>
  );
}
