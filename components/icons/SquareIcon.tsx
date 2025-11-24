import React from 'react';

export const SquareIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-6 w-6 ${className}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <rect x="5" y="5" width="14" height="14" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
