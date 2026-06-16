interface CTASectionProps {
  onBookingClick: () => void
}

export default function CTASection({ onBookingClick }: CTASectionProps) {
  return (
    <section className="py-32 lg:py-48 bg-white border-t border-[#E5E5E5]">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-light text-[#0A0A0A] tracking-tight mb-8 leading-[1.05]">
            Готові до <br className="hidden sm:block" />
            <span className="font-black italic">ідеальної усмішки?</span>
          </h2>
          <p className="text-[#737373] font-light leading-relaxed mb-12 max-w-lg text-lg sm:text-xl">
            Залиште заявку на консультацію. Ми підберемо зручний час та відповімо на всі ваші запитання.
          </p>
          <button
            onClick={onBookingClick}
            className="group relative inline-flex items-center justify-center px-12 py-6 bg-[#0A0A0A] text-white text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-300 hover:bg-[var(--accent)] cursor-pointer"
          >
            Призначити візит
          </button>
        </div>
      </div>
    </section>
  )
}
