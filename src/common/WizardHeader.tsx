import React from 'react';
import {  useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

const STEPS_ROUTES = ['/step1', '/step2', '/step3', '/step4'];

export const WizardHeader: React.FC = () => {
  const location = useLocation();
  const { isAuthenticated, isOnboardingComplete } = useSelector((state: RootState) => state.onboarding);

  const currentStep = STEPS_ROUTES.indexOf(location.pathname) + 1;
  
  if (!isAuthenticated || currentStep <= 0 || currentStep >= 4 || isOnboardingComplete) return null;

  return (
    <div className="w-full max-w-md mb-6 bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-gray-100 box-border animate-fade-in-down transition-all duration-300">
      <div className="flex items-center justify-between mb-5">
        <div className="text-xs sm:text-sm font-bold text-gray-800 bg-gray-50 px-3 py-1 rounded-full border border-gray-100 shadow-3xs">
          Step {currentStep} <span className="text-gray-400 font-normal">/</span> 3
        </div>
      </div>
      
      <div className="relative w-full px-1">
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-full transition-all duration-500 ease-out shadow-xs"
            style={{ width: `${(currentStep / 3) * 100}%` }}
          />
        </div>

        <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between pointer-events-none px-0.5">
          {[1, 2, 3].map((step) => (
            <div 
              key={step}
              className={`w-3 h-3 rounded-full border-2 transition-all duration-500 delay-100 ${
                step <= currentStep 
                  ? 'bg-indigo-600 border-white ring-2 ring-indigo-500/20 scale-110' 
                  : 'bg-white border-gray-200 shadow-2xs'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};