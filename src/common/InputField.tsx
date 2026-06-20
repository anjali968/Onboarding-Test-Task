import React from 'react';
import { useField } from 'formik';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

export const InputField: React.FC<InputFieldProps> = ({ label, ...props }) => {
  const [field, meta] = useField(props.name);
  const hasError = meta.touched && meta.error;

  return (
    <div className="flex flex-col w-full">
      <label className="text-xs sm:text-sm font-semibold text-gray-700 mb-1.5">
        {label}
      </label>
      <input
        {...field}
        {...props}
        className={`w-full box-border p-3 rounded-xl text-sm outline-none transition-all duration-200 ${
          hasError 
            ? 'border-2 border-red-500 bg-red-50/50 text-red-900 placeholder-red-300 focus:ring-2 focus:ring-red-100' 
            : 'border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-50'
        }`}
      />
      {hasError && (
        <div className="text-red-500 text-xs mt-1.5 font-medium animate-fade-in-down">
          {meta.error}
        </div>
      )}
    </div>
  );
};