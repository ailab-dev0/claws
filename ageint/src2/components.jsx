const { useState, useEffect, useRef, useMemo } = React;

function SectionHead({ ix, eyebrow, title, body, extra }) {
  return (
    <div className="section-head">
      <div className="lead-col">
        <div className="eyebrow">{eyebrow}</div>
        {ix && <div className="ix">{ix}</div>}
      </div>
      <div>
        <h2>{title}</h2>
        {body && <p>{body}</p>}
        {extra}
      </div>
    </div>
  );
}

function Arrow() {
  return <span className="arrow"><svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5h11M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <a href="#hero" className="logo">
          <span className="dot" />
          <span>Ageint<span style={{ color: "var(--accent)" }}>.ai</span></span>
        </a>
        <nav className="nav-links">
          <a href="#services">Services</a>
          <a href="#industries">Industries</a>
          <a href="#method">Method</a>
          <a href="#cases">Work</a>
          <a href="#insights">Insights</a>
          <a href="#engagement">Engage</a>
        </nav>
        <div className="nav-cta">
          <a href="#contact" className="btn primary">Book a call <Arrow /></a>
        </div>
      </div>
    </header>
  );
}

function HeroOrb() {
  // subtle animated soft-futurism orb — concentric rings + floating particles
  return (
    <svg viewBox="0 0 600 600">
      <defs>
        <radialGradient id="g1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3f3bff" stopOpacity="0.35" />
          <stop offset="60%" stopColor="#3f3bff" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#3f3bff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d9571b" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#d9571b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="280" fill="url(#g1)">
        <animate attributeName="r" values="270;290;270" dur="8s" repeatCount="indefinite" />
      </circle>
      <circle cx="420" cy="400" r="140" fill="url(#g2)">
        <animate attributeName="cy" values="400;380;400" dur="6s" repeatCount="indefinite" />
      </circle>
      {[...Array(5)].map((_, i) => (
        <circle key={i} cx="300" cy="300" r={60 + i * 46}
          fill="none" stroke="#17150f" strokeOpacity={0.08 - i * 0.012} strokeWidth="1">
          <animateTransform attributeName="transform" type="rotate"
            from={`${i * 20} 300 300`} to={`${i * 20 + 360} 300 300`}
            dur={`${20 + i * 6}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* particles along orbits */}
      {[[60,0],[106,55],[152,110],[198,165],[244,220]].map(([r, ph], i) => (
        <g key={i}>
          <circle cx="300" cy="300" r="2" fill="#3f3bff">
            <animateMotion dur={`${14 + i * 4}s`} repeatCount="indefinite"
              path={`M ${r},0 A ${r},${r} 0 1,1 -${r},0 A ${r},${r} 0 1,1 ${r},0`} />
          </circle>
        </g>
      ))}
      <circle cx="300" cy="300" r="6" fill="#17150f" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-orb"><HeroOrb /></div>
      <div className="wrap hero-inner">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16 }}>
          <div className="hero-badge">
            <span className="pip">NEW</span>
            2026 State of Enterprise AI — out now
          </div>
          <div className="mono" style={{ fontSize: 11, color: "var(--ink-mute)", textTransform: "uppercase", letterSpacing: "0.14em" }}>
            Est. 2018 &nbsp;·&nbsp; Bangalore
          </div>
        </div>

        <h1>
          Think <em>radical.</em><br />
          Think <span className="accent-dot">simple.</span>
        </h1>

        <div className="hero-sub">
          <p className="lead">
            <strong>Ageint.ai</strong> is a senior AI consultancy. We help enterprises, governments and ambitious startups decide what to build, build it, and keep it working — across strategy, agents, infrastructure, governance and partnerships.
          </p>
          <div className="hero-sub-right">
            <div className="hero-cta">
              <a href="#contact" className="btn primary">Book an intro <Arrow /></a>
              <a href="#services" className="btn ghost">See our services</a>
            </div>
            <div className="hero-meta">A partner answers every enquiry · within 24 hours</div>
            <div className="scroll-cue"><span className="line" /> Scroll</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  const { PARTNERS } = window.AGEINT;
  return (
    <section className="partners-strip">
      <div className="wrap">
        <div className="title">Trusted by institutions who set the standard</div>
        <div className="partners-grid">
          {PARTNERS.map((p, i) => (
            <div key={i} className="p">
              {p.n}
              <small>{p.k}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========= SERVICE TILE VISUALS (hi-fi micro-animations) ========= */

function VizStrategy() {
  // Animated climbing bar chart with a diagonal trend line
  const bars = [28, 40, 34, 52, 46, 68, 74, 88];
  return (
    <div className="viz viz-strategy">
      <div className="viz-grid-bg" />
      <svg viewBox="0 0 320 160" preserveAspectRatio="none">
        <defs>
          <linearGradient id="vs-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.9"/>
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.2"/>
          </linearGradient>
        </defs>
        {bars.map((h, i) => (
          <rect key={i} className="bar-rise"
            x={16 + i*36} y={160 - h} width="22" height={h}
            fill="url(#vs-bar)" rx="2"
            style={{ animationDelay: `${i * 90}ms` }}/>
        ))}
        <path d="M 27 120 L 63 108 L 99 116 L 135 86 L 171 94 L 207 62 L 243 50 L 279 28"
          fill="none" stroke="var(--ink)" strokeWidth="1.2"
          strokeDasharray="1000" strokeDashoffset="1000"
          className="trend-line"/>
        {[120,108,116,86,94,62,50,28].map((y,i)=>(
          <circle key={i} cx={27+i*36} cy={y} r="3" fill="var(--ink)"
            className="trend-dot" style={{ animationDelay: `${800 + i*90}ms` }}/>
        ))}
      </svg>
      <div className="viz-tag"><span>ROI projection</span><span className="v">+384%</span></div>
    </div>
  );
}

function VizReadiness() {
  // Animated radar / polar scoring chart
  const scores = [0.82, 0.64, 0.45, 0.78, 0.58, 0.72];
  const points = scores.map((s, i) => {
    const a = (i/scores.length) * Math.PI*2 - Math.PI/2;
    return [80 + Math.cos(a)*s*60, 80 + Math.sin(a)*s*60];
  });
  const polygon = points.map(p => p.join(",")).join(" ");
  return (
    <div className="viz viz-radar">
      <svg viewBox="0 0 160 160">
        {[0.25,0.5,0.75,1].map((r,i)=>(
          <polygon key={i}
            points={Array.from({length:6},(_,j)=>{
              const a=(j/6)*Math.PI*2-Math.PI/2;
              return `${80+Math.cos(a)*r*60},${80+Math.sin(a)*r*60}`;
            }).join(" ")}
            fill="none" stroke="currentColor" strokeOpacity={0.08}/>
        ))}
        {Array.from({length:6}).map((_,j)=>{
          const a=(j/6)*Math.PI*2-Math.PI/2;
          return <line key={j} x1="80" y1="80" x2={80+Math.cos(a)*60} y2={80+Math.sin(a)*60} stroke="currentColor" strokeOpacity={0.08}/>;
        })}
        <polygon points={polygon} fill="var(--accent)" fillOpacity="0.2"
          stroke="var(--accent)" strokeWidth="1.4"
          className="radar-shape"/>
        {points.map((p,i)=>(
          <circle key={i} cx={p[0]} cy={p[1]} r="3" fill="var(--accent)"
            className="radar-dot" style={{ animationDelay: `${i*100}ms` }}/>
        ))}
      </svg>
      <div className="viz-labels">
        <span>Data</span><span>Talent</span><span>Infra</span>
        <span>Risk</span><span>Policy</span><span>Budget</span>
      </div>
    </div>
  );
}

function VizAgents() {
  // Animated agent network — nodes that pulse and send signals
  return (
    <div className="viz viz-agents">
      <svg viewBox="0 0 240 160">
        <line x1="60" y1="80" x2="120" y2="40" className="edge" style={{animationDelay:"0ms"}}/>
        <line x1="60" y1="80" x2="120" y2="120" className="edge" style={{animationDelay:"200ms"}}/>
        <line x1="120" y1="40" x2="180" y2="80" className="edge" style={{animationDelay:"400ms"}}/>
        <line x1="120" y1="120" x2="180" y2="80" className="edge" style={{animationDelay:"600ms"}}/>
        <line x1="120" y1="40" x2="120" y2="120" className="edge" style={{animationDelay:"800ms"}}/>

        <circle cx="60" cy="80" r="10" className="node node-pri" />
        <circle cx="120" cy="40" r="8" className="node" style={{animationDelay:"300ms"}}/>
        <circle cx="120" cy="120" r="8" className="node" style={{animationDelay:"600ms"}}/>
        <circle cx="180" cy="80" r="10" className="node node-out"/>

        <circle r="2.5" fill="var(--accent)" className="pulse">
          <animateMotion dur="3s" repeatCount="indefinite"
            path="M 60,80 L 120,40 L 180,80"/>
        </circle>
        <circle r="2.5" fill="var(--warm)" className="pulse">
          <animateMotion dur="3s" begin="1s" repeatCount="indefinite"
            path="M 60,80 L 120,120 L 180,80"/>
        </circle>
      </svg>
      <div className="viz-row">
        <span className="chip chip-acc">● input</span>
        <span className="chip">agent · agent · agent</span>
        <span className="chip chip-ink">● output</span>
      </div>
    </div>
  );
}

function VizMLOps() {
  // Terminal-style pipeline with cascading text
  const lines = [
    { k: "›", v: "ingest → lakehouse/raw", t: "ok" },
    { k: "›", v: "transform → features[v2.3]", t: "ok" },
    { k: "›", v: "train: xgb_churn_v14", t: "ok" },
    { k: "›", v: "eval: auc 0.91 · +0.04", t: "ok" },
    { k: "›", v: "deploy → prod/us-east", t: "live" },
    { k: "›", v: "monitor · drift 0.02", t: "ok" },
  ];
  return (
    <div className="viz viz-term">
      <div className="term-head">
        <span className="dot r"/><span className="dot y"/><span className="dot g"/>
        <span className="term-title">ageint/ops — pipeline.ci</span>
      </div>
      <div className="term-body">
        {lines.map((l,i)=>(
          <div key={i} className="term-line" style={{animationDelay:`${i*180}ms`}}>
            <span className="k">{l.k}</span>
            <span>{l.v}</span>
            <span className={`st ${l.t}`}>{l.t === "live" ? "● LIVE" : "✓"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function VizGenAI() {
  // Stack of "content pieces" rising like a deck of cards
  return (
    <div className="viz viz-gen">
      <div className="card-stack">
        <div className="g-card c1">
          <div className="g-line w-70"/><div className="g-line w-90"/><div className="g-line w-50"/>
          <div className="g-tag">Headline</div>
        </div>
        <div className="g-card c2">
          <div className="g-img"/>
          <div className="g-line w-60"/><div className="g-line w-40"/>
          <div className="g-tag">Social</div>
        </div>
        <div className="g-card c3">
          <div className="g-line w-80"/><div className="g-line w-60"/><div className="g-line w-90"/><div className="g-line w-40"/>
          <div className="g-tag">Email</div>
        </div>
      </div>
      <div className="viz-tag"><span>generated · measured</span><span className="v">2,481</span></div>
    </div>
  );
}

function VizWorkshops() {
  // Calendar/cohort grid with highlighted active days
  const on = new Set([3,4,5,10,11,12,17,18,19,24,25]);
  return (
    <div className="viz viz-cal">
      <div className="cal-head">
        <span>Cohort · Q3/26</span>
        <span className="mono" style={{color:"var(--accent)"}}>12 weeks</span>
      </div>
      <div className="cal-grid">
        {Array.from({length:28}).map((_,i)=>(
          <div key={i} className={`cal-cell ${on.has(i)?"on":""}`} style={{animationDelay:`${i*20}ms`}}/>
        ))}
      </div>
      <div className="cal-foot">
        <span>● Live lab</span>
        <span>○ Async</span>
      </div>
    </div>
  );
}

function VizCAIO() {
  // Clock / time allocation dial
  return (
    <div className="viz viz-caio">
      <svg viewBox="0 0 160 160">
        <circle cx="80" cy="80" r="62" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeWidth="14"/>
        <circle cx="80" cy="80" r="62" fill="none"
          stroke="var(--accent)" strokeWidth="14"
          strokeDasharray="389" strokeDashoffset="311"
          transform="rotate(-90 80 80)" strokeLinecap="round"
          className="ring-draw"/>
        <text x="80" y="78" textAnchor="middle" fontSize="32" fill="var(--ink)" fontFamily="Fraunces, serif" fontWeight="300">2</text>
        <text x="80" y="98" textAnchor="middle" fontSize="10" fill="var(--ink-mute)" fontFamily="Geist Mono, monospace" letterSpacing="1.4">DAYS / WK</text>
      </svg>
      <div className="caio-legend">
        <span>Exec chain</span>
        <span>Hiring</span>
        <span>Board</span>
        <span>Crisis</span>
      </div>
    </div>
  );
}

function VizPartner() {
  // Interlocked node graph
  return (
    <div className="viz viz-partner">
      <div className="pg">
        <div className="pg-you">YOU</div>
        <div className="pg-us">AGEINT</div>
        <div className="pg-arr pg-arr-1"/>
        <div className="pg-arr pg-arr-2"/>
        <div className="pg-tag t1">Solution templates</div>
        <div className="pg-tag t2">Co-delivery</div>
        <div className="pg-tag t3">Revenue share</div>
      </div>
    </div>
  );
}

function VizResearch() {
  // Prototype IDE window with typing animation
  return (
    <div className="viz viz-ide">
      <div className="ide-head">
        <span className="dot r"/><span className="dot y"/><span className="dot g"/>
        <span className="ide-title">proto.tsx · 6-week sprint</span>
      </div>
      <div className="ide-body">
        <div className="ide-line"><span className="ln">01</span><span className="kw">const</span> <span className="vn">spec</span> = <span className="st">"ship working"</span></div>
        <div className="ide-line"><span className="ln">02</span><span className="kw">function</span> <span className="fn">prototype</span>() {"{"}</div>
        <div className="ide-line"><span className="ln">03</span>&nbsp;&nbsp;<span className="kw">return</span> <span className="st">&lt;working /&gt;</span></div>
        <div className="ide-line"><span className="ln">04</span>{"}"}</div>
        <div className="ide-line typing"><span className="ln">05</span><span className="kw">export</span> <span className="kw">default</span> <span className="fn">prototype</span><span className="cursor">|</span></div>
      </div>
    </div>
  );
}

function VizCompliance() {
  // Checklist of compliance frameworks
  const items = [
    { k: "EU AI Act", s: "ready" },
    { k: "DPDP 2023", s: "ready" },
    { k: "SOC-2 II", s: "ready" },
    { k: "ISO 42001", s: "ready" },
    { k: "GDPR", s: "ready" },
    { k: "NIST AI RMF", s: "ready" },
  ];
  return (
    <div className="viz viz-comp">
      <div className="comp-grid">
        {items.map((x,i)=>(
          <div key={i} className="comp-item" style={{animationDelay:`${i*90}ms`}}>
            <span className="check"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 5l2.5 2.5L9 2" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
            <span>{x.k}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const VIZ = [VizStrategy, VizReadiness, VizAgents, VizMLOps, VizGenAI, VizWorkshops, VizCAIO, VizPartner, VizResearch, VizCompliance];

function Services() {
  const { SERVICES } = window.AGEINT;
  const [hovered, setHovered] = useState(null);
  return (
    <section className="section services-section" id="services">
      <div className="wrap">
        <SectionHead
          eyebrow="What we do"
          title={<>Ten disciplines. <em>One standard</em> of work.</>}
          body="We organise our practice around ten services. Engagements usually blend three or four. Every one is delivered by a partner-led team — senior by default."
        />
        <div className="svc-rows">
          {SERVICES.map((s, i) => {
            const Viz = VIZ[i] || (() => null);
            const bullets = s.detail.split(". ").map(x => x.replace(/\.$/, "")).filter(Boolean);
            return (
              <article key={i}
                className={`svc-row ${hovered===i?"hovered":""}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}>
                <header className="svc-index">
                  <span className="svc-n">S / {s.n}</span>
                  <span className="svc-badge">Partner-led</span>
                </header>
                <div className="svc-viz"><Viz /></div>
                <div className="svc-copy">
                  <h3>{s.t}</h3>
                  <p>{s.body}</p>
                  <ul className="svc-bullets">
                    {bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                  <a href="#contact" className="svc-cta">
                    Discuss this practice
                    <span className="svc-arrow">
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5h11M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const { INDUSTRIES } = window.AGEINT;
  const [idx, setIdx] = useState(0);
  const active = INDUSTRIES[idx];
  return (
    <section className="section" id="industries">
      <div className="wrap">
        <SectionHead
          eyebrow="Where we work"
          title={<>Six sectors. <em>Institutional</em> depth.</>}
          body="We stay close to a small number of industries so we can bring pattern recognition from every past engagement into your room."
        />

        <div className="ind-v2">
          <div className="ind-rail">
            {INDUSTRIES.map((i, k) => (
              <button key={k} className={`ind-rail-btn ${k === idx ? "on" : ""}`} onClick={() => setIdx(k)} onMouseEnter={() => setIdx(k)}>
                <span className="n">{String(k + 1).padStart(2, "0")}</span>
                <span className="t">
                  <span className="t-main">{i.t}</span>
                  <span className="t-sub">{i.short}</span>
                </span>
                <span className="chev">
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5h11M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </button>
            ))}
          </div>

          <div className="ind-stage" key={idx}>
            <div className="ind-glyph">
              <div className="ind-glyph-bg" />
              <div className="ind-glyph-mark">{active.glyph}</div>
              <div className="ind-glyph-corner tl">Industry</div>
              <div className="ind-glyph-corner br">· {String(idx + 1).padStart(2, "0")} / 06</div>
              <svg className="ind-glyph-ring" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="2 4"/>
                <circle cx="100" cy="100" r="72" fill="none" stroke="var(--accent)" strokeOpacity="0.4" strokeDasharray="1 8"/>
              </svg>
            </div>

            <div className="ind-body">
              <div className="ind-head">
                <div className="eyebrow" style={{ marginBottom: 10 }}>{active.short}</div>
                <h3>{active.t}</h3>
              </div>
              <p className="ind-lead">{active.body}</p>

              <div className="ind-flagship">
                <span className="ind-flagship-label">Signature</span>
                <span className="ind-flagship-body">"{active.flagship}"</span>
              </div>

              <div className="ind-stats">
                {active.stats.map(([v, l], i) => (
                  <div key={i} className="ind-stat" style={{ animationDelay: `${i * 80}ms` }}>
                    <div className="v">{v}</div>
                    <div className="l">{l}</div>
                  </div>
                ))}
              </div>

              <div className="ind-tags-wrap">
                <div className="ind-tags-head">Capabilities in this sector</div>
                <div className="ind-tags">
                  {active.tags.map((t, i) => (
                    <span key={t} className="ind-tag" style={{ animationDelay: `${i * 50}ms` }}>{t}</span>
                  ))}
                </div>
              </div>

              <div className="ind-cta">
                <a href="#contact" className="btn primary">Discuss a {active.t.toLowerCase()} engagement <span className="arrow"><svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5h11M8 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg></span></a>
                <a href="#cases" className="btn ghost">See case studies</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Method() {
  const { METHOD } = window.AGEINT;
  return (
    <section className="section" id="method">
      <div className="wrap">
        <SectionHead
          eyebrow="How we work"
          title={<>A cadence that <em>compounds.</em></>}
          body="Four phases. No slide-ware. Working software by the second sprint. We stay on for operations after launch."
        />
        <div className="method">
          {METHOD.map((s, i) => (
            <div key={i} className="step">
              <div className="n">{s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.p}</p>
              <div className="foot">
                <span className="k">{s.foot[0]}</span>
                <span>{s.foot[1]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const { STATS } = window.AGEINT;
  return (
    <section className="section stats-section">
      <div className="wrap">
        <div className="stats">
          {STATS.map((s, i) => (
            <div key={i} className="stat">
              <div className="v">{s.v}{s.e && <em style={{ fontSize: "0.4em", marginLeft: 6 }}>{s.e}</em>}</div>
              <div className="l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cases() {
  const { CASES } = window.AGEINT;
  const [idx, setIdx] = useState(0);
  const go = (d) => setIdx(i => (i + d + CASES.length) % CASES.length);
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % CASES.length), 8000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="section" id="cases">
      <div className="wrap">
        <SectionHead
          eyebrow="Case studies"
          title={<>Outcomes, <em>not</em> roadmaps.</>}
          body="We publish only engagements with measured outcomes. Names are shown where our clients permit it."
        />
        <div className="cases-wrap">
          <div className="cases-track-wrap">
            <div className="cases-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
              {CASES.map((c, i) => (
                <div key={i} className="case-slide">
                  <div className="case-copy">
                    <div className="logo-line">
                      <span>◇ {c.logo}</span>
                      <span className="pill">{c.tag}</span>
                    </div>
                    <blockquote>"{c.quote}"</blockquote>
                    <div className="attrib">
                      <div className="av">{c.name[0]}</div>
                      <div><strong>{c.name}</strong>{c.title}</div>
                    </div>
                  </div>
                  <div className="case-metrics">
                    {c.metrics.map(([v, l], j) => (
                      <div key={j} className="case-metric">
                        <div className="l">{l}</div>
                        <div className="v"><em>{v}</em></div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="cases-ctrl">
            <div className="cases-progress">
              <span>Case {String(idx + 1).padStart(2, "0")}</span>
              <div className="bars">{CASES.map((_, i) => <div key={i} className={`bar ${i === idx ? "on" : ""}`} />)}</div>
              <span>of {String(CASES.length).padStart(2, "0")}</span>
            </div>
            <div className="cases-nav">
              <button onClick={() => go(-1)}>←</button>
              <button onClick={() => go(1)}>→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Insights() {
  const { INSIGHTS } = window.AGEINT;
  const [idx, setIdx] = useState(0);
  const cardW = 381;
  const visible = 3;
  const max = Math.max(0, INSIGHTS.length - visible);
  return (
    <section className="section" id="insights">
      <div className="wrap">
        <SectionHead
          eyebrow="Insights"
          title={<>Writing from the <em>front lines.</em></>}
          body="Everything we publish is something we learned while doing the work. No vendor panels. No ghost-written trend pieces."
          extra={
            <div style={{ display: "flex", gap: 8, marginTop: 28 }}>
              <button className="btn ghost" onClick={() => setIdx(i => Math.max(0, i - 1))}>←</button>
              <button className="btn ghost" onClick={() => setIdx(i => Math.min(max, i + 1))}>→</button>
            </div>
          }
        />
      </div>
      <div className="wrap">
        <div className="insights-viewport">
          <div className="insights-track" style={{ transform: `translateX(-${idx * (cardW + 1)}px)` }}>
            {INSIGHTS.map((x, i) => (
              <a key={i} href="#" className="insight-card">
                <div className="kind">{x.kind}</div>
                <h4>{x.t}</h4>
                <p>{x.body}</p>
                <div className="meta">
                  <span>{x.date}</span>
                  <span>{x.read} read →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="insights-ctrl">
          <span>{idx + 1} / {INSIGHTS.length - visible + 1}</span>
          <a href="#" style={{ color: "var(--accent)" }}>Read the archive →</a>
        </div>
      </div>
    </section>
  );
}

function Engagement() {
  const { ENGAGEMENTS } = window.AGEINT;
  const [idx, setIdx] = useState(1);
  const active = ENGAGEMENTS[idx];
  const [hours, setHours] = useState(15);
  const [months, setMonths] = useState(6);

  const estimate = useMemo(() => {
    let n;
    if (idx === 0) n = active.baseRate * hours * months;
    else if (idx === 1) n = active.baseRate * (months / 3);
    else n = active.baseRate * months;
    return "$" + Math.round(n).toLocaleString();
  }, [idx, hours, months]);

  return (
    <section className="section" id="engagement">
      <div className="wrap">
        <SectionHead
          eyebrow="Engagement models"
          title={<>Three shapes. <em>One</em> bar.</>}
          body="Most of our clients move through all three over time. We price transparently; we do not take work where the commercial shape is wrong for the outcome."
        />
        <div className="engage-wrap">
          <div className="engage-toggle">
            {ENGAGEMENTS.map((e, i) => (
              <button key={i} className={i === idx ? "on" : ""} onClick={() => setIdx(i)}>
                <span className="n">{e.n}</span>
                <span className="t">{e.t}</span>
                <span style={{ opacity: 0.4 }}>{i === idx ? "●" : "○"}</span>
                <span className="l">{e.l}</span>
              </button>
            ))}
          </div>
          <div className="engage-detail">
            <div className="wash" />
            <div className="copy">
              <div className="ix">Engagement · {active.t}</div>
              <h3>{active.t}</h3>
              <p>{active.body}</p>
              <ul className="includes">
                {active.includes.map(x => <li key={x}>{x}</li>)}
              </ul>
              <a href="#contact" className="btn accent" style={{ marginTop: 8, alignSelf: "flex-start" }}>
                Enquire about {active.t.toLowerCase()} <Arrow />
              </a>
            </div>
            <div className="engage-config">
              <h5>Configurator</h5>
              {idx === 0 ? (
                <>
                  <div className="field">
                    <label>Hours / month <span className="val">{hours}</span></label>
                    <input type="range" min="5" max="40" value={hours} onChange={e => setHours(+e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Commitment (months) <span className="val">{months}</span></label>
                    <input type="range" min="3" max="24" value={months} onChange={e => setMonths(+e.target.value)} />
                  </div>
                </>
              ) : idx === 1 ? (
                <div className="field">
                  <label>Programme length (weeks) <span className="val">{months * 4}</span></label>
                  <input type="range" min="2" max="24" value={months} onChange={e => setMonths(+e.target.value)} />
                </div>
              ) : (
                <div className="field">
                  <label>Retainer (months) <span className="val">{months}</span></label>
                  <input type="range" min="3" max="24" value={months} onChange={e => setMonths(+e.target.value)} />
                </div>
              )}
              <div className="estimate">
                <div className="l">Indicative investment</div>
                <div className="v">{estimate}</div>
                <div className="l" style={{ marginTop: 4 }}>Exact scope agreed on intro call</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  const { TEAM } = window.AGEINT;
  return (
    <section className="section" id="team">
      <div className="wrap">
        {/* <SectionHead
          eyebrow="Leadership"
          title={<>Operators first. <em>Researchers</em> second.</>}
          body="A small, senior partnership. We stay small on purpose — every engagement is led, end to end, by one of us."
        /> */}
        <div className="team-grid">
          {TEAM.map((p, i) => (
            <div key={i} className="team-card">
              <div className="team-portrait">
                <div className="corner tl">{p.tag}</div>
                <div className="mark">{p.mark}</div>
                <div className="corner br">● Partner</div>
              </div>
              <div>
                <h4 className="team-name">{p.name}</h4>
                <div className="team-role">{p.role}</div>
                <p className="bio" style={{ marginTop: 10 }}>{p.bg}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const { FAQ } = window.AGEINT;
  const [open, setOpen] = useState(0);
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <SectionHead
          eyebrow="Questions"
          title={<>What first calls <em>tend to ask.</em></>}
          body="If your question isn&apos;t here, write to hello@ageint.ai. A partner will reply within a day."
        />
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <div key={i} className={`faq-item ${open === i ? "open" : ""}`}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="n">Q / {String(i + 1).padStart(2, "0")}</span>
                <span>{f.q}</span>
                <span className="plus" />
              </button>
              <div className="faq-a">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", size: "200-1,000", message: "" });
  const [goals, setGoals] = useState(["Advisory"]);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState({});

  const GOALS = ["Advisory", "Readiness audit", "Agent build", "MLOps", "Workshops", "Fractional CAIO", "Governance", "Partnership"];

  const toggleGoal = (g) => setGoals(p => p.includes(g) ? p.filter(x => x !== g) : [...p, g]);

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name) next.name = "Required";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) next.email = "Enter a valid work email";
    if (!form.company) next.company = "Required";
    if (!form.message || form.message.length < 10) next.message = "A little more context, please";
    setErr(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <SectionHead
          eyebrow="Book a call"
          title={<>Thirty minutes. <em>No deck.</em></>}
          body="Tell us what you are trying to decide. We will tell you — honestly — whether this is a fit."
        />
        <div className="contact">
          {sent ? (
            <div className="contact-success">
              <h4>Received, {form.name.split(" ")[0]}.</h4>
              <p>Imani will write to {form.email} within 24 hours from a real inbox. We&rsquo;ll include a calendar link and a short written response to your question.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={submit}>
              <div className="field-row">
                <div className="field">
                  <label>Your name</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Maya Chen" />
                  {err.name && <div className="err">{err.name}</div>}
                </div>
                <div className="field">
                  <label>Work email</label>
                  <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="maya@yourco.com" />
                  {err.email && <div className="err">{err.email}</div>}
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label>Organisation</label>
                  <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} placeholder="Acme Inc." />
                  {err.company && <div className="err">{err.company}</div>}
                </div>
                <div className="field">
                  <label>Headcount</label>
                  <select value={form.size} onChange={e => setForm({ ...form, size: e.target.value })}>
                    <option>&lt; 50</option>
                    <option>50-200</option>
                    <option>200-1,000</option>
                    <option>1,000-10,000</option>
                    <option>10,000+</option>
                    <option>Government</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>What would you like to talk about?</label>
                <div className="pills">
                  {GOALS.map(g => (
                    <span key={g} className={`pill ${goals.includes(g) ? "on" : ""}`} onClick={() => toggleGoal(g)}>{g}</span>
                  ))}
                </div>
              </div>
              <div className="field">
                <label>What are you trying to solve?</label>
                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="We need a defensible AI roadmap before next board. Our data estate is messy and our leadership is sceptical." />
                {err.message && <div className="err">{err.message}</div>}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                <div className="mono" style={{ fontSize: 11, color: "var(--ink-mute)", textTransform: "uppercase", letterSpacing: "0.14em" }}>
                  We reply in 24 hours · NDAs on request
                </div>
                <button type="submit" className="btn accent">Send enquiry <Arrow /></button>
              </div>
            </form>
          )}
          <div className="contact-aside">
            <div className="contact-card">
              <h5>Direct</h5>
              <p className="big">hello@ageint.ai</p>
              <p style={{ marginTop: 8 }}>+1 (415) 555-0142</p>
            </div>
            <div className="contact-card">
              <h5>Offices</h5>
              <p>Bangalore</p>
              <p style={{ marginTop: 12, color: "var(--ink-mute)", fontSize: 12 }}>Partners travel. We will come to you.</p>
            </div>
            <div className="contact-card">
              <h5>Regulated industries</h5>
              <p>For financial services, healthcare and public sector, ask for our Regulated-Industry Pack. Separate NDA, separate contracting track.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [sub, setSub] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <h3>Think <em>radical.</em><br/>Think simple.</h3>
          <div className="footer-nl">
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-mute)", textTransform: "uppercase", letterSpacing: "0.14em" }}>
              Dispatch — one briefing, monthly
            </div>
            <form className="row" onSubmit={e => { e.preventDefault(); if (sub.match(/^[^@]+@[^@]+\.[^@]+$/)) { setOk(true); setSub(""); } }}>
              <input placeholder="your@work.com" value={sub} onChange={e => setSub(e.target.value)} />
              <button type="submit" className="btn primary">{ok ? "✓ Subscribed" : "Subscribe"}</button>
            </form>
            <div className="small">~1,400 operators get it. Unsubscribe any time.</div>
          </div>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "var(--accent)" }} />
              <h4 style={{ margin: 0 }}>Ageint.ai</h4>
            </div>
            <p>A senior AI consultancy working with enterprises, governments and ambitious startups. Estab. 2018.</p>
          </div>
          <div className="footer-col">
            <h6>Practice</h6>
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
            <a href="#method">Method</a>
            <a href="#engagement">Engagement</a>
          </div>
          <div className="footer-col">
            <h6>Work</h6>
            <a href="#cases">Case studies</a>
            <a href="#insights">Insights</a>
            <a href="#">Annual letter</a>
            <a href="#">Research</a>
          </div>
          <div className="footer-col">
            <h6>Firm</h6>
            <a href="#team">Partners</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-col">
            <h6>Trust</h6>
            <a href="#">SOC-2 Type II</a>
            <a href="#">ISO 27001</a>
            <a href="#">ISO 42001</a>
            <a href="#">DPDP / GDPR</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 Ageint.ai · All rights reserved</div>
          <div className="links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Ethics</a>
            <a href="#">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "indigo",
  "density": "comfortable",
  "surface": "warm"
}/*EDITMODE-END*/;

function Tweaks() {
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [vals, setVals] = useState(TWEAK_DEFAULTS);

  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data || !e.data.type) return;
      if (e.data.type === "__activate_edit_mode") { setEditMode(true); setOpen(true); }
      if (e.data.type === "__deactivate_edit_mode") { setEditMode(false); setOpen(false); }
    };
    window.addEventListener("message", onMsg);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const accents = {
      indigo: { a: "#3f3bff", s: "#7f7dff", w: "#e8e7ff" },
      forest: { a: "#1f5d3d", s: "#589877", w: "#dbeae1" },
      plum:   { a: "#7a2a5b", s: "#b57aa1", w: "#f0dfe9" },
      ink:    { a: "#17150f", s: "#4f4b41", w: "#e4e2db" },
    };
    const surfaces = {
      warm:    { bg: "#f6f4ee", bg1: "#fbfaf6", bg2: "#eceae3" },
      cool:    { bg: "#f3f5f7", bg1: "#fafbfc", bg2: "#e4e8ec" },
      paper:   { bg: "#efece3", bg1: "#f7f4ec", bg2: "#e1ddd0" },
    };
    const a = accents[vals.accent] || accents.indigo;
    const s = surfaces[vals.surface] || surfaces.warm;
    root.style.setProperty("--accent", a.a);
    root.style.setProperty("--accent-soft", a.s);
    root.style.setProperty("--accent-wash", a.w);
    root.style.setProperty("--bg", s.bg);
    root.style.setProperty("--bg-1", s.bg1);
    root.style.setProperty("--bg-2", s.bg2);
    const pads = { compact: "clamp(32px, 4vw, 56px)", comfortable: "clamp(48px, 6vw, 88px)", spacious: "clamp(80px, 9vw, 128px)" };
    document.querySelectorAll(".section").forEach(el => {
      el.style.paddingTop = pads[vals.density];
      el.style.paddingBottom = pads[vals.density];
    });
  }, [vals]);

  const update = (k, v) => {
    const next = { ...vals, [k]: v };
    setVals(next);
    window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [k]: v } }, "*");
  };

  if (!editMode) return null;
  return (
    <div className={`tweaks-panel ${open ? "open" : ""}`}>
      <div className="tweaks-head">
        <span>Tweaks</span>
        <button onClick={() => setOpen(false)} style={{ fontSize: 16, color: "var(--ink-dim)" }}>×</button>
      </div>
      <div className="tweak-row">
        <label>Accent <span className="val">{vals.accent}</span></label>
        <div className="swatches">
          {[["indigo","#3f3bff"],["forest","#1f5d3d"],["plum","#7a2a5b"],["ink","#17150f"]].map(([k,c]) => (
            <div key={k} className={`sw ${vals.accent === k ? "on" : ""}`} style={{ background: c }} onClick={() => update("accent", k)} />
          ))}
        </div>
      </div>
      <div className="tweak-row">
        <label>Surface <span className="val">{vals.surface}</span></label>
        <div className="tbtns">
          {["warm","cool","paper"].map(k => (
            <button key={k} className={vals.surface === k ? "on" : ""} onClick={() => update("surface", k)}>{k}</button>
          ))}
        </div>
      </div>
      <div className="tweak-row">
        <label>Density <span className="val">{vals.density}</span></label>
        <div className="tbtns">
          {["compact","comfortable","spacious"].map(k => (
            <button key={k} className={vals.density === k ? "on" : ""} onClick={() => update("density", k)}>{k}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Nav, Hero, Partners, Services, Industries, Method, Stats, Cases, Insights, Engagement, Team, FAQ, Contact, Footer, Tweaks });
