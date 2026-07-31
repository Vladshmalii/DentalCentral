const contactInfo = [
  {
    label: 'Адреса',
    value: 'м. Берестин, вул. Шевченка 83-А, будівля "ОщадБанку" — 3-й поверх',
  },
  {
    label: 'Телефон',
    value: '+380 (XX) XXX-XX-XX',
    href: 'tel:+380XXXXXXXXX',
  },
  {
    label: 'Email',
    value: 'info@dentalcentral.com.ua',
    href: 'mailto:info@dentalcentral.com.ua',
  },
  {
    label: 'Графік роботи',
    value: 'Пн–Сб: 9:00 – 21:00',
  },
]

export default function Contacts() {
  return (
    <section className="py-32 lg:py-48 bg-[#FBFAF7] border-t border-[#E7E2D9]" id="contacts">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Left: Info */}
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-light text-[#171614] tracking-tight mb-16 leading-[1.05]">
              Наші <br className="hidden sm:block" />
              <span className="serif italic font-normal">контакти</span>
            </h2>

            <div className="space-y-12">
              {contactInfo.map((item, i) => {
                const Wrapper = item.href ? 'a' : 'div'
                const wrapperProps = item.href ? { href: item.href } : {}
                return (
                  <div key={i} className="group flex flex-col">
                    <p className="text-[var(--accent)] text-[10px] uppercase tracking-[0.2em] font-semibold mb-3">
                      {item.label}
                    </p>
                    <Wrapper
                      {...wrapperProps}
                      className={`text-xl sm:text-2xl font-medium text-[#171614] ${item.href ? 'hover:text-[var(--accent)] transition-colors' : ''}`}
                    >
                      {item.value}
                    </Wrapper>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Map & Landmark Photo */}
          <div className="relative w-full h-full min-h-[500px] xl:min-h-[700px] rounded-[2rem] overflow-hidden shadow-sm group">
            {/* Map iframe */}
            <iframe 
              src="https://www.google.com/maps?q=49.3738345,35.4477959&hl=uk&z=18&output=embed" 
              className="absolute inset-0 w-full h-full border-0 grayscale-[0.8] opacity-90 group-hover:grayscale-0 transition-all duration-1000"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            {/* Landmark Photo Overlay */}
            <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 w-48 sm:w-64 aspect-[4/3] bg-white p-2 rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-500 cursor-pointer z-10">
              <img 
                src="https://images.unsplash.com/photo-1724660583307-e7b0c5c5fcd9?q=80&w=800&auto=format&fit=crop"
                alt="Вхід в будівлю" 
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-3 py-2 rounded-lg flex items-center justify-between shadow-sm">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#171614]">Вхід у будівлю</span>
                  <span className="text-[9px] text-[#85807A] uppercase tracking-widest mt-0.5">Ощадбанк</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-[var(--accent)] flex items-center justify-center text-white">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  )
}
