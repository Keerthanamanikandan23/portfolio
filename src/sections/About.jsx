import { motion } from "framer-motion"
function About() {
  return (
    <section
      id="about"
      className="bg-black text-white py-24 px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        
        <h2 className="text-4xl font-bold mb-10">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          
          <div>
            <p className="text-gray-400 leading-relaxed text-lg">
              I am a passionate Full Stack Developer currently pursuing
              Computer Science Engineering. I enjoy building modern web
              applications and solving real-world problems through
              technology.
            </p>
          </div>

          <div>
            <p className="text-gray-400 leading-relaxed text-lg">
              Currently, I am focused on improving my development skills,
              building strong projects, learning scalable application
              architecture, and preparing for internships and product-based
              companies.
            </p>
          </div>

        </div>
      </motion.div>
    </section>
  )
}

export default About