function Profile() {
  const name = "Wajeeha Butt";
  const university = "Your University Name";
  const degree = "BS Computer Science";
  const semester = "7th Semester";

  const about =
    "I am a motivated Computer Science student passionate about building modern and responsive web applications. I enjoy learning React.js, creating user-friendly interfaces, and improving my skills through practical projects.";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Tailwind CSS",
    "React",
    "Git",
    "GitHub",
  ];

  return (
    <div className="min-h-screen bg-slate-950 py-16 px-6">
      <div className="max-w-5xl mx-auto">

        <div className="bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">

          <div className="h-2 bg-blue-500"></div>

          <div className="grid md:grid-cols-2 gap-10 items-center p-8 md:p-12">

            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1619216312421-11584a513549?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Profile"
                className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-full border-4 border-blue-500 shadow-xl"
              />
            </div>

            <div className="text-center md:text-left">

              <p className="text-blue-400 font-semibold uppercase tracking-widest text-sm mb-3">
                React.js Intern
              </p>

              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {name}
              </h1>

              <div className="space-y-3 text-slate-300 mb-6">

                <p>
                  <span className="text-white font-semibold">
                    University:
                  </span>{" "}
                  {university}
                </p>

                <p>
                  <span className="text-white font-semibold">
                    Degree:
                  </span>{" "}
                  {degree}
                </p>

                <p>
                  <span className="text-white font-semibold">
                    Semester:
                  </span>{" "}
                  {semester}
                </p>

              </div>

              <p className="text-slate-400 leading-7 mb-8">
                {about}
              </p>

              <h2 className="text-xl font-bold text-white mb-4">
                Skills
              </h2>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">

                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-purple-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;