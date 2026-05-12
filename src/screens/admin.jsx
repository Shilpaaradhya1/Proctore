import React, { useState } from 'react';
import { AppSide, AppTop, PageHead, KPI, Badge, Tabs, Stepper, LineChart } from '../shared.jsx';

export const AdminDashboard = () => (
  <div className="app">
    <AppSide active="admin-dashboard" role="admin" />
    <div className="app__main">
      <AppTop />
      <div className="app__content">
        <PageHead
          crumbs={["Acme Certifications", <span key="now">Dashboard</span>]}
          title="This week's"
          titleStrong="program health."
          desc="2,840 sessions delivered · 14 flagged for human review · all programs within psychometric tolerance."
          actions={<>
            <button className="btn btn--outline">Export weekly brief</button>
            <button className="btn btn--primary">+ New assessment</button>
          </>}
        />

        <div className="grid grid--4" style={{marginBottom:24}}>
          <KPI label="Sessions · 7d" value='2,<em>840</em>' delta="+12% wow" num="01" />
          <KPI label="Pass rate" value='71<em>%</em>' delta="−3% vs cohort A" deltaDir="down" num="02" />
          <KPI label="Avg. proctor flags" value='0.<em>11</em>' delta="−18%" num="03" />
          <KPI label="Time-to-review" value='&lt; 90<em>s</em>' num="04" accent="red" />
        </div>

        <div className="grid grid--12">
          <div className="gc-8">
            <div className="card" style={{padding:0,marginBottom:16}}>
              <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"end"}}>
                <div>
                  <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700}}>§ 05 · LIVE</span>
                  <h3 style={{fontSize:18,fontWeight:700,margin:"4px 0 0"}}>Sessions in progress</h3>
                  <p style={{fontSize:12.5,color:"var(--mcf-neutral-500)",margin:"4px 0 0"}}>284 active · 4 reviewer queues · 11 regions</p>
                </div>
                <div style={{display:"flex",gap:8,alignItems:"center"}}>
                  <Badge kind="red" pulse>RECORDING · 284</Badge>
                  <button className="btn btn--ghost btn--sm">Reviewer console ›</button>
                </div>
              </div>
              <div style={{padding:"16px 24px"}}>
                <LineChart data={[120,145,160,210,275,310,284,260,290,335,310,284]} fill="var(--mcf-red)" />
                <div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--font-mono)",fontSize:10,color:"var(--mcf-neutral-500)",letterSpacing:"0.08em",marginTop:4}}>
                  <span>−12h</span><span>−10h</span><span>−8h</span><span>−6h</span><span>−4h</span><span>−2h</span><span>NOW</span>
                </div>
              </div>
            </div>

            <div className="card" style={{padding:0}}>
              <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700}}>§ 06 · ASSESSMENTS</span>
                  <h3 style={{fontSize:18,fontWeight:700,margin:"4px 0 0"}}>Active programs</h3>
                </div>
                <div style={{display:"flex",gap:8}}>
                  <button className="btn btn--outline btn--sm">Filter</button>
                  <button className="btn btn--outline btn--sm">Export</button>
                </div>
              </div>
              <table className="tbl">
                <thead>
                  <tr><th>Assessment</th><th>Type</th><th>Live</th><th>Pass %</th><th>Flags</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {[
                    {a:"AWS Solutions Architect · SAA-C03",t:"Certification",l:84,p:71,f:3,s:"Live",sk:"red"},
                    {a:"Senior SDE · Backend",t:"Coding",l:42,p:48,f:1,s:"Live",sk:"red"},
                    {a:"Behavioral · Leadership 2026",t:"Psychometric",l:120,p:88,f:0,s:"Live",sk:"red"},
                    {a:"Q4 Compliance Refresh",t:"MCQ",l:24,p:94,f:0,s:"Closing",sk:"warn"},
                    {a:"Campus Hire · Aptitude",t:"Aptitude",l:14,p:0,f:0,s:"Draft",sk:"ghost"}
                  ].map((r,i) => (
                    <tr key={i}>
                      <td><strong>{r.a}</strong></td>
                      <td><Badge>{r.t}</Badge></td>
                      <td className="mono">{r.l}</td>
                      <td className="mono">{r.p > 0 ? r.p + "%" : "—"}</td>
                      <td>
                        {r.f > 0 ? <Badge kind={r.f > 1 ? "red" : "warn"}>{r.f} review{r.f>1?"s":""}</Badge> : <span style={{color:"var(--mcf-neutral-400)"}}>—</span>}
                      </td>
                      <td><Badge kind={r.sk} pulse={r.sk === "red"}>{r.s}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="gc-4" style={{display:"flex",flexDirection:"column",gap:16}}>
            <div className="card card--dark">
              <div className="card__head">
                <h4 className="card__title">AI · Program insights</h4>
                <span className="card__num" style={{color:"var(--mcf-red)"}}>§ 07</span>
              </div>
              {[
                {p:"Item 14, AWS SAA",t:"P-value drift detected. Difficulty has shifted from 0.62 → 0.41 across last 320 attempts. Recommend retire."},
                {p:"Form B, SDE Backend",t:"Mean time-on-question for Q07 is 4× the form average. Consider rewording the stem."},
                {p:"Behavioral 2026",t:"Cronbach's α = 0.78 — within tolerance. Cohort C trending +0.4σ vs A."}
              ].map((ai,i) => (
                <div key={i} style={{padding:"14px 0",borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none"}}>
                  <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.12em",color:"var(--mcf-red)",textTransform:"uppercase",marginBottom:6}}>{String(i+1).padStart(2,"0")} · {ai.p}</div>
                  <p style={{fontSize:12.5,lineHeight:1.55,color:"var(--mcf-neutral-300)",margin:0}}>{ai.t}</p>
                </div>
              ))}
            </div>

            <div className="card">
              <div className="card__head">
                <h4 className="card__title">Reviewer queue</h4>
                <span className="card__num">§ 08</span>
              </div>
              {[
                {c:"Priya N · SAA",f:"Multiple faces · 03:12",sev:"red"},
                {c:"Marc D · Backend",f:"Tab switch · 28:04",sev:"warn"},
                {c:"Owen R · Behavioral",f:"Gaze off-screen 8s",sev:"warn"},
                {c:"Lia C · Aptitude",f:"Identity mismatch",sev:"red"}
              ].map((q,i) => (
                <div key={i} style={{display:"grid",gridTemplateColumns:"28px 1fr auto",gap:10,alignItems:"center",padding:"10px 0",borderBottom: i<3 ? "1px solid var(--divider)" : "none"}}>
                  <div className="avatar avatar--sm" style={{width:28,height:28,fontSize:11}}>{q.c.split(" ")[0][0]}{q.c.split(" ")[1][0]}</div>
                  <div>
                    <strong style={{fontSize:13,display:"block"}}>{q.c}</strong>
                    <span style={{fontSize:11.5,color:"var(--mcf-neutral-500)"}}>{q.f}</span>
                  </div>
                  <Badge kind={q.sev}>{q.sev === "red" ? "P1" : "P2"}</Badge>
                </div>
              ))}
              <button className="btn btn--ghost btn--sm btn--block" style={{marginTop:12}}>Open reviewer console ›</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const AssessmentCreate = () => {
  const [step, setStep] = useState(2);
  const [types, setTypes] = useState(["mcq","coding"]);
  const toggleType = (t) => setTypes(types.includes(t) ? types.filter(x => x !== t) : [...types, t]);
  return (
    <div className="app">
      <AppSide active="admin-assessments" role="admin" />
      <div className="app__main">
        <AppTop />
        <div className="app__content">
          <PageHead
            crumbs={["Assessments", "New", <span key="now">Configure</span>]}
            title="New assessment ·"
            titleStrong="Senior SDE · Backend"
            desc="Step 3 of 6. Add the sections candidates will see. Drag to reorder. Each section can have its own time, weighting, and proctor strictness."
            actions={<>
              <button className="btn btn--outline">Save draft</button>
              <button className="btn btn--primary">Continue <span className="arrow">›</span></button>
            </>}
          />

          <Stepper
            steps={["Basics","Blueprint","Sections","Settings","Preview","Publish"]}
            current={step}
          />

          <div className="grid grid--12" style={{marginTop:24}}>
            <div className="gc-8">
              <div className="card" style={{padding:0}}>
                <div style={{padding:"16px 20px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <strong style={{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase"}}>Sections · 3</strong>
                  <button className="btn btn--ghost btn--sm">+ Add section</button>
                </div>
                {[
                  {n:"01",t:"Aptitude & numerical reasoning",q:"12 items · 18 min",type:"MCQ",w:"15%"},
                  {n:"02",t:"Data structures · multiple choice",q:"24 items · 35 min",type:"MCQ",w:"30%"},
                  {n:"03",t:"Coding · two problems",q:"2 problems · 65 min",type:"Coding",w:"55%",active:true}
                ].map((s,i) => (
                  <div key={i} style={{padding:"20px",borderBottom: i<2 ? "1px solid var(--divider)" : "none", background: s.active ? "var(--mcf-neutral-50)" : "white",borderLeft: s.active ? "3px solid var(--mcf-red)" : "3px solid transparent"}}>
                    <div style={{display:"grid",gridTemplateColumns:"40px 1fr auto auto",gap:16,alignItems:"center"}}>
                      <div style={{fontFamily:"var(--font-mono)",fontSize:18,fontWeight:300,color:"var(--mcf-red)"}}>{s.n}</div>
                      <div>
                        <strong style={{fontSize:15,display:"block",marginBottom:4}}>{s.t}</strong>
                        <span style={{fontSize:12,color:"var(--mcf-neutral-500)"}}>{s.q}</span>
                      </div>
                      <Badge>{s.type}</Badge>
                      <span className="mono" style={{fontSize:12,color:"var(--mcf-dark)",fontWeight:700}}>{s.w}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card" style={{padding:0,marginTop:16}}>
                <div style={{padding:"16px 20px",borderBottom:"1px solid var(--border)"}}>
                  <strong style={{fontSize:11,letterSpacing:"0.18em",textTransform:"uppercase"}}>Choose item types</strong>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:0}}>
                  {[
                    {id:"mcq",t:"MCQ",d:"Single & multi-select",ic:"◉"},
                    {id:"coding",t:"Coding",d:"Sandboxed runtime · 12 langs",ic:"</>"},
                    {id:"apt",t:"Aptitude",d:"Numeric · logical · verbal",ic:"∑"},
                    {id:"video",t:"Video Interview",d:"Async response · AI scored",ic:"▶"},
                    {id:"psy",t:"Psychometric",d:"OCEAN · Hogan · custom",ic:"◐"},
                    {id:"desc",t:"Descriptive",d:"Essay · rubric scored",ic:"¶"},
                    {id:"sql",t:"SQL Sandbox",d:"Live database · hidden tests",ic:"⊞"},
                    {id:"drag",t:"Drag & Match",d:"Visual interaction items",ic:"⇄"},
                    {id:"spoken",t:"Spoken response",d:"Auto-transcribed · proctored",ic:"♪"}
                  ].map(t => (
                    <button key={t.id}
                            onClick={() => toggleType(t.id)}
                            style={{padding:"18px 16px",borderRight:"1px solid var(--border)",borderBottom:"1px solid var(--border)",textAlign:"left",background: types.includes(t.id) ? "var(--mcf-dark)" : "white",color: types.includes(t.id) ? "white" : "var(--mcf-dark)",display:"flex",flexDirection:"column",gap:6}}>
                      <span style={{fontFamily:"var(--font-mono)",fontSize:18,fontWeight:700}}>{t.ic}</span>
                      <strong style={{fontSize:14}}>{t.t}</strong>
                      <span style={{fontSize:11,color: types.includes(t.id) ? "var(--mcf-neutral-300)" : "var(--mcf-neutral-500)"}}>{t.d}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="gc-4" style={{display:"flex",flexDirection:"column",gap:16}}>
              <div className="card">
                <div className="card__head">
                  <h4 className="card__title">Proctoring strictness</h4>
                  <span className="card__num">§ 10</span>
                </div>
                {[
                  {l:"Identity check",d:"Gov ID + biometric",on:true},
                  {l:"Live face tracking",d:"Continuous gaze + face count",on:true},
                  {l:"Audio anomaly",d:"Voice match + ambient",on:true},
                  {l:"Browser lockdown",d:"Mac/Win/Linux clients",on:false},
                  {l:"Screen share",d:"Full desktop monitoring",on:false}
                ].map((p,i) => (
                  <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom: i<4 ? "1px solid var(--divider)" : "none"}}>
                    <div>
                      <strong style={{fontSize:13,display:"block"}}>{p.l}</strong>
                      <span style={{fontSize:11.5,color:"var(--mcf-neutral-500)"}}>{p.d}</span>
                    </div>
                    <div style={{width:36,height:20,background: p.on ? "var(--mcf-red)" : "var(--mcf-neutral-200)",position:"relative",alignSelf:"center",cursor:"pointer"}}>
                      <span style={{position:"absolute",top:2,left: p.on ? 18 : 2,width:16,height:16,background:"white",transition:"left .15s"}}></span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card">
                <div className="card__head">
                  <h4 className="card__title">Accessibility</h4>
                  <span className="card__num">§ 11</span>
                </div>
                <div className="field" style={{marginBottom:8}}>
                  <label>Time extension</label>
                  <select defaultValue="0">
                    <option value="0">No extension</option>
                    <option value="25">+25% accommodation</option>
                    <option value="50">+50% accommodation</option>
                    <option value="100">2× accommodation</option>
                  </select>
                </div>
                <p style={{fontSize:11.5,color:"var(--mcf-neutral-500)",lineHeight:1.55,margin:0}}>WCAG 2.2 AA on by default · screen-reader compatible · color modes</p>
              </div>

              <div className="card card--dark">
                <div className="card__head">
                  <h4 className="card__title">AI Generation</h4>
                  <span className="card__num" style={{color:"var(--mcf-red)"}}>BETA</span>
                </div>
                <p style={{fontSize:13,lineHeight:1.55,color:"var(--mcf-neutral-300)",margin:"0 0 12px"}}>
                  Auto-generate a balanced item set from a job description, syllabus, or competency map.
                </p>
                <button className="btn btn--primary btn--sm btn--block">Generate items from JD ›</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const QuestionBank = () => {
  const [view, setView] = useState("all");
  return (
    <div className="app">
      <AppSide active="admin-questions" role="admin" />
      <div className="app__main">
        <AppTop />
        <div className="app__content">
          <PageHead
            crumbs={["Bank", <span key="now">All items</span>]}
            title="Question bank"
            titleStrong="· 12,408 items"
            desc="Organize by competency, difficulty, version, and review state. Bulk upload, branching, IRT calibration — all in one place."
            actions={<>
              <button className="btn btn--outline">↑ Bulk upload (.qti / .xlsx)</button>
              <button className="btn btn--primary">+ New item</button>
            </>}
          />

          <Tabs items={[
            {id:"all",label:"All items",count:"12,408"},
            {id:"draft",label:"Draft",count:184},
            {id:"review",label:"In review",count:42},
            {id:"published",label:"Published",count:"11,962"},
            {id:"retired",label:"Retired",count:220}
          ]} active={view} onChange={setView} />

          <div className="grid grid--12">
            <div className="gc-3">
              <div className="card">
                <div className="card__head"><h4 className="card__title">Filters</h4></div>
                {[
                  {l:"Competency",opts:["System Design (1,204)","Algorithms (982)","SQL (340)","Cloud · AWS (520)","Behavioral (210)","Aptitude · Numeric (450)"]},
                  {l:"Difficulty",opts:["P-easy (0.7+)","P-medium (0.4–0.7)","P-hard (<0.4)"]},
                  {l:"Type",opts:["MCQ","Coding","SQL","Drag & Match","Descriptive"]},
                  {l:"Status",opts:["Calibrated","Pilot","Needs psychometric review"]}
                ].map((f,i) => (
                  <div key={i} style={{padding:"12px 0",borderBottom: i<3 ? "1px solid var(--divider)" : "none"}}>
                    <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",textTransform:"uppercase",fontWeight:700,marginBottom:8}}>{f.l}</div>
                    {f.opts.map((o,j) => (
                      <label key={j} style={{display:"flex",gap:8,fontSize:12.5,padding:"4px 0",cursor:"pointer",color:"var(--mcf-neutral-700)"}}>
                        <input type="checkbox" defaultChecked={j === 0 && i === 0} style={{accentColor:"var(--mcf-red)"}} />
                        {o}
                      </label>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="gc-9">
              <div className="card" style={{padding:0}}>
                <div style={{padding:"12px 16px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:12}}>
                  <span style={{color:"var(--mcf-neutral-500)"}}><strong style={{color:"var(--mcf-dark)"}}>1,204</strong> items in <strong style={{color:"var(--mcf-dark)"}}>System Design</strong></span>
                  <div style={{display:"flex",gap:8,alignItems:"center"}}>
                    <span style={{color:"var(--mcf-neutral-500)"}}>Sort:</span>
                    <select style={{padding:"4px 8px",border:"1px solid var(--border)",fontSize:12}}>
                      <option>Most used</option><option>Newest</option><option>P-value</option><option>Discrimination</option>
                    </select>
                  </div>
                </div>
                {[
                  {id:"Q-2840",t:"Design a URL shortener: which storage gives O(1) lookups at 50B keys?",tg:"MCQ · Hard",p:0.34,d:0.51,uses:842,calib:true},
                  {id:"Q-2841",t:"Reduce 99p latency on a hot read path — pick the top three changes.",tg:"Multi-select · Med",p:0.58,d:0.62,uses:704,calib:true},
                  {id:"Q-2842",t:"Implement a thread-safe LRU cache with capacity N.",tg:"Coding · Hard",p:0.41,d:0.71,uses:312,calib:true},
                  {id:"Q-2843",t:"Match the consensus protocol to its CAP-trade-off.",tg:"Drag · Med",p:0.61,d:0.44,uses:198,calib:false},
                  {id:"Q-2844",t:"Sketch a CDN edge-routing strategy for 30 regions.",tg:"Descriptive · Hard",p:0.39,d:0.55,uses:120,calib:false}
                ].map((q,i) => (
                  <div key={i} style={{padding:"16px",borderBottom: i<4 ? "1px solid var(--divider)" : "none",display:"grid",gridTemplateColumns:"auto 1fr auto auto auto",gap:16,alignItems:"center"}}>
                    <input type="checkbox" style={{accentColor:"var(--mcf-red)"}}/>
                    <div>
                      <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:4}}>
                        <span className="mono" style={{fontSize:11,color:"var(--mcf-red)",fontWeight:700}}>{q.id}</span>
                        <Badge>{q.tg}</Badge>
                        {q.calib ? <Badge kind="ok">CALIBRATED</Badge> : <Badge kind="warn">PILOT</Badge>}
                      </div>
                      <strong style={{fontSize:14,display:"block"}}>{q.t}</strong>
                    </div>
                    <div style={{textAlign:"center",minWidth:60}}>
                      <div className="mono" style={{fontSize:13,fontWeight:700}}>{q.p}</div>
                      <div style={{fontSize:9,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--mcf-neutral-500)"}}>P-VAL</div>
                    </div>
                    <div style={{textAlign:"center",minWidth:60}}>
                      <div className="mono" style={{fontSize:13,fontWeight:700}}>{q.d}</div>
                      <div style={{fontSize:9,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--mcf-neutral-500)"}}>DISC</div>
                    </div>
                    <div className="mono" style={{fontSize:11,color:"var(--mcf-neutral-500)"}}>{q.uses}× used</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
