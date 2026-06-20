import React from 'react';
import { Formik, Form, FieldArray } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateSongs, setStepDirectly } from '@/store/onboardingSlice';
import { useNavigate } from 'react-router-dom';
import { SongsSchema } from '@/utils/validationSchemas';
import { InputField } from '@/common/InputField';
import { CardWrapper } from '@/common/CardWrapper';

export const Step2Songs: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const savedSongs = useSelector((state: RootState) => state.onboarding.favoriteSongs);

  return (
    <CardWrapper title="Favorite Songs" subtitle="Build up your preference list stack dynamically.">
      <Formik
        initialValues={{ songs: savedSongs.length > 0 && savedSongs[0] !== '' ? savedSongs : [''] }}
        validationSchema={SongsSchema}
        onSubmit={(values) => {
          dispatch(updateSongs(values.songs));
          navigate('/step3');
        }}
      >
        {({ values, isValid, dirty }) => {
          const hasPrefilledData = values.songs.length > 0 && values.songs[0] !== '';
          const canSubmit = isValid && (dirty || hasPrefilledData);

          return (
            <Form className="flex flex-col gap-5 animate-fade-in-down">
              <FieldArray name="songs">
                {({ push, remove }) => (
                  <div className="flex flex-col gap-3 max-h-[280px] overflow-y-auto pr-1">
                    {values.songs.map((_, index) => (
                      <div key={index} className="flex gap-2 items-start animate-fade-in-down">
                        <div className="flex-1">
                          <InputField 
                            label={`Song #${index + 1}`} 
                            name={`songs.${index}`} 
                            placeholder="Enter soundtrack title" 
                          />
                        </div>
                        {values.songs.length > 1 && (
                          <button 
                            type="button" 
                            onClick={() => remove(index)} 
                            className="bg-red-50 hover:bg-red-100 text-red-500 p-3 rounded-xl border border-red-100 font-bold transition-all duration-200 mt-[26px] cursor-pointer transform active:scale-95"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    ))}
                    <button 
                      type="button" 
                      onClick={() => push('')} 
                      className="self-start text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline mt-1 cursor-pointer transition-colors"
                    >
                      + Add More Tracks
                    </button>
                  </div>
                )}
              </FieldArray>

              <div className="flex gap-3 mt-2">
                <button 
                  type="button" 
                  onClick={() => { 
                    dispatch(setStepDirectly(1)); 
                    navigate('/step1'); 
                  }} 
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button 
                  type="submit" 
                  disabled={!canSubmit} 
                  className={`flex-[2] py-3 rounded-xl text-sm font-semibold text-white shadow-xs transition-all duration-200 transform active:scale-[0.99] ${
                    canSubmit 
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-100 cursor-pointer' 
                      : 'bg-gray-300 shadow-none cursor-not-allowed'
                  }`}
                >
                  Next Step
                </button>
              </div>
            </Form>
          );
        }}
      </Formik>
    </CardWrapper>
  );
};