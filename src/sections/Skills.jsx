const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Java",
  "Git",
  "GitHub",
  "Node.js",
  "MongoDB",
]

function Skills() {
  return (
    <section
      id="skills"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-12">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="border border-gray-800 bg-zinc-900 rounded-2xl p-6 text-center hover:border-white transition"
            >
              <p className="text-lg font-medium">
                {skill}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Skills