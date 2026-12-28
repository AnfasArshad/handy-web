import React from 'react';

interface SectionHeadingProps {
  children: React.ReactNode;
  subtitle?: string;
}

export default function SectionHeading({ children, subtitle }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <h2 className="text-[2.5rem] sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-balance leading-[1.08]">
        {children}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-6 max-w-2xl text-xl sm:text-2xl font-semibold text-slate-500 text-balance leading-snug">
          {subtitle}
        </p>
      )}
    </div>
  );
}
