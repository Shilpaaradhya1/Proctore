import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';

import { LoginScreen, SignupScreen, ForgotScreen, OTPScreen } from './screens/auth.jsx';
import { CandidateDashboard } from './screens/candidate.jsx';
import { PreflightScreen, ExamPlayer, CodingScreen, ProctorConsole } from './screens/exam.jsx';
import { AdminDashboard, AssessmentCreate, QuestionBank } from './screens/admin.jsx';
import { ReportsScreen, OrgPortal } from './screens/reports.jsx';
import { AppSide, AppTop } from './shared.jsx';

const ComingSoon = ({ role = "candidate" }) => {
  const location = useLocation();
  const name = location.pathname.replace(/\//g, " · ").replace(/^[ ·]+/, "").toUpperCase() || "PAGE";
  const activeMap = {
    "/upcoming": "candidate-upcoming",
    "/results": "candidate-results",
    "/certificates": "candidate-certificates",
    "/skills": "candidate-skills",
    "/practice": "candidate-practice",
    "/recommended": "candidate-recommend",
    "/account": "candidate-settings",
    "/support": "candidate-support",
    "/admin/assessments": "admin-assessments",
    "/admin/candidates": "admin-candidates",
    "/admin/monitoring": "admin-monitoring",
    "/admin/insights": "admin-ai",
    "/admin/roles": "admin-roles",
    "/admin/settings": "admin-settings",
  };
  return (
    <div className="app">
      <AppSide active={activeMap[location.pathname]} role={role} />
      <div className="app__main">
        <AppTop />
        <div className="app__content" style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"60vh",gap:16}}>
          <div style={{fontFamily:"var(--font-mono)",fontSize:11,fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--mcf-red)"}}>§ COMING SOON</div>
          <h1 style={{fontSize:40,fontWeight:300,margin:0,letterSpacing:"-0.02em"}}>{name}</h1>
          <p style={{fontSize:14,color:"var(--mcf-neutral-500)",margin:0}}>This screen is under construction.</p>
        </div>
      </div>
    </div>
  );
};

const AdminComingSoon = () => <ComingSoon role="admin" />;

const NotFound = () => (
  <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"100vh",gap:16,fontFamily:"var(--font-mono)"}}>
    <div style={{fontSize:11,fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--mcf-red)"}}>§ 404 · NOT FOUND</div>
    <h1 style={{fontSize:48,fontWeight:300,margin:0}}>Page not found.</h1>
    <a href="/login" style={{color:"var(--mcf-red)",fontWeight:700,fontSize:13,letterSpacing:"0.1em",textTransform:"uppercase"}}>← Back to login</a>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Auth */}
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/signup" element={<SignupScreen />} />
        <Route path="/forgot" element={<ForgotScreen />} />
        <Route path="/otp" element={<OTPScreen />} />

        {/* Candidate */}
        <Route path="/dashboard" element={<CandidateDashboard />} />
        <Route path="/upcoming" element={<ComingSoon />} />
        <Route path="/results" element={<ComingSoon />} />
        <Route path="/certificates" element={<ComingSoon />} />
        <Route path="/skills" element={<ComingSoon />} />
        <Route path="/practice" element={<ComingSoon />} />
        <Route path="/recommended" element={<ComingSoon />} />
        <Route path="/account" element={<ComingSoon />} />
        <Route path="/support" element={<ComingSoon />} />

        {/* Exam delivery */}
        <Route path="/preflight" element={<PreflightScreen />} />
        <Route path="/exam" element={<ExamPlayer />} />
        <Route path="/coding" element={<CodingScreen />} />
        <Route path="/proctor" element={<ProctorConsole />} />

        {/* Admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/assessments" element={<AdminComingSoon />} />
        <Route path="/admin/candidates" element={<AdminComingSoon />} />
        <Route path="/admin/create" element={<AssessmentCreate />} />
        <Route path="/admin/questions" element={<QuestionBank />} />
        <Route path="/admin/monitoring" element={<ProctorConsole />} />
        <Route path="/admin/reports" element={<ReportsScreen />} />
        <Route path="/admin/insights" element={<AdminComingSoon />} />
        <Route path="/admin/org" element={<OrgPortal />} />
        <Route path="/admin/roles" element={<AdminComingSoon />} />
        <Route path="/admin/settings" element={<AdminComingSoon />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
