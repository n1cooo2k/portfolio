import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle.jsx'
import { STACK, icon } from '../data/content.js'

const accentBorder = {
  teal: 'border-t-teal-glow/60',
  gold: 'border-t-gold/60',
  mist: 'border-t-mist/40',
}

const accentText = {
  teal: 'text-teal-glow',
  gold: 'text-gold',
  mist: 'text-mist',
}

export default function TechStack() {
  return (
    <section id="stack" className="relative py-28">
      <div className="seigaiha absolute inset-0 opacity-[0.04]" />

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <SectionTitle title="TECH STACK" jp="フルスタック技術" />

        <div className="grid gap-8 lg:grid-cols-3">
          {STACK.map((column, colIdx) => (
            <motion.div
              key={column.title}
              className={`glass-card glass-card-hover rounded-2xl border-t-2 p-7 ${accentBorder[column.accent]} ${
                colIdx === 2 ? 'lg:col-span-1' : ''
              }`}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: 'easeOut', delay: colIdx * 0.15 }}
            >
              <div className="mb-6 flex items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl tracking-wider text-paper">
                  {column.title}
                </h3>
                <span className={`font-jp text-xs tracking-[0.25em] ${accentText[column.accent]}`}>
                  {column.jp}
                </span>
              </div>

              <div className="flex flex-col gap-5">
                {column.groups.map((group) => (
                  <div key={group.label}>
                    <p className="mb-2.5 text-xs font-medium uppercase tracking-[0.25em] text-mist/60">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span key={skill.name} className="pill">
                          {skill.slug ? (
                            <img
                              src={icon(skill.slug)}
                              alt=""
                              loading="lazy"
                              width="16"
                              height="16"
                              onError={(e) => (e.currentTarget.style.display = 'none')}
                            />
                          ) : (
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                column.accent === 'gold' ? 'bg-gold/70' : 'bg-teal-glow/70'
                              }`}
                            />
                          )}
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
