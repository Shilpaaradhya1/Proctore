import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export const Mark = ({ small }) => (
  <div className="proto__mark" style={small ? {width:24,height:24} : undefined} aria-hidden="true">
    <span></span><span></span><span></span><span></span>
  </div>
);

export const Brand = ({ small, tagline = "Assessment Platform" }) => (
  <div className="proto__brand" style={{padding:0, border:0}}>
    <Mark small={small} />
    <div className="proto__brand-text">
      <strong>Proctora</strong>
      <small>{tagline}</small>
    </div>
  </div>
);

export const AppSide = ({ active, role = "candidate" }) => {
  const navigate = useNavigate();
  const groups = role === "admin" ? [
    { label: "Workspace", items: [
      { id: "admin-dashboard", label: "Dashboard", ic: "01", path: "/admin" },
      { id: "admin-assessments", label: "Assessments", ic: "02", count: 24, path: "/admin/assessments" },
      { id: "admin-candidates", label: "Candidates", ic: "03", count: 1284, path: "/admin/candidates" },
      { id: "admin-questions", label: "Question bank", ic: "04", count: "12k", path: "/admin/questions" },
    ]},
    { label: "Operations", items: [
      { id: "admin-monitoring", label: "Live monitoring", ic: "05", badge: "LIVE", path: "/admin/monitoring" },
      { id: "admin-reports", label: "Reports", ic: "06", path: "/admin/reports" },
      { id: "admin-ai", label: "AI Insights", ic: "07", path: "/admin/insights" },
    ]},
    { label: "Configure", items: [
      { id: "admin-org", label: "Organization", ic: "08", path: "/admin/org" },
      { id: "admin-roles", label: "Roles & access", ic: "09", path: "/admin/roles" },
      { id: "admin-settings", label: "Settings", ic: "10", path: "/admin/settings" },
    ]}
  ] : [
    { label: "My exams", items: [
      { id: "candidate-dashboard", label: "Dashboard", ic: "01", path: "/dashboard" },
      { id: "candidate-upcoming", label: "Upcoming", ic: "02", count: 3, path: "/upcoming" },
      { id: "candidate-results", label: "Results", ic: "03", count: 14, path: "/results" },
      { id: "candidate-certificates", label: "Certificates", ic: "04", count: 7, path: "/certificates" },
    ]},
    { label: "Develop", items: [
      { id: "candidate-skills", label: "Skill profile", ic: "05", path: "/skills" },
      { id: "candidate-practice", label: "Practice", ic: "06", path: "/practice" },
      { id: "candidate-recommend", label: "Recommended", ic: "07", path: "/recommended" },
    ]},
    { label: "Account", items: [
      { id: "candidate-settings", label: "Settings", ic: "08", path: "/account" },
      { id: "candidate-support", label: "Support", ic: "09", path: "/support" },
    ]}
  ];
  return (
    <aside className="app__side">
      <div className="app__side-brand">
        <Mark />
        <div>
          <strong>Proctora</strong>
          <small>{role === "admin" ? "Admin Console" : "Candidate Portal"}</small>
        </div>
      </div>
      <nav style={{flex:1, overflow:"auto", padding:"4px 0"}}>
        {groups.map(g => (
          <div key={g.label} className="app__side-group">
            <div className="app__side-group-label">{g.label}</div>
            {g.items.map(it => (
              <button key={it.id} type="button"
                      className={`nav ${active === it.id ? "is-active" : ""}`}
                      onClick={() => navigate(it.path)}>
                <span className="nav-ic">{it.ic}</span>
                <span>{it.label}</span>
                {it.badge && <span className="badge badge--red badge--pulse" style={{marginLeft:"auto"}}><span className="dot"></span>{it.badge}</span>}
                {it.count != null && !it.badge && <span className="nav-count">{it.count}</span>}
              </button>
            ))}
          </div>
        ))}
      </nav>
      <div className="app__side-foot">
        <div className="app__side-user">
          <div className="avatar">{role === "admin" ? "AS" : "RC"}</div>
          <div>
            <strong>{role === "admin" ? "Amara Singh" : "Rohan Chatterjee"}</strong>
            <small>{role === "admin" ? "Program Lead · Acme" : "Cohort SDE-2026"}</small>
          </div>
        </div>
      </div>
    </aside>
  );
};

export const AppTop = () => (
  <header className="app__top">
    <div className="app__top-search">
      <span style={{fontFamily:"var(--font-mono)", color:"var(--mcf-neutral-400)"}}>›</span>
      <input placeholder="Search candidates, assessments, questions…" />
      <span className="key">⌘K</span>
    </div>
    <div className="app__top-actions">
      <button className="iconbtn" aria-label="Help">
        <span style={{fontFamily:"var(--font-mono)",fontWeight:700,fontSize:13}}>?</span>
      </button>
      <button className="iconbtn" aria-label="Notifications">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 11h10M5 11V7a3 3 0 116 0v4M7 13a1 1 0 002 0" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span className="dot"></span>
      </button>
      <div className="avatar avatar--sm" style={{width:32,height:32,fontSize:11}}>RC</div>
    </div>
  </header>
);

