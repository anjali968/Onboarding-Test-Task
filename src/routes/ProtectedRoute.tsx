import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

interface ProtectedRouteProps {
  children: React.ReactElement;
  requiredStep?: number;
  requiresCompletion?: boolean;
  isPublicAuthRoute?: boolean;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requiredStep, 
  requiresCompletion = false,
  isPublicAuthRoute = false 
}) => {
  const { isAuthenticated, currentStep, highestAllowedStep, isOnboardingComplete } = useSelector(
    (state: RootState) => state.onboarding
  );
  const location = useLocation();

  if (isPublicAuthRoute) {
    if (isAuthenticated) {
      if (isOnboardingComplete) {
        return <Navigate to="/home" replace />;
      }
      return <Navigate to={`/step${currentStep}`} replace />;
    }
    return children;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (isOnboardingComplete && !requiresCompletion) {
    return <Navigate to="/home" replace />;
  }

  if (requiredStep && highestAllowedStep < requiredStep) {
    const targetPath = `/step${highestAllowedStep}`;
    if (location.pathname !== targetPath) {
      return <Navigate to={targetPath} replace />;
    }
  }

  return children;
};