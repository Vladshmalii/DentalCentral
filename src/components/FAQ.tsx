import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

const QUESTIONS = [
  {
    q: 'Скільки триває первинна консультація?',
    a: 'В середньому 30–40 хвилин: огляд, за потреби — 3D-діагностика, та детальний план лікування з фіксованою вартістю до початку будь-яких процедур.',
  },
  {
    q: 'Чи можна лікуватись без болю?',
    a: 'Так. Ми застосовуємо сучасні протоколи анестезії, а для тривожних пацієнтів та дітей — седацію та лікування уві сні за показаннями.',
  },
  {
    q: 'Які гарантії на імплантацію та вініри?',
    a: 'Гарантія на імплантати від виробника (Straumann, Корея) — до 10 років, на керамічні реставрації — до 5 років за умови дотримання протоколу гігієни.',
  },
  {
    q: 'Чи приймаєте дітей?',
    a: 'Так, у нас окремий дитячий стоматолог та протокол «лікування без сліз» з м’якою адаптацією до кабінету.',
  },
  {
    q: 'Як відбувається оплата?',
    a: 'Готівка, картка або розстрочка на складні протоколи (імплантація, ортодонтія) без переплат — деталі узгоджуються на консультації.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-32 lg:py-40 bg-white premium-border-t" id="faq">
      <div className="section-container">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="lg:col-span-4"
          >
            <motion.span variants={fadeUp} className="eyebrow text-[var(--accent)] block mb-5">Питання</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl font-light text-[#171614] tracking-tight leading-[1.1]">
              Все, що варто <span className="serif italic">знати заздалегідь</span>
            </motion.h2>
          </motion.div>

          <div className="lg:col-span-8">
            {QUESTIONS.map((item, i) => {
              const isOpen = open === i
              return (
                <div key={item.q} className="premium-border-b first:premium-border-t">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-7 text-left cursor-pointer group"
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="eyebrow text-[var(--muted-2)]">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-lg sm:text-xl font-medium text-[#171614] group-hover:text-[var(--accent)] transition-colors">
                        {item.q}
                      </span>
                    </span>
                    <span className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center border border-[var(--border)] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#171614" strokeWidth="1.5"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-[var(--muted)] font-light leading-relaxed pb-7 pl-0 sm:pl-[52px] max-w-xl">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
