import { useParams, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { projects } from "../../projects"




export default function ProjectDetails() {
    const { id } = useParams()
    const project = projects.find(p => p.id === id)

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white">
                Project not found
            </div>
        )
    }

    return (
        <section className="min-h-screen bg-black text-white py-20">
            <img
                src={project.image}
                alt={project.title}
                className="w-full h-72 md:h-96 object-cover rounded-xl mb-8"
            />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto px-6"
            >
                <h1 className="text-4xl font-bold mb-6">
                    {project.title}
                </h1>

                <p className="text-gray-400 mb-8 leading-relaxed">
                    {project.fullDesc}
                </p>

                <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map(t => (
                        <span
                            key={t}
                            className="px-4 py-2 text-sm bg-zinc-800 rounded-full"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="flex gap-4">
                    <a
                        href={project.live}
                        target="_blank"
                        className="px-6 py-3 bg-blue-600 rounded-md hover:bg-blue-700 transition"
                    >
                        Live Demo
                    </a>

                    <a
                        href={project.github}
                        target="_blank"
                        className="px-6 py-3 border border-gray-600 rounded-md hover:border-white transition"
                    >
                        GitHub
                    </a>
                </div>

                <Link
                    to="/projects"
                    className="inline-block mt-10 text-blue-500 hover:underline"
                >
                    ← Back to Projects
                </Link>
            </motion.div>
        </section>
    )
}
