import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle.jsx'
import { PROFILE } from '../data/content.js'

const contactRows = [
  {
    label: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: (
      <path d="M3 6a2 2 0 012-2h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6zm2 .4v.27l7 4.67 7-4.67V6.4l-7 4.66L5 6.4z" />
    ),
  },
  {
    label: 'Location',
    value: PROFILE.location,
    icon: (
      <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" />
    ),
  },
  {
    label: 'LinkedIn',
    value: 'nicolas-gonzalez-alfaro',
    href: PROFILE.linkedin,
    icon: (
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.4 8.1h4.2V23H.4V8.1zM8.2 8.1h4v2h.06c.56-1.05 1.93-2.16 3.97-2.16 4.25 0 5.03 2.8 5.03 6.44V23h-4.2v-7.4c0-1.77-.03-4.05-2.47-4.05-2.47 0-2.85 1.93-2.85 3.92V23H8.2V8.1z" />
    ),
  },
  {
    label: 'GitHub',
    value: 'View my repositories',
    href: PROFILE.github,
    icon: (
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.35.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 015.74 0c2.18-1.49 3.14-1.18 3.14-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.27 5.67.42.36.78 1.06.78 2.14v3.17c0 .31.21.66.8.55A11.51 11.51 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
    ),
  },
]

/**
 * Profile photo with a layered Japanese-style frame.
 * Drop your photo at public/profile.jpg — until then a stylized
 * placeholder is shown automatically.
 */
function Portrait() {
  const [failed, setFailed] = useState(false)

  return (
    <motion.div
      className="relative mx-auto w-60 sm:w-64 lg:w-full lg:max-w-[280px]"
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {/* layered offset frames */}
      <div className="absolute -inset-2.5 rotate-2 rounded-2xl border border-gold/45" aria-hidden="true" />
      <div className="absolute -inset-2.5 -rotate-1 rounded-2xl border border-teal-glow/35" aria-hidden="true" />

      <div className="glass-card relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_0_40px_rgba(0,212,170,0.12)]">
        {!failed ? (
          <img
            src="/profile.jpg"
            alt="Nicolas Gonzalez Alfaro"
            loading="lazy"
            className="h-full w-full object-cover object-[center_22%]"
            onError={() => setFailed(true)}
          />
        ) : (
          /* placeholder until public/profile.jpg exists */
          <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_30%_20%,rgba(22,48,73,0.9),rgba(10,22,40,1))]">
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" className="text-mist/40">
              <circle cx="12" cy="8" r="4" fill="currentColor" />
              <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" fill="currentColor" />
            </svg>
            <p className="font-jp text-sm tracking-[0.3em] text-gold/60">ニコラス</p>
            <p className="px-6 text-center text-xs text-mist/50">
              Add your photo at <code className="text-teal-glow/70">public/profile.jpg</code>
            </p>
          </div>
        )}
        {/* bottom gradient + name strip */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink-950/85 to-transparent" />
        <p className="absolute bottom-3 left-0 right-0 text-center font-jp text-xs tracking-[0.35em] text-paper/80">
          コスタリカ発
        </p>
      </div>

      {/* hanko-style corner seal */}
      <div className="absolute -bottom-4 -right-4 flex h-12 w-12 rotate-3 items-center justify-center rounded-lg border-2 border-gold/60 bg-ink-950/90 font-jp text-sm text-gold shadow-lg">
        ニコ
      </div>
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="dot-grid absolute inset-0 opacity-20" />
      <div className="absolute -right-32 top-20 h-72 w-72 rounded-full bg-teal-glow/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionTitle title="ABOUT ME" jp="自己紹介" />

        <div className="grid items-center gap-12 lg:grid-cols-[280px_1fr]">
          <Portrait />

          {/* Bio */}
          <motion.div
            className="glass-card glass-card-hover rounded-2xl p-8 sm:p-10"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          >
            <div className="mb-6">
              <h3 className="font-display text-3xl tracking-wider text-paper">{PROFILE.name}</h3>
              <p className="text-sm text-teal-glow">{PROFILE.role}</p>
            </div>

            {PROFILE.bio.map((paragraph, i) => (
              <p key={i} className="mb-4 leading-relaxed text-mist last:mb-0">
                {paragraph}
              </p>
            ))}

            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm text-gold">
              🌍 Open to Relocation — Europe · USA · Canada
            </span>
          </motion.div>
        </div>

        {/* Contact info block */}
        <motion.div
          className="glass-card glass-card-hover mt-10 grid gap-6 rounded-2xl p-8 sm:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
        >
          {contactRows.map((row) => {
            const inner = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ink-800 text-teal-glow">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    {row.icon}
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-[0.2em] text-mist/60">
                    {row.label}
                  </span>
                  <span className="block truncate text-sm text-paper">{row.value}</span>
                </span>
              </>
            )
            return row.href ? (
              <a
                key={row.label}
                href={row.href}
                target={row.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center gap-4 transition-transform hover:translate-x-1"
              >
                {inner}
              </a>
            ) : (
              <div key={row.label} className="flex items-center gap-4">
                {inner}
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
