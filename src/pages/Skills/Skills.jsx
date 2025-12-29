import { motion } from "framer-motion"

const skills = {
  frontend: [
    { name: "HTML", level: "Advanced" },
    { name: "CSS", level: "Advanced" },
    { name: "JavaScript", level: "Advanced" },
    { name: "React", level: "Advanced" },
    { name: "Next.js", level: "Beginner" },
    { name: "Tailwind CSS", level: "Advanced" },
    { name: "FramerMotion", level: "Beginner" },
    { name: "BootStrap", level: "Advanced" },
  ],
  tools: [
    { name: "Git & GitHub" },
    { name: "Vite" },
    { name: "NPM" },
    { name: "Figma" },
    { name: "REST APIs" },
    { name: "Libraries" },
  ],
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function Skills() {
  return (
    <section className="min-h-screen bg-sky-600 text-black py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12 text-center"
        >
          Skills 👇
        </motion.h2>

        {/* Frontend */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-2xl font-semibold mb-6 text-amber-300">
            Front-End
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {skills.frontend.map(skill => (
              <motion.div
                key={skill.name}
                variants={item}
                className="bg-zinc-900 text-amber-50 border border-zinc-800 rounded-xl p-6"
              >
                <h4 className="text-lg font-medium mb-2">
                  {skill.name}
                </h4>
                <p className="text-sm text-gray-400">
                  {skill.level}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold mb-6 text-amber-400">
            Tools & Technologies
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {skills.tools.map(tool => (
              <motion.div
                key={tool.name}
                variants={item}
                className="bg-zinc-900 text-amber-50 border border-zinc-800 rounded-xl p-6"
              >
                <h4 className="text-lg font-medium">
                  {tool.name}
                </h4>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  )
}
