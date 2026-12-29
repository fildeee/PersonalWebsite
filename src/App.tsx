import { lazy, Suspense, useEffect, useState } from 'react'
import './App.css'
import sunrisePreview from './assets/SunrisePreview.mov'
import gremlinPreview from './assets/gremlinpreview.mov'
import walkASmilePreview from './assets/walkasmilepreview.png'
import tankMatesPreview from './assets/tankmatespreview.png'

const GremlinGrove = lazy(() => import('./components/GremlinGrove'))

/* ---------- Icons ---------- */

type IconProps = { size?: number }

const iconBase = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

function GithubIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

function LinkedinIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function MailIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

function DownloadIcon({ size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase}>
      <path d="M12 3v12" />
      <polyline points="7,10 12,15 17,10" />
      <path d="M5 20h14" />
    </svg>
  )
}

function ArrowUpRightIcon({ size = 14 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase}>
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7,7 17,7 17,17" />
    </svg>
  )
}

function PlayIcon({ size = 14 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase}>
      <polygon points="7,4 19,12 7,20" />
    </svg>
  )
}

function XIcon({ size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...iconBase}>
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  )
}

/* ---------- Content ---------- */

const EMAIL = 'masroor.muntasir@gmail.com'
const GITHUB = 'https://github.com/fildeee'
const LINKEDIN = 'https://linkedin.com/in/masroormuntasir'
const RESUME = '/Masroor-Muntasir-Resume.pdf'

const navItems = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

const experience = [
  {
    company: 'Skill Samurai',
    role: 'Programming & Robotics Instructor',
    location: 'Burwood, NSW',
    date: 'Aug 2023 – Present',
    points: [
      'Teach Python, Java and C with an emphasis on software engineering best practices, analytical thinking and problem solving, across a wide range of ages and experience levels.',
      'Design and deliver workshops in application development and robotics, adapting technical content for both technical and non-technical audiences.',
    ],
  },
  {
    company: 'IT Support Pals',
    role: 'Software Engineer / Consultant (Internship)',
    location: 'Chippendale, NSW',
    date: 'Nov 2024 – Feb 2025',
    points: [
      'Delivered a production web application on time in a 9-week sprint, working across the full stack (React, Node.js, Firebase) in an Agile team of 5 engineers.',
      'Contributed to code reviews and CI/CD, and kept stakeholders aligned through regular progress updates, turning client feedback into actionable requirements.',
    ],
  },
  {
    company: 'Asiga',
    role: 'Software Engineer (Capstone)',
    location: 'Alexandria, NSW',
    date: 'Aug 2024 – Nov 2024',
    points: [
      'Developed algorithms for automatic support-structure generation for 3D models in STL and SLC formats, built as modular, reusable Python components.',
      'Raised test coverage from 43% to 94% over 12 weeks by authoring end-to-end, unit and non-functional tests, with client feedback built directly into acceptance criteria.',
    ],
  },
]

type Project = {
  name: string
  tagline: string
  desc: string
  stack: string[]
  site?: string
  repo?: string
  playable?: boolean
  video?: string
  image?: string
  cover?: boolean
}

const featuredProjects: Project[] = [
  {
    name: 'Sunrise',
    tagline: 'Conversation trainer',
    desc: 'Helps people practise eye contact and vocal projection by speaking with avatars in realistic scenarios. Scores are stored per session so users can track their progress over time.',
    stack: ['React', 'Node.js', 'Firebase', 'CSS'],
    site: 'https://sunshineapplication.pages.dev/',
    video: sunrisePreview,
  },
  {
    name: 'TankMates',
    tagline: 'Aquarium stocking calculator',
    desc: 'Enter a tank, filter and fish to instantly check stocking level, filtration and compatibility across 300+ species. All calculation logic is pure, unit-tested TypeScript, separate from the UI.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    site: 'https://tankmates.vercel.app/',
    repo: 'https://github.com/fildeee/tankmates',
    image: tankMatesPreview,
    cover: true,
  },
  {
    name: 'Walk a Smile',
    tagline: 'Charity event website',
    desc: 'An event site for a charity walk supporting cerebral palsy research, with sponsor, volunteer and donation flows. Built as a design and engineering demo.',
    stack: ['React', 'TypeScript', 'Vite'],
    site: 'https://walkasmile.vercel.app/',
    repo: 'https://github.com/fildeee/walk_a_smile',
    image: walkASmilePreview,
  },
  {
    name: 'Gremlin Grove',
    tagline: 'Browser game',
    desc: 'A dungeon crawler originally written in Java, ported to TypeScript and p5.js so it runs in the browser. Dodge gremlins, break bricks and find the exit.',
    stack: ['TypeScript', 'p5.js', 'Java'],
    playable: true,
    video: gremlinPreview,
  },
]

