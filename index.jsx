import React from "react";

const links = [
  { label: "Experience", href: "#experience" },
  { label: "Selected work", href: "#work" },
  { label: "Perspective", href: "#perspective" },
];

const initiatives = [
  {
    number: "01",
    category: "Capital efficiency / Industrial automation",
    title: "Bringing engineering capability in-house.",
    summary: "Primary controls owner of an internally developed pilot automation cell, bringing together software, electrical architecture, robotics and equipment commissioning.",
    outcome: "Supported an alternative to an outsourced equipment build while developing internal engineering capability.",
    scope: "Technical ownership · Contractor direction · Commissioning",
  },
  {
    number: "02",
    category: "Programme execution / Manufacturing operations",
    title: "Aligning teams around complex technical programmes.",
    summary: "Led cross-functional kick-offs and recurring plant coordination, translating technical requirements into defined workstreams, owners, milestones and issue resolution.",
    outcome: "Created a shared operating rhythm across engineering, manufacturing, software and external partners.",
    scope: "Stakeholder alignment · Risk management · Delivery planning",
  },
  {
    number: "03",
    category: "Systems architecture / Operational reliability",
    title: "Designing for the realities of production.",
    summary: "Developed equipment architectures, test systems and proactive diagnostic solutions to support more reliable manufacturing processes and informed technical decisions.",
    outcome: "Connected engineering design decisions to equipment maintainability, operational risk and long-term performance.",
    scope: "Controls architecture · Testing · Reliability",
  },
];

const experience = [
  {
    period: "2025 — Present",
    company: "General Motors",
    role: "SDV Tooling & Equipment Controls Engineer",
    description: "Own technical workstreams for software-defined vehicle manufacturing equipment, from architecture and planning through equipment build and commissioning. Coordinate plant stakeholders, direct contractor technical work, and develop early-career engineering talent.",
    tags: ["Technical ownership", "Programme delivery", "People development"],
  },
  {
    period: "2025",
    company: "General Motors",
    role: "Manufacturing Engineer Intern",
    description: "Initiated development of a custom connected electronics platform for proactive diagnostics and equipment loss prevention.",
    tags: ["Product development", "Connected systems"],
  },
  {
    period: "2023 — 2024",
    company: "General Motors",
    role: "Controls Engineer Intern",
    description: "Implemented equipment monitoring and loss-prevention solutions, modernised legacy controls and supported production reliability.",
    tags: ["Industrial automation", "Operational efficiency"],
  },
  {
    period: "2021 — 2022",
    company: "Pennsylvania State University",
    role: "Student Manager",
    description: "Coordinated schedules and coverage for a large student workforce, supported team operations and organised employee engagement activities.",
    tags: ["Workforce coordination", "Team operations"],
  },
];

const perspectives = [
  { number: "01", title: "Start with the business problem.", description: "The right technical solution starts with understanding what the organisation needs to accomplish, what constraints exist and how success will be measured." },
  { number: "02", title: "Build for the people who operate it.", description: "A system is only as useful as its ability to be understood, maintained and improved by the people who depend on it." },
  { number: "03", title: "Execution is a team sport.", description: "Clear ownership, shared priorities and effective communication are as important to delivery as sound technical decisions." },
];

