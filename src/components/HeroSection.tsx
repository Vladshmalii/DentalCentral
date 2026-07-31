import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

interface HeroSectionProps {
  onBookingClick: () => void
}

export default function HeroSection({ onBookingClick }: HeroSectionProps) {
  return (
    <section id="hero" className="relative bg-[var(--background)] overflow-hidden">
      <div className="grid lg:grid-cols-2">

        {/* Left: Editorial typography on warm canvas */}
        <div className="relative flex flex-col justify-center pl-6 sm:pl-12 lg:pl-20 pr-6 sm:pr-12 lg:pr-14 xl:pr-20 py-40 lg:py-0 min-h-screen">

          {/* Vertical edge marker */}
          <div className="hidden xl:flex absolute left-6 top-0 bottom-0 w-0 items-center justify-center pointer-events-none">
            <div className="-rotate-90 text-[var(--muted-2)] eyebrow whitespace-nowrap select-none">
              Est. 2019 — Берестин
            </div>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-3 mb-10">
              <span className="w-10 h-[1px] bg-[var(--muted-2)]" />
              <span className="eyebrow text-[var(--accent)]">Приватна стоматологічна практика</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-[2.75rem] sm:text-6xl lg:text-[4.25rem] xl:text-[5.25rem] font-light tracking-tight text-[#171614] leading-[1.02] mb-8"
            >
              Мистецтво
              <br />
              <span className="serif italic text-[var(--accent)]">ідеальної усмішки</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-[var(--muted)] text-base sm:text-lg font-light max-w-md leading-relaxed mb-12"
            >
              Бездоганний сервіс, доказова медицина та ювелірна точність. Ваш еталон стоматологічної допомоги у Берестині.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <button
                onClick={onBookingClick}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#171614] text-white text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-300 hover:bg-[var(--accent)] cursor-pointer"
              >
                Записатися на консультацію
              </button>
              <a
                href="tel:+380000000000"
                className="inline-flex items-center gap-2 text-[#171614] text-sm font-medium hover:text-[var(--accent)] transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                +380 (XX) XXX-XX-XX
              </a>
            </motion.div>
          </motion.div>

          {/* Slim credential ticker */}
          <div className="hidden lg:block absolute bottom-0 left-0 right-0 premium-border-t">
            <div className="pl-6 sm:pl-12 lg:pl-20 pr-6 sm:pr-12 lg:pr-14 py-6 flex items-center gap-10 text-[var(--muted)]">
              <span className="eyebrow">6 спеціалістів</span>
              <span className="w-1 h-1 rounded-full bg-[var(--muted-2)]" />
              <span className="eyebrow">1500+ пацієнтів</span>
              <span className="w-1 h-1 rounded-full bg-[var(--muted-2)]" />
              <span className="eyebrow">Мікроскопна стоматологія</span>
            </div>
          </div>
        </div>

        {/* Right: Cinematic photography */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[52vh] lg:min-h-screen"
        >
          <img
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2574&auto=format&fit=crop"
            alt="Кабінет Dental Central"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--background)] to-transparent" />

          {/* Floating booking card */}
          <div className="absolute bottom-6 left-6 right-6 sm:left-auto sm:right-10 sm:bottom-10 sm:w-[320px]">
            <div className="bg-white/95 backdrop-blur-md border border-white/40 p-7 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
              <h2 className="text-lg font-medium text-[#171614] mb-1">Запланувати візит</h2>
              <p className="text-[var(--muted)] text-sm font-light mb-6">Оберіть зручний час онлайн.</p>
              <button
                onClick={onBookingClick}
                className="w-full bg-[#171614] text-white text-xs uppercase tracking-[0.15em] font-semibold py-3.5 px-5 rounded-full hover:bg-[var(--accent)] transition-all duration-300 flex items-center justify-between group cursor-pointer"
              >
                <span>Записатись онлайн</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
