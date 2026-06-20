import React from 'react';

interface CardWrapperProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const CardWrapper: React.FC<CardWrapperProps> = ({ title, subtitle, children }) => {
  return (
    <div className="w-full bg-white p-6 sm:p-8 rounded-2xl shadow-md border border-gray-100 box-border transition-all duration-300">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 mt-0">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-500 text-xs sm:text-sm mb-6 mt-0 leading-relaxed">
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
};