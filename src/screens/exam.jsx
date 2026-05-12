import React, { useState } from 'react';
import { Mark, Badge } from '../shared.jsx';

export const PreflightScreen = () => (
  <div style={{padding:48,background:"var(--mcf-neutral-50)",minHeight:"100vh"}}>
    <div style={{maxWidth:960,margin:"0 auto"}}>
      <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:32}}>
        <Mark />
        <div>
          <strong style={{fontSize:13,fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase",display:"block"}}>Proctora</strong>
          <small style={{fontSize:10,letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--mcf-neutral-500)"}}>Pre-flight · AWS SAA-C03</small>
        </div>
      </div>
      <div style={{fontFamily:"var(--font-mono)",fontSize:11,letterSpacing:"0.18em",color:"var(--mcf-red)",fontWeight:700,marginBottom:8}}>§ STEP 03 / 05 · IDENTITY & ENVIRONMENT</div>
      <h1 style={{fontSize:48,fontWeight:300,letterSpacing:"-0.02em",margin:"0 0 16px",lineHeight:1.05}}>Let's get you <strong style={{fontWeight:700}}>cleared for take-off</strong>.</h1>
      <p style={{fontSize:16,lineHeight:1.6,color:"var(--mcf-neutral-600)",maxWidth:680,marginBottom:32}}>
        Five quick checks. None take more than 30 seconds. Once cleared, your exam timer starts and proctoring begins.
      </p>

      <div className="grid grid--3" style={{marginBottom:24}}>
        {[
          {n:"01",t:"Government ID",s:"Verified · DL ****8421",ok:true},
          {n:"02",t:"Face match",s:"Biometric 98.4% match",ok:true},
          {n:"03",t:"Webcam & mic",s:"Capture clean · −38 dB ambient",ok:true}
        ].map((c,i) => (
          <div key={i} className="card">
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
              <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700}}>{c.n}</span>
              <Badge kind="ok">CLEARED</Badge>
            </div>
            <strong style={{fontSize:16,display:"block",marginBottom:6}}>{c.t}</strong>
            <span style={{fontSize:12.5,color:"var(--mcf-neutral-600)"}}>{c.s}</span>
          </div>
        ))}
      </div>

      <div className="grid grid--2" style={{marginBottom:24}}>
        <div className="card" style={{borderColor:"var(--mcf-red)"}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
            <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700}}>04</span>
            <Badge kind="warn" pulse>IN PROGRESS</Badge>
          </div>
          <strong style={{fontSize:16,display:"block",marginBottom:6}}>Environment scan</strong>
          <p style={{fontSize:13,color:"var(--mcf-neutral-600)",margin:"0 0 16px",lineHeight:1.5}}>Pan your webcam slowly across your desk, then 180° around the room. We're looking for prohibited materials (phones, notes, second screens).</p>
          <div className="proctor-cam" style={{aspectRatio:"16/8"}}>
            <span className="live"><span></span> SCANNING</span>
            <div className="frame" style={{left:"20%",right:"20%",top:"15%",bottom:"15%"}}></div>
            <div className="crosshair-x"></div>
            <div className="crosshair-y"></div>
          </div>
        </div>
        <div className="card">
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
            <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-neutral-400)",fontWeight:700}}>05</span>
            <Badge>PENDING</Badge>
          </div>
          <strong style={{fontSize:16,display:"block",marginBottom:6}}>Network & browser</strong>
          <div style={{display:"grid",gap:8,marginTop:16}}>
            {[
              {l:"Connection",v:"118 ms · stable",ok:true},
              {l:"Browser",v:"Chrome 131 · supported",ok:true},
              {l:"Lockdown client",v:"Not required for this exam",ok:true},
              {l:"Other tabs",v:"3 open — will close on start",ok:false},
            ].map((r,i) => (
              <div key={i} style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--font-mono)",fontSize:11,letterSpacing:"0.06em",padding:"6px 0",borderBottom: i<3 ? "1px solid var(--divider)" : "none"}}>
                <span style={{color:"var(--mcf-neutral-500)",textTransform:"uppercase"}}>{r.l}</span>
                <strong style={{color: r.ok ? "#1a7a3a" : "var(--mcf-red)"}}>{r.v.toUpperCase()}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{display:"flex",gap:12,justifyContent:"end"}}>
        <button className="btn btn--ghost btn--lg">Run checks again</button>
        <button className="btn btn--primary btn--lg">Start exam · 130 min <span className="arrow">›</span></button>
      </div>
    </div>
  </div>
);

