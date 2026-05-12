function Contact() {
  return (
    <section
      id="contact"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-6">
          Contact Me
        </h2>

        <p className="text-gray-400 text-lg mb-10">
          Feel free to reach out for internships,
          collaborations, or development opportunities.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">

          <a
            href="mailto:keerthanamanikandan2310@gmail.com"
            className="bg-white text-black px-6 py-3 rounded-xl font-medium hover:bg-gray-200 transition"
          >
            Email Me
          </a>

          <a
            href="https://github.com/Keerthanamanikandan23"
            target="_blank"
            className="border border-gray-700 px-6 py-3 rounded-xl hover:border-white transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/keerthanamanikandan/"
            target="_blank"
            className="border border-gray-700 px-6 py-3 rounded-xl hover:border-white transition"
          >
            LinkedIn
          </a>

        </div>
      </div>
    </section>
  )
}

export default Contact