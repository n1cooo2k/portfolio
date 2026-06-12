import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { NAV_LINKS } from '../data/content.js'

export default function Navbar() {
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['top', ...NAV_LINKS.map((l) => l.id)]
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === 'top' ? '' : entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const linkCls = (id) =>
    `relative px-1 py-2 text-sm tracking-wider transition-colors duration-300 ${
      active === id ? 'text-teal-glow' : 'text-mist hover:text-paper'
    }`

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-mist/10 bg-ink-950/85 shadow-lg shadow-ink-950/40 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-widest text-paper transition-colors group-hover:text-teal-glow">
            NGA
          </span>
          <span className="font-jp text-xs tracking-[0.3em] text-gold/70">ポートフォリオ</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.filter((link) => link.id !== 'contact').map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} className={linkCls(link.id)}>
                {link.label}
                {active === link.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 h-px w-full bg-teal-glow shadow-[0_0_8px_rgba(0,212,170,0.8)]"
                  />
                )}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="btn-primary rounded-full px-4 py-1.5 text-sm font-medium"
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={`h-0.5 w-6 bg-paper transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span className={`h-0.5 w-6 bg-paper transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
          <span
            className={`h-0.5 w-6 bg-paper transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.ul
          className="flex flex-col gap-1 border-b border-mist/15 bg-ink-950/95 px-6 py-4 backdrop-blur-xl md:hidden"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`block py-2 ${linkCls(link.id)}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mr-3 font-jp text-xs text-gold/60">{link.jp}</span>
                {link.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.header>
  )
}
