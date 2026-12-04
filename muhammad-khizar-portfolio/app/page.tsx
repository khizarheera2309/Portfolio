import Link from "next/link";

const linkedin = "https://www.linkedin.com/in/muhammadkhizar2309/";

const experiences = [
  { date: "2026 – Present", role: "President", org: "Punjab University Pharmaceutical Society (PUPS)", detail: "Leading an academic and research-focused student society, supporting student engagement, professional development, conferences and collaborations." },
  { date: "2026 – Present", role: "Global Regional Manager", org: "International Leadership Conference (ILC) 2.0", detail: "Supporting regional teams and contributing to international youth leadership engagement." },
  { date: "2026", role: "Youth Leader", org: "Combine Foundation — PUCP Chapter", detail: "Working to bridge the opportunity and guidance gap for young people through teamwork, volunteering and youth-led initiatives." },
  { date: "2026", role: "Champion", org: "OMLAS Champions Program — Phase II", detail: "Selected for a youth development program focused on inspiration, transformation and impact." },
  { date: "2026", role: "Graduate", org: "Aspire Leaders Program — Cohort 2", detail: "Completed the nine-week leadership development program and final assessment." },
  { date: "2026", role: "Campus Ambassador", org: "PTE Pakistan", detail: "Supporting awareness of international education opportunities." }
];

const research = [
  { type: "Review article · Sole author", title: "Limitations of Traditional Drug Development and Role of AI in Drug Development", status: "Review article", description: "Explores how artificial intelligence can contribute to target identification, drug discovery, clinical trials, personalised medicine and pharmacovigilance." },
  { type: "Research manuscript", title: "Bioavailability and Pharmacokinetics of Swellable-Film Coated Flavoxate HCl Double-Core Tablet", status: "Under review", description: "Research concerning the DCTK-FC-OPT-II formulation, including pharmacokinetic evaluation and in-vitro/in-vivo correlation." }
];

const awards = [
  "HEC Stipendium Hungaricum awardee",
  "2nd position — e-poster presentation, GCU pharmaceutical innovation and technology conference",
  "3rd position — 5th SCO Youth Innovation & Entrepreneurship Competition",
  "Gold recognition at the SCO Youth Innovation & Entrepreneurship Competition (selected among 32 from 350 nominations)",
  "2nd position — poster team, Pharma Arts Extravaganza 2026"
];

const service = [
  { name: "Shaukat Khanum Memorial Cancer Hospital & Research Centre", note: "Volunteer experience, including exposure to hospital departments and patient-centred activities." },
  { name: "Alkhidmat Foundation Pakistan", note: "Volunteer and ambassador engagement." },
  { name: "Pakistan Red Crescent Society", note: "Volunteer engagement in humanitarian and community service." }
];