const styles = `
.rb-site { --ink:#202521; --muted:#5b625c; --paper:#f6f5ef; --line:#d8dbd2; --forest:#253a30; --accent:#c5d9a8; background:var(--paper); color:var(--ink); font-family:Inter,Arial,Helvetica,sans-serif; line-height:1.55; -webkit-font-smoothing:antialiased; }
.rb-site *, .rb-site *::before, .rb-site *::after { box-sizing:border-box; }
.rb-site a { color:inherit; text-decoration:none; }
.rb-site a:focus-visible, .rb-site button:focus-visible { outline:2px solid #778c5f; outline-offset:5px; }
.rb-site h1,.rb-site h2,.rb-site h3,.rb-site p { margin:0; }
.rb-site section[id] { scroll-margin-top:92px; }
.rb-wrap { width:min(100% - 100px, 1280px); margin-inline:auto; }
.rb-label { font-size:11px; font-weight:650; letter-spacing:.15em; text-transform:uppercase; }
.rb-muted { color:var(--muted); }
.rb-header { position:sticky; top:0; z-index:10; background:var(--paper); border-bottom:1px solid var(--line); }
.rb-header-inner { display:flex; align-items:center; justify-content:space-between; min-height:78px; gap:25px; }
.rb-brand { display:flex; align-items:center; gap:12px; font-size:14px; font-weight:700; letter-spacing:-.025em; white-space:nowrap; }
.rb-mark { display:grid; place-items:center; width:34px; height:34px; border:1px solid #798077; font-size:12px; letter-spacing:-.09em; font-weight:750; }
.rb-nav { display:flex; align-items:center; gap:35px; font-size:13px; font-weight:550; }
.rb-nav a:hover,.rb-textlink:hover { color:#526e45; }
.rb-contact-link { display:inline-flex; align-items:center; gap:18px; border:1px solid var(--ink); padding:10px 15px; font-size:13px; font-weight:650; white-space:nowrap; transition:background .2s,color .2s; }
.rb-contact-link:hover { background:var(--ink); color:var(--paper); }
.rb-hero { padding:100px 0 54px; }
.rb-hero-kicker { display:flex; align-items:center; gap:12px; margin-bottom:34px; color:var(--muted); }
.rb-dot { display:inline-block; width:7px; height:7px; border-radius:50%; background:#738862; flex:none; }
.rb-hero-grid { display:grid; grid-template-columns:minmax(0,1fr) 230px; gap:55px; align-items:end; }
.rb-hero h1 { font-weight:560; font-size:clamp(56px,7.2vw,108px); letter-spacing:-.072em; line-height:.99; max-width:1000px; }
.rb-hero h1 span { display:block; color:#657761; }
.rb-hero-aside { border-left:1px solid var(--line); padding:3px 0 5px 24px; display:grid; gap:24px; }
.rb-hero-aside p { font-size:14px; margin-top:7px; line-height:1.55; }
.rb-hero-bottom { display:flex; justify-content:space-between; align-items:flex-end; gap:28px; margin-top:43px; }
.rb-intro { font-size:clamp(17px,1.65vw,21px); max-width:680px; color:var(--muted); letter-spacing:-.018em; line-height:1.65; }
.rb-textlink { display:inline-flex; gap:12px; align-items:center; font-size:13px; font-weight:650; white-space:nowrap; border-bottom:1px solid currentColor; padding:0 0 5px; }
.rb-arrow { width:15px; height:15px; flex:none; }
.rb-practice { margin-bottom:104px; }
.rb-practice-inner { background:var(--forest); color:#f2f4e9; display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); padding:37px 40px; }
.rb-practice-item { padding:0 34px; border-left:1px solid #53665a; }
.rb-practice-item:first-child { padding-left:0; border-left:0; }
.rb-practice-item:last-child { padding-right:0; }
.rb-practice-item .rb-label { color:var(--accent); }
.rb-practice-item h2 { font-size:25px; font-weight:550; letter-spacing:-.045em; margin:12px 0 5px; }
.rb-practice-item p { color:#d0dbcd; font-size:14px; max-width:280px; }
.rb-section { padding:88px 0; border-top:1px solid var(--line); }
.rb-section-head { display:grid; grid-template-columns:1fr 2fr; gap:35px; align-items:start; margin-bottom:47px; }
.rb-section-head .rb-label { padding-top:10px; color:var(--muted); }
.rb-section-head h2 { font-size:clamp(35px,4.5vw,63px); line-height:1.08; font-weight:550; letter-spacing:-.065em; max-width:850px; }
.rb-section-head p { margin-top:20px; color:var(--muted); font-size:17px; max-width:680px; }
.rb-work-list { border-top:1px solid var(--line); }
.rb-work-row { display:grid; grid-template-columns:65px minmax(0,1.25fr) minmax(0,1fr); gap:35px; border-bottom:1px solid var(--line); padding:38px 0 40px; }
.rb-index { color:#67765e; font-size:13px; font-variant-numeric:tabular-nums; padding-top:4px; }
.rb-work-row h3 { font-size:clamp(24px,2.7vw,37px); line-height:1.12; font-weight:550; letter-spacing:-.047em; margin:12px 0 14px; }
.rb-work-row p { color:var(--muted); font-size:15px; }
.rb-outcome { display:flex; flex-direction:column; justify-content:space-between; gap:22px; border-left:1px solid var(--line); padding-left:30px; }
.rb-outcome p { color:var(--ink); font-size:17px; line-height:1.6; margin-top:9px; }
.rb-scope { color:var(--muted); font-size:12px; line-height:1.7; }
.rb-note { color:var(--muted); font-size:12px; margin-top:19px; }
.rb-career { background:#eaece4; }
.rb-career-layout { display:grid; grid-template-columns:1fr 2fr; gap:35px; }
.rb-career-aside { padding-right:28px; }
.rb-career-aside p { color:var(--muted); max-width:280px; font-size:15px; margin:13px 0 24px; }
.rb-timeline { border-top:1px solid #cbd0c5; }
.rb-role { border-bottom:1px solid #cbd0c5; padding:26px 0 29px; display:grid; gap:10px; }
.rb-role-meta { display:flex; justify-content:space-between; align-items:center; gap:15px; flex-wrap:wrap; font-size:12px; color:var(--muted); }
.rb-role-meta span:first-child { text-transform:uppercase; letter-spacing:.095em; font-weight:650; }
.rb-role h3 { font-size:25px; line-height:1.23; font-weight:600; letter-spacing:-.035em; }
.rb-role p { font-size:15px; color:var(--muted); max-width:760px; }
.rb-tags { display:flex; flex-wrap:wrap; gap:8px 18px; font-size:12px; font-weight:550; color:#425444; margin-top:3px; }
.rb-tags span + span::before { content:"/"; margin-right:18px; color:#929d8d; }
.rb-education { grid-column:2; padding-top:24px; display:grid; grid-template-columns:1fr 1fr; gap:24px; }
.rb-education h3 { font-size:19px; font-weight:600; letter-spacing:-.035em; margin:8px 0 4px; }
.rb-education p { font-size:14px; color:var(--muted); }
.rb-perspectives { display:grid; grid-template-columns:repeat(3,1fr); gap:36px; }
.rb-perspective { border-top:1px solid #959e8f; padding-top:22px; }
.rb-perspective h3 { font-size:26px; line-height:1.2; font-weight:550; letter-spacing:-.04em; margin:23px 0 12px; }
.rb-perspective p { color:var(--muted); font-size:15px; }
.rb-footer { background:var(--forest); color:#f2f4e9; padding:74px 0 24px; }
.rb-footer-main { display:grid; grid-template-columns:1.55fr 1fr; gap:65px; align-items:end; padding-bottom:70px; }
.rb-footer h2 { font-weight:550; font-size:clamp(42px,6vw,80px); line-height:1.04; letter-spacing:-.065em; margin:20px 0; }
.rb-footer p { color:#d0dbcd; font-size:16px; max-width:540px; }
.rb-footer .rb-label { color:var(--accent); }
.rb-footer-links { display:grid; }
.rb-footer-links a { display:flex; align-items:center; justify-content:space-between; gap:15px; border-bottom:1px solid #53665a; padding:16px 0; font-size:15px; overflow-wrap:anywhere; }
.rb-footer-links a:hover { color:var(--accent); }
.rb-footer-bottom { display:flex; justify-content:space-between; gap:20px; flex-wrap:wrap; border-top:1px solid #53665a; padding-top:21px; color:#c3d0c1; font-size:12px; }
@media(min-width:1500px) { .rb-hero { padding-top:120px; } }
@media(max-width:1000px) { .rb-wrap { width:calc(100% - 64px); } .rb-hero-grid { grid-template-columns:minmax(0,1fr) 195px; gap:32px; } .rb-hero h1 { font-size:clamp(48px,7.5vw,86px); } .rb-nav { gap:20px; } .rb-practice-inner { padding:28px; } .rb-practice-item { padding:0 22px; } .rb-work-row { gap:22px; grid-template-columns:40px minmax(0,1.25fr) minmax(0,1fr); } .rb-outcome { padding-left:22px; } }
@media(max-width:720px) { .rb-wrap { width:calc(100% - 40px); } .rb-header-inner { min-height:66px; gap:12px; flex-wrap:wrap; padding:12px 0; } .rb-nav { width:100%; order:3; justify-content:space-between; gap:10px; padding:4px 0; font-size:12px; } .rb-contact-link { padding:8px 10px; gap:8px; font-size:12px; } .rb-site section[id] { scroll-margin-top:120px; } .rb-hero { padding:58px 0 30px; } .rb-hero-kicker { margin-bottom:22px; } .rb-hero-grid { grid-template-columns:1fr; gap:28px; } .rb-hero h1 { font-size:clamp(43px,10vw,72px); letter-spacing:-.066em; } .rb-hero-aside { border-left:0; border-top:1px solid var(--line); padding:16px 0 0; grid-template-columns:1fr 1fr; gap:15px; } .rb-hero-aside > div:last-child { grid-column:1 / -1; } .rb-hero-bottom { align-items:flex-start; flex-direction:column; gap:20px; margin-top:23px; } .rb-practice { margin-bottom:54px; } .rb-practice-inner { grid-template-columns:1fr; padding:22px; } .rb-practice-item,.rb-practice-item:first-child,.rb-practice-item:last-child { padding:20px 0; border-left:0; border-top:1px solid #53665a; } .rb-practice-item:first-child { padding-top:0; border-top:0; } .rb-practice-item:last-child { padding-bottom:0; } .rb-practice-item h2 { margin-top:8px; } .rb-section { padding:54px 0; } .rb-section-head,.rb-career-layout { grid-template-columns:1fr; gap:16px; } .rb-section-head { margin-bottom:28px; } .rb-section-head .rb-label { padding-top:0; } .rb-work-row { grid-template-columns:28px 1fr; gap:12px; padding:26px 0; } .rb-work-row h3 { margin:8px 0 12px; } .rb-outcome { grid-column:2; border-left:0; border-top:1px solid var(--line); padding:15px 0 0; gap:14px; } .rb-outcome p { font-size:15px; } .rb-career-aside { padding:0; } .rb-career-aside p { max-width:100%; margin-bottom:12px; } .rb-education { grid-column:1; grid-template-columns:1fr; padding-top:10px; } .rb-perspectives { grid-template-columns:1fr; gap:24px; } .rb-perspective h3 { margin:10px 0; } .rb-footer { padding:50px 0 22px; } .rb-footer-main { grid-template-columns:1fr; gap:22px; padding-bottom:42px; } }
@media(prefers-reduced-motion:reduce) { .rb-site * { transition:none!important; } }
`;

