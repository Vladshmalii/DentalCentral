
const quickLinks = [
  { label: 'Головна', href: '#hero' },
  { label: 'Послуги', href: '#services' },
  { label: 'Лікарі', href: '#doctors' },
  { label: 'Відгуки', href: '#reviews' },
  { label: 'Контакти', href: '#contacts' },
]

const serviceLinks = [
  'Імплантація',
  'Вініри',
  'Ортодонтія',
  'Відбілювання',
  'Ендодонтія',
]

export default function Footer() {
  return (
    <footer className="bg-[#171614] text-white pt-24 pb-12">
      <div className="section-container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#hero" className="serif inline-block mb-6 text-2xl tracking-tight">
              Dental <span className="italic text-[var(--accent)]">Central</span>
            </a>
            <p className="text-[#85807A] font-light text-sm leading-relaxed max-w-xs">
              Ваша довірена стоматологія у Берестині. Високі стандарти та безпечне лікування для всієї родини.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[var(--accent)] text-xs uppercase tracking-widest font-semibold mb-6">
              Навігація
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E7E2D9] font-light text-sm hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[var(--accent)] text-xs uppercase tracking-widest font-semibold mb-6">
              Експертиза
            </h4>
            <ul className="space-y-4">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-[#E7E2D9] font-light text-sm hover:text-white transition-colors duration-300"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[var(--accent)] text-xs uppercase tracking-widest font-semibold mb-6">
              Зв'язок
            </h4>
            <div className="space-y-4 text-sm font-light text-[#E7E2D9]">
              <p>м. Берестин, вул. Шевченка 83-А<br />будівля "ОщадБанку" — 3-й поверх</p>
              <p>
                <a href="tel:+380000000000" className="hover:text-white transition-colors">
                  +380 (XX) XXX-XX-XX
                </a>
              </p>
              <p>
                <a href="mailto:info@dentalcentral.com.ua" className="hover:text-white transition-colors">
                  info@dentalcentral.com.ua
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Massive Editorial Logo - OUTSIDE container for full viewport width */}
      <div className="w-full overflow-hidden flex justify-center select-none pointer-events-none mt-4 mb-16">
        <h2 className="text-[14vw] font-black tracking-tighter leading-none text-white/5 uppercase whitespace-nowrap">
          Dental<span className="serif font-light italic">Central</span>
        </h2>
      </div>

      {/* Full-width Divider Wrapper */}
      <div className="w-full border-t border-white/10 relative z-10">
        <div className="section-container">
          <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-[#85807A] uppercase tracking-[0.2em] font-medium">
              © {new Date().getFullYear()} Dental Central.
            </p>
            <div className="flex items-center gap-8 text-[#85807A] text-[10px] uppercase tracking-[0.2em] font-medium">
               <a href="#" className="hover:text-white transition-colors">Instagram</a>
               <a href="#" className="hover:text-white transition-colors">Facebook</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
