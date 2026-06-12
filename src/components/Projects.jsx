import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle.jsx'
import { PROJECTS } from '../data/content.js'

/** Stylized SVG "screenshot" placeholders until real captures are added. */
function ProjectArt({ kind }) {
  if (kind === 'kanban') {
    return (
      <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
        <rect width="400" height="220" fill="#0e2036" />
        <rect x="0" y="0" width="400" height="34" fill="#163049" />
        <circle cx="18" cy="17" r="5" fill="#00d4aa" opacity="0.8" />
        <rect x="34" y="12" width="90" height="10" rx="3" fill="#9db4c8" opacity="0.35" />
        {[0, 1, 2].map((col) => (
          <g key={col} transform={`translate(${22 + col * 124}, 52)`}>
            <rect width="110" height="14" rx="4" fill={col === 1 ? '#e8c372' : '#00d4aa'} opacity="0.5" />
            {[0, 1, 2].map((card) => (
              <rect
                key={card}
                y={24 + card * 44}
                width="110"
                height="34"
                rx="6"
                fill="#0a1628"
                stroke="#9db4c8"
                strokeOpacity="0.18"
              />
            ))}
          </g>
        ))}
      </svg>
    )
  }
  // chart
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
      <rect width="400" height="220" fill="#0e2036" />
      <rect x="0" y="0" width="400" height="34" fill="#163049" />
      <circle cx="18" cy="17" r="5" fill="#e8c372" opacity="0.8" />
      <rect x="34" y="12" width="110" height="10" rx="3" fill="#9db4c8" opacity="0.35" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect
          key={i}
          x={36 + i * 38}
          y={190 - [62, 95, 48, 120, 84, 138, 102][i]}
          width="22"
          height={[62, 95, 48, 120, 84, 138, 102][i]}
          rx="3"
          fill={i % 2 ? '#00d4aa' : '#1f6f8b'}
          opacity={i % 2 ? 0.75 : 0.9}
        />
      ))}
      <polyline
        points="40,120 86,96 132,128 178,72 224,98 270,52 316,80 350,60"
        fill="none"
        stroke="#e8c372"
        strokeWidth="2.5"
        opacity="0.85"
      />
    </svg>
  )
}

/** Real screenshot when available (public/projects/*), SVG art as fallback. */
function ProjectImage({ project }) {
  const [failed, setFailed] = useState(false)

  if (!project.image || failed) return <ProjectArt kind={project.art} />

  return (
    <img
      src={project.image}
      alt={`${project.title} screenshot`}
      loading="lazy"
      className="h-full w-full object-cover object-top"
      onError={() => setFailed(true)}
    />
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="absolute -left-32 top-32 h-72 w-72 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionTitle title="PROJECTS" jp="プロジェクト" />

        <div className="grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.title}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: idx * 0.15 }}
            >
              <div className="relative h-52 overflow-hidden border-b border-mist/10">
                <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  <ProjectImage project={project} />
                </div>
                <span className="absolute right-3 top-3 rounded-md bg-ink-950/70 px-2.5 py-1 font-jp text-xs tracking-[0.2em] text-gold backdrop-blur-sm">
                  {project.jp}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-2xl tracking-wide text-paper">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-teal-glow/25 bg-teal-glow/5 px-3 py-1 text-xs text-teal-glow"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary rounded-full px-5 py-2 text-sm font-medium"
                    >
                      View Project
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost rounded-full px-5 py-2 text-sm font-medium"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* More projects coming — add them in src/data/content.js (PROJECTS array) */}
      </div>
    </section>
  )
}
