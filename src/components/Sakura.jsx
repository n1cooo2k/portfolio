import { useMemo } from 'react'

/** Falling cherry-blossom petals (pure CSS animation, randomized per mount). */
export default function Sakura({ count = 14 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 7 + Math.random() * 9,
        fall: 9 + Math.random() * 14,
        sway: 2.5 + Math.random() * 3,
        delay: -Math.random() * 20,
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size * 0.85}px`,
            animationDuration: `${p.fall}s, ${p.sway}s`,
            animationDelay: `${p.delay}s, ${p.delay}s`,
          }}
        />
      ))}
    </div>
  )
}