const otherProjects: Project[] = [
  {
    name: 'KirchhoffNet Toolbox',
    tagline: 'Research platform',
    desc: 'A Python simulation toolbox for analogue KirchhoffNet neural networks, built around a physics-based device model, with automated benchmarking and evaluation pipelines.',
    stack: ['Python', 'PyTorch', 'SciPy', 'NumPy'],
    repo: 'https://github.com/fildeee/KirchoffNetToolbox',
  },
  {
    name: 'DOLMA',
    tagline: 'AI personal assistant',
    desc: 'Natural-language calendar management with schedule optimisation and conflict resolution, built on the OpenAI API. I owned the full system architecture.',
    stack: ['Python', 'React', 'OpenAI API', 'REST'],
    repo: 'https://github.com/fildeee/ELEC5620_DOLMA',
  },
]

const skillGroups = [
  { label: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Responsive design'] },
  { label: 'Backend & data', items: ['Python', 'Django', 'Node.js', 'REST APIs', 'Firebase', 'Supabase', 'SQL', 'JWT'] },
  { label: 'Testing & DevOps', items: ['TDD', 'CI/CD', 'Git', 'AWS', 'Agile', 'System design'] },
  { label: 'AI', items: ['OpenAI API', 'LLM integration', 'Prompt engineering', 'Claude Code'] },
]

/* ---------- Components ---------- */

function ProjectLinks({ project, onPlay }: { project: Project; onPlay: () => void }) {
  if (!project.site && !project.repo && !project.playable) return null
  return (
    <div className="project-links">
      {project.site && (
        <a className="text-link" href={project.site} target="_blank" rel="noreferrer">
          Live site <ArrowUpRightIcon />
        </a>
      )}
      {project.repo && (
        <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
          Source <ArrowUpRightIcon />
        </a>
      )}
      {project.playable && (
        <button type="button" className="text-link" onClick={onPlay}>
          Play in browser <PlayIcon />
        </button>
      )}
    </div>
  )
}

function App() {
  const [active, setActive] = useState('')
  const [showGame, setShowGame] = useState(false)

  useEffect(() => {
    if (!showGame) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGame(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [showGame])

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 },
    )
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) spyObserver.observe(el)
    })

    return () => {
      revealObserver.disconnect()
      spyObserver.disconnect()
    }
  }, [])

  return (
    <div className="site" id="top">
      <header className="nav">
        <div className="nav-inner">
          <a href="#top" className="nav-logo">Masroor Muntasir</a>
          <nav className="nav-links" aria-label="Primary">
            {navItems.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className={active === id ? 'active' : ''}>
                {label}
              </a>
            ))}
          </nav>
          <a className="btn btn-small btn-secondary" href={RESUME} download>
            Resume <DownloadIcon size={14} />
          </a>
        </div>
      </header>

      <main className="container">
        {/* Hero */}
        <section className="hero" aria-labelledby="hero-title">
          <p className="status">
            <span className="status-dot" aria-hidden="true" />
            Open to graduate &amp; junior engineering roles
          </p>
          <h1 id="hero-title">
            Software engineer building reliable, user-focused web products.
          </h1>
          <p className="hero-lede">
            I'm Masroor, a Software Engineering (Honours) graduate from the University of Sydney.
            I work across the full stack, from React and TypeScript on the front end to Python and Node.js
            on the back end, and I care about well-tested code that ships on time.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">View my work</a>
            <a className="btn btn-secondary" href={RESUME} download>
              Download resume <DownloadIcon />
            </a>
          </div>
          <ul className="hero-meta">
            <li>Sydney, Australia</li>
            <li>Australian citizen</li>
            <li>
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            </li>
            <li>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} aria-label="Email"><MailIcon /></a>
            </li>
          </ul>
        </section>

        {/* Experience */}
        <section id="experience" className="section reveal" aria-labelledby="experience-title">
          <div className="section-head">
            <h2 id="experience-title">Experience</h2>
          </div>
          <ol className="timeline">
            {experience.map((job) => (
              <li className="job" key={job.company}>
                <div className="job-when">
                  <span>{job.date}</span>
                  <span className="muted">{job.location}</span>
                </div>
                <div className="job-body">
                  <h3>
                    {job.role} <span className="job-company">· {job.company}</span>
                  </h3>
                  <ul>
                    {job.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Projects */}
        <section id="projects" className="section reveal" aria-labelledby="projects-title">
          <div className="section-head">
            <h2 id="projects-title">Selected projects</h2>
            <a className="text-link" href={GITHUB} target="_blank" rel="noreferrer">
              More on GitHub <ArrowUpRightIcon />
            </a>
          </div>

          <div className="project-grid">
            {featuredProjects.map((project) => (
              <article className="project-card" key={project.name}>
                <div className={`project-media${project.image && !project.cover ? ' project-media--image' : ''}`}>
                  {project.video && (
                    <video src={project.video} autoPlay loop muted playsInline preload="metadata" aria-hidden="true" />
                  )}
                  {project.image && <img src={project.image} alt={`${project.name} screenshot`} loading="lazy" />}
                </div>
                <div className="project-body">
                  <p className="eyebrow">{project.tagline}</p>
                  <h3>{project.name}</h3>
                  <p className="project-desc">{project.desc}</p>
                  <ul className="tags" aria-label="Tech stack">
                    {project.stack.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                  <ProjectLinks project={project} onPlay={() => setShowGame(true)} />
                </div>
              </article>
            ))}
          </div>

          <div className="other-projects">
            {otherProjects.map((project) => (
              <article className="other-project" key={project.name}>
                <div>
                  <p className="eyebrow">{project.tagline}</p>
                  <h3>{project.name}</h3>
                  <p className="project-desc">{project.desc}</p>
                  <ul className="tags" aria-label="Tech stack">
                    {project.stack.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </div>
                <ProjectLinks project={project} onPlay={() => setShowGame(true)} />
              </article>
            ))}
          </div>
        </section>

        {/* Skills & education */}
        <section id="skills" className="section reveal" aria-labelledby="skills-title">
          <div className="section-head">
            <h2 id="skills-title">Skills &amp; education</h2>
          </div>
          <div className="skills-layout">
            <dl className="skill-groups">
              {skillGroups.map((g) => (
                <div className="skill-group" key={g.label}>
                  <dt>{g.label}</dt>
                  <dd>
                    <ul className="tags">
                      {g.items.map((s) => <li key={s}>{s}</li>)}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
            <aside className="education">
              <p className="eyebrow">Education</p>
              <h3>The University of Sydney</h3>
              <p>Bachelor of Engineering (Honours), Software Engineering</p>
              <p className="muted">Honours Class II, Division 1 (Distinction) · Graduated Jan 2026</p>
              <p className="education-note">
                Outside of work I train MMA and spend time at the gym. I like the discipline,
                and it carries over to how I approach engineering problems.
              </p>
            </aside>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact reveal" aria-labelledby="contact-title">
          <h2 id="contact-title">Let's work together</h2>
          <p>
            I'm currently looking for graduate and junior software engineering roles in Sydney or remote.
            If you think I'd be a good fit for your team, I'd love to hear from you.
          </p>
          <div className="contact-actions">
            <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
              <MailIcon /> {EMAIL}
            </a>
          </div>
          <div className="contact-socials">
            <a className="btn btn-secondary" href={LINKEDIN} target="_blank" rel="noreferrer">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a className="btn btn-secondary" href={GITHUB} target="_blank" rel="noreferrer">
              <GithubIcon size={16} /> GitHub
            </a>
            <a className="btn btn-secondary" href={RESUME} download>
              <DownloadIcon /> Resume
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>© 2026 Masroor Muntasir</p>
        </div>
      </footer>

      {showGame && (
        <div className="game-modal-overlay" onClick={() => setShowGame(false)}>
          <div
            className="game-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Gremlin Grove"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="game-modal-head">
              <span>Gremlin Grove</span>
              <button type="button" className="icon-btn" onClick={() => setShowGame(false)} aria-label="Close game">
                <XIcon />
              </button>
            </div>
            <Suspense fallback={<div className="gremlin-grove-canvas game-loading">Loading…</div>}>
              <GremlinGrove />
            </Suspense>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
