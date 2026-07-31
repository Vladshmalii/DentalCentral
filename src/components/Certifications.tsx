import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

const STANDARDS = [
  {
    title: 'ISO 9001',
    desc: 'Система управління якістю медичних послуг',
  },
  {
    title: 'Клас стерильності B',
    desc: 'Автоклави EN 13060, контроль на кожному циклі',
  },
  {
    title: 'Straumann Partner',
    desc: 'Сертифікована партнерська клініка з імплантології',
  },
  {
    title: 'Invisalign Provider',
    desc: 'Офіційний провайдер елайнер-систем',
  },
]

export default function Certifications() {
  return (
    <section className="bg-[var(--ink)] py-28 lg:py-36">
      <div className="section-container">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-xl mb-16"
        >
          <motion.span variants={fadeUp} className="eyebrow text-white/40 block mb-5">Стандарти та партнерства</motion.span>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-[1.15]">
            Довіра, підтверджена <span className="serif italic text-white/70">протоколом</span>, а не обіцянкою.
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10 border-t border-white/10"
        >
          {STANDARDS.map((s) => (
            <motion.div key={s.title} variants={fadeUp} className="py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.2" className="mb-6 opacity-70">
                <path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              <h3 className="text-lg font-medium text-white mb-2 tracking-tight">{s.title}</h3>
              <p className="text-white/50 text-sm font-light leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
