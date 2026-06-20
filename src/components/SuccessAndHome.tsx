import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { updateProfile, logout, completeOnboarding } from '@/store/onboardingSlice';
import { ProfileForm } from '@/shared/ProfileForm';
import { Button } from '@/common/Button';
import { User, Mail, Calendar, Music, CreditCard, Edit3, LogOut, CheckCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Step4Success: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); 

  const handleGoHome = () => {
    dispatch(completeOnboarding()); 
    navigate('/home', { replace: true }); 
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-gray-100 text-center animate-fade-in-down mx-auto">
      <div className="text-6xl text-emerald-500 mb-4 select-none">✓</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-3 mt-0">Onboarding Complete!</h2>
      <p className="text-gray-500 text-sm mb-6 max-w-xs mx-auto leading-relaxed mt-0">
        Your data has been successfully saved to your persistent profile state.
      </p>
      <Button 
        type="button" 
        variant="success" 
        className="w-full"
        onClick={handleGoHome}
      >
        Go to Homepage
      </Button>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const { profile, favoriteSongs, payment } = useSelector((state: RootState) => state.onboarding);
  const [isEditing, setIsEditing] = useState(false);

  const maskedCard = payment.cardNumber 
    ? `•••• •••• •••• ${payment.cardNumber.slice(-4)}` 
    : 'Not Configured';

  const validSongs = favoriteSongs.filter(Boolean);

  if (isEditing) {
    return (
      <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-gray-100 box-border text-center animate-fade-in-down mx-auto">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
          <div className="text-left">
            <h1 className="text-xl font-extrabold text-gray-900 m-0">Edit Workspace</h1>
            <p className="text-gray-400 text-xs m-0">Modify your structural variables inline</p>
          </div>
          <button 
            onClick={() => setIsEditing(false)}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-xl transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ProfileForm 
          initialValues={profile}
          submitButtonText="Save Changes"
          showCancel={true}
          onCancel={() => setIsEditing(false)}
          onSubmit={(values) => {
            dispatch(updateProfile(values));
            setIsEditing(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-gray-100 box-border text-center animate-fade-in-down mx-auto transition-all duration-300">
      <div className="flex flex-col items-center border-b border-gray-100 pb-5 mb-5">
        {profile.profilePic ? (
          <img src={profile.profilePic} alt="Avatar" className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-blue-500 shadow-md mb-3" />
        ) : (
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 border border-blue-100 shadow-xs mb-3">
            <User className="w-10 h-10" />
          </div>
        )}
        <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-1 mt-0 tracking-tight flex items-center justify-center gap-1.5">
          Welcome, {profile.name || 'User'}! <CheckCircle className="w-5 h-5 text-emerald-500 fill-emerald-50" />
        </h1>
        <p className="text-gray-400 text-xs mt-0">Workspace Account Synchronized</p>
      </div>

      <div className="space-y-3 text-left mb-6">
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100/50">
          <Calendar className="w-4 h-4 text-purple-500 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider m-0">Age Context</p>
            <p className="text-sm font-semibold text-gray-800 m-0">{profile.age ? `${profile.age} Years Old` : 'N/A'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100/50">
          <Mail className="w-4 h-4 text-amber-500 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider m-0">Email Parameter</p>
            <p className="text-sm font-semibold text-gray-800 truncate m-0">{profile.email || 'N/A'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100/50">
          <CreditCard className="w-4 h-4 text-emerald-500 shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider m-0">Billing Security</p>
            <p className="text-sm font-semibold text-gray-800 m-0">{maskedCard}</p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100/50">
          <Music className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider mb-1 mt-0">Soundtracks preference</p>
            {validSongs.length > 0 ? (
            <div className="max-h-24 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-gray-200">
  <ol className="list-decimal list-inside p-0 m-0 space-y-1">
    {validSongs.map((song, index) => (
      <li  title={song} key={index} className="text-sm font-semibold text-gray-800 inline-block w-full truncate">
        <span className="text-gray-400 font-medium mr-1">{index + 1}.</span> {song}
      </li>
    ))}
  </ol>
</div>
            ) : (
              <p className="text-sm font-semibold text-gray-800 m-0">No Tracks Configured</p>
            )}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button type="button" variant="primary" className="flex-1" onClick={() => setIsEditing(true)}>
          <Edit3 className="w-4 h-4" /> Edit Profile
        </Button>
        <Button type="button" variant="danger" className="flex-1" onClick={() => dispatch(logout())}>
          <LogOut className="w-4 h-4" /> Reset Layout
        </Button>
      </div>
    </div>
  );
};