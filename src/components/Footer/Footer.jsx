import { motion } from "framer-motion"

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-gray-400">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-6 py-12"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Left */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold text-white">
              Mahmoud Gamea
            </h3>
            <p className="text-sm mt-2">
              Front-End React Developer
            </p>
          </div>

          {/* Center - Links */}
          <div className="flex gap-6">
            <a
              href="https://github.com/7oodaaa976"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/mahmoud-gamea-91b24838b/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="mailto:mahmoud.gamea20000@gmail.com"
              className="hover:text-white transition"
            >
              Email
            </a>
          </div>

          <div className="text-sm text-center md:text-right">
            © {new Date().getFullYear()} Mahmoud Gamea  
            <br />
            All rights reserved.
          </div>

        </div>
      </motion.div>
    </footer>
  )
}
