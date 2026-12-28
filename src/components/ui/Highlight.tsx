import React from 'react';

interface HighlightProps {
  children: React.ReactNode;
  /** Sweep the colour in once on page load. Use in the hero only. */
  sweep?: boolean;
}

/** Marks the key phrase of a headline, like a highlighter pen. Use once per headline. */
export default function Highlight({ children, sweep = false }: HighlightProps) {
  return (
    <span
      className={`highlight whitespace-nowrap text-brand-blue-950 ${sweep ? 'highlight-sweep' : ''}`}
    >
      {children}
    </span>
  );
}
