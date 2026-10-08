import { useState } from 'react'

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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
    setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.message) {
      return
    }

    setSubmitted(true)
    setForm({
      name: '',
      email: '',
      message: '',
    })
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a
            href="#home"
            className="text-xl font-black tracking-wide text-white"
            onClick={closeMenu}
          >
            STEVEN<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact'].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-slate-300 transition hover:text-cyan-400"
                >
                  {item}
                </a>
              )
            )}
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-white/10 px-3 py-2 text-slate-200 md:hidden"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950 px-6 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              {['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact'].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={closeMenu}
                    className="text-slate-300 transition hover:text-cyan-400"
                  >
                    {item}
                  </a>
                )
              )}
            </div>
          </div>
        )}
      </nav>

      <main>
        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
        >
          <div className="absolute left-0 top-32 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
            <div>
              <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Welcome to my portfolio
              </p>

              <h1 className="text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
                Hi, I'm <span className="text-cyan-400">Steven</span>
                <br />
                P. Jimenez
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                A third-year Bachelor of Science in Information Technology
                student passionate about web development, programming, and
                creating useful digital experiences.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-300"
                >
                  View My Projects
                </a>

                <a
                  href="#contact"
                  className="rounded-xl border border-white/15 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-8 flex gap-5 text-sm text-slate-400">
                <a
                  href="https://github.com/even200611"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-cyan-400"
                >
                  GitHub
                </a>
                <span>•</span>
                <span>BSIT Student</span>
                <span>•</span>
                <span>Web Developer</span>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl" />
                <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-cyan-400/40 bg-slate-900 shadow-2xl shadow-cyan-500/20 sm:h-96 sm:w-96">
                  <img
                    src="/profile.png"
                    alt="Steven P. Jimenez profile"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur">
                  <p className="text-xs uppercase tracking-widest text-slate-400">
                    Currently
                  </p>
                  <p className="mt-1 font-bold text-cyan-400">
                    Learning & Building
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-t border-white/10 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
                About Me
              </p>
              <h2 className="mt-3 text-4xl font-black sm:text-5xl">
                Getting to know me
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-2xl font-bold">Who I Am</h3>
                <p className="mt-5 leading-8 text-slate-300">
                  My name is Steven P. Jimenez, a third-year BSIT student at
                  Cavite State University – Tanza Campus. I enjoy learning
                  programming and building websites and applications that
                  combine functionality with clean design.
                </p>
                <p className="mt-4 leading-8 text-slate-300">
                  I am continuously improving my skills in web development,
                  programming, and modern technologies while working on
                  academic and personal projects.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-2xl font-bold">Interests</h3>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  {[
                    'Web Development',
                    'Programming',
                    'UI Design',
                    'Technology',
                    'Problem Solving',
                    'Learning New Skills',
                  ].map((interest) => (
                    <div
                      key={interest}
                      className="rounded-xl border border-cyan-400/10 bg-slate-900/70 p-4 text-sm text-slate-300 transition hover:-translate-y-1 hover:border-cyan-400/40"
                    >
                      {interest}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="border-t border-white/10 bg-slate-900/40 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
                My Skills
              </p>
              <h2 className="mt-3 text-4xl font-black sm:text-5xl">
                Technologies I use
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 hover:bg-cyan-400/5"
                >
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 font-black text-cyan-400">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-bold text-slate-200 group-hover:text-cyan-400">
                    {skill}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="border-t border-white/10 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Work Samples
              </p>
              <h2 className="mt-3 text-4xl font-black sm:text-5xl">
                Featured Projects
              </h2>
              <p className="mt-4 max-w-2xl text-slate-400">
                A selection of my academic and personal web development
                projects.
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <div
                  key={project.title}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
                >
                  <div className="aspect-video overflow-hidden bg-slate-900">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-7">
                    <h3 className="text-2xl font-bold">{project.title}</h3>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="mt-5 leading-7 text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
                      >
                        View Details
                      </button>

                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-cyan-400/40 px-5 py-3 text-sm font-bold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950"
                      >
                        Live Demo
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-slate-300 transition hover:border-white/30 hover:text-white"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="resume" className="border-t border-white/10 bg-slate-900/40 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Resume
              </p>
              <h2 className="mt-3 text-4xl font-black sm:text-5xl">
                Education & Background
              </h2>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <p className="text-sm font-semibold text-cyan-400">
                  2026 – 2027
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  Bachelor of Science in Information Technology
                </h3>
                <p className="mt-2 text-slate-400">
                  Cavite State University – Tanza Campus
                </p>
                <p className="mt-4 text-slate-300">
                  Third Year College Student
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <p className="text-sm font-semibold text-cyan-400">
                  2022 – 2024
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  Senior High School
                </h3>
                <p className="mt-2 text-slate-400">
                  Tanza National Trade School
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <p className="text-sm font-semibold text-cyan-400">
                  2018 – 2022
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  Secondary Education
                </h3>
                <p className="mt-2 text-slate-400">
                  Jose Panganiban National High School
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <p className="text-sm font-semibold text-cyan-400">
                  2012 – 2018
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  Elementary Education
                </h3>
                <p className="mt-2 text-slate-400">
                  San Jose Elementary School
                </p>
              </div>
            </div>

            <div className="mt-10">
              <button
                onClick={() => window.print()}
                className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Download / Print CV
              </button>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-white/10 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Contact
              </p>
              <h2 className="mt-3 text-4xl font-black sm:text-5xl">
                Let's connect
              </h2>
              <p className="mt-4 max-w-2xl text-slate-400">
                Feel free to reach out for projects, collaboration, or
                technology-related conversations.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-2xl font-bold">Contact Information</h3>

                <div className="mt-8 space-y-6">
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <a
                      href="mailto:stevenpepinojimenez@gmail.com"
                      className="mt-1 block text-lg font-semibold text-cyan-400 hover:underline"
                    >
                      stevenpepinojimenez@gmail.com
                    </a>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">GitHub</p>
                    <a
                      href="https://github.com/even200611"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 block text-lg font-semibold text-cyan-400 hover:underline"
                    >
                      github.com/even200611
                    </a>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="mt-1 text-lg font-semibold text-slate-200">
                      Cavite, Philippines
                    </p>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-white/10 bg-white/5 p-8"
              >
                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-300">
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-300">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-300">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Write your message..."
                      rows="5"
                      className="w-full resize-none rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300"
                  >
                    Send Message
                  </button>

                  {submitted && (
                    <p className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-center text-sm font-semibold text-emerald-400">
                      Message submitted successfully!
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 Steven P. Jimenez. All rights reserved.</p>
          <p>Built with ReactJS & Tailwind CSS</p>
        </div>
      </footer>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-slate-950 p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
                  Project Details
                </p>
                <h3 className="mt-2 text-3xl font-black">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-white/10 px-3 py-2 text-slate-300 transition hover:border-red-400 hover:text-red-400"
              >
                ✕
              </button>
            </div>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="mt-7 aspect-video w-full rounded-2xl object-cover"
            />

            <p className="mt-6 leading-8 text-slate-300">
              {selectedProject.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={selectedProject.live}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950"
              >
                Open Live Website
              </a>

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/10 px-5 py-3 font-bold text-white"
              >
                Open GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App