export const PageHead = ({ crumbs = [], title, titleStrong, desc, actions }) => (
  <div className="page-head">
    <div>
      <div className="page-head__crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span>{" / "}</span>}
            {i === crumbs.length - 1 ? <span>{c}</span> : c}
          </React.Fragment>
        ))}
      </div>
      <h1>{title}{titleStrong && <> <strong>{titleStrong}</strong></>}</h1>
      {desc && <p>{desc}</p>}
    </div>
    {actions && <div className="page-head__actions">{actions}</div>}
  </div>
);

export const Eyebrow = ({ children, num }) => (
  <div style={{display:"flex",gap:12,alignItems:"center",fontSize:11,fontWeight:700,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--mcf-red)",marginBottom:12}}>
    <span style={{width:24,height:2,background:"var(--mcf-red)"}}></span>
    {num && <span style={{fontFamily:"var(--font-mono)"}}>{num}</span>}
    <span>{children}</span>
  </div>
);

export const KPI = ({ label, value, delta, deltaDir = "up", num, accent }) => (
  <div className={`card ${accent === "dark" ? "card--dark" : accent === "red" ? "card--red" : ""}`}>
    <div className="card__head">
      <h4 className="card__title">{label}</h4>
      {num && <span className="card__num">{num}</span>}
    </div>
    <div className="kpi">
      <div className="kpi__value" dangerouslySetInnerHTML={{__html: value}}></div>
      {delta && <div className={`kpi__delta ${deltaDir}`}>{deltaDir === "up" ? "▲" : "▼"} {delta}</div>}
    </div>
  </div>
);

export const Badge = ({ children, kind = "ghost", pulse }) => (
  <span className={`badge ${kind === "red" ? "badge--red" : kind === "dark" ? "badge--dark" : kind === "ok" ? "badge--ok" : kind === "warn" ? "badge--warn" : ""} ${pulse ? "badge--pulse" : ""}`}>
    {pulse && <span className="dot"></span>}
    {children}
  </span>
);

export const Donut = ({ pct }) => (
  <div className="donut" style={{"--pct": `${pct}%`}}>
    <span>{pct}</span>
  </div>
);

export const Tabs = ({ items, active, onChange }) => (
  <div className="tabs" role="tablist">
    {items.map(it => (
      <button key={it.id} role="tab"
              className={active === it.id ? "is-active" : ""}
              onClick={() => onChange?.(it.id)}>
        {it.label}
        {it.count != null && <span className="count">{it.count}</span>}
      </button>
    ))}
  </div>
);

export const Stepper = ({ steps, current }) => (
  <div className="stepper">
    {steps.map((s, i) => (
      <div key={i} className={`stepper__item ${i < current ? "is-done" : i === current ? "is-active" : ""}`}>
        <div className="stepper__num">{i < current ? "✓" : String(i+1).padStart(2,"0")}</div>
        <div className="stepper__label">{s}</div>
      </div>
    ))}
  </div>
);

export const LineChart = ({ data, height = 160, width = 600, color = "var(--mcf-red)", fill }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((d - min) / range) * (height - 20) - 10;
    return `${x},${y}`;
  }).join(" ");
  const areaPoints = `0,${height} ${points} ${width},${height}`;
  return (
    <svg className="chart__svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      {fill && <polygon points={areaPoints} fill={fill} opacity="0.15" />}
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" />
      {data.map((d, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((d - min) / range) * (height - 20) - 10;
        return <circle key={i} cx={x} cy={y} r="2.5" fill={color} />;
      })}
    </svg>
  );
};

export const BarChart = ({ data, labels, height = 160, color = "var(--mcf-red)" }) => {
  const max = Math.max(...data);
  return (
    <svg className="chart__svg" viewBox={`0 0 ${data.length * 60} ${height}`} preserveAspectRatio="none">
      {data.map((d, i) => {
        const h = (d / max) * (height - 30);
        return (
          <g key={i}>
            <rect x={i * 60 + 10} y={height - h - 20} width={40} height={h}
                  fill={i === data.length - 1 ? color : "var(--mcf-dark)"} />
            <text x={i * 60 + 30} y={height - 6}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)" fontSize="10"
                  fill="var(--mcf-neutral-500)">{labels[i]}</text>
          </g>
        );
      })}
    </svg>
  );
};

export const RadarChart = ({ skills, size = 220 }) => {
  const cx = size / 2, cy = size / 2;
  const r = size / 2 - 30;
  const n = skills.length;
  const angle = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const point = (i, val) => {
    const a = angle(i);
    return [cx + Math.cos(a) * r * val, cy + Math.sin(a) * r * val];
  };
  const polyPoints = skills.map((s, i) => point(i, s.value / 100).join(",")).join(" ");
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {[0.25, 0.5, 0.75, 1].map((lv, k) => (
        <polygon key={k}
                 points={skills.map((s, i) => point(i, lv).join(",")).join(" ")}
                 fill="none" stroke="var(--mcf-neutral-200)" strokeWidth="1" />
      ))}
      {skills.map((s, i) => {
        const [x, y] = point(i, 1);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--mcf-neutral-200)" strokeWidth="1" />;
      })}
      <polygon points={polyPoints} fill="var(--mcf-red)" fillOpacity="0.18"
               stroke="var(--mcf-red)" strokeWidth="2" />
      {skills.map((s, i) => {
        const [x, y] = point(i, 1.18);
        return (
          <text key={i} x={x} y={y}
                textAnchor="middle"
                fontFamily="var(--font-sans)" fontSize="10" fontWeight="700"
                fill="var(--mcf-dark)">{s.label}</text>
        );
      })}
    </svg>
  );
};
