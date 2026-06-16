import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/animations'

interface HeroSectionProps {
  onBookingClick: () => void
}

export default function HeroSection({ onBookingClick }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-[#0A0A0A] overflow-hidden">
      {/* Cinematic Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/30 z-10" />
        {/* Soft radial gradient to focus center */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/20 to-black/60 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2574&auto=format&fit=crop" 
          alt="Premium Dental Clinic Interior" 
          className="w-full h-full object-cover object-center transform scale-105"
        />
      </div>

      <div className="section-container relative z-10 h-full flex flex-col justify-center">
        
        {/* Magazine-style Vertical Edge Text */}
        <div className="hidden xl:flex absolute -left-12 2xl:-left-24 top-0 bottom-0 w-0 items-center justify-center pointer-events-none">
          <div className="-rotate-90 text-white/30 text-[10px] xl:text-xs 2xl:text-sm tracking-[0.5em] xl:tracking-[0.8em] uppercase font-bold select-none mix-blend-overlay whitespace-nowrap">
            Est. 2024 / Berestyn / Premium Dental Care
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 h-full pb-20 lg:pb-0">
          
          {/* Left: Typography */}
          <motion.div 
            className="lg:col-span-7 xl:col-span-8 flex flex-col justify-center pt-32 lg:pt-0"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="inline-flex items-center gap-3 mb-8"
              variants={fadeUp}
            >
              <span className="w-12 h-[1px] bg-white/40" />
              <span className="text-white/60 uppercase tracking-[0.3em] text-[10px] sm:text-xs font-semibold">Естетична Стоматологія</span>
            </motion.div>

            <motion.h1 
              variants={fadeUp}
              className="text-[3.5rem] sm:text-6xl md:text-7xl lg:text-[5rem] xl:text-[6rem] 2xl:text-[7rem] font-light tracking-tight text-white leading-[0.95] mb-6 relative z-20"
            >
              Мистецтво <br />
              <span className="font-black italic text-[var(--accent)] drop-shadow-md">ідеальної усмішки</span>
            </motion.h1>

            <motion.p 
              variants={fadeUp}
              className="text-white/80 text-base sm:text-lg xl:text-xl font-light max-w-lg xl:max-w-xl leading-relaxed mb-12"
            >
              Бездоганний сервіс, інноваційні протоколи лікування та абсолютний комфорт. Ваш еталон стоматологічної допомоги у Берестині.
            </motion.p>
          </motion.div>

          {/* Right: Floating Bento Booking Box */}
          <motion.div 
            className="lg:col-span-5 xl:col-span-4 flex flex-col justify-center"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 sm:p-10 rounded-[2rem] shadow-2xl relative overflow-hidden group">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl font-medium text-white mb-3">Запланувати візит</h2>
                <p className="text-white/60 text-sm font-light mb-8 max-w-[240px]">Запишіться онлайн або просто зателефонуйте нам.</p>
                
                <div className="space-y-3">
                  <button 
                    onClick={onBookingClick}
                    className="w-full bg-white text-black text-sm uppercase tracking-widest font-semibold py-4 px-6 rounded-xl hover:bg-[var(--accent)] hover:text-white transition-all duration-300 flex items-center justify-between group/btn"
                  >
                    <span>Записатись онлайн</span>
                    <span className="text-lg group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                  
                  <div className="flex gap-3">
                    <a href="tel:+380000000000" className="flex-1 bg-white/5 hover:bg-white/15 border border-white/10 text-white text-[10px] sm:text-[11px] uppercase tracking-widest font-medium py-3 px-2 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                      Дзвінок
                    </a>
                    <a href="viber://chat?number=%2B380000000000" className="flex-1 bg-white/5 hover:bg-[#7360F2]/40 border border-white/10 hover:border-[#7360F2]/50 text-white hover:text-white text-[10px] sm:text-[11px] uppercase tracking-widest font-medium py-3 px-2 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                      Viber
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Editorial Marquee Ticker */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden z-20 pointer-events-none opacity-30 mix-blend-overlay flex">
        <motion.div 
          className="flex whitespace-nowrap"
          animate={{ x: [0, "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        >
          <span className="text-[6rem] md:text-[8rem] xl:text-[14rem] font-black uppercase tracking-tighter leading-none text-transparent px-8" style={{ WebkitTextStroke: '2px white' }}>
            PREMIUM CARE • ESTHETICS • IMPLANTOLOGY • 
          </span>
          <span className="text-[6rem] md:text-[8rem] xl:text-[14rem] font-black uppercase tracking-tighter leading-none text-transparent px-8" style={{ WebkitTextStroke: '2px white' }}>
            PREMIUM CARE • ESTHETICS • IMPLANTOLOGY • 
          </span>
        </motion.div>
      </div>
    </section>
  )
}
