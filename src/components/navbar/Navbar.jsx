import { NavLink } from "react-router-dom"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import myLogo from "../../assets/imgs/logo2.png"
import styles from "./Navbar.module.css"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const linkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-medium"
      : "text-zinc-600 hover:text-zinc-900 transition"

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300
        ${scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"}
      `}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

د        <div className={styles.logoCont}>
          <img className={styles.logo} src={myLogo} alt="Mahmoud Gamea" />
        </div>

د        <ul className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/about" className={linkStyle}>About</NavLink>
          <NavLink to="/skills" className={linkStyle}>Skills</NavLink>
          <NavLink to="/projects" className={linkStyle}>Projects</NavLink>
          <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl text-zinc-800"
          onClick={() => setOpen(prev => !prev)}
        >
          ☰
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-zinc-200"
          >
            <ul className="flex flex-col items-center gap-6 py-8">
              <NavLink onClick={() => setOpen(false)} to="/" className={linkStyle}>Home</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/about" className={linkStyle}>About</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/skills" className={linkStyle}>Skills</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/projects" className={linkStyle}>Projects</NavLink>
              <NavLink onClick={() => setOpen(false)} to="/contact" className={linkStyle}>Contact</NavLink>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
