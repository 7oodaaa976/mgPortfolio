import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import myImg from "../../assets/imgs/profile_circle.png"
import myCv from "../../../public/MGcV (1).pdf"

const MotionLink = motion.create(Link)

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
}

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-linear-to-br from-slate-900 via-slate-800 to-blue-900 text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-50] left-[-50] w-[100] h-[100] bg-blue-600/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-50] right-[-50] w-[100] h-[100] bg-indigo-600/20 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >

          {/* LEFT – TEXT */}
          <div className="flex flex-col gap-6">
            <motion.p variants={item} className="text-blue-400 text-lg">
              Hi, my name is
            </motion.p>

            <motion.h1
              variants={item}
              className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight"
            >
              Mahmoud <span className="text-blue-500">Gamea</span>
            </motion.h1>

            <motion.h2
              variants={item}
              className="text-2xl sm:text-3xl md:text-4xl text-gray-300"
            >
              Front-End React Developer
            </motion.h2>

            <motion.p
              variants={item}
              className="max-w-xl text-gray-400 leading-relaxed"
            >
              I craft modern, responsive, and engaging web interfaces
              using React and cutting-edge front-end technologies <br/>
<span className="italic text-3xl">Building modern, scalable front-end applications.</span>              
            </motion.p>

            <motion.div variants={item} className="flex gap-4 mt-4">
              <MotionLink
                to="/projects"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-md"
              >
                View Projects
              </MotionLink>

              <MotionLink
                to="/contact"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border border-gray-500 hover:border-white transition rounded-md"
              >
                Contact Me
              </MotionLink>
              {/* my Cv */}
              <motion.a
                href={myCv}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 border border-blue-500 text-blue-400 rounded-md hover:bg-blue-500 hover:text-white transition"
              >
                Download CV
              </motion.a>

            </motion.div>
          </div>

          {/* myImg */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500/30 blur-3xl rounded-full"></div>
              <img
                src={myImg}
                alt="Mahmoud Gamea"
                className="relative w-64 sm:w-72 md:w-80 rounded-full"
              />
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
