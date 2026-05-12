import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mark } from '../shared.jsx';

const AuthBrand = ({ title, sub, stats }) => (
  <div className="auth__brand">
    <div style={{display:"flex",gap:12,alignItems:"center"}}>
      <Mark />
      <div>
        <strong style={{fontSize:14,fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase"}}>Proctora</strong>
        <div style={{fontSize:10,letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--mcf-neutral-400)",marginTop:2}}>Assessment Platform · McFadyen Digital</div>
      </div>
    </div>
    <div style={{flex:1, display:"flex", flexDirection:"column", justifyContent:"center"}}>
      <div style={{fontFamily:"var(--font-mono)",fontSize:11,letterSpacing:"0.18em",color:"var(--mcf-red)",fontWeight:700,marginBottom:24}}>§ SIGN-IN · SECURE</div>
      <h1>{title || <>Online exams,<br/><em>without</em> the<br/>cheating problem.</>}</h1>
      <p className="auth__brand-sub" style={{marginTop:24}}>
        {sub || "14M proctored sessions, 187 countries, 99.99% uptime. Trusted by certification bodies, universities, and Fortune 100 employers."}
      </p>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:0,borderTop:"1px solid rgba(255,255,255,0.1)",paddingTop:24}}>
      {(stats || [
        {v:"14M",l:"Sessions / yr"},
        {v:"99.99%",l:"Uptime"},
        {v:"SOC 2",l:"Type II"}
      ]).map((s,i) => (
        <div key={i} style={{paddingRight:24,borderRight: i < 2 ? "1px solid rgba(255,255,255,0.1)" : "none", paddingLeft: i > 0 ? 24 : 0}}>
          <div style={{fontSize:24,fontWeight:300,letterSpacing:"-0.02em"}}>{s.v}</div>
          <div style={{fontSize:10,fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--mcf-neutral-400)",marginTop:4}}>{s.l}</div>
        </div>
      ))}
    </div>
  </div>
);

const SocialRow = () => (
  <>
    <div className="auth__divider">or continue with</div>
    <div className="auth__social">
      <button type="button"><span style={{fontWeight:800,color:"#4285F4"}}>G</span> Google</button>
      <button type="button"><span style={{fontWeight:800}}>⊞</span> Microsoft</button>
      <button type="button"><span style={{fontFamily:"var(--font-mono)",fontWeight:700}}>SSO</span> SAML</button>
    </div>
  </>
);

export const LoginScreen = () => {
  const navigate = useNavigate();
  return (
    <div className="auth">
      <AuthBrand />
      <div style={{display:"flex",alignItems:"center"}}>
        <div className="auth__form">
          <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.18em",color:"var(--mcf-red)",fontWeight:700,marginBottom:8}}>§ 01 / AUTHENTICATION</div>
          <h2>Sign in to your workspace</h2>
          <p className="auth__form-sub">Welcome back. Use your work email or single sign-on.</p>
          <div className="field">
            <label htmlFor="email">Work email</label>
            <input id="email" type="email" defaultValue="rohan.chatterjee@acme.com" autoComplete="email" />
          </div>
          <div className="field">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"end"}}>
              <label htmlFor="pw">Password</label>
              <button type="button" onClick={() => navigate('/forgot')} style={{fontSize:11,color:"var(--mcf-red)",fontWeight:700,textDecoration:"none",letterSpacing:"0.06em",textTransform:"uppercase",background:"none",border:"none",cursor:"pointer",padding:0}}>Forgot?</button>
            </div>
            <input id="pw" type="password" defaultValue="••••••••••••" autoComplete="current-password" />
          </div>
          <label style={{display:"flex",gap:10,fontSize:13,color:"var(--mcf-neutral-600)",marginBottom:20,cursor:"pointer",alignItems:"center"}}>
            <input type="checkbox" defaultChecked style={{accentColor:"var(--mcf-red)"}}/>
            Keep me signed in for 30 days
          </label>
          <button className="btn btn--primary btn--lg btn--block" onClick={() => navigate('/dashboard')}>Sign in <span className="arrow">›</span></button>
          <SocialRow />
          <div className="auth__foot">
            New to Proctora? <button type="button" onClick={() => navigate('/signup')} style={{color:"var(--mcf-red)",fontWeight:700,textDecoration:"none",background:"none",border:"none",cursor:"pointer",fontSize:13}}>Create an account</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const SignupScreen = () => {
  const navigate = useNavigate();
  return (
    <div className="auth">
      <AuthBrand
        title={<>Start a <em>30-day</em><br/>pilot today.</>}
        sub="No card required. Up to 250 proctored sessions, all 23 question types, full reporting. Bring your own SSO."
      />
      <div style={{display:"flex",alignItems:"center"}}>
        <div className="auth__form">
          <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.18em",color:"var(--mcf-red)",fontWeight:700,marginBottom:8}}>§ 01 / NEW WORKSPACE</div>
          <h2>Create your account</h2>
          <p className="auth__form-sub">Two minutes. We'll send a verification code to confirm.</p>
          <div className="field__row">
            <div className="field">
              <label>First name</label>
              <input defaultValue="Rohan" />
            </div>
            <div className="field">
              <label>Last name</label>
              <input defaultValue="Chatterjee" />
            </div>
          </div>
          <div className="field">
            <label>Work email</label>
            <input type="email" defaultValue="rohan@acme.com" />
            <span className="field__hint">We'll verify with a 6-digit code.</span>
          </div>
          <div className="field">
            <label>Organization</label>
            <input defaultValue="Acme Certifications" />
          </div>
          <div className="field">
            <label>Use case</label>
            <select defaultValue="cert">
              <option value="cert">Professional certification</option>
              <option value="hire">Technical hiring</option>
              <option value="edu">Higher education</option>
              <option value="train">Corporate training</option>
              <option value="other">Other</option>
            </select>
          </div>
          <label style={{display:"flex",gap:10,fontSize:12,color:"var(--mcf-neutral-600)",marginBottom:20,cursor:"pointer",lineHeight:1.5}}>
            <input type="checkbox" defaultChecked style={{accentColor:"var(--mcf-red)",marginTop:2}}/>
            I agree to the <a href="#" style={{color:"var(--mcf-red)",textDecoration:"none",fontWeight:700}}>Terms</a> and <a href="#" style={{color:"var(--mcf-red)",textDecoration:"none",fontWeight:700}}>DPA</a>.
          </label>
          <button className="btn btn--primary btn--lg btn--block" onClick={() => navigate('/otp')}>Create workspace <span className="arrow">›</span></button>
          <SocialRow />
          <div className="auth__foot">
            Already have an account? <button type="button" onClick={() => navigate('/login')} style={{color:"var(--mcf-red)",fontWeight:700,background:"none",border:"none",cursor:"pointer",fontSize:13}}>Sign in instead</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ForgotScreen = () => {
  const navigate = useNavigate();
  return (
    <div className="auth">
      <AuthBrand
        title={<>Reset your<br/><em>password.</em></>}
        sub="A reset link will arrive in 60 seconds. Check your spam folder if it doesn't appear."
      />
      <div style={{display:"flex",alignItems:"center"}}>
        <div className="auth__form">
          <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.18em",color:"var(--mcf-red)",fontWeight:700,marginBottom:8}}>§ RECOVERY</div>
          <h2>Forgot your password?</h2>
          <p className="auth__form-sub">Enter the email associated with your workspace. We'll send a one-time reset link valid for 30 minutes.</p>
          <div className="field">
            <label>Work email</label>
            <input type="email" defaultValue="rohan@acme.com" />
          </div>
          <button className="btn btn--primary btn--lg btn--block">Send reset link</button>
          <div style={{marginTop:24,padding:16,background:"var(--mcf-neutral-50)",border:"1px solid var(--border)"}}>
            <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700,marginBottom:8,textTransform:"uppercase"}}>Security tip</div>
            <p style={{fontSize:12.5,lineHeight:1.55,color:"var(--mcf-neutral-700)",margin:0}}>
              Proctora will never ask for your password by email or chat. If you receive a suspicious message, forward it to <strong>security@proctora.app</strong>.
            </p>
          </div>
          <div className="auth__foot">
            Remembered it? <button type="button" onClick={() => navigate('/login')} style={{color:"var(--mcf-red)",fontWeight:700,background:"none",border:"none",cursor:"pointer",fontSize:13}}>Back to sign in</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const OTPScreen = () => {
  const [digits, setD] = useState(["4","8","2","","",""]);
  const navigate = useNavigate();
  return (
    <div className="auth">
      <AuthBrand
        title={<>One more<br/><em>step.</em></>}
        sub="We sent a 6-digit code to verify it's really you. Codes expire in 5 minutes."
      />
      <div style={{display:"flex",alignItems:"center"}}>
        <div className="auth__form">
          <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.18em",color:"var(--mcf-red)",fontWeight:700,marginBottom:8}}>§ 02 / VERIFICATION</div>
          <h2>Enter your code</h2>
          <p className="auth__form-sub">Sent to <strong>r***@acme.com</strong> · expires in 4:32</p>
          <div className="otp">
            {digits.map((d, i) => (
              <input key={i} value={d}
                     onChange={(e) => {
                       const next = [...digits];
                       next[i] = e.target.value.slice(-1);
                       setD(next);
                     }}
                     maxLength="1" />
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:12.5,color:"var(--mcf-neutral-600)",marginBottom:20}}>
            <span>Didn't get it? <a href="#" style={{color:"var(--mcf-red)",textDecoration:"none",fontWeight:700}}>Resend code</a></span>
            <span style={{fontFamily:"var(--font-mono)",color:"var(--mcf-neutral-500)"}}>04:32</span>
          </div>
          <button className="btn btn--primary btn--lg btn--block" onClick={() => navigate('/dashboard')}>Verify & continue <span className="arrow">›</span></button>
          <div style={{marginTop:20,fontSize:12,color:"var(--mcf-neutral-500)",lineHeight:1.55}}>
            Having trouble? <a href="#" style={{color:"var(--mcf-red)",textDecoration:"none",fontWeight:700}}>Use a recovery code</a> or <a href="#" style={{color:"var(--mcf-red)",textDecoration:"none",fontWeight:700}}>contact support</a>.
          </div>
        </div>
      </div>
    </div>
  );
};
