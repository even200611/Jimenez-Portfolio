import { useEffect, useState } from 'react'
import './portfolio.css'

const projects = [
  {
    title: 'React Calculator',
    description:
      'A responsive calculator web application built with ReactJS and Tailwind CSS. It provides basic arithmetic operations through a clean and user-friendly interface.',
    image: '/calculator.png',
    technologies: ['ReactJS', 'Tailwind CSS', 'JavaScript'],
    live: 'https://react-calculator-sable-psi.vercel.app/',
    github: 'https://github.com/even200611/react-calculator',
  },
  {
    title: 'To-Do List Web Application',
    description:
      'A task management web application created with ReactJS and Tailwind CSS. Users can add tasks, mark them as done or not done, delete tasks, and clear all tasks.',
    image: '/todo-list.png',
    technologies: ['ReactJS', 'Tailwind CSS', 'JavaScript'],
    live: 'https://todo-list-eight-wheat-86.vercel.app/',
    github: 'https://github.com/even200611/todo-list',
  },
  {
    title: 'Quiz Maker – Quiz Arena',
    description:
      'An interactive quiz creation and multiplayer learning platform where users can create quizzes, challenge friends, track scores, and compete on the leaderboard.',
    image: '/project-images/quiz-arena.webp',
    technologies: ['ReactJS', 'Tailwind CSS', 'JavaScript', 'Firebase'],
    live: 'https://quiz-arena-navy.vercel.app/',
    github: 'https://github.com/even200611/Quiz-Arena',
  },
  {
    title: 'Event Registration – Eventify',
    description:
      'An online event registration platform where users can discover events, register online, and manage their event participation.',
    image: '/project-images/eventify.webp',
    technologies: ['Web Application'],
    live: 'https://eventify-omega-eight.vercel.app/',
  },
  {
    title: 'NASH Printing & Repair Shop System',
    description:
      'A web-based management system for a printing and repair shop, featuring customer management, quotations, job orders, and payment records.',
    image: '/project-images/nash-printing-repair.webp',
    technologies: ['Web Application'],
    live: 'https://nash-printing-repair-shop.vercel.app/',
  },
  {
    title: 'TaskMate – To-Do List Website',
    description:
      'A task management website for organizing school activities, personal tasks, and daily tasks, with a dashboard for tracking completed and pending tasks. Created for DCIT 26 Laboratory 3.',
    image: '/project-images/taskmate.webp',
    technologies: ['Web Application'],
    live: 'https://taskmate-dcit26.vercel.app/',
  },
  {
    title: 'Piano Words',
    description:
      'A piano tiles-inspired game featuring falling tiles, interactive challenges, scoring, and meaningful life messages.',
    image: '/project-images/piano-words.webp',
    technologies: ['Web Game'],
    live: 'https://piano-words.vercel.app/',
  },
  {
    title: 'Love Shot',
    description:
      'A colorful romantic archery game built with React, where players aim and shoot arrows at moving hearts.',
    image: '/project-images/love-shot.webp',
    technologies: ['ReactJS'],
    live: 'https://love-shot.vercel.app/',
  },
]

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'Java',
  'Python',
  'ReactJS',
  'Bootstrap',
  'Tailwind CSS',
]


