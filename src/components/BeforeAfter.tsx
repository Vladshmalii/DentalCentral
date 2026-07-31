import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

interface Case {
  treatment: string
  description: string
  image: string
}

const CASES: Case[] = [
  {
    treatment: 'Вініри',
    description: 'Мікроінвазивна кераміка, максимальне збереження власних тканин зуба.',
    image: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?q=80&w=1400&auto=format&fit=crop',
  },
  {
    treatment: 'Ортодонтія',
    description: 'Елайнери та естетичні брекет-системи для гармонійного прикусу.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1400&auto=format&fit=crop',
  },
  {
    treatment: 'Відбілювання GBT',
    description: 'Безболісна Spa-процедура та лазерне відбілювання емалі.',
    image: 'https://images.unsplash.com/photo-1754715203698-70c7ad3a879d?q=80&w=1400&auto=format&fit=crop',
  },
]

export default function BeforeAfter() {
  const [active, setActive] = useState(0)
  const [pos, setPos] = useState(50)

  const current = CASES[active]

  return (
    <section id="results" className="py-32 lg:py-40 bg-[var(--surface-alt)] premium-border-t">
      <div className="section-container">

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-2xl mb-16"
        >
          <motion.span variants={fadeUp} className="eyebrow text-[var(--accent)] block mb-5">Результати лікування</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#171614] tracking-tight leading-[1.1] mb-6">
            Побачте <span className="serif italic">трансформацію</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[var(--muted)] text-lg font-light leading-relaxed">
            Потягніть за роздільник, щоб порівняти стан до та після лікування. Зображення нижче ілюстративні.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-[260px_1fr] gap-10 lg:gap-16 items-start">

          {/* Case selector */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {CASES.map((c, i) => (
              <button
                key={c.treatment}
                onClick={() => { setActive(i); setPos(50) }}
                className={`text-left shrink-0 lg:w-full px-5 py-4 rounded-2xl transition-all duration-300 cursor-pointer ${
                  i === active ? 'bg-white shadow-sm' : 'hover:bg-white/60'
                }`}
              >
                <span className={`eyebrow block mb-1 ${i === active ? 'text-[var(--accent)]' : 'text-[var(--muted-2)]'}`}>
                  0{i + 1}
                </span>
                <span className={`text-base font-medium ${i === active ? 'text-[#171614]' : 'text-[var(--muted)]'}`}>
                  {c.treatment}
                </span>
              </button>
            ))}
          </div>

          {/* Slider viewer */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden select-none"
              >
                {/* After — full color */}
                <img src={current.image} alt={`${current.treatment} — після`} className="absolute inset-0 w-full h-full object-cover" draggable={false} />

                {/* Before — desaturated, clipped */}
                <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                  <img
                    src={current.image}
                    alt={`${current.treatment} — до`}
                    className="absolute inset-0 w-full h-full object-cover grayscale contrast-75 brightness-90"
                    draggable={false}
                  />
                </div>

                {/* Handle line */}
                <div className="absolute inset-y-0 w-[2px] bg-white/90 pointer-events-none" style={{ left: `${pos}%` }}>
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#171614" strokeWidth="1.5"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6" /></svg>
                  </div>
                </div>

                {/* Labels */}
                <span className="absolute top-5 left-5 eyebrow text-white/90 px-3 py-1.5 rounded-full bg-black/25 backdrop-blur-sm">До</span>
                <span className="absolute top-5 right-5 eyebrow text-white/90 px-3 py-1.5 rounded-full bg-black/25 backdrop-blur-sm">Після</span>

                {/* Range control */}
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={pos}
                  onChange={(e) => setPos(Number(e.target.value))}
                  aria-label="Порівняти до та після"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                />
              </motion.div>
            </AnimatePresence>

            <p className="mt-5 text-[var(--muted)] text-sm font-light">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
