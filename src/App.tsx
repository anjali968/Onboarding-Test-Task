import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from '@/components/Login';
import { Step1Profile } from '@/components/Step1Profile';
import { Step2Songs } from '@/components/Step2Songs';
import { Step3Payment } from '@/components/Step3Payment';
import { Step4Success, HomePage } from '@/components/SuccessAndHome';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { WizardHeader } from '@/common/WizardHeader';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'sans-serif', boxSizing: 'border-box' }}>
        
        <WizardHeader />
        
        <div style={{ width: '100%', maxWidth: '450px' }}>
          <Routes>
            <Route path="/login" element={
              <ProtectedRoute isPublicAuthRoute={true}>
                <Login />
              </ProtectedRoute>
            } />            
            <Route path="/step1" element={<ProtectedRoute requiredStep={1}><Step1Profile /></ProtectedRoute>} />
            <Route path="/step2" element={<ProtectedRoute requiredStep={2}><Step2Songs /></ProtectedRoute>} />
            <Route path="/step3" element={<ProtectedRoute requiredStep={3}><Step3Payment /></ProtectedRoute>} />
            <Route path="/step4" element={<ProtectedRoute requiredStep={4}><Step4Success /></ProtectedRoute>} />
            
            <Route path="/home" element={<ProtectedRoute requiresCompletion={true}><HomePage /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}