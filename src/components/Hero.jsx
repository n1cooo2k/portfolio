import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import Sakura from './Sakura.jsx'
import KanjiBackdrop from './KanjiBackdrop.jsx'
import AvatarFallback from './AvatarFallback.jsx'
import { PROFILE } from '../data/content.js'

// 3D avatar is heavy (three.js) — load it lazily so first paint stays fast.
const Avatar3D = lazy(() => import('./Avatar3D.jsx'))

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

// Little chips the avatar "presents" once it lands.
const CHIPS = [
  { label: 'Software Engineer', cls: 'top-[12%] -left-2 border-teal-glow/40 text-teal-glow', delay: 1.5 },
  { label: 'BI Data Analyst', cls: 'top-[40%] -right-2 border-gold/40 text-gold', delay: 1.7 },
  { label: 'Costa Rica → World', cls: 'bottom-[14%] left-2 border-mist/30 text-mist', delay: 1.9 },
]

export default function Hero() {
  const { greeting, headline, why } = PROFILE.hero

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-12 lg:pt-0 lg:pb-0"
    >
      {/* Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_top,rgba(22,48,73,0.9),rgba(10,22,40,1)_65%)]" />
      <div className="seigaiha absolute inset-x-0 bottom-0 h-72 opacity-[0.06]" />
      <div className="dot-grid absolute inset-0 opacity-30" />
      <KanjiBackdrop seed={0} />

      {/* Floating decorative shapes */}
      <div className="drift-slow absolute left-[6%] top-[20%] h-40 w-40 rounded-full border border-teal-glow/12" />
      <div className="drift absolute right-[12%] top-[24%] h-24 w-24 rounded-full border border-gold/15" />
      <div className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-teal-glow/5 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-gold/5 blur-3xl" />
      <Sakura count={12} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-6 sm:px-8 lg:grid-cols-2 lg:gap-12">
        {/* ---- Avatar (first thing you see) ---- */}
        <div className="relative order-1 h-[380px] w-full min-w-0 sm:h-[460px] lg:order-none lg:h-[600px]">
          <Suspense fallback={<AvatarFallback />}>
            <Avatar3D url={PROFILE.avatarUrl} />
          </Suspense>

          {/* chips the avatar presents */}
          {CHIPS.map((chip) => (
            <motion.span
              key={chip.label}
              className={`absolute rounded-full border bg-ink-950/70 px-3 py-1.5 text-xs font-medium backdrop-blur-sm ${chip.cls}`}
              initial={{ opacity: 0, scale: 0.8, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: chip.delay }}
            >
              {chip.label}
            </motion.span>
          ))}
        </div>

        {/* ---- Intro copy: the "why" ---- */}
        <motion.div
          className="order-2 min-w-0 lg:order-none"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } } }}
        >
          <motion.p variants={fadeUp} className="mb-3 text-sm font-medium uppercase tracking-[0.35em] text-teal-glow">
            {greeting}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl leading-[0.95] tracking-wide text-paper sm:text-6xl md:text-7xl"
          >
            {headline[0]}
            <br />
            <span className="glow-teal text-teal-glow">{headline[1]}</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            {why}
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary rounded-full px-8 py-3 font-medium">
              View Projects
            </a>
            <a href="#contact" className="btn-ghost rounded-full px-8 py-3 font-medium">
              Contact Me
            </a>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-6 text-sm text-mist/60">
            {PROFILE.role} · {PROFILE.location}
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-mist/50 transition-colors hover:text-teal-glow"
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
