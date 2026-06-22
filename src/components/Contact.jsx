import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle.jsx'
import KanjiBackdrop from './KanjiBackdrop.jsx'
import { PROFILE } from '../data/content.js'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true) // UI only — no backend wired up
  }

  return (
    <section id="contact" className="relative py-28">
      <div className="seigaiha absolute inset-x-0 bottom-0 h-64 opacity-[0.05]" />
      <KanjiBackdrop seed={4} />
      <div className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-teal-glow/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionTitle title="CONTACT" kicker="04 — Say hello" align="center" />

        <motion.p
          className="mx-auto max-w-xl text-center leading-relaxed text-mist"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Open to international opportunities in Europe, USA, and Canada. Let's connect.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <a href={`mailto:${PROFILE.email}`} className="btn-primary rounded-full px-6 py-2.5 text-sm font-medium">
            ✉ {PROFILE.email}
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost rounded-full px-6 py-2.5 text-sm font-medium"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost rounded-full px-6 py-2.5 text-sm font-medium"
          >
            GitHub
          </a>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="glass-card mx-auto mt-12 flex max-w-xl flex-col gap-4 rounded-2xl p-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="text" placeholder="Your name" required className="input-field" aria-label="Your name" />
            <input type="email" placeholder="Your email" required className="input-field" aria-label="Your email" />
          </div>
          <textarea
            placeholder="Your message…"
            rows={5}
            required
            className="input-field resize-none"
            aria-label="Your message"
          />
          <button type="submit" className="btn-primary rounded-full px-8 py-3 font-medium">
            Send Message
          </button>
          {sent && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-sm text-teal-glow"
            >
              Thanks for reaching out — for now, please email me directly at{' '}
              <a href={`mailto:${PROFILE.email}`} className="underline">
                {PROFILE.email}
              </a>
              .
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  )
}