export const ExamPlayer = () => {
  const [sel, setSel] = useState("B");
  const [flag, setFlag] = useState(false);
  return (
    <div className="player">
      <header className="player__top">
        <div className="player__brand">
          <Mark />
          <div>
            <strong>AWS Solutions Architect</strong>
            <small>SAA-C03 · Session 4F9A · CANDIDATE R.CHATTERJEE</small>
          </div>
        </div>
        <div className="player__title">
          <strong>Section 2 of 4 — Architecture Design</strong>
          <small>Q14 / 38 · Marks 1 · No negative</small>
        </div>
        <div className="player__top-right">
          <Badge kind="red" pulse>RECORDING</Badge>
          <span style={{fontFamily:"var(--font-mono)",fontSize:11,color:"var(--mcf-neutral-300)",letterSpacing:"0.06em"}}>Saved 2s ago</span>
          <div className="player__timer"><span className="ic"></span>00:42:18</div>
        </div>
      </header>

      <div className="player__body">
        <aside className="player__nav">
          <h5>Section 2 · 24 questions</h5>
          <div className="qgrid">
            {Array.from({length:24},(_,i) => {
              const n = i + 1;
              const answered = [1,2,3,4,5,6,7,8,9,10,11,12,13].includes(n);
              const current = n === 14;
              const flagged = [7,11,18].includes(n);
              return (
                <button key={n} className={`${answered?"answered":""} ${current?"current":""} ${flagged?"flagged":""}`}>
                  {n}
                </button>
              );
            })}
          </div>
          <div className="player__nav-legend">
            <span className="l-current">Current</span>
            <span className="l-answered">Answered (13)</span>
            <span className="l-unanswered">Unanswered (11)</span>
            <span style={{display:"flex",gap:8,alignItems:"center"}}>
              <span style={{position:"relative",width:12,height:12,border:"1px solid var(--border)"}}>
                <span style={{position:"absolute",top:0,right:0,width:0,height:0,borderTop:"6px solid var(--mcf-red)",borderLeft:"6px solid transparent"}}></span>
              </span>
              Flagged (3)
            </span>
          </div>

          <div style={{marginTop:24,paddingTop:16,borderTop:"1px solid var(--border)"}}>
            <h5>All sections</h5>
            {[
              {n:"01",t:"Cloud fundamentals",d:"38/38 · 18 min"},
              {n:"02",t:"Architecture Design",d:"13/24 · active",act:true},
              {n:"03",t:"Security & IAM",d:"locked",lock:true},
              {n:"04",t:"Cost Optimization",d:"locked",lock:true}
            ].map((s,i) => (
              <div key={i} style={{display:"grid",gridTemplateColumns:"20px 1fr",gap:8,padding:"8px 0",borderBottom: i<3 ? "1px solid var(--divider)" : "none",opacity: s.lock ? 0.5 : 1}}>
                <span className="mono" style={{fontSize:10,color:s.act ? "var(--mcf-red)" : "var(--mcf-neutral-500)",fontWeight:700}}>{s.n}</span>
                <div>
                  <strong style={{fontSize:12,display:"block"}}>{s.t}</strong>
                  <span style={{fontSize:10.5,fontFamily:"var(--font-mono)",color:"var(--mcf-neutral-500)",letterSpacing:"0.05em"}}>{s.d.toUpperCase()}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <main className="player__main">
          <div className="player__qhead">
            <div>
              <h3>Question 14 of 24</h3>
              <h2>Designing for predictable variable load</h2>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button className={`btn btn--sm ${flag ? "btn--primary" : "btn--outline"}`} onClick={() => setFlag(!flag)}>
                {flag ? "✕ Unflag" : "⚑ Flag for review"}
              </button>
              <button className="btn btn--outline btn--sm">∑ Calculator</button>
            </div>
          </div>
          <div className="player__qbody">
            A company runs a workload that experiences variable traffic with predictable peaks at 9 a.m. and 1 p.m. each weekday. The team has 18 months of representative traffic data. The application uses stateless containers behind an ALB.
            <br /><br />
            Which scaling configuration minimizes cost while preserving response time at the documented peaks?
          </div>
          <div className="player__opts">
            {[
              {k:"A",t:"On-demand instances behind an Application Load Balancer with target tracking on CPU."},
              {k:"B",t:"Scheduled scaling policies combined with target tracking for unanticipated bursts."},
              {k:"C",t:"Spot instance fleet with weighted capacity across three instance families."},
              {k:"D",t:"Reserved instances purchased at 100% of peak capacity for the year."}
            ].map(o => (
              <div key={o.k}
                   className={`player__opt ${sel === o.k ? "is-selected" : ""}`}
                   onClick={() => setSel(o.k)}>
                <div className="player__opt-key">{o.k}</div>
                <div style={{fontSize:14.5,lineHeight:1.55}}>{o.t}</div>
              </div>
            ))}
          </div>
        </main>

        <aside className="player__side">
          <div>
            <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700,textTransform:"uppercase",marginBottom:8}}>LIVE PROCTOR</div>
            <div className="proctor-cam">
              <span className="live"><span></span>LIVE</span>
              <div className="face"></div>
              <div className="frame"></div>
            </div>
          </div>
          <div>
            <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-neutral-500)",fontWeight:700,textTransform:"uppercase",marginBottom:8}}>Session signals</div>
            <div className="proctor-list">
              <div className="row ok"><span>Identity</span><strong>VERIFIED</strong></div>
              <div className="row ok"><span>Gaze</span><strong>ON-SCREEN</strong></div>
              <div className="row"><span>Faces</span><strong>1 / 1</strong></div>
              <div className="row"><span>Audio</span><strong>−42 dB</strong></div>
              <div className="row"><span>Network</span><strong>118 ms</strong></div>
              <div className="row"><span>Tab focus</span><strong>OK</strong></div>
            </div>
          </div>
          <div>
            <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-neutral-500)",fontWeight:700,textTransform:"uppercase",marginBottom:8}}>Section progress</div>
            <div className="bar bar--lg"><div className="bar__fill" style={{width:"54%"}}></div></div>
            <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.06em",color:"var(--mcf-neutral-500)"}}>
              <span>13 ANSWERED</span><span>24 TOTAL</span>
            </div>
          </div>
        </aside>
      </div>

      <footer className="player__foot">
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <button className="btn btn--ghost btn--sm">‹ Previous</button>
          <button className="btn btn--outline btn--sm">Clear response</button>
        </div>
        <div className="player__foot-meta">
          <strong>13/24</strong> answered · <strong>3</strong> flagged · auto-save every <strong>5s</strong>
        </div>
        <div style={{display:"flex",gap:12,alignItems:"center"}}>
          <button className="btn btn--outline btn--sm">Save & exit</button>
          <button className="btn btn--primary btn--sm">Save & next ›</button>
        </div>
      </footer>
    </div>
  );
};

