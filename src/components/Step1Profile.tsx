import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '@/store';
import { updateProfile } from '@/store/onboardingSlice';
import { CardWrapper } from '@/common/CardWrapper';
import { ProfileForm } from '@/shared/ProfileForm';

export const Step1Profile: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const profileData = useSelector((state: RootState) => state.onboarding.profile);

  return (
    <CardWrapper 
      title="Personal Profile" 
      subtitle="Please provide your basic details to set up your onboarding account."
    >
      <ProfileForm 
        initialValues={profileData}
        submitButtonText="Next Step"
        onSubmit={(values) => {
          dispatch(updateProfile(values));
          navigate('/step2');
        }}
      />
    </CardWrapper>
  );
};