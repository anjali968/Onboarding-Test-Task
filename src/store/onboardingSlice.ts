import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PersonalProfile { name: string; age: string; email: string; profilePic: string; }
export interface PaymentInfo { cardNumber: string; expiryDate: string; cvv: string; }

export interface OnboardingState {
  isAuthenticated: boolean;
  currentStep: number; 
  highestAllowedStep: number; 
  profile: PersonalProfile;
  favoriteSongs: string[];
  payment: PaymentInfo;
  isOnboardingComplete: boolean;
}

const initialState: OnboardingState = {
  isAuthenticated: false,
  currentStep: 1,
  highestAllowedStep: 1,
  profile: { name: '', age: '', email: '', profilePic: '' },
  favoriteSongs: [''],
  payment: { cardNumber: '', expiryDate: '', cvv: '' },
  isOnboardingComplete: false,
};

export const loadState = (): OnboardingState => {
  try {
    const serializedState = localStorage.getItem('onboarding_state');
    if (serializedState === null) return initialState;
    return JSON.parse(serializedState);
  } catch (err) {
    return initialState;
  }
};

const onboardingSlice = createSlice({
  name: 'onboarding',
  initialState: loadState(),
  reducers: {
    loginSuccess: (state) => {
      state.isAuthenticated = true;
      localStorage.setItem('onboarding_state', JSON.stringify(state));
    },
    updateProfile: (state, action: PayloadAction<PersonalProfile>) => {
      state.profile = action.payload;
      state.currentStep = 2;
      if (state.highestAllowedStep < 2) state.highestAllowedStep = 2;
      localStorage.setItem('onboarding_state', JSON.stringify(state));
    },
    updateSongs: (state, action: PayloadAction<string[]>) => {
      state.favoriteSongs = action.payload;
      state.currentStep = 3;
      if (state.highestAllowedStep < 3) state.highestAllowedStep = 3;
      localStorage.setItem('onboarding_state', JSON.stringify(state));
    },
    updatePayment: (state, action: PayloadAction<PaymentInfo>) => {
      state.payment = action.payload;
      state.currentStep = 4;
      if (state.highestAllowedStep < 4) state.highestAllowedStep = 4;
      localStorage.setItem('onboarding_state', JSON.stringify(state));
    },
    completeOnboarding: (state) => {
      state.isOnboardingComplete = true;
      localStorage.setItem('onboarding_state', JSON.stringify(state));
    },
    setStepDirectly: (state, action: PayloadAction<number>) => {
      if (action.payload <= state.highestAllowedStep) {
        state.currentStep = action.payload;
        localStorage.setItem('onboarding_state', JSON.stringify(state));
      }
    },
    logout: () => {
      localStorage.removeItem('onboarding_state');
      return initialState;
    }
  },
});

export const { loginSuccess, updateProfile, updateSongs, updatePayment, completeOnboarding, setStepDirectly, logout } = onboardingSlice.actions;
export default onboardingSlice.reducer;