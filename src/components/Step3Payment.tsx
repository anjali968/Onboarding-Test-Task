import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '@/store';
import { updatePayment, setStepDirectly } from '@/store/onboardingSlice';
import { PaymentSchema } from '@/utils/validationSchemas';
import { formatCardNumber, formatExpiryDate } from '@/utils/helper';
import { InputField } from '@/common/InputField';
import { CardWrapper } from '@/common/CardWrapper';
import { Button } from '@/common/Button';
import { Eye, EyeOff } from 'lucide-react';

export const Step3Payment: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const paymentData = useSelector((state: RootState) => state.onboarding.payment);
  const [showCvv, setShowCvv] = useState(false);

  return (
    <CardWrapper 
      title="Payment Details" 
      subtitle="Secure verification parameters for setting up your internal portal layout."
    >
      <Formik
        enableReinitialize={true}
        initialValues={{
          cardNumber: paymentData.cardNumber ? paymentData.cardNumber.replace(/(\d{4})(?=\d)/g, '$1 ') : '',
          expiryDate: paymentData.expiryDate || '',
          cvv: paymentData.cvv || ''
        }}
        validationSchema={PaymentSchema}
        onSubmit={(values) => {
          const cleanValues = {
            ...values,
            cardNumber: values.cardNumber.replace(/\s+/g, '')
          };
          dispatch(updatePayment(cleanValues));
          navigate('/step4');
        }}
      >
        {({ setFieldValue, values, isValid, dirty }) => {
          const rawCard = values.cardNumber.replace(/\s+/g, '');
          const isCardValid = rawCard.length === 16;
          const isCvvValid = values.cvv.length === 3;
          
          let isExpiryFormatValid = false;
          if (values.expiryDate.length === 5) {
            const [mStr, yStr] = values.expiryDate.split('/');
            const m = parseInt(mStr, 10);
            const y = parseInt(yStr, 10) + 2000;
            const curY = new Date().getFullYear();
            const curM = new Date().getMonth() + 1;
            
            if (m >= 1 && m <= 12 && y >= curY && y <= curY + 5) {
              if (y > curY || (y === curY && m >= curM)) {
                isExpiryFormatValid = true;
              }
            }
          }

          const hasPrefilledData = isCardValid && isCvvValid && isExpiryFormatValid;
          const canSubmit = isValid || (dirty && hasPrefilledData) || (!dirty && hasPrefilledData);

          const handleBackPreservation = () => {
            const cleanValues = {
              ...values,
              cardNumber: values.cardNumber.replace(/\s+/g, '')
            };
            dispatch(updatePayment(cleanValues));
            dispatch(setStepDirectly(2));
            navigate('/step2');
          };

          return (
            <Form className="flex flex-col gap-5 animate-fade-in-down">
              
              <InputField 
                label="Card Number" 
                name="cardNumber" 
                maxLength={19}
                value={values.cardNumber}
                onChange={(e) => setFieldValue('cardNumber', formatCardNumber(e.target.value))}
                placeholder="8765 4323 4567 6544" 
              />

              <div className="grid grid-cols-2 gap-4">
                <InputField 
                  label="Expiry Date" 
                  name="expiryDate" 
                  value={values.expiryDate}
                  onChange={(e) => setFieldValue('expiryDate', formatExpiryDate(e.target.value))}
                  placeholder="MM/YY" 
                />

                <div className="relative w-full">
                  <InputField 
                    label="CVV" 
                    name="cvv" 
                    type={showCvv ? 'text' : 'password'} 
                    maxLength={3} 
                    value={values.cvv}
                    onChange={(e) => setFieldValue('cvv', e.target.value.replace(/\D/g, ''))}
                    placeholder="•••" 
                  />
                  <button
                    type="button"
                    onClick={() => setShowCvv(!showCvv)}
                    className="absolute right-3 top-[38px] text-gray-400 hover:text-gray-600 cursor-pointer transition-colors outline-none"
                  >
                    {showCvv ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex gap-3 mt-2">
                <Button 
                  type="button" 
                  variant="secondary" 
                  className="flex-1"
                  onClick={handleBackPreservation}
                >
                  Back
                </Button>
                <Button 
                  type="submit" 
                  variant="success" 
                  className="flex-[2]"
                  disabled={!canSubmit}
                >
                  Review & Complete
                </Button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </CardWrapper>
  );
};