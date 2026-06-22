import { KANJI } from '../data/content.js'

/**
 * Ambient Japanese atmosphere: a few large, very faint kanji placed behind a
 * section. Meaningful characters (create, passion, growth…) used purely as
 * texture — never as readable UI copy. Pass `seed` to vary placement per section.
 */
const LAYOUTS = [
  // each: { i: kanji index, top, left, size(rem), rotate, vertical }
  [
    { i: 0, top: '8%', left: '-2%', size: 18, rotate: -6 },
    { i: 2, top: '52%', left: '78%', size: 22, rotate: 4, vertical: true },
  ],
  [
    { i: 1, top: '12%', left: '70%', size: 16, rotate: 3, vertical: true },
    { i: 3, top: '60%', left: '4%', size: 20, rotate: -4 },
  ],
  [
    { i: 4, top: '6%', left: '40%', size: 17, rotate: 2 },
    { i: 5, top: '55%', left: '-1%', size: 24, rotate: -3 },
  ],
  [
    { i: 6, top: '10%', left: '6%', size: 16, rotate: -5, vertical: true },
    { i: 7, top: '50%', left: '72%', size: 19, rotate: 4 },
  ],
]

export default function KanjiBackdrop({ seed = 0 }) {
  const layout = LAYOUTS[seed % LAYOUTS.length]

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {layout.map((item, idx) => {
        const k = KANJI[item.i % KANJI.length]
        return (
          <span
            key={idx}
            className="absolute select-none font-jp font-light leading-none text-paper"
            style={{
              top: item.top,
              left: item.left,
              fontSize: `${item.size}rem`,
              transform: `rotate(${item.rotate}deg)`,
              writingMode: item.vertical ? 'vertical-rl' : 'horizontal-tb',
              opacity: 0.025,
              letterSpacing: item.vertical ? '0.1em' : '0',
            }}
            title={`${k.char} — ${k.meaning}`}
          >
            {k.char}
          </span>
        )
      })}
    </div>
  )
}