const email = 'stevenpepinojimenez@gmail.com'
const sections = ['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact']
const education = [
  ['2026 – 2027', 'Bachelor of Science in Information Technology', 'Cavite State University – Tanza Campus', 'Third Year College Student'],
  ['2022 – 2024', 'Senior High School', 'Tanza National Trade School', ''],
  ['2018 – 2022', 'Secondary Education', 'Jose Panganiban National High School', ''],
  ['2012 – 2018', 'Elementary Education', 'San Jose Elementary School', ''],
]
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [draftOpened, setDraftOpened] = useState(false)
  useEffect(() => {
    const close = e => { if (e.key === 'Escape') { setSelectedProject(null); setMenuOpen(false) } }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  const handleChange = e => { setForm({ ...form, [e.target.name]: e.target.value }); setDraftOpened(false) }
  const compose = e => {
    e.preventDefault()
    const subject = `Portfolio inquiry from ${form.name}`
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setDraftOpened(true)
  }
  const links = project => <div className="actions">
    <a className="btn primary" href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>
    {project.github && <a className="btn secondary" href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
  </div>
  return <div className="portfolio">
    <header className="topbar"><div className="wrap nav">
      <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>STEVEN<span>.</span></a>
      <button className="menu-toggle" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>Menu ☰</button>
      <nav className={menuOpen ? 'navlinks open' : 'navlinks'} aria-label="Main navigation">
        {sections.map(s => <a key={s} href={'#'+s.toLowerCase()} onClick={() => setMenuOpen(false)}>{s}</a>)}
      </nav>
    </div></header>
    <main>
      <section id="home" className="hero"><div className="wrap hero-grid">
        <div><div className="eyebrow"><i/> PORTFOLIO / WEB DEVELOPMENT</div>
          <h1>Steven P.<br/><em>Jimenez</em></h1>
          <p className="lead">BSIT student and web developer building practical, user-friendly digital experiences.</p>
          <div className="actions"><a className="btn primary" href="#projects">Explore projects →</a><a className="btn secondary" href="#contact">Contact me</a></div>
          <div className="hero-meta"><a href="https://github.com/even200611" target="_blank" rel="noreferrer">GitHub ↗</a><span>•</span> BSIT Student <span>•</span> Web Developer</div>
        </div>
        <div className="portrait-panel"><div className="portrait"><img src="/profile.png" alt="Steven P. Jimenez profile"/></div><div className="portrait-caption"><span className="dot"/> Learning & building</div></div>
      </div></section>
      <section id="about" className="section"><div className="wrap"><div className="section-head"><div className="kicker">01 / ABOUT</div><h2>Getting to know me</h2></div>
        <div className="two"><article className="panel"><h3>Who I am</h3><p>My name is Steven P. Jimenez, a third-year BSIT student at Cavite State University – Tanza Campus. I enjoy learning programming and building websites and applications that combine functionality with clean design.</p><p>I am continuously improving my skills in web development, programming, and modern technologies while working on academic and personal projects.</p></article>
        <article className="panel"><h3>Interests</h3><div className="chips">{['Web Development','Programming','UI Design','Technology','Problem Solving','Learning New Skills'].map(x=><span key={x}>{x}</span>)}</div></article></div>
      </div></section>
      <section id="skills" className="section tinted"><div className="wrap"><div className="section-head"><div className="kicker">02 / SKILLS</div><h2>Technologies I use</h2></div><div className="skill-grid">{skills.map((s,i)=><div className="skill" key={s}><small>{String(i+1).padStart(2,'0')}</small><strong>{s}</strong></div>)}</div></div></section>
      <section id="projects" className="section"><div className="wrap"><div className="section-head"><div className="kicker">03 / PROJECTS</div><h2>Selected work</h2><p>Academic and personal projects, from web applications to interactive games.</p></div>
        <div className="project-grid">{projects.map(project=><article className="project" key={project.title}>
          <button className="project-image" onClick={()=>setSelectedProject(project)} aria-label={'View details: '+project.title}><img src={project.image} alt={project.title} loading="lazy"/></button>
          <div className="project-body"><h3>{project.title}</h3><div className="tags">{project.technologies.map(t=><span key={t}>{t}</span>)}</div><p>{project.description}</p><div className="project-actions"><button className="btn secondary" onClick={()=>setSelectedProject(project)}>View details</button><a className="btn primary" href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>{project.github && <a className="btn secondary" href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}</div></div>
        </article>)}</div></div></section>
      <section id="resume" className="section tinted"><div className="wrap"><div className="section-head"><div className="kicker">04 / RESUME</div><h2>Education & background</h2></div><div className="timeline">{education.map(([year,title,school,note])=><article className="panel" key={title}><div className="kicker">{year}</div><h3>{title}</h3><p>{school}</p>{note && <p>{note}</p>}</article>)}</div><button className="btn primary print" onClick={()=>window.print()}>Print / Save as PDF</button></div></section>
      <section id="contact" className="section"><div className="wrap"><div className="section-head"><div className="kicker">05 / CONTACT</div><h2>Let’s connect</h2><p>For job opportunities, projects, or collaboration, send me an email.</p></div><div className="two"><article className="panel"><h3>Contact information</h3><p>Email</p><a className="contact-link" href={'mailto:'+email}>{email}</a><p>GitHub</p><a className="contact-link" href="https://github.com/even200611" target="_blank" rel="noreferrer">github.com/even200611 ↗</a><p>Location</p><strong>Cavite, Philippines</strong></article>
      <form className="panel contact-form" onSubmit={compose}><h3>Write a message</h3><label>Your name<input required name="name" value={form.name} onChange={handleChange} placeholder="Full name"/></label><label>Your email<input required type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com"/></label><label>Message<textarea required name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Tell me about your opportunity..."/></label><button className="btn primary" type="submit">Open Gmail draft ↗</button><p className="hint">Opens Gmail in a new tab. Review and press Send there. You can also use the email link.</p>{draftOpened && <p role="status" className="hint">Gmail draft requested. If no tab opened, allow pop-ups or use the email link. Your message has not been sent yet.</p>}</form></div></div></section>
    </main><footer><div className="wrap">© 2026 Steven P. Jimenez <span>Built with ReactJS</span></div></footer>
    {selectedProject && <div className="overlay" onClick={()=>setSelectedProject(null)}><div className="dialog" role="dialog" aria-modal="true" aria-label={selectedProject.title} onClick={e=>e.stopPropagation()}><button className="close" autoFocus onClick={()=>setSelectedProject(null)} aria-label="Close details">×</button><div className="kicker">PROJECT DETAILS</div><h3>{selectedProject.title}</h3><img src={selectedProject.image} alt={selectedProject.title}/><p>{selectedProject.description}</p><div className="tags">{selectedProject.technologies.map(t=><span key={t}>{t}</span>)}</div>{links(selectedProject)}</div></div>}
  </div>
}
export default App
