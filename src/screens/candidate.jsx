import React from 'react';
import { AppSide, AppTop, PageHead, KPI, Badge, RadarChart } from '../shared.jsx';

export const CandidateDashboard = () => {
  return (
    <div className="app">
      <AppSide active="candidate-dashboard" role="candidate" />
      <div className="app__main">
        <AppTop />
        <div className="app__content">
          <PageHead
            crumbs={["Home", <span key="now">Dashboard</span>]}
            title="Hello, Rohan."
            titleStrong="Two exams this week."
            desc="Welcome back. Your AWS Solutions Architect retake unlocks tomorrow at 09:00. We've prepped a 30-min warm-up."
            actions={<>
              <button className="btn btn--outline">Practice mode</button>
              <button className="btn btn--primary">Start warm-up <span className="arrow">›</span></button>
            </>}
          />

          <div className="grid grid--4" style={{marginBottom:24}}>
            <KPI label="Skill Index" value='78<em>/100</em>' delta="+6 vs last month" num="01" />
            <KPI label="Exams completed" value='14' delta="+2 this month" num="02" />
            <KPI label="Avg. score" value='82<em>%</em>' delta="+4%" num="03" />
            <KPI label="Certificates" value='07' num="04" accent="dark" />
          </div>

          <div className="grid grid--12">
            {/* Upcoming */}
            <div className="gc-7">
              <div className="card" style={{padding:0}}>
                <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700}}>§ 05 · UPCOMING</span>
                    <h3 style={{fontSize:18,fontWeight:700,margin:"4px 0 0"}}>Next assessments</h3>
                  </div>
                  <a href="#" style={{fontSize:11,color:"var(--mcf-red)",fontWeight:700,textDecoration:"none",letterSpacing:"0.1em",textTransform:"uppercase"}}>View all (3) ›</a>
                </div>
                {[
                  {date:"TOM", day:"WED 14",title:"AWS Solutions Architect Associate",sub:"Certification · 130 min · Proctored",mins:"in 19h 12m",cta:"Pre-flight"},
                  {date:"NOV", day:"FRI 16",title:"Advanced SQL & Data Modeling",sub:"Skill assessment · 75 min · Sandbox",mins:"in 2d 19h",cta:"Schedule"},
                  {date:"NOV", day:"MON 19",title:"Behavioral · Leadership Cohort",sub:"Psychometric · 45 min · Async",mins:"in 5d 19h",cta:"Schedule"}
                ].map((u,i) => (
                  <div key={i} style={{display:"grid",gridTemplateColumns:"60px 1fr auto",gap:16,padding:"18px 24px",borderBottom: i < 2 ? "1px solid var(--divider)" : "none",alignItems:"center"}}>
                    <div style={{textAlign:"center",border:"1px solid var(--mcf-dark)"}}>
                      <div style={{fontSize:9,fontWeight:700,letterSpacing:"0.15em",background:"var(--mcf-dark)",color:"white",padding:"2px 0"}}>{u.date}</div>
                      <div style={{fontFamily:"var(--font-mono)",fontSize:14,fontWeight:700,padding:"6px 0"}}>{u.day.split(" ")[1]}</div>
                    </div>
                    <div>
                      <strong style={{fontSize:15,display:"block",marginBottom:2}}>{u.title}</strong>
                      <span style={{fontSize:12,color:"var(--mcf-neutral-500)"}}>{u.sub}</span>
                      <div style={{marginTop:6,fontFamily:"var(--font-mono)",fontSize:10.5,color:"var(--mcf-red)",fontWeight:700,letterSpacing:"0.1em"}}>{u.mins.toUpperCase()}</div>
                    </div>
                    <button className={`btn ${i === 0 ? "btn--primary" : "btn--ghost"} btn--sm`}>{u.cta} {i === 0 && <span className="arrow">›</span>}</button>
                  </div>
                ))}
              </div>

              {/* Recent */}
              <div className="card" style={{padding:0,marginTop:16}}>
                <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700}}>§ 06 · RECENT RESULTS</span>
                    <h3 style={{fontSize:18,fontWeight:700,margin:"4px 0 0"}}>Last 5 attempts</h3>
                  </div>
                </div>
                <table className="tbl">
                  <thead>
                    <tr><th>Assessment</th><th>Date</th><th>Score</th><th>Verdict</th></tr>
                  </thead>
                  <tbody>
                    {[
                      {a:"AWS SAA · Mock 03", d:"Nov 09", s:74, v:"Pass · Pending review",vk:"warn"},
                      {a:"Advanced SQL · Practice", d:"Nov 06", s:88, v:"Distinction",vk:"ok"},
                      {a:"System Design · L4", d:"Nov 02", s:62, v:"Below threshold",vk:"red"},
                      {a:"Python · Algorithms", d:"Oct 28", s:91, v:"Distinction",vk:"ok"},
                      {a:"Behavioral · Round 1", d:"Oct 24", s:79, v:"Pass",vk:"ok"}
                    ].map((r,i) => (
                      <tr key={i}>
                        <td><strong>{r.a}</strong></td>
                        <td className="mono">{r.d}</td>
                        <td>
                          <div style={{display:"flex",gap:10,alignItems:"center"}}>
                            <div style={{width:60}}>
                              <div className="bar"><div className="bar__fill" style={{width:`${r.s}%`,background:r.s >= 75 ? "var(--mcf-dark)" : "var(--mcf-red)"}}></div></div>
                            </div>
                            <span className="mono" style={{fontWeight:700,minWidth:32}}>{r.s}%</span>
                          </div>
                        </td>
                        <td><Badge kind={r.vk}>{r.v}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right column */}
            <div className="gc-5" style={{display:"flex",flexDirection:"column",gap:16}}>
              {/* Skill radar */}
              <div className="card">
                <div className="card__head">
                  <h4 className="card__title">Skill profile · L4 Backend</h4>
                  <span className="card__num">§ 07</span>
                </div>
                <div style={{display:"flex",justifyContent:"center"}}>
                  <RadarChart skills={[
                    {label:"Algo", value:78},
                    {label:"Sys Des", value:62},
                    {label:"SQL", value:88},
                    {label:"Cloud", value:74},
                    {label:"Comm", value:79},
                    {label:"Lead", value:65}
                  ]} size={260} />
                </div>
                <div style={{marginTop:12,padding:12,background:"var(--mcf-neutral-50)",fontSize:12,lineHeight:1.55}}>
                  <strong style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",textTransform:"uppercase"}}>AI Insight ›</strong>
                  <p style={{margin:"4px 0 0",color:"var(--mcf-neutral-700)"}}>System Design is your weakest pillar (62). Two of the last three rejections cited it. Recommended: 4-hour structured drill before Friday.</p>
                </div>
              </div>

              {/* Recommendations */}
              <div className="card">
                <div className="card__head">
                  <h4 className="card__title">Recommended for you</h4>
                  <span className="card__num">§ 08</span>
                </div>
                {[
                  {n:"System Design · Module 3",t:"Caching · CDN · Hot Paths",d:"~45 min"},
                  {n:"Mock Interview · L4 SDE",t:"3 candidates this week passed L4 after this",d:"60 min"},
                  {n:"Cloud · IAM Deep Dive",t:"Tied to AWS SAA Domain 2",d:"~30 min"}
                ].map((r,i) => (
                  <div key={i} style={{display:"flex",gap:12,padding:"12px 0",borderBottom: i<2 ? "1px solid var(--divider)" : "none"}}>
                    <div style={{width:36,height:36,background:"var(--mcf-red)",color:"white",display:"grid",placeItems:"center",fontFamily:"var(--font-mono)",fontWeight:700,fontSize:13,flexShrink:0}}>{String(i+1).padStart(2,"0")}</div>
                    <div style={{flex:1}}>
                      <strong style={{fontSize:13.5,display:"block"}}>{r.n}</strong>
                      <span style={{fontSize:12,color:"var(--mcf-neutral-500)"}}>{r.t}</span>
                    </div>
                    <span style={{fontFamily:"var(--font-mono)",fontSize:10.5,color:"var(--mcf-neutral-500)",alignSelf:"center",letterSpacing:"0.08em"}}>{r.d}</span>
                  </div>
                ))}
              </div>

              {/* Certificates */}
              <div className="card card--dark">
                <div className="card__head">
                  <h4 className="card__title">Verified credentials</h4>
                  <span className="card__num" style={{color:"var(--mcf-red)"}}>§ 09</span>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginTop:8}}>
                  {[
                    {l:"AWS CLF",y:"'24"},
                    {l:"PgreSQL",y:"'24"},
                    {l:"K8s CKA",y:"'25"},
                    {l:"Python L3",y:"'25"},
                    {l:"GCP ACE",y:"'25"},
                    {l:"+ 2 more",y:""}
                  ].map((c,i) => (
                    <div key={i} style={{padding:"14px 10px",border:"1px solid rgba(255,255,255,0.15)",background:"rgba(255,255,255,0.02)"}}>
                      <div style={{fontSize:13,fontWeight:700,letterSpacing:"0.04em"}}>{c.l}</div>
                      <div style={{fontFamily:"var(--font-mono)",fontSize:10,color:"var(--mcf-neutral-400)",marginTop:4,letterSpacing:"0.1em"}}>VERIFIED {c.y}</div>
                    </div>
                  ))}
                </div>
                <a href="#" style={{display:"inline-block",marginTop:16,fontSize:11,fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--mcf-red)",textDecoration:"none"}}>View public profile ›</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