const gallery = [
  { tag: "Conference", title: "GCU — Pharmaceutical Innovation & Technology", desc: "E-poster presentation · 2nd position" },
  { tag: "Society leadership", title: "PUPS Inductions & Academic Activities", desc: "Building an engaged student research community" },
  { tag: "Conference", title: "1st International SPARC 2026", desc: "Conference leadership and organisation" },
  { tag: "Healthcare", title: "Shaukat Khanum Volunteer Experience", desc: "Learning through service and patient-centred exposure" }
];

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="#home">MK<span>.</span></a>
        <div className="navlinks">
          <a href="#about">About</a><a href="#research">Research</a><a href="#leadership">Leadership</a><a href="#impact">Impact</a><a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-bg-mark">MK</div>
        <div className="hero-copy reveal">
          <p className="eyebrow"><span className="eyebrow-line" /> PHARM.D. STUDENT · RESEARCHER · LEADER</p>
          <h1>Muhammad<br/><em>Khizar.</em></h1>
          <p className="hero-lead">Exploring the intersection of pharmaceutical sciences, research, healthcare and global leadership.</p>
          <div className="hero-actions">
            <a className="button primary" href="#about">Explore my journey <span>↗</span></a>
            <a className="button secondary" href="/cv.pdf" download>Download CV <span>↓</span></a>
          </div>
          <div className="hero-meta"><span>LAHORE, PAKISTAN</span><span className="meta-dot">•</span><span>PUCP’27</span></div>
        </div>
        <div className="hero-visual reveal">
          <div className="portrait-frame">
            <div className="portrait-placeholder">
              <div className="portrait-monogram">MK</div>
              <span>YOUR PROFESSIONAL PORTRAIT</span>
              <small>Replace this placeholder with your photo</small>
            </div>
            <div className="portrait-caption"><span>01 / PROFILE</span><span>Pharmaceutical Sciences</span></div>
          </div>
          <div className="floating-note"><span className="note-icon">✳</span><div><b>Curiosity to contribution</b><small>Research · Service · Leadership</small></div></div>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO DISCOVER <span>↓</span></a>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="intro-grid">
          <h2>Driven by science.<br/><em>Guided by purpose.</em></h2>
          <div className="intro-text">
            <p className="large-copy">I am a Doctor of Pharmacy student at the Punjab University College of Pharmacy, University of the Punjab, Lahore, with a strong interest in research, higher education and meaningful healthcare impact.</p>
            <p>My journey brings together pharmaceutical research, student leadership, international youth development and community service. I aim to contribute to evidence-based healthcare and pursue advanced research opportunities, with the long-term goal of becoming an academic and researcher.</p>
            <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">Connect with me on LinkedIn <span>↗</span></a>
          </div>
        </div>
        <div className="facts-row">
          <div><b>Pharm.D.</b><span>Academic pathway</span></div>
          <div><b>Research</b><span>Evidence-led curiosity</span></div>
          <div><b>Leadership</b><span>Service through action</span></div>
          <div><b>Global</b><span>Learning beyond borders</span></div>
        </div>
      </section>

      <section className="education section tinted">
        <div className="section-kicker">02 / EDUCATION</div>
        <div className="education-card">
          <div className="education-mark">PU</div>
          <div><p className="card-overline">2022 – 2027 · EXPECTED</p><h3>Doctor of Pharmacy (Pharm.D.)</h3><p>Punjab University College of Pharmacy (PUCP)<br/>University of the Punjab, Lahore, Pakistan</p><span className="pill">PUCP’27</span></div>
          <div className="education-side"><span>ACADEMIC FOCUS</span><b>Pharmaceutical sciences<br/>Research & clinical practice</b></div>
        </div>
        <p className="fine-print">Please verify the study dates and expected graduation year before publishing.</p>
      </section>

      <section className="section research-section" id="research">
        <div className="section-kicker">03 / RESEARCH & PUBLICATIONS</div>
        <div className="section-heading"><h2>Questions worth<br/><em>investigating.</em></h2><p>My research interests centre on pharmaceutical innovation, drug development, pharmacokinetics and evidence-based approaches to healthcare.</p></div>
        <div className="research-list">
          {research.map((item, i) => <article className="research-card" key={item.title}>
            <div className="research-number">0{i+1}</div>
            <div className="research-content"><div className="card-overline">{item.type}</div><h3>{item.title}</h3><p>{item.description}</p><span className="status">{item.status}</span></div>
            <div className="research-arrow">↗</div>
          </article>)}
        </div>
        <div className="interest-tags"><span>RESEARCH INTERESTS</span><b>Artificial Intelligence in Drug Development</b><b>Pharmacokinetics & Bioavailability</b><b>Antimicrobial Resistance</b><b>Evidence-Based Pharmacy</b></div>
      </section>

      <section className="section leadership-section tinted" id="leadership">
        <div className="section-kicker">04 / LEADERSHIP & GLOBAL ENGAGEMENT</div>
        <div className="section-heading"><h2>Learning to lead.<br/><em>Leading to serve.</em></h2><p>Leadership, to me, is about creating opportunities, bringing people together and turning ideas into meaningful action.</p></div>
        <div className="timeline">
          {experiences.map((item, i) => <div className="timeline-item" key={item.org}>
            <div className="timeline-date">{item.date}</div><div className="timeline-node"><span /></div>
            <div className="timeline-body"><p className="card-overline">{item.role}</p><h3>{item.org}</h3><p>{item.detail}</p></div>
          </div>)}
        </div>
      </section>

      <section className="section impact-section" id="impact">
        <div className="section-kicker">05 / SERVICE & RECOGNITION</div>
        <div className="section-heading"><h2>Impact beyond<br/><em>the classroom.</em></h2><p>Community engagement and professional recognition have shaped how I understand service, teamwork and responsibility.</p></div>
        <div className="impact-grid">
          <div className="impact-panel"><div className="panel-label">COMMUNITY & HEALTHCARE</div>{service.map((s) => <div className="service-item" key={s.name}><span className="service-mark">＋</span><div><h3>{s.name}</h3><p>{s.note}</p></div></div>)}</div>
          <div className="impact-panel awards-panel"><div className="panel-label">SELECTED ACHIEVEMENTS</div>{awards.map((a, i) => <div className="award-item" key={a}><span>0{i+1}</span><p>{a}</p></div>)}</div>
        </div>
      </section>

      <section className="section gallery-section tinted" id="gallery">
        <div className="section-kicker">06 / CONFERENCES & EXPERIENCES</div>
        <div className="section-heading"><h2>Moments that<br/><em>move me forward.</em></h2><p>A selection of academic, leadership and service experiences. Add your own photographs to make this gallery personal.</p></div>
        <div className="gallery-grid">
          {gallery.map((g, i) => <article className={`gallery-card gallery-${i+1}`} key={g.title}>
            <div className="gallery-art"><span className="gallery-index">0{i+1}</span><span className="gallery-symbol">{["✳","⌘","◈","＋"][i]}</span><span className="gallery-label">{g.tag}</span></div>
            <div className="gallery-caption"><h3>{g.title}</h3><p>{g.desc}</p></div>
          </article>)}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-kicker">07 / LET’S CONNECT</div>
        <div className="contact-grid">
          <div><h2>Good work begins<br/>with a <em>conversation.</em></h2><p>Open to research collaborations, academic opportunities, conferences and meaningful youth initiatives.</p><a className="button primary" href={linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a></div>
          <form className="contact-form" action="mailto:YOUR_EMAIL@example.com" method="get" encType="text/plain">
            <label>Your name<input name="Name" required placeholder="Name"/></label>
            <label>Your email<input name="Email" type="email" required placeholder="Email address"/></label>
            <label>How can we connect?<textarea name="Message" rows={4} required placeholder="Write your message..."/></label>
            <button className="button form-button" type="submit">Prepare email <span>↗</span></button>
            <small>Before publishing, replace YOUR_EMAIL@example.com in this form with your preferred contact email. This form uses the visitor’s email application and does not store submissions.</small>
          </form>
        </div>
      </section>

      <footer className="footer"><a className="brand" href="#home">MK<span>.</span></a><p>© {new Date().getFullYear()} Muhammad Khizar. Built with purpose.</p><div><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/cv.pdf" download>CV ↓</a><a href="#home">Back to top ↑</a></div></footer>
    </main>
  );
}
