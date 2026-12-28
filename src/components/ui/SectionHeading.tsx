import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold font-stretch-expanded tracking-tight text-balance text-brand-blue-800 leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg text-slate-600 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
