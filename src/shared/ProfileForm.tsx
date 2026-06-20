import React from 'react';
import { Formik, Form } from 'formik';
import { ProfileSchema } from '@/utils/validationSchemas';
import { InputField } from '@/common/InputField';
import { Button } from '@/common/Button';
import { Save } from 'lucide-react';

interface ProfileFormProps {
  initialValues: {
    name: string;
    age: string | number;
    email: string;
    profilePic?: string;
  };
  onSubmit: (values: any) => void;
  onCancel?: () => void;
  submitButtonText?: string;
  showCancel?: boolean;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({
  initialValues,
  onSubmit,
  onCancel,
  submitButtonText = "Next Step",
  showCancel = false
}) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={ProfileSchema}
      onSubmit={onSubmit}
    >
      {({ setFieldValue, values, isValid, dirty }) => {
        const hasDataOnLoad = values.name && values.age && values.email;
        const canSubmit = isValid && (dirty || hasDataOnLoad);

        return (
          <Form className="flex flex-col gap-4 text-left animate-fade-in-down w-full">
            <InputField label="Full Name" name="name" placeholder="John Doe" />
            <InputField label="Age" name="age" placeholder="25" />
            <InputField label="Email Address" name="email" type="email" placeholder="john@example.com" />

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-xs font-semibold text-gray-700">Profile Picture</label>
              <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => {
                    const file = e.currentTarget.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => setFieldValue('profilePic', reader.result);
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 file:cursor-pointer"
                />
                {values.profilePic && (
                  <img src={values.profilePic} alt="Preview" className="w-12 h-12 rounded-full object-cover border-2 border-blue-500 shrink-0" />
                )}
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              {showCancel && onCancel && (
                <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
                  Cancel
                </Button>
              )}
              <Button type="submit" variant="primary" className={showCancel ? "flex-[2]" : "w-full"} disabled={!canSubmit}>
                {showCancel && <Save className="w-4 h-4" />} {submitButtonText}
              </Button>
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};