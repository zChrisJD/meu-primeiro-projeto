import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  icon?: React.ReactNode;
  label?: string;
  children: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({ icon, label, id, className, children, ...props }) => {
  return (
    <div>
      {label && <label htmlFor={id} className="block text-sm font-medium text-slate-300 mb-1">{label}</label>}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-slate-500 sm:text-sm">{icon}</span>
          </div>
        )}
        <select
          id={id}
          className={`block w-full bg-slate-700 border border-slate-600 rounded-none py-2 px-3 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm ${icon ? 'pl-10' : ''} ${className}`}
          {...props}
        >
          {children}
        </select>
      </div>
    </div>
  );
};
