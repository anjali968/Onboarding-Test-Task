import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess, loadState } from '@/store/onboardingSlice';
import { InputField } from '@/common/InputField';
import { CardWrapper } from '@/common/CardWrapper';
import { Button } from '@/common/Button';
import { Eye, EyeOff, Key, AlertCircle, CheckCircle2 } from 'lucide-react';

const ALLOWED_CREDENTIALS = [
  { username: 'user123', password: 'password123', label: 'Standard User' },
  { username: 'interviewer', password: 'testpassed2026', label: 'Interviewer Account' }
];

const LoginSchema = Yup.object().shape({
  username: Yup.string().required('Username can\'t be blank'),
  password: Yup.string().required('Password can\'t be blank'),
});

export const Login: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const triggerToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {toast && (
        <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border text-sm font-medium animate-fade-in-down transition-all backdrop-blur-md ${
          toast.type === 'success' 
            ? 'bg-emerald-50/90 border-emerald-200 text-emerald-800 shadow-emerald-100' 
            : 'bg-rose-50/90 border-rose-200 text-rose-800 shadow-rose-100'
        }`}>
          {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-rose-600" />}
          {toast.message}
        </div>
      )}

      <CardWrapper 
        title="Welcome Back" 
        subtitle="Sign in using your sandbox environment credentials to sync local application pipelines."
      >
        <Formik
          initialValues={{ username: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={(values, { setErrors }) => {
            const inputUsername = values.username.trim();
            const inputPassword = values.password.trim();
            const isValidUser = ALLOWED_CREDENTIALS.some(
              (u) => u.username === inputUsername && u.password === inputPassword
            );

            if (isValidUser) {
              triggerToast('Authentication verified successfully! Syncing workflow context...', 'success');
              setTimeout(() => {
                dispatch(loginSuccess());
                const freshState = loadState(); 
                if (freshState.isOnboardingComplete) {
                  navigate('/home', { replace: true });
                } else {
                  navigate(`/step${freshState.currentStep || 1}`, { replace: true });
                }
              }, 1200);
            } else {
              triggerToast('Invalid system parameters combination. Please look at the helper hints below.', 'error');
              setErrors({ username: 'Invalid credentials provided' });
            }
          }}
        >
          {({ isValid, setFieldValue, setFieldTouched, values }) => {
            const canSubmit = isValid && values.username && values.password;

            return (
              <Form className="flex flex-col gap-5 animate-fade-in-down">
                <InputField 
                  label="Username" 
                  name="username" 
                  placeholder="Enter workspace identity ID" 
                />
                
                <div className="relative w-full">
                  <InputField 
                    label="Password" 
                    name="password" 
                    type={showPassword ? 'text' : 'password'} 
                    placeholder="••••••••" 
                  />
                  <div
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-[40px] text-gray-400 hover:text-gray-600 cursor-pointer transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </div>
                </div>

                <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-500 flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 font-semibold text-gray-700">
                    <Key className="w-3.5 h-3.5 text-blue-500" />
                    <span>Click to auto-fill credentials:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {ALLOWED_CREDENTIALS.map((cred) => (
                      <div
                        key={cred.username}
                        
                        onClick={async () => {
                          await setFieldValue('username', cred.username, true);
                          await setFieldValue('password', cred.password, true);
                          setFieldTouched('username', true, true);
                          setFieldTouched('password', true, true);
                          triggerToast(`${cred.label} parameters loaded into active fields.`, 'success');
                        }}
                        className="px-2.5 py-1.5 bg-white border border-gray-200 hover:border-blue-400 hover:text-blue-600 rounded-lg font-medium cursor-pointer transition-all active:scale-[0.98] shadow-2xs"
                      >
                        {cred.label}
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  variant="primary"
                  className="w-full"
                  disabled={!canSubmit}
                >
                  Sign In
                </Button>
              </Form>
            );
          }}
        </Formik>
      </CardWrapper>
    </div>
  );
};