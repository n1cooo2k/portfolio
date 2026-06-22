import { motion } from 'framer-motion'

/** Section heading: display title + ink brush stroke accent (no katakana). */
export default function SectionTitle({ title, kicker, align = 'left' }) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'

  return (
    <motion.div
      className={`mb-12 flex flex-col gap-2 ${alignCls}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      {kicker && (
        <span className="text-xs font-medium uppercase tracking-[0.35em] text-teal-glow/80">{kicker}</span>
      )}
      <h2 className="font-display text-5xl tracking-wide text-paper sm:text-6xl">{title}</h2>
      {/* ink brush stroke */}
      <svg
        className={`mt-1 h-3 w-44 text-gold/70 ${align === 'center' ? 'mx-auto' : ''}`}
        viewBox="0 0 176 12"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 8C26 3 58 2.5 88 5c30 2.5 60 3 86-2"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M6 10c30-2 70-1 110-3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>
    </motion.div>
  )
}
