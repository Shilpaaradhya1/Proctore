import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { LoginScreen, SignupScreen, ForgotScreen, OTPScreen } from './screens/auth.jsx';
import { CandidateDashboard } from './screens/candidate.jsx';
import { PreflightScreen, ExamPlayer, CodingScreen, ProctorConsole } from './screens/exam.jsx';
import { AdminDashboard, AssessmentCreate, QuestionBank } from './screens/admin.jsx';
import { ReportsScreen, OrgPortal } from './screens/reports.jsx';

const NotFound = () => (
  <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100vh",gap:16,fontFamily:"var(--font-mono)"}}>
    <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--mcf-red)"}}>§ 404 · NOT FOUND</div>
    <h1 style={{fontSize:48,fontWeight:300,margin:0}}>Page not found.</h1>
    <a href="/" style={{color:"var(--mcf-red)",fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase"}}>← Back to login</a>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/signup" element={<SignupScreen />} />
        <Route path="/forgot" element={<ForgotScreen />} />
        <Route path="/otp" element={<OTPScreen />} />

        {/* Candidate */}
        <Route path="/dashboard" element={<CandidateDashboard />} />

        {/* Exam delivery */}
        <Route path="/preflight" element={<PreflightScreen />} />
        <Route path="/exam" element={<ExamPlayer />} />
        <Route path="/coding" element={<CodingScreen />} />
        <Route path="/proctor" element={<ProctorConsole />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/create" element={<AssessmentCreate />} />
        <Route path="/admin/questions" element={<QuestionBank />} />
        <Route path="/admin/reports" element={<ReportsScreen />} />
        <Route path="/admin/org" element={<OrgPortal />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
