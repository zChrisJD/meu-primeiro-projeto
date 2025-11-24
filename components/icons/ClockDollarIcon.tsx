
import React from 'react';

export const ClockDollarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-6 w-6 ${className}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
    />
    <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M12 18V6"
    />
     <path 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      d="M14.25 10.25c0-.966-.984-1.75-2.25-1.75s-2.25.784-2.25 1.75c0 .71.552 1.255 1.25 1.5v.5c-.698.245-1.25.79-1.25 1.5 0 .966.984 1.75 2.25 1.75s2.25-.784 2.25-1.75"
    />
  </svg>
);
