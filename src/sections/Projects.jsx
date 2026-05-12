const projects = [
  {
    title: "Smart Service Connect",
    description:
      "A modern platform that connects users with service providers for seamless booking, management, and communication.",
    tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
  },
]

function Projects() {
  return (
    <section
      id="projects"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <div className="mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Projects
          </h2>

          <p className="text-gray-400 text-lg">
            Some of the projects I have worked on.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-zinc-900 border border-gray-800 rounded-3xl overflow-hidden hover:border-gray-500 transition duration-300"
            >

              <div className="h-56 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                <p className="text-gray-500 text-lg">
                  Project Preview
                </p>
              </div>

              <div className="p-8">

                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">

                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-black border border-gray-700 px-4 py-2 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="flex gap-4">

                  <button className="bg-white text-black px-5 py-3 rounded-xl font-medium hover:bg-gray-200 transition">
                    GitHub
                  </button>

                  <button className="border border-gray-700 px-5 py-3 rounded-xl hover:border-white transition">
                    Live Demo
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects