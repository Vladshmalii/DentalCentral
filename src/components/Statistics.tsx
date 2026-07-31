import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { fadeUp, staggerContainer } from '@/lib/animations'

const stats = [
  { value: 1500, suffix: '+', label: 'Родин довіряють нам здоров\'я', colSpan: 'md:col-span-2' },
  { value: 6, suffix: '', label: 'Вузькопрофільних спеціалістів', colSpan: 'md:col-span-1' },
  { value: 100, suffix: '%', label: 'Стерильність та безпека', colSpan: 'md:col-span-3 bg-[#201F1B] text-white' },
]

function AnimatedCounter({ end, duration = 2.5, start = false }: { end: number; duration?: number; start: boolean }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    let startTime: number | null = null
    let rafId: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 4)
      setCount(Math.floor(eased * end))

      if (progress < 1) {
        rafId = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    rafId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(rafId)
  }, [start, end, duration])

  return <>{count.toLocaleString('uk-UA')}</>
}

export default function Statistics() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-20 lg:py-32 bg-[var(--background)]" ref={ref}>
      <div className="section-container">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {stats.map((stat, i) => (
            <motion.div 
              key={i} 
              variants={fadeUp}
              className={`rounded-3xl p-10 sm:p-14 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 flex flex-col justify-between min-h-[300px] ${stat.colSpan?.includes('bg-[#201F1B]') ? stat.colSpan : 'bg-white ' + stat.colSpan}`}
            >
              <p className={`text-sm uppercase tracking-widest font-semibold mb-8 ${stat.colSpan?.includes('text-white') ? 'text-white/60' : 'text-[var(--accent)]'}`}>
                {stat.label}
              </p>
              <div className={`serif text-[5rem] sm:text-7xl lg:text-[8rem] xl:text-[10rem] 2xl:text-[12rem] font-light tracking-tighter leading-none ${stat.colSpan?.includes('text-white') ? 'text-white' : 'text-[#171614]'}`}>
                <AnimatedCounter end={stat.value} start={isInView} />
                <span className={stat.colSpan?.includes('text-white') ? 'text-white' : 'text-[var(--accent)]'}>{stat.suffix}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
