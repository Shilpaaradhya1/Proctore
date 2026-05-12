import React, { useState } from 'react';
import { AppSide, AppTop, PageHead, KPI, Badge, Tabs, BarChart, RadarChart } from '../shared.jsx';

export const ReportsScreen = () => {
  const [tab, setTab] = useState("overview");
  return (
    <div className="app">
      <AppSide active="admin-reports" role="admin" />
      <div className="app__main">
        <AppTop />
        <div className="app__content">
          <PageHead
            crumbs={["Reports", "AWS SAA · Q4 cohort", <span key="now">Overview</span>]}
            title="AWS SAA-C03 ·"
            titleStrong="Q4 cohort report."
            desc="2,840 candidates · 71% pass rate · σ 0.92 · published Nov 12. Click any chart to drill into items, candidates, or proctor evidence."
            actions={<>
              <button className="btn btn--outline">↓ Evidence packet (PDF)</button>
              <button className="btn btn--outline">↓ Scores CSV</button>
              <button className="btn btn--primary">Share report ›</button>
            </>}
          />

          <Tabs items={[
            {id:"overview",label:"Overview"},
            {id:"items",label:"Item analysis"},
            {id:"candidates",label:"Candidates",count:2840},
            {id:"psychometric",label:"Psychometric"},
            {id:"ai",label:"AI insights"}
          ]} active={tab} onChange={setTab} />

          <div className="grid grid--4" style={{marginBottom:24}}>
            <KPI label="Sessions delivered" value='2,<em>840</em>' delta="+19%" num="01" />
            <KPI label="Pass rate" value='71<em>%</em>' delta="−3% vs Q3" deltaDir="down" num="02" />
            <KPI label="Mean score" value='738' delta="+12 pts" num="03" />
            <KPI label="Cronbach's α" value='0.<em>84</em>' delta="Within tolerance" num="04" accent="dark" />
          </div>

          <div className="grid grid--12">
            <div className="gc-8">
              <div className="card">
                <div className="card__head">
                  <h4 className="card__title">Score distribution · cohort Q4</h4>
                  <span className="card__num">§ 05</span>
                </div>
                <svg className="chart__svg" viewBox="0 0 600 200" preserveAspectRatio="none" style={{height:200}}>
                  {[
                    [12,40],[28,55],[58,80],[112,110],[180,140],[220,170],
                    [310,140],[420,108],[480,92],[510,75],[440,60],[280,42],[100,28]
                  ].map(([h,x], i) => (
                    <g key={i}>
                      <rect x={x-15} y={200 - (h*0.7) - 20} width="28" height={h*0.7}
                            fill={i === 5 || i === 6 ? "var(--mcf-red)" : "var(--mcf-dark)"} />
                    </g>
                  ))}
                  <line x1="365" y1="20" x2="365" y2="190" stroke="var(--mcf-red)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <text x="370" y="30" fontFamily="var(--font-mono)" fontSize="10" fill="var(--mcf-red)" fontWeight="700" letterSpacing="0.1em">PASS · 700</text>
                </svg>
                <div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.06em",color:"var(--mcf-neutral-500)",marginTop:8}}>
                  <span>200</span><span>400</span><span>600</span><span>700 · pass</span><span>800</span><span>1000</span>
                </div>
              </div>

              <div className="card" style={{marginTop:16}}>
                <div className="card__head">
                  <h4 className="card__title">Domain-level performance heatmap</h4>
                  <span className="card__num">§ 06</span>
                </div>
                <table className="tbl" style={{marginTop:8}}>
                  <thead>
                    <tr>
                      <th>Domain</th><th>Items</th><th>Mean %</th><th>Discrim.</th><th>Below threshold</th><th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {d:"01 · Cloud Fundamentals",i:18,m:84,dc:0.58,b:6,c:"#1a7a3a"},
                      {d:"02 · Architecture Design",i:24,m:72,dc:0.62,b:18,c:"var(--mcf-dark)"},
                      {d:"03 · Security & IAM",i:14,m:68,dc:0.49,b:24,c:"var(--mcf-dark)"},
                      {d:"04 · Cost Optimization",i:12,m:58,dc:0.41,b:42,c:"var(--mcf-red)"},
                      {d:"05 · Operational Excellence",i:10,m:81,dc:0.55,b:8,c:"#1a7a3a"}
                    ].map((r,i) => (
                      <tr key={i}>
                        <td><strong>{r.d}</strong></td>
                        <td className="mono">{r.i}</td>
                        <td>
                          <div style={{display:"flex",gap:8,alignItems:"center"}}>
                            <div style={{width:120}}>
                              <div className="bar"><div className="bar__fill" style={{width:`${r.m}%`,background:r.c}}></div></div>
                            </div>
                            <span className="mono" style={{fontWeight:700}}>{r.m}%</span>
                          </div>
                        </td>
                        <td className="mono">{r.dc}</td>
                        <td className="mono">{r.b}%</td>
                        <td><Badge kind={r.c === "var(--mcf-red)" ? "red" : "ghost"}>{r.c === "var(--mcf-red)" ? "REVIEW" : "OK"}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="gc-4" style={{display:"flex",flexDirection:"column",gap:16}}>
              <div className="card card--dark">
                <div className="card__head">
                  <h4 className="card__title">AI · auto-narrative</h4>
                  <span className="card__num" style={{color:"var(--mcf-red)"}}>BETA</span>
                </div>
                <p style={{fontSize:13,lineHeight:1.65,color:"var(--mcf-neutral-200)",margin:0}}>
                  The Q4 cohort underperformed Q3 by 3.1 points in mean, driven almost entirely by Domain 04 (Cost Optimization, −12pts). Five items in that domain have p-values below 0.40 and discrimination below 0.30 — strong candidates for retirement.
                  <br /><br />
                  Pass-rate variance by region remains within ±2%, suggesting no delivery-side bias. Time-to-completion shifted +6 minutes — investigate item 24 (mean 4.2× form average).
                </p>
                <button className="btn btn--primary btn--sm btn--block" style={{marginTop:16}}>Generate full narrative ›</button>
              </div>

              <div className="card">
                <div className="card__head">
                  <h4 className="card__title">Skill profile · top 10%</h4>
                  <span className="card__num">§ 07</span>
                </div>
                <div style={{display:"flex",justifyContent:"center"}}>
                  <RadarChart skills={[
                    {label:"Cloud",value:91},
                    {label:"Arch",value:84},
                    {label:"Sec",value:78},
                    {label:"Cost",value:72},
                    {label:"Ops",value:88}
                  ]} size={220} />
                </div>
              </div>

              <div className="card">
                <div className="card__head">
                  <h4 className="card__title">Export & share</h4>
                </div>
                <div style={{display:"grid",gap:8}}>
                  {[
                    "Cohort report · PDF (84pp)",
                    "Item-level CSV · 78 items",
                    "Candidate-evidence ZIP",
                    "PowerBI · live link",
                    "Webhook to ATS · Greenhouse"
                  ].map((x,i) => (
                    <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:12.5,padding:"8px 0",borderBottom: i<4 ? "1px solid var(--divider)" : "none"}}>
                      <span>{x}</span>
                      <a href="#" style={{color:"var(--mcf-red)",textDecoration:"none",fontWeight:700,fontSize:11,letterSpacing:"0.08em",textTransform:"uppercase"}}>↓ Get</a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const OrgPortal = () => (
  <div className="app">
    <AppSide active="admin-org" role="admin" />
    <div className="app__main">
      <AppTop />
      <div className="app__content">
        <PageHead
          crumbs={["Organization", <span key="now">Acme Certifications</span>]}
          title="Acme Certifications"
          desc="Team, plan, usage, and billing. SOC 2 evidence is generated nightly and stored under your data-residency region."
          actions={<>
            <button className="btn btn--outline">Audit log</button>
            <button className="btn btn--primary">+ Invite team</button>
          </>}
        />

        <div className="grid grid--4" style={{marginBottom:24}}>
          <KPI label="Plan" value="Enterprise" num="01" />
          <KPI label="Seats used" value='34<em>/40</em>' delta="+4 this month" num="02" />
          <KPI label="Sessions · this cycle" value='12,<em>840</em>' delta="64% of allowance" num="03" />
          <KPI label="Renews" value='Mar <em>2026</em>' num="04" accent="dark" />
        </div>

        <div className="grid grid--12">
          <div className="gc-8">
            <div className="card" style={{padding:0}}>
              <div style={{padding:"20px 24px",borderBottom:"1px solid var(--border)",display:"flex",justifyContent:"space-between",alignItems:"end"}}>
                <div>
                  <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700}}>§ 05 · TEAM · 34</span>
                  <h3 style={{fontSize:18,fontWeight:700,margin:"4px 0 0"}}>Members</h3>
                </div>
                <div style={{display:"flex",gap:8}}>
                  <button className="btn btn--outline btn--sm">SSO · Okta</button>
                  <button className="btn btn--outline btn--sm">SCIM · 32 synced</button>
                </div>
              </div>
              <table className="tbl">
                <thead>
                  <tr><th>Member</th><th>Role</th><th>Last active</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {[
                    {n:"Amara Singh",e:"amara@acme.com",r:"Program Lead",l:"Just now",s:"Active",sk:"ok",a:"AS"},
                    {n:"Dieter Vogel",e:"dieter@acme.com",r:"Psychometrician",l:"12 min ago",s:"Active",sk:"ok",a:"DV"},
                    {n:"Olu Adeyemi",e:"olu@acme.com",r:"Reviewer · L2",l:"2h ago",s:"Active",sk:"ok",a:"OA"},
                    {n:"Mei Chen",e:"mei@acme.com",r:"Author",l:"Yesterday",s:"Active",sk:"ok",a:"MC"},
                    {n:"Henrik Bauer",e:"henrik@acme.com",r:"Viewer · Read-only",l:"Pending",s:"Invited",sk:"warn",a:"HB"},
                    {n:"Pratik Joshi",e:"pratik@acme.com",r:"Reviewer · L1",l:"3 days ago",s:"Active",sk:"ok",a:"PJ"}
                  ].map((r,i) => (
                    <tr key={i}>
                      <td>
                        <div style={{display:"flex",gap:10,alignItems:"center"}}>
                          <div className="avatar avatar--sm" style={{background:i % 3 === 0 ? "var(--mcf-red)" : i % 3 === 1 ? "var(--mcf-dark)" : "var(--mcf-neutral-300)",color: i % 3 === 2 ? "var(--mcf-dark)" : "white"}}>{r.a}</div>
                          <div>
                            <strong style={{display:"block"}}>{r.n}</strong>
                            <span style={{fontSize:11.5,color:"var(--mcf-neutral-500)"}}>{r.e}</span>
                          </div>
                        </div>
                      </td>
                      <td><Badge>{r.r}</Badge></td>
                      <td className="mono">{r.l}</td>
                      <td><Badge kind={r.sk}>{r.s}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card" style={{marginTop:16}}>
              <div className="card__head">
                <h4 className="card__title">Sessions · last 6 months</h4>
                <span className="card__num">§ 06</span>
              </div>
              <BarChart data={[1840,2120,2240,2680,2940,2840]} labels={["JUN","JUL","AUG","SEP","OCT","NOV"]} />
            </div>
          </div>

          <div className="gc-4" style={{display:"flex",flexDirection:"column",gap:16}}>
            <div className="card card--dark">
              <div className="card__head">
                <h4 className="card__title">Enterprise plan</h4>
                <span className="card__num" style={{color:"var(--mcf-red)"}}>§ 07</span>
              </div>
              <div style={{fontSize:42,fontWeight:300,letterSpacing:"-0.02em",lineHeight:1}}>
                $<em style={{fontStyle:"normal",color:"var(--mcf-red)"}}>4,800</em>
                <span style={{fontSize:13,color:"var(--mcf-neutral-400)",marginLeft:4,fontWeight:500}}>/ mo, billed annually</span>
              </div>
              <div style={{marginTop:16,paddingTop:16,borderTop:"1px solid rgba(255,255,255,0.1)",display:"grid",gap:8,fontSize:13}}>
                {[
                  ["Sessions / month","20,000"],
                  ["Seats","40"],
                  ["Data residency","EU-Frankfurt"],
                  ["SLA","99.99%"],
                  ["Support","Named CSM · 4h response"]
                ].map(([k,v]) => (
                  <div key={k} style={{display:"flex",justifyContent:"space-between"}}>
                    <span style={{color:"var(--mcf-neutral-400)"}}>{k}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
              <button className="btn btn--outline btn--sm btn--block" style={{marginTop:16,borderColor:"rgba(255,255,255,0.3)",color:"white"}}>Manage plan ›</button>
            </div>

            <div className="card">
              <div className="card__head">
                <h4 className="card__title">Role matrix</h4>
                <span className="card__num">§ 08</span>
              </div>
              <table style={{width:"100%",fontSize:12}}>
                <thead>
                  <tr style={{borderBottom:"1px solid var(--border)"}}>
                    <th style={{textAlign:"left",padding:"6px 0",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--mcf-neutral-500)",fontWeight:700}}>Capability</th>
                    <th style={{padding:"6px 0",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--mcf-neutral-500)",fontWeight:700,width:40,textAlign:"center"}}>Adm</th>
                    <th style={{padding:"6px 0",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--mcf-neutral-500)",fontWeight:700,width:40,textAlign:"center"}}>Aut</th>
                    <th style={{padding:"6px 0",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--mcf-neutral-500)",fontWeight:700,width:40,textAlign:"center"}}>Rev</th>
                    <th style={{padding:"6px 0",fontSize:10,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--mcf-neutral-500)",fontWeight:700,width:40,textAlign:"center"}}>Vie</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Publish exam",1,0,0,0],
                    ["Edit items",1,1,0,0],
                    ["Score essays",1,0,1,0],
                    ["View results",1,1,1,1],
                    ["Billing",1,0,0,0]
                  ].map(([cap,a,au,re,vi]) => (
                    <tr key={cap} style={{borderBottom:"1px solid var(--divider)"}}>
                      <td style={{padding:"8px 0"}}>{cap}</td>
                      {[a,au,re,vi].map((x,i) => (
                        <td key={i} style={{textAlign:"center",padding:"8px 0",fontFamily:"var(--font-mono)",color: x ? "var(--mcf-red)" : "var(--mcf-neutral-300)",fontWeight:700}}>{x ? "●" : "—"}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
