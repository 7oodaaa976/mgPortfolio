import { NavLink } from "react-router-dom"
import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import myLogo from "../../assets/imgs/logo2.png"
import styles from "./Navbar.module.css"

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/skills", label: "Skills" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const panelRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const onMouseDown = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener("mousedown", onMouseDown)
    return () => document.removeEventListener("mousedown", onMouseDown)
  }, [open])

  // Close on ESC
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  // Lock body scroll when menu open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const linkClass = ({ isActive }) =>
    `relative text-sm font-medium transition
     ${isActive ? "text-blue-600" : "text-zinc-700 hover:text-zinc-900"}
    `

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300
        ${scrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"}
      `}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo (clickable) */}
        <NavLink to="/" className="flex items-center gap-2">
          <div className={styles.logoCont}>
            <img className={styles.logo} src={myLogo} alt="Mahmoud Gamea" />
          </div>
        </NavLink>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} className={linkClass}>
                {({ isActive }) => (
                  <>
                    {l.label}
                    {/* active indicator */}
                    <span
                      className={`absolute -bottom-2 left-0 h-[2px] w-full rounded-full transition
                        ${isActive ? "bg-blue-600 opacity-100" : "bg-transparent opacity-0"}
                      `}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white/70 backdrop-blur px-3 py-2 text-zinc-800 shadow-sm"
          onClick={() => setOpen((p) => !p)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className="text-xl leading-none">{open ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile */}
      <AnimatePresence>
        {open && (
          <>
            {/* overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="md:hidden fixed inset-0 bg-black/20"
              onClick={() => setOpen(false)}
            />

            <motion.div
              id="mobile-menu"
              ref={panelRef}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="md:hidden absolute left-0 right-0 top-16 bg-white/95 backdrop-blur-md border-t border-zinc-200"
            >
              <ul className="flex flex-col items-center gap-6 py-8">
                {LINKS.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      className={linkClass}
                      onClick={() => setOpen(false)}
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