function Arrow({ down = false }) {
  return <svg className="rb-arrow" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={down ? "M12 4v15m-6-6 6 6 6-6" : "M6 18 18 6M8 6h10v10"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function SectionHeading({ label, title, description }) {
  return <div className="rb-section-head"><div className="rb-label">{label}</div><div><h2>{title}</h2>{description && <p>{description}</p>}</div></div>;
}

export default function PortfolioHomepage() {
  return (
    <div className="rb-site" id="home">
      <style>{styles}</style>
      <header className="rb-header">
        <div className="rb-wrap rb-header-inner">
          <a className="rb-brand" href="#home" aria-label="Robert Billings home"><span className="rb-mark" aria-hidden="true">RB</span>Robert Billings</a>
          <nav className="rb-nav" aria-label="Main navigation">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
          <a className="rb-contact-link" href="#contact">Get in touch <Arrow /></a>
        </div>
      </header>
      <main>
        <section className="rb-hero" aria-labelledby="rb-hero-title">
          <div className="rb-wrap">
            <div className="rb-label rb-hero-kicker"><span className="rb-dot" /> Engineering · Technology · Operations</div>
            <div className="rb-hero-grid">
              <h1 id="rb-hero-title">Engineering with <span>business in mind.</span></h1>
              <aside className="rb-hero-aside" aria-label="Professional profile">
                <div><div className="rb-label rb-muted">Current role</div><p>SDV Tooling & Equipment<br />Controls Engineer<br />General Motors</p></div>
                <div><div className="rb-label rb-muted">Based in</div><p>Detroit metropolitan area</p></div>
                <div><div className="rb-label rb-muted">Education</div><p>Engineering Management, M.Eng. in progress<br />Penn State</p></div>
              </aside>
            </div>
            <div className="rb-hero-bottom">
              <p className="rb-intro">I'm Robert Billings. I bring technical depth and an operational perspective to complex engineering initiatives, with a focus on capital efficiency, cross-functional execution and building sustainable engineering capability.</p>
              <a className="rb-textlink" href="#work">Explore selected work <Arrow down /></a>
            </div>
          </div>
        </section>
        <div className="rb-wrap rb-practice">
          <div className="rb-practice-inner">
            <article className="rb-practice-item"><div className="rb-label">01 / Strategy</div><h2>Technical direction</h2><p>Connecting engineering decisions to operational priorities, cost and long-term value.</p></article>
            <article className="rb-practice-item"><div className="rb-label">02 / Execution</div><h2>Programme delivery</h2><p>Bringing complex workstreams, stakeholders and technical requirements together.</p></article>
            <article className="rb-practice-item"><div className="rb-label">03 / Leadership</div><h2>Building capability</h2><p>Developing people, strengthening alignment and enabling effective teams.</p></article>
          </div>
        </div>
        <section id="work" className="rb-section">
          <div className="rb-wrap">
            <SectionHeading label="01 / Selected initiatives" title="From technical decisions to operational impact." description="A selection of work across industrial systems, engineering delivery and manufacturing operations." />
            <div className="rb-work-list">
              {initiatives.map(item => <article className="rb-work-row" key={item.number}>
                <div className="rb-index">{item.number}</div>
                <div><div className="rb-label rb-muted">{item.category}</div><h3>{item.title}</h3><p>{item.summary}</p></div>
                <div className="rb-outcome"><div><div className="rb-label rb-muted">Business contribution</div><p>{item.outcome}</p></div><div className="rb-scope">{item.scope}</div></div>
              </article>)}
            </div>
            <p className="rb-note">Professional initiatives are described at a high level to respect employer confidentiality.</p>
          </div>
        </section>
        <section id="experience" className="rb-section rb-career">
          <div className="rb-wrap">
            <SectionHeading label="02 / Professional background" title="A foundation in engineering. A focus on leadership." />
            <div className="rb-career-layout">
              <aside className="rb-career-aside"><div className="rb-label rb-muted">Career trajectory</div><p>My background spans industrial automation, software development, manufacturing operations and team coordination. I am continuing to develop that foundation through graduate study in engineering management.</p><a className="rb-textlink" href="https://www.linkedin.com/in/robert--billings/" target="_blank" rel="noopener noreferrer">LinkedIn profile <Arrow /></a></aside>
              <div className="rb-timeline">
                {experience.map(item => <article className="rb-role" key={item.role}><div className="rb-role-meta"><span>{item.company}</span><span>{item.period}</span></div><h3>{item.role}</h3><p>{item.description}</p><div className="rb-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}
              </div>
              <div className="rb-education">
                <div><div className="rb-label rb-muted">Graduate education · In progress</div><h3>Master of Engineering Management</h3><p>Pennsylvania State University</p></div>
                <div><div className="rb-label rb-muted">Undergraduate education</div><h3>B.S. Software Engineering</h3><p>Pennsylvania State University</p></div>
              </div>
            </div>
          </div>
        </section>
        <section id="perspective" className="rb-section">
          <div className="rb-wrap">
            <SectionHeading label="03 / Perspective" title="How I approach engineering." description="The principles that guide my work, from technical design to the coordination of people and projects." />
            <div className="rb-perspectives">{perspectives.map(item => <article className="rb-perspective" key={item.number}><div className="rb-index">{item.number}</div><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
          </div>
        </section>
      </main>
      <footer id="contact" className="rb-footer">
        <div className="rb-wrap">
          <div className="rb-footer-main">
            <div><div className="rb-label">04 / Contact</div><h2>Good engineering starts with a conversation.</h2><p>I'm interested in connecting with people working across technology, engineering leadership and the future of manufacturing.</p></div>
            <div className="rb-footer-links">
              <a href="mailto:robert.billings.dev@gmail.com"><span>Email</span><Arrow /></a>
              <a href="https://www.linkedin.com/in/robert--billings/" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><Arrow /></a>
              <a href="https://github.com/robertjgvv" target="_blank" rel="noopener noreferrer"><span>GitHub</span><Arrow /></a>
            </div>
          </div>
          <div className="rb-footer-bottom"><span>© {new Date().getFullYear()} Robert Billings</span><span>Personal website · Views are my own.</span><a href="#home">Back to top ↑</a></div>
        </div>
      </footer>
    </div>
  );
}
