import { motion } from 'framer-motion'

/**
 * Hero centerpiece: a looping pixel-art scene of Nicolas in a Japanese street.
 * Presented as a framed retro "screen" — crisp pixels, glow border, faint
 * scanlines. The clip is a seamless boomerang (forward + reverse) so it loops
 * without a jump. Sources: public/hero-pixel.{webm,mp4}.
 */
export default function PixelScene() {
  return (
    <motion.div
      className="relative mx-auto w-full max-w-xl"
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.25 }}
    >
      {/* ambient glow */}
      <div className="absolute -inset-6 rounded-[2.2rem] bg-teal-glow/15 blur-3xl" aria-hidden="true" />
      {/* offset accent frame */}
      <div className="absolute -inset-1.5 rotate-1 rounded-[1.5rem] border border-gold/30" aria-hidden="true" />

      <div className="relative overflow-hidden rounded-[1.4rem] border border-teal-glow/35 shadow-[0_30px_70px_-15px_rgba(2,6,13,0.85)]">
        <video
          className="block aspect-video w-full object-cover [image-rendering:pixelated]"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/hero-pixel-poster.jpg"
        >
          <source src="/hero-pixel.webm" type="video/webm" />
          <source src="/hero-pixel.mp4" type="video/mp4" />
        </video>

        {/* retro scanlines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(0deg,#000_0,#000_1px,transparent_1px,transparent_3px)]"
          aria-hidden="true"
        />
        {/* soft inner vignette + edge */}
        <div
          className="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-white/5 [box-shadow:inset_0_0_60px_rgba(2,6,13,0.55)]"
          aria-hidden="true"
        />
      </div>

      {/* corner badge */}
      <div className="absolute -bottom-3 -right-3 flex rotate-2 items-center gap-2 rounded-lg border border-gold/50 bg-ink-950/90 px-3 py-1.5 text-xs font-medium tracking-wide text-gold shadow-lg">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-glow" />
        Pixel mode
      </div>
    </motion.div>
  )
}
