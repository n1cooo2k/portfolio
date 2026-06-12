import { motion } from 'framer-motion'
import Sakura from './Sakura.jsx'
import { PROFILE } from '../data/content.js'

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(22,48,73,0.9),rgba(10,22,40,1)_65%)]" />
      <div className="seigaiha absolute inset-x-0 bottom-0 h-72 opacity-[0.07]" />
      <div className="dot-grid absolute inset-0 opacity-40" />

      {/* Floating decorative circles */}
      <div className="drift-slow absolute left-[8%] top-[18%] h-40 w-40 rounded-full border border-teal-glow/15" />
      <div className="drift absolute right-[10%] top-[28%] h-24 w-24 rounded-full border border-gold/20" />
      <div className="drift absolute bottom-[20%] left-[18%] h-3 w-3 rounded-full bg-teal-glow/50 blur-[1px]" />
      <div className="drift-slow absolute bottom-[32%] right-[22%] h-2 w-2 rounded-full bg-gold/60" />
      <div className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-teal-glow/5 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />

      <Sakura count={14} />

      {/* Vertical katakana name, right edge (desktop only) */}
      <div
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 select-none font-jp text-sm tracking-[0.5em] text-mist/30 lg:block"
        style={{ writingMode: 'vertical-rl' }}
        aria-hidden="true"
      >
        ニコラス・ゴンザレス
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } } }}
      >
        <motion.p
          variants={fadeUp}
          className="mb-4 font-jp text-sm tracking-[0.6em] text-gold/80"
        >
          ようこそ — WELCOME
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="glow-teal font-display text-7xl leading-none tracking-wide text-paper sm:text-8xl md:text-9xl"
        >
          PORTFOLIO
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mt-2 font-jp text-2xl tracking-[0.45em] text-teal-glow sm:text-3xl"
        >
          ポートフォリオ
        </motion.p>

        <motion.div variants={fadeUp} className="mx-auto mt-8 max-w-xl">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-mist">
            {PROFILE.role}
          </p>
          <p className="mt-4 text-base leading-relaxed text-mist/90">{PROFILE.tagline}</p>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap justify-center gap-4">
          <a href="#projects" className="btn-primary rounded-full px-8 py-3 font-medium">
            View Projects
          </a>
          <a href="#contact" className="btn-ghost rounded-full px-8 py-3 font-medium">
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-mist/50 transition-colors hover:text-teal-glow"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to About section"
      >
        <svg width="22" height="32" viewBox="0 0 22 32" fill="none">
          <rect x="1" y="1" width="20" height="30" rx="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="11" cy="10" r="3" fill="currentColor" />
        </svg>
      </motion.a>
    </section>
  )
}
