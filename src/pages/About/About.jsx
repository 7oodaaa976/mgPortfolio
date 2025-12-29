import { motion } from "framer-motion"

export default function About() {
  return (
    <section className="min-h-screen bg-black text-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12"
        >
          About Me
        </motion.h2>

        <div className="grid gap-12 md:grid-cols-2">

          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-gray-400 leading-relaxed">
              I am a Front-End Developer specializing in building modern,
              responsive, and user-friendly web applications.
              I focus on writing clean, maintainable code and creating
              engaging user interfaces using React and modern front-end tools.
            </p>

            <p className="text-gray-400 leading-relaxed">
              I enjoy turning designs into real products and continuously
              improving my skills through practice and real-world projects.
            </p>
          </motion.div>

          {/* Right - Courses */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-blue-400">
              Courses & Certifications
            </h3>

            <div className="space-y-4">
              {/* Course 1 */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                <h4 className="text-lg font-medium">
                  Front-End Development Course
                </h4>
                <p className="text-sm text-gray-400">
                  Route Academy
                </p>
              </div>

              {/* Course 2 */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
                <h4 className="text-lg font-medium">
                  ICDL Certification
                </h4>
                <p className="text-sm text-gray-400">
                  IBI Institute
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
