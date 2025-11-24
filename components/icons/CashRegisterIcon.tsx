
import React from 'react';

export const CashRegisterIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        className={`h-6 w-6 ${className}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H9a2 2 0 00-2 2v2m10 0H7m10 0l-1 9H8l-1-9m10 0h2a2 2 0 012 2v2a2 2 0 01-2 2h-1m-1 0H8m-1 0H5a2 2 0 01-2-2V9a2 2 0 012-2h2m0 0V7" />
    </svg>
);
