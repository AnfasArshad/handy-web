import React from 'react';

/** The HandySof mark as vector shapes, traced from logo-icon.png, for use on brand blue. */
export default function BoltMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 413 722"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
    >
      <rect x="0" y="70" width="71" height="574" className="fill-brand-blue-500" />
      <rect x="342" y="70" width="71" height="574" className="fill-brand-blue-500" />
      <polygon
        points="184,0 0,260 331,484 229,722 413,456 84,231"
        className="mark-bolt fill-brand-teal-500"
      />
    </svg>
  );
}
