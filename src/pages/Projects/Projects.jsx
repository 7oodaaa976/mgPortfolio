import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "react-router-dom"
import { projects } from "../../projects"

const MotionLink = motion.create(Link)

const tabs = [
  { label: "All", value: "all" },
  { label: "HTML / CSS", value: "html" },
  { label: "JavaScript", value: "js" },
  { label: "React", value: "react" },
  { label: "Next", value: "next" },
]

export default function Projects() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter(p => p.category === activeTab)

  return (
    <section className="min-h-screen bg-black text-white py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">Projects</h2>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-12">
          {tabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-5 py-2 rounded-full border transition
                ${
                  activeTab === tab.value
                    ? "bg-blue-600 border-blue-600"
                    : "border-gray-600 hover:border-white"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid gap-8 sm:grid-cols-2 md:grid-cols-3"
        >
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 group"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-48 object-cover transition duration-500 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-blue-600 rounded-md text-sm"
                      >
                        Live
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 border border-white rounded-md text-sm"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4">
                    {project.desc}
                  </p>

                  <MotionLink
                    to={`/projects/${project.id}`}
                    className="text-blue-400 text-sm hover:underline"
                  >
                    View Details →
                  </MotionLink>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}
