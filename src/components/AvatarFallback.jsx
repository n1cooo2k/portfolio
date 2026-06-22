import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Photo-based avatar used when no Ready Player Me model is set (or it fails to
 * load). Drops in with a spring bounce so the hero interaction reads the same
 * as the 3D version. Mirrors the public/profile.jpg with a soft placeholder.
 */
export default function AvatarFallback() {
  const [failed, setFailed] = useState(false)

  return (
    <div className="flex h-full w-full items-end justify-center">
      <motion.div
        className="relative w-[78%] max-w-[300px]"
        initial={{ y: -260, opacity: 0, rotate: -6 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 11, mass: 1.1, delay: 0.3 }}
      >
        {/* glow pad */}
        <div className="absolute -inset-6 rounded-[40%] bg-teal-glow/15 blur-3xl" aria-hidden="true" />

        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-teal-glow/25 shadow-[0_30px_60px_-15px_rgba(2,6,13,0.8)]">
          {!failed ? (
            <img
              src="/profile.jpg"
              alt="Nicolas Gonzalez Alfaro"
              className="h-full w-full object-cover object-[center_22%]"
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(22,48,73,0.9),rgba(10,22,40,1))]">
              <svg width="84" height="84" viewBox="0 0 24 24" fill="none" className="text-mist/40">
                <circle cx="12" cy="8" r="4" fill="currentColor" />
                <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" fill="currentColor" />
              </svg>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/40 via-transparent to-transparent" />
        </div>
      </motion.div>
    </div>
  )
}
