import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

export default function Services() {
  return (
    <section className="py-32 bg-white border-t border-[#E7E2D9]" id="services">
      <div className="section-container">
        
        <motion.div 
          className="max-w-3xl mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl sm:text-5xl lg:text-7xl font-light text-[var(--foreground)] tracking-tight leading-[1.1] mb-6"
          >
            Сучасний підхід <br />
            <span className="serif italic">у вашому місті</span>
          </motion.h2>
          <motion.p 
            variants={fadeUp}
            className="text-[var(--muted)] text-lg font-light leading-relaxed mb-6"
          >
            Ми створили Dental Central, щоб жителі Берестина мали доступ до передової стоматології без необхідності їхати до мегаполісів. 
          </motion.p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 xl:gap-8 2xl:gap-10 auto-rows-min"
        >
          {/* Card 1: Surgery (Dark, Wide) */}
          <motion.div 
            variants={fadeUp}
            className="md:col-span-2 rounded-3xl p-10 sm:p-14 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 bg-[#201F1B] flex flex-col justify-between min-h-[340px] cursor-pointer"
          >
            <div className="text-white/40 text-sm tracking-[0.2em] uppercase font-semibold mb-12">Хірургія</div>
            <div>
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-light mb-4 tracking-tight text-white">
                <span className="serif italic font-normal opacity-90">Імплантація</span>
              </h3>
              <p className="font-light leading-relaxed text-white/80 max-w-md text-lg">
                Безболісне відновлення втрачених зубів надійними імплантатами преміум-класу (Швейцарія, Корея), які приживаються у 99% випадків.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Aesthetics (Tall, Photo Background) */}
          <motion.div 
            variants={fadeUp}
            className="md:col-span-1 md:row-span-2 rounded-3xl shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 min-h-[360px] xl:min-h-[460px] 2xl:min-h-[520px] group relative overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?q=80&w=800&auto=format&fit=crop&grayscale=true" 
              alt="Beautiful smile" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-10 sm:p-14 flex flex-col justify-end">
              <div className="text-white/60 text-sm tracking-[0.2em] uppercase font-semibold mb-4">Естетика</div>
              <h3 className="text-4xl sm:text-5xl serif italic font-normal mb-3 tracking-tight text-white">
                Вініри
              </h3>
              <p className="font-light leading-relaxed text-white/80 text-base">
                Керамічні реставрації для ідеальної усмішки з мінімальним обточуванням.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Orthodontics (Small, Light) */}
          <motion.div 
            variants={fadeUp}
            className="md:col-span-1 bg-[#F1EDE5] rounded-3xl p-10 xl:p-14 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 min-h-[360px] xl:min-h-[460px] 2xl:min-h-[520px] flex flex-col justify-end"
          >
            <div className="text-[var(--accent)] text-sm tracking-[0.2em] uppercase font-semibold mb-8">Ортодонтія</div>
            <div>
              <h3 className="text-3xl sm:text-4xl font-light mb-3 tracking-tight text-[#171614]">
                Вирівнювання
              </h3>
              <p className="font-light leading-relaxed text-[#85807A] text-base">
                Непомітні капи-елайнери та естетичні керамічні брекет-системи.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Microscope (Standard White) */}
          <motion.div 
            variants={fadeUp}
            className="md:col-span-1 rounded-3xl p-10 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 bg-white min-h-[300px] flex flex-col justify-between cursor-pointer"
          >
            <div className="text-[var(--accent)] text-sm tracking-[0.2em] uppercase font-semibold mb-8">Ендодонтія</div>
            <div>
              <h3 className="text-3xl sm:text-4xl font-light mb-3 tracking-tight text-[#171614]">
                Лікування під <span className="serif italic font-normal">мікроскопом</span>
              </h3>
              <p className="font-light leading-relaxed text-[#85807A] text-base">
                Ювелірне рятування "безнадійних" зубів під потужним збільшенням.
              </p>
            </div>
          </motion.div>

          {/* Card 5: Pediatric (Wide, restrained accent) */}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 rounded-3xl p-10 sm:p-14 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 bg-[var(--accent-tint)] min-h-[300px] flex flex-col justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-6 h-[1px] bg-[var(--accent)]" />
              <span className="text-[var(--accent)] text-sm tracking-[0.2em] uppercase font-semibold">Педіатрія</span>
            </div>
            <div>
              <h3 className="text-4xl sm:text-5xl font-light mb-4 tracking-tight text-[#171614]">
                Дитяча <span className="serif italic font-normal text-[var(--accent)]">стоматологія</span>
              </h3>
              <p className="font-light leading-relaxed text-[var(--muted)] max-w-md text-lg">
                Лагідне лікування найменших пацієнтів без болю та сліз. Застосовуємо безпечну анестезію та лікування уві сні.
              </p>
            </div>
          </motion.div>

          {/* Card 6: Hygiene (Small, White) */}
          <motion.div 
            variants={fadeUp}
            className="md:col-span-1 bg-white border border-[#E7E2D9] rounded-3xl p-10 xl:p-14 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-500 min-h-[360px] xl:min-h-[460px] 2xl:min-h-[520px] flex flex-col justify-end"
          >
            <div className="text-[var(--accent)] text-sm tracking-[0.2em] uppercase font-semibold mb-8">Профілактика</div>
            <div>
              <h3 className="text-3xl sm:text-4xl font-light mb-3 tracking-tight text-[#171614]">
                Гігієна <span className="serif italic font-normal">GBT</span>
              </h3>
              <p className="font-light leading-relaxed text-[#85807A] text-base">
                Безболісна Spa-процедура для зубів та лазерне відбілювання емалі.
              </p>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
