import { motion } from "framer-motion"
import resume from "../assets/resume/Keerthana resume.pdf"
function Hero() {
  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >

        <p className="text-gray-400 text-lg mb-4">
          Hello, I'm
        </p>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Keerthana
        </h1>

        <h2 className="text-2xl md:text-3xl text-gray-300 mb-8">
          Full Stack Developer
        </h2>

        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
          I build modern, scalable, and user-friendly web applications
          while continuously improving my problem-solving and development skills.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

          <a
            href="#projects"
            className="bg-white text-black px-8 py-4 rounded-2xl font-medium hover:bg-gray-200 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-gray-700 px-8 py-4 rounded-2xl hover:border-white transition"
          >
            Contact Me
          </a>
          <a
            href={resume}
            download
            className="border border-gray-700 px-8 py-4 rounded-2xl hover:border-white transition"
          >
           Download Resume
          </a>

        </div>

     </motion.div>
    </section>
  )
}

export default Hero