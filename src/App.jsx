import './App.css'

const projects = [
  {
    number: '01',
    name: 'CRPAS',
    github: 'https://github.com/samthaka/crpas',
    type: 'Climate-aware agriculture',
    description:
      'A Django and PostgreSQL advisory platform for farmers featuring GPS field mapping, Open-Meteo weather/soil ingestion, Groq AI crop guidance, and scheduled multi-channel risk alerts via web, email, and SMS..',
    tags: ['Python', 'Django', 'PostgreSQL', 'Open-Meteo', 'GIS', 'Docker', ],
    visual: 'agriculture',
    artwork: {
      label: 'CLIMATE / FIELD INSIGHTS',
      overline: 'CLIMATE-READY FARMING',
      title: 'Turn local data into farm advice.',
      steps: ['Map farm', 'Assess conditions', 'Get crop advice'],
    },
  },
  {
    number: '02',
    name: 'SMS Gateway',
    github: 'https://github.com/samthaka/sms_gateway',
    type: 'Desktop · Android SMS',
    description:
      'A local-first desktop and Android SMS gateway for bulk spreadsheet campaigns, eliminating third-party gateway fees with QR device pairing, an offline-resilient SQLite queue, and real-time delivery tracking..',
    tags: ['TypeScript', 'Electron', 'React Native', 'Kotlin', 'SQLite'],
    visual: 'sms',
    artwork: {
      label: 'LOCAL / MOBILE MESSAGING',
      overline: 'ANDROID SMS GATEWAY',
      title: 'Send messages from your desktop.',
      steps: ['Pair device', 'Queue messages', 'Track delivery'],
    },
  },
  {
    number: '03',
    name: 'E-commerce System',
    github: 'https://github.com/samthaka/E-Commerce',
    live: 'https://ecommerce.samthaka.com/',
    type: 'Online store · Payments & shipping',
    description:
      'A multi-vendor Django storefront featuring Google OAuth, a Redis-cached product catalog, Stripe checkout, and Shippo shipment tracking-served via Gunicorn and Nginx.',
    tags: ['Python', 'Django', 'MySQL', 'Redis', 'Jenkins', 'Docker', 'Nginx'],
    visual: 'commerce',
    artwork: {
      label: 'SHOP / PAYMENTS / DELIVERY',
      overline: 'E-COMMERCE',
      title: 'From product to delivery.',
      steps: ['Browse products', 'Pay securely', 'Track shipment'],
    },
  },
  {
    number: '04',
    name: 'MatchCV',
    github: 'https://github.com/samthaka/matchcv',
    type: 'Resume parsing · Candidate tools',
    description:
      'A React and TypeScript resume workspace backed by an Express API with verified auth, PDF/DOCX extraction, schema-validated Gemini restructuring, and versioned draft previews.',
    tags: ['React', 'TypeScript', 'Express', 'MongoDB', 'Docker', 'Kubernetes'],
    visual: 'matchcv',
    artwork: {
      label: 'RESUME / PARSING / DRAFT',
      overline: 'RESUME PARSING',
      title: 'Turn a resume into a structured draft.',
      steps: ['Create account', 'Parse resume', 'Review draft'],
    },
  },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={diagonal ? 'arrow-icon arrow-icon--diagonal' : 'arrow-icon'}
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

function ProjectArtwork({ project }) {
  return (
    <div className={`project-artwork project-artwork--${project.visual}`} aria-hidden="true">
      <div className="artwork-window">
        <div className="artwork-header">
          <span>{project.artwork.label}</span>
          <span>{project.number}-{String(projects.length).padStart(2, '0')}</span>
        </div>
        <div className="artwork-content">
          <span className="artwork-overline">{project.artwork.overline}</span>
          <strong>{project.artwork.title}</strong>
          <div className="artwork-flow">
            {project.artwork.steps.map((step, index) => (
              <span className="artwork-step" key={step}>
                <i>{String(index + 1).padStart(2, '0')}</i>
                {step}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card project-card--${project.visual}`}>
      <div className={`project-preview preview--${project.visual}`}>
        <span className="preview-number">{project.number} / {String(projects.length).padStart(2, '0')}</span>
        <div className="project-links">
          {project.live && (
            <a
              className="project-link"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} live`}
            >
              Live <ArrowIcon diagonal />
            </a>
          )}
          <a
            className="project-link"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.name} on GitHub`}
          >
            GitHub <ArrowIcon diagonal />
          </a>
        </div>
        <br />
        <p className="preview-description">{project.description}</p>
        <br />
        <ProjectArtwork project={project} />
      </div>
      <div className="project-info">
        <div className="project-heading">
          <div>
            <span className="project-type">{project.type}</span>
            <h3>{project.name}</h3>
          </div>
        </div>
        <ul className="tag-list" aria-label="Technologies">
          {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </article>
  )
}

function App() {
  return (
    <main>
      <header className="site-header page-wrap">
        <a className="wordmark" href="#home" aria-label="Samuel Thaka home">
          <span className="wordmark-mark">s<span>.</span></span>
          <span className="wordmark-name">Samuel Thaka</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a
            href="https://drive.google.com/file/d/1BVKFB8vKuCqqI4WU3_UpJxi32_P5mXwi/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer">
            Resume
          <ArrowIcon diagonal /></a>
          <a href="#work">Work <span>{String(projects.length).padStart(2, '0')}</span></a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="mailto:samuelthaka9@gmail.com">Get in touch <ArrowIcon diagonal /></a>
        </nav>
      </header>

      <section className="hero page-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">FULL-STACK DEVELOPMENT <span className="eyebrow-divider">/</span> DevOps</div>
          <h2>Building reliable<br /> <span className="hero-highlight">systems<span className="hero-period">.</span></span></h2>
          <div className="hero-bottom">
            <p>Hello, I&apos;m Samuel Thaka, a full-stack developer and DevOps engineer adept in building resilient web applications, automated workflows and hosting solutions.</p>
            <a href="#work" className="text-link">Explore my work <ArrowIcon /></a>
          </div>
        </div>
        <img className="hero-portrait" src={`${import.meta.env.BASE_URL}image-5.jpg`} alt="Samuel Thaka" />
        <div className="hero-side-note" aria-hidden="true">
          <span>SOFTWARE</span><i /><span>DATA</span><i /><span>DEVOPS</span>
        </div>
        <div className="hero-index" aria-hidden="true">SAMUEL THAKA - PORTFOLIO</div>
      </section>

      <section className="work-section page-wrap" id="work">
        <div className="section-heading">
          <div>
            <span className="section-kicker">PROJECTS & APPLICATIONS <span>↘</span></span>
            <h3>My work<span className="heading-period">.</span></h3>
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
        </div>
      </section>

      <section className="career-section page-wrap" id="experience">
        <div className="section-heading">
          <div>
            <span className="section-kicker">WORK & EDUCATION</span>
            <h2>Experience<span className="heading-period">.</span></h2>
          </div>
          <p>Hands-on software development and<br />first-line technical support.</p>
        </div>
        <div className="career-grid">
          <div className="career-history">
            <article className="career-card">
              <div className="career-card-heading">
                <div>
                  <span className="project-type">MAY 2025 - AUGUST 2025</span>
                  <h3>Software Developer &amp; IT Support</h3>
                </div>
                <span className="career-location">THIKA, KENYA</span>
              </div>
              <p className="career-organization">Trail My Car (TMC)</p>
              <ul className="experience-list">
                <li>Built a local Flask dashboard with Python and Playwright to automate vehicle, tracker, and payment record checks across two web portals.</li>
                <li>Added SQLite record storage, Excel imports, and resume/retry support to streamline daily lookups.</li>
                <li>Deployed and maintained Windows software, and troubleshot staff workstations, applications, printers, and network issues.</li>
              </ul>
            </article>
            <article className="career-card">
              <div className="career-card-heading">
                <div>
                  <span className="project-type">JULY 2025 - AUGUST 2025 · CONTRACT</span>
                  <h3>Contract Software Developer</h3>
                </div>
                <span className="career-location">REMOTE</span>
              </div>
              <p className="career-organization">Global Media Monitoring Project (GMMP) — reports-2025</p>
              <ul className="experience-list">
                <li>Configured Django and Docker reporting defaults for the 2025 and 2020 historical benchmarks, and upgraded PostgreSQL from 9.6 to 14.</li>
                <li>Rebuilt historical data lookups and fuzzy label/key matching across dozens of report sheets and JSON structures, preventing valid data from being dropped during imports.</li>
                <li>Reviewed existing code, identified and fixed bugs, and added primary-, secondary-, and tertiary-level cross-tabulations for gender-based violence reports.</li>
              </ul>
            </article>
          </div>
          <article className="career-card education-card">
            <span className="project-type">EDUCATION</span>
            <h3>Bachelor of Science in Computer Science</h3>
            <p className="career-organization">Graduating December 2026</p>
          </article>
        </div>
      </section>

      <section className="skills-section page-wrap" id="skills" aria-labelledby="skills-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker">TECHNICAL TOOLKIT</span>
            <h2 id="skills-title">Skills<span className="heading-period">.</span></h2>
          </div>
          <p>Tools and technologies<br />from my recent work.</p>
        </div>
        <div className="skills-grid">
          <div className="skill-group">
            <h3>Languages</h3>
            <p>Python, JavaScript, TypeScript, SQL, Kotlin</p>
          </div>
          <div className="skill-group">
            <h3>Frontend</h3>
            <p>React, Bootstrap, HTML, CSS</p>
          </div>
          <div className="skill-group">
            <h3>Backend</h3>
            <p>Django, Flask, Node.js, Express</p>
          </div>
          <div className="skill-group">
            <h3>Mobile & Desktop</h3>
            <p>React Native, Electron</p>
          </div>
          <div className="skill-group">
            <h3>Databases & Caching</h3>
            <p>PostgreSQL, MySQL, MongoDB, Redis, SQLite</p>
          </div>
          <div className="skill-group">
            <h3>Cloud Services & DevOps Tools</h3>
            <p>AWS, Git, GitHub, Docker, Kubernetes, Postman, Jenkins</p>
          </div>
        </div>
      </section>

      <section className="about-section page-wrap" id="about">
        <div className="about-label">
          <div className="about-label-content">
            <span className="section-kicker">ABOUT SAMUEL</span>
          </div>
          <div className="social-links" aria-label="Social profiles">
            <a
              href="https://www.linkedin.com/in/samthaka"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Samuel Thaka on LinkedIn"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect width="24" height="24" rx="3" fill="currentColor" />
                <path d="M6.6 9.5v8.2H9V9.5H6.6Zm1.2-4.1a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM11 17.7h2.4v-4.1c0-1.08.2-2.13 1.55-2.13 1.32 0 1.34 1.24 1.34 2.2v4.03h2.4v-4.55c0-2.24-.48-3.96-3.1-3.96-1.26 0-2.1.69-2.44 1.35h-.03V9.5H11v8.2Z" fill="#171c24" />
              </svg>
            </a>
            <a
              href="https://github.com/samthaka"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Samuel Thaka on GitHub"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path fill="currentColor" fillRule="evenodd" d="M12 1.5A10.5 10.5 0 0 0 8.68 21.95c.53.1.72-.23.72-.51 0-.25-.01-1.08-.01-1.96-2.94.64-3.56-1.25-3.56-1.25-.48-1.22-1.17-1.55-1.17-1.55-.96-.65.07-.64.07-.64 1.07.08 1.63 1.1 1.63 1.1.94 1.61 2.47 1.15 3.07.88.09-.68.37-1.15.67-1.41-2.35-.27-4.82-1.17-4.82-5.22 0-1.15.41-2.09 1.09-2.83-.11-.27-.47-1.35.1-2.81 0 0 .89-.29 2.91 1.08A10.1 10.1 0 0 1 12 6.3c.9 0 1.8.12 2.64.35 2.02-1.37 2.91-1.08 2.91-1.08.58 1.46.21 2.54.1 2.81.68.74 1.09 1.68 1.09 2.83 0 4.06-2.48 4.94-4.84 5.2.38.33.72.97.72 1.96 0 1.42-.01 2.56-.01 2.91 0 .28.19.62.73.51A10.5 10.5 0 0 0 12 1.5Z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
          <span className="about-scribble" aria-hidden="true">✳</span>
        </div>
        <div className="about-copy">
          <h2>Full-stack software developer and DevOps engineer focused on building resilient applications and automated deployment pipelines.</h2>
          <div className="about-bottom">
            <p>Experienced in designing responsive frontends, REST APIs, and database-backed services, and deploying them behind Linux, Nginx, Docker, and reverse-proxy infrastructure.</p>
            <a href="mailto:samuelthaka9@gmail.com" className="contact-button">Get in touch <span>Email Samuel <ArrowIcon diagonal /></span></a>
          </div>
        </div>
      </section>

      <footer className="site-footer page-wrap">
        <span>© 2026 Samuel Thaka</span>
      </footer>
    </main>
  )
}

export default App