export const CodingScreen = () => {
  const [lang, setLang] = useState("python");
  return (
    <div className="code-screen">
      <aside className="code-prompt">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            <Mark />
            <strong style={{fontSize:11,letterSpacing:"0.1em",textTransform:"uppercase"}}>Proctora · Coding</strong>
          </div>
          <div className="player__timer" style={{fontSize:14}}><span className="ic"></span>00:38:12</div>
        </div>
        <h3>Problem 2 of 2 · 35 pts · Hard</h3>
        <h2>LRU Cache with TTL</h2>
        <p className="desc">
          Design and implement an LRU cache that also expires entries after a per-key TTL. The cache exposes <code style={{fontFamily:"var(--font-mono)",background:"var(--mcf-neutral-800)",padding:"1px 4px"}}>get(key)</code>, <code style={{fontFamily:"var(--font-mono)",background:"var(--mcf-neutral-800)",padding:"1px 4px"}}>set(key, val, ttl)</code> and <code style={{fontFamily:"var(--font-mono)",background:"var(--mcf-neutral-800)",padding:"1px 4px"}}>size()</code>. Both reads and writes must be O(1) amortized.
        </p>
        <h4>Example</h4>
        <pre>{`set("a", 1, ttl=1000)
get("a")         // 1
sleep(1100ms)
get("a")         // null (expired)
size()           // 0`}</pre>
        <h4>Constraints</h4>
        <ul className="constraints">
          <li>1 ≤ capacity ≤ 10⁵</li>
          <li>ttl is given in milliseconds, 1 ≤ ttl ≤ 10⁶</li>
          <li>Both get/set must be O(1) amortized</li>
          <li>Thread-safety is NOT required</li>
          <li>Public test suite: 6 cases · Hidden: 14 cases</li>
        </ul>
        <h4>Scoring</h4>
        <div style={{display:"grid",gap:8}}>
          <div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--font-mono)",fontSize:11.5}}>
            <span style={{color:"var(--mcf-neutral-400)"}}>Correctness</span>
            <strong>22 PTS</strong>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--font-mono)",fontSize:11.5}}>
            <span style={{color:"var(--mcf-neutral-400)"}}>Complexity</span>
            <strong>8 PTS</strong>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontFamily:"var(--font-mono)",fontSize:11.5}}>
            <span style={{color:"var(--mcf-neutral-400)"}}>Style · Lint</span>
            <strong>5 PTS</strong>
          </div>
        </div>
      </aside>

      <div className="code-editor">
        <div className="code-editor__top">
          <div className="code-editor__lang">
            {["python","javascript","java","go","cpp","rust"].map(l => (
              <button key={l} className={lang === l ? "is-active" : ""} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="code-editor__actions">
            <Badge kind="red" pulse>REC</Badge>
            <button className="btn btn--outline btn--sm" style={{borderColor:"var(--mcf-neutral-700)",color:"white"}}>▷ Run sample</button>
            <button className="btn btn--primary btn--sm">Submit ›</button>
          </div>
        </div>
        <div className="code-editor__body">
          <div className="code-gutter">{Array.from({length:24},(_,i) => <div key={i}>{i+1}</div>)}</div>
          <pre className="code-area" dangerouslySetInnerHTML={{__html:
`<span class="c"># LRU cache with per-key TTL — O(1) amortized</span>
<span class="k">from</span> collections <span class="k">import</span> OrderedDict
<span class="k">import</span> time

<span class="k">class</span> <span class="fn">LRUCacheTTL</span>:
    <span class="k">def</span> <span class="fn">__init__</span>(self, capacity: <span class="fn">int</span>):
        self.cap <span class="k">=</span> capacity
        self.store <span class="k">=</span> OrderedDict()

    <span class="k">def</span> <span class="fn">_now</span>(self) <span class="k">-&gt;</span> <span class="fn">float</span>:
        <span class="k">return</span> time.monotonic() <span class="k">*</span> <span class="n">1000</span>

    <span class="k">def</span> <span class="fn">get</span>(self, key):
        <span class="k">if</span> key <span class="k">not in</span> self.store: <span class="k">return</span> <span class="k">None</span>
        val, expires <span class="k">=</span> self.store[key]
        <span class="k">if</span> self._now() <span class="k">&gt;</span> expires:
            self.store.pop(key); <span class="k">return</span> <span class="k">None</span>
        self.store.move_to_end(key)
        <span class="k">return</span> val

    <span class="k">def</span> <span class="fn">set</span>(self, key, val, ttl):
        self.store[key] <span class="k">=</span> (val, self._now() <span class="k">+</span> ttl)
        self.store.move_to_end(key)
        <span class="k">if</span> <span class="fn">len</span>(self.store) <span class="k">&gt;</span> self.cap:
            self.store.popitem(last<span class="k">=</span><span class="k">False</span>)`
          }} />
        </div>
        <div className="code-tests">
          <div className="code-tests__head">
            <strong>Test cases · 4 / 6 passed · sample run</strong>
            <span style={{fontFamily:"var(--font-mono)",fontSize:10.5,color:"var(--mcf-neutral-400)",letterSpacing:"0.08em"}}>00:00.84s · MEM 12 MB</span>
          </div>
          {[
            {n:"basic_get_set", r:"pass",t:"0.012s"},
            {n:"capacity_evict_lru", r:"pass",t:"0.024s"},
            {n:"ttl_expiry_simple", r:"pass",t:"1.108s"},
            {n:"ttl_expiry_burst_1k", r:"fail",t:"0.502s"},
            {n:"update_existing_key", r:"pass",t:"0.018s"},
            {n:"capacity_one", r:"fail",t:"0.014s"}
          ].map((t,i) => (
            <div key={i} className={`code-test ${t.r}`}>
              <div className="code-test__status">{t.r === "pass" ? "✓" : t.r === "fail" ? "✕" : "·"}</div>
              <div className="code-test__name">test_{t.n}</div>
              <div className="code-test__time">{t.t}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ProctorConsole = () => (
  <div className="app">
    <div style={{background:"var(--mcf-dark)",color:"white",borderRight:"3px solid var(--mcf-red)",width:240,flexShrink:0,display:"flex",flexDirection:"column"}}>
      <div style={{padding:"16px",borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",gap:10,alignItems:"center"}}>
        <Mark />
        <div>
          <strong style={{fontSize:12,fontWeight:800,letterSpacing:"0.06em",textTransform:"uppercase",display:"block"}}>Proctora</strong>
          <small style={{fontSize:9,letterSpacing:"0.22em",textTransform:"uppercase",color:"var(--mcf-neutral-400)"}}>Reviewer Console</small>
        </div>
      </div>
      <div style={{padding:"14px 16px",borderBottom:"1px solid rgba(255,255,255,0.08)"}}>
        <div style={{fontSize:10,fontWeight:700,letterSpacing:"0.18em",textTransform:"uppercase",color:"var(--mcf-neutral-400)",marginBottom:8}}>Queue · 42 sessions</div>
        <div style={{display:"flex",gap:6,marginBottom:12}}>
          <button className="btn btn--sm" style={{background:"var(--mcf-red)",color:"white",padding:"4px 10px",fontSize:10}}>P1 · 7</button>
          <button className="btn btn--sm" style={{background:"rgba(255,255,255,0.08)",color:"white",padding:"4px 10px",fontSize:10}}>P2 · 14</button>
          <button className="btn btn--sm" style={{background:"rgba(255,255,255,0.08)",color:"white",padding:"4px 10px",fontSize:10}}>P3 · 21</button>
        </div>
        {[
          {n:"Priya N",f:"3 faces detected · 03:12",s:"P1",a:true},
          {n:"Marc D",f:"Tab switch 4× · 28:04",s:"P1"},
          {n:"Lia C",f:"Identity drift 0.32",s:"P1"},
          {n:"Sven O",f:"Voice mismatch · 12:40",s:"P1"},
          {n:"Owen R",f:"Gaze off-screen 8s",s:"P2"},
          {n:"Aiko K",f:"Audio anomaly −12 dB",s:"P2"},
          {n:"Felix H",f:"Mobile detected (frame 124)",s:"P2"}
        ].map((q,i) => (
          <div key={i} style={{display:"grid",gridTemplateColumns:"24px 1fr auto",gap:8,padding:"10px 0",borderBottom: i<6 ? "1px solid rgba(255,255,255,0.06)" : "none",background: q.a ? "rgba(224,0,0,0.12)" : "transparent",marginInline: q.a ? -16 : 0,paddingLeft: q.a ? 16 : 0,paddingRight: q.a ? 16 : 0}}>
            <div className="avatar avatar--sm" style={{width:24,height:24,fontSize:10,background:q.s === "P1" ? "var(--mcf-red)" : "rgba(255,255,255,0.15)"}}>{q.n.split(" ").map(p => p[0]).join("")}</div>
            <div>
              <strong style={{fontSize:12.5,display:"block"}}>{q.n}</strong>
              <span style={{fontSize:11,color:"var(--mcf-neutral-400)",fontFamily:"var(--font-mono)",letterSpacing:"0.04em"}}>{q.f}</span>
            </div>
            <Badge kind={q.s === "P1" ? "red" : "ghost"}>{q.s}</Badge>
          </div>
        ))}
      </div>
    </div>

    <div className="app__main">
      <div style={{background:"var(--mcf-neutral-900)",color:"white",padding:"12px 24px",display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid var(--mcf-neutral-700)"}}>
        <div>
          <span style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700}}>§ P1 · LIVE · 03:12 ELAPSED</span>
          <h2 style={{fontSize:18,fontWeight:700,margin:"4px 0 0"}}>Priya Nandakumar · AWS SAA-C03</h2>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="btn btn--outline btn--sm" style={{borderColor:"rgba(255,255,255,0.3)",color:"white"}}>✕ Dismiss flag</button>
          <button className="btn btn--outline btn--sm" style={{borderColor:"rgba(255,255,255,0.3)",color:"white"}}>↗ Pause exam</button>
          <button className="btn btn--primary btn--sm">⊘ Terminate session</button>
        </div>
      </div>

      <div style={{padding:24,background:"var(--mcf-neutral-900)",color:"white",flex:1}}>
        <div className="grid grid--12" style={{gap:16}}>
          <div className="gc-8">
            <div className="proctor-cam" style={{aspectRatio:"16/9"}}>
              <span className="live"><span></span>LIVE · 03:12</span>
              <div className="face"></div>
              <div className="frame" style={{left:"35%",right:"35%",top:"20%",bottom:"40%"}}>
                <div style={{position:"absolute",top:-18,left:-1,fontSize:8,color:"var(--mcf-red)",fontFamily:"var(--font-mono)",letterSpacing:"0.1em",background:"black",padding:"1px 4px"}}>FACE 01 · 0.98</div>
              </div>
              <div style={{position:"absolute",right:"15%",top:"30%",width:"15%",aspectRatio:1,border:"1px solid var(--mcf-red)"}}>
                <div style={{position:"absolute",top:-18,left:-1,fontSize:8,color:"var(--mcf-red)",fontFamily:"var(--font-mono)",letterSpacing:"0.1em",background:"black",padding:"1px 4px"}}>FACE 02 · 0.71</div>
              </div>
              <div className="crosshair-x"></div>
              <div className="crosshair-y"></div>
            </div>

            <div style={{marginTop:16,background:"black",border:"1px solid var(--mcf-neutral-700)"}}>
              <div style={{display:"flex",justifyContent:"space-between",padding:"10px 16px",borderBottom:"1px solid var(--mcf-neutral-700)",fontSize:11}}>
                <strong style={{fontFamily:"var(--font-mono)",letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--mcf-neutral-300)"}}>Event timeline · 0:00 — 03:12</strong>
                <span style={{fontFamily:"var(--font-mono)",color:"var(--mcf-neutral-500)",letterSpacing:"0.06em"}}>5 events · 1 critical</span>
              </div>
              <div style={{position:"relative",height:64,padding:"12px 16px"}}>
                <div style={{position:"absolute",top:"50%",left:16,right:16,height:1,background:"var(--mcf-neutral-700)"}}></div>
                {[
                  {pos:5,sev:"ok",l:"Identity"},
                  {pos:18,sev:"ok",l:"Started"},
                  {pos:42,sev:"warn",l:"Gaze 4s"},
                  {pos:70,sev:"warn",l:"Audio −12 dB"},
                  {pos:88,sev:"red",l:"3 faces"}
                ].map((e,i) => (
                  <div key={i} style={{position:"absolute",top:"50%",left:`${e.pos}%`,transform:"translate(-50%, -50%)",textAlign:"center"}}>
                    <div style={{width:10,height:10,background: e.sev === "red" ? "var(--mcf-red)" : e.sev === "warn" ? "var(--mcf-yellow)" : "#1a7a3a",margin:"0 auto"}}></div>
                    <div style={{fontFamily:"var(--font-mono)",fontSize:9,color:"var(--mcf-neutral-400)",marginTop:6,letterSpacing:"0.05em",whiteSpace:"nowrap"}}>{e.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="gc-4" style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"black",border:"1px solid var(--mcf-neutral-700)",padding:16}}>
              <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-red)",fontWeight:700,textTransform:"uppercase",marginBottom:12}}>Risk score · 0.78 / 1.00</div>
              <div className="bar bar--lg" style={{background:"var(--mcf-neutral-800)"}}>
                <div className="bar__fill" style={{width:"78%"}}></div>
              </div>
              <div style={{marginTop:12,display:"grid",gap:6,fontFamily:"var(--font-mono)",fontSize:11}}>
                {[
                  ["Identity",0.12],["Gaze drift",0.42],["Multi-face",0.94],
                  ["Audio anomaly",0.31],["Tab focus",0.04],["Voice match",0.18]
                ].map(([l,v]) => (
                  <div key={l} style={{display:"grid",gridTemplateColumns:"110px 1fr 40px",gap:8,alignItems:"center"}}>
                    <span style={{color:"var(--mcf-neutral-400)",textTransform:"uppercase",letterSpacing:"0.06em"}}>{l}</span>
                    <div className="bar" style={{background:"var(--mcf-neutral-800)"}}>
                      <div className="bar__fill" style={{width:`${v*100}%`,background:v > 0.7 ? "var(--mcf-red)" : v > 0.4 ? "var(--mcf-yellow)" : "#1a7a3a"}}></div>
                    </div>
                    <span style={{textAlign:"right",fontWeight:700}}>{v.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{background:"black",border:"1px solid var(--mcf-neutral-700)",padding:16}}>
              <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-neutral-300)",fontWeight:700,textTransform:"uppercase",marginBottom:8}}>AI verdict suggestion</div>
              <p style={{fontSize:13,lineHeight:1.55,color:"var(--mcf-neutral-300)",margin:"0 0 12px"}}>Second face detected at frame 188 (confidence 0.71). Voice envelope unchanged — likely passive presence, not collusion.</p>
              <div style={{display:"flex",gap:8}}>
                <button className="btn btn--primary btn--sm" style={{flex:1}}>Pause & message candidate</button>
              </div>
            </div>

            <div style={{background:"black",border:"1px solid var(--mcf-neutral-700)",padding:16}}>
              <div style={{fontFamily:"var(--font-mono)",fontSize:10,letterSpacing:"0.15em",color:"var(--mcf-neutral-300)",fontWeight:700,textTransform:"uppercase",marginBottom:8}}>Violation log · session</div>
              <div style={{display:"grid",gap:4,fontFamily:"var(--font-mono)",fontSize:10.5,color:"var(--mcf-neutral-400)",letterSpacing:"0.04em"}}>
                <div>03:09 · FACE_COUNT &gt; 1 · sev=HIGH</div>
                <div>02:54 · AUDIO_ANOMALY · −12 dB</div>
                <div>01:50 · GAZE_OFF · 4.2s</div>
                <div>00:18 · SESSION_START</div>
                <div>00:00 · IDENTITY_VERIFIED · 0.98</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
