import React from "react"

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="text-2xl font-extrabold text-slate-900"
        >
          Tech<span className="text-blue-600">span</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#home"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Home
          </a>

          <a
            href="#about"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            About
          </a>

          <a
            href="#skills"
            className="font-medium text-slate-600 transition hover:text-blue-600"
          >
            Skills
          </a>

          <a
            href="#contact"
            className="rounded-full bg-blue-600 px-5 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white md:hidden"
        >
          Contact
        </a>
      </div>
    </nav>
  )
}

function Profile() {
  const name = "Wajeeha Butt"
  const university = "Lahore Garrison University"
  const degree = "BS Computer Science"
  const department = "Computer Science"
  const semester = "7th Semester"

  const introduction =
    "I am a motivated Computer Science student passionate about building modern and responsive web applications. I enjoy learning React.js, creating user-friendly interfaces, and improving my skills through practical projects.";

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-slate-50 px-6 py-20 md:py-28"
      >
        <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-blue-100 blur-3xl"></div>

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-purple-100 blur-3xl"></div>

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 font-semibold uppercase tracking-widest text-blue-600">
              React.js Internship • Day 1
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Hi, I'm{" "}
              <span className="gradient-text">
                {name}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              {introduction}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#skills"
                className="rounded-full bg-blue-600 px-7 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore My Skills
              </a>

              <a
                href="#about"
                className="rounded-full border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-700 transition hover:-translate-y-1 hover:border-blue-500 hover:text-blue-600"
              >
                About Me
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="float-animation">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80"
                alt="Profile"
                className="h-72 w-72 rounded-full border-8 border-white object-cover shadow-2xl md:h-80 md:w-80"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="font-semibold uppercase tracking-widest text-blue-600">
              About Me
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
              My Academic Profile
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-slate-50 p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">
              <p className="text-sm text-slate-400">
                University
              </p>

              <h3 className="mt-2 font-bold text-slate-800">
                {university}
              </h3>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">
              <p className="text-sm text-slate-400">
                Degree
              </p>

              <h3 className="mt-2 font-bold text-slate-800">
                {degree}
              </h3>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">
              <p className="text-sm text-slate-400">
                Department
              </p>

              <h3 className="mt-2 font-bold text-slate-800">
                {department}
              </h3>
            </div>

            <div className="rounded-2xl bg-slate-50 p-6 shadow-sm transition hover:-translate-y-2 hover:shadow-lg">
              <p className="text-sm text-slate-400">
                Semester
              </p>

              <h3 className="mt-2 font-bold text-slate-800">
                {semester}
              </h3>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function Skills() {
  const skills = [
    {
      name: "HTML",
      icon: "🌐",
      description: "Semantic web structure",
    },
    {
      name: "CSS",
      icon: "🎨",
      description: "Modern responsive styling",
    },
    {
      name: "JavaScript",
      icon: "⚡",
      description: "Interactive functionality",
    },
    {
      name: "Tailwind CSS",
      icon: "💨",
      description: "Utility-first styling",
    },
    {
      name: "React",
      icon: "⚛️",
      description: "Reusable UI components",
    },
    {
      name: "Git",
      icon: "🔧",
      description: "Version control",
    },
    {
      name: "GitHub",
      icon: "🐙",
      description: "Code collaboration",
    },
    {
      name: "Vite",
      icon: "🚀",
      description: "Fast development tool",
    },
  ]

  return (
    <section
      id="skills"
      className="bg-slate-50 px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="font-semibold uppercase tracking-widest text-blue-600">
            My Skills
          </p>

          <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
            Technologies I Know
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            These technologies are part of my current Journey.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition group-hover:scale-110">
                {skill.icon}
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {skill.name}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section
      id="contact"
      className="bg-white px-6 py-20"
    >
      <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 p-10 text-center shadow-2xl md:p-14">
        <p className="font-semibold uppercase tracking-widest text-blue-400">
          Let's Connect
        </p>

        <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
          Let's Build Something Great
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">
          I am excited to learn React.js, build modern web
          applications, and improve my development skills.
        </p>

        <a
          href="mailto:student@example.com"
          className="mt-8 inline-block rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:scale-105 hover:bg-blue-500"
        >
          Contact Me
        </a>
      </div>
    </section>
  )
}

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-2xl font-bold">
          Tech<span className="text-blue-400">span</span>
        </h2>

        <p className="mt-2 text-slate-400">
          React.js Internship — Day 1
        </p>

        <div className="mt-6 flex justify-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 transition hover:text-white"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-slate-400 transition hover:text-white"
          >
            LinkedIn
          </a>

          <a
            href="mailto:student@example.com"
            className="text-slate-400 transition hover:text-white"
          >
            Email
          </a>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-6 text-sm text-slate-500">
          © 2026 Wajeeha Butt. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main>
        <Profile />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App