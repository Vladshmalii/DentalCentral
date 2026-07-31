import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

export default function Technology() {
  return (
    <section className="py-32 bg-[var(--background)]" id="technology">
      <div className="section-container relative z-10">

        {/* Editorial Watermark */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 w-full overflow-hidden flex justify-center opacity-[0.02]">
          <span className="text-[12rem] sm:text-[20rem] lg:text-[30rem] font-black uppercase tracking-tighter leading-none whitespace-nowrap select-none">
            PRECISION
          </span>
        </div>

        <motion.div
          className="max-w-2xl mb-16 relative z-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.span variants={fadeUp} className="eyebrow text-[var(--accent)] block mb-5">Технології</motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-light text-[var(--foreground)] tracking-tight leading-[1.1] mb-6"
          >
            Точність, що <br className="hidden sm:block" />
            <span className="serif italic">перевершує очікування</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[var(--muted)] text-lg font-light leading-relaxed mb-8"
          >
            Висока стоматологія — це ідеальний баланс між доказовою медициною, передовим обладнанням та ювелірним мистецтвом.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 xl:gap-8 2xl:gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Card 1: CBCT + intraoral scanning */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 relative overflow-hidden bg-white rounded-3xl p-10 sm:p-14 xl:p-16 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 min-h-[360px] xl:min-h-[460px] 2xl:min-h-[520px] flex flex-col justify-end"
          >
            <div className="absolute -top-12 -right-6 text-[14rem] font-bold text-black/[0.03] leading-none select-none">
              01
            </div>
            <div className="relative z-10 max-w-sm">
              <h3 className="text-3xl sm:text-4xl font-medium mb-6 tracking-tight text-[#171614]">
                3D-діагностика
              </h3>
              <p className="font-light leading-relaxed text-[var(--muted)] text-lg">
                Конусно-променева томографія (CBCT) та цифрові інтраоральні сканери для абсолютної точності діагностики без відбитків.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Dental microscope */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-1 bg-[#201F1B] rounded-3xl p-10 xl:p-14 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 min-h-[360px] xl:min-h-[460px] 2xl:min-h-[520px] flex flex-col justify-between"
          >
            <div className="text-white/30 eyebrow">
              02
            </div>
            <div>
              <h3 className="text-3xl font-medium mb-4 tracking-tight text-white leading-tight">
                Дентальний мікроскоп
              </h3>
              <p className="font-light leading-relaxed text-white/70 text-sm">
                Багатократне збільшення для мікроендодонтії та реставрацій, недосяжних неозброєним оком.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Sterilization standard */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-1 relative overflow-hidden rounded-3xl shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 min-h-[360px] xl:min-h-[460px] 2xl:min-h-[520px] group p-0"
          >
            <img
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop"
              alt="Стерильний кабінет"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <h3 className="text-2xl font-medium mb-3 tracking-tight text-white">
                Стерильність класу B
              </h3>
              <p className="font-light leading-relaxed text-white/80 text-sm">
                Автоклави класу B та одноразові матеріали для кожного пацієнта без винятків.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Digital CAD/CAM workflow — restrained accent */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-4 bg-white premium-border rounded-3xl p-10 sm:p-14 xl:p-16 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 min-h-[240px] xl:min-h-[340px] flex flex-col justify-center"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-[1px] bg-[var(--accent)]" />
                <span className="eyebrow text-[var(--accent)]">CAD/CAM</span>
              </div>
              <h3 className="text-4xl sm:text-5xl font-light mb-6 tracking-tight text-[#171614]">
                Цифровий протокол <span className="serif italic text-[var(--accent)]">лікування</span>
              </h3>
              <p className="font-light leading-relaxed text-[var(--muted)] text-lg sm:text-xl">
                Від сканування до готової реставрації за один візит — без зайвих зліпків, тимчасових конструкцій та очікування.
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
