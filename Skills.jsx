export default function Skills() {
  // Task 5: Dynamic rendering from an array
  const skillsList = [
    'HTML5', 
    'CSS3', 
    'JavaScript', 
    'Tailwind CSS', 
    'React.js', 
    'Git', 
    'GitHub'
  ];

  return (
    <section id="skills" className="max-w-4xl mx-auto my-12 p-6">
      <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">Technical Skills</h3>
      <div className="flex flex-wrap justify-center gap-3">
        {skillsList.map((skill, index) => (
          <span 
            key={index} 
            className="bg-slate-800 text-indigo-300 px-5 py-2.5 rounded-xl font-semibold shadow-sm hover:scale-105 transition-transform"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}