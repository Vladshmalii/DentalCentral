import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Головна', href: '#hero' },
  { label: 'Експертиза', href: '#services' },
  { label: 'Команда', href: '#doctors' },
  { label: 'Локація', href: '#contacts' },
]

interface HeaderProps {
  onBookingClick: () => void
}

export default function Header({ onBookingClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md premium-border-b'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <nav className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <a href="#hero" className={`text-sm sm:text-base font-light tracking-[0.3em] uppercase transition-colors duration-300 ${scrolled ? 'text-[#0A0A0A]' : 'text-white'}`}>
            Dental<span className={`font-black ml-2 ${scrolled ? 'text-[var(--accent)]' : 'text-[var(--accent)]'}`}>Central</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-300 hover:text-[var(--accent)] ${scrolled ? 'text-[#0A0A0A]' : 'text-white'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <button
            onClick={onBookingClick}
            className={`hidden lg:flex items-center justify-center px-8 py-3.5 text-xs tracking-widest uppercase font-semibold transition-all duration-300 cursor-pointer ${
              scrolled 
                ? 'bg-[#0A0A0A] text-white hover:bg-[var(--accent)]' 
                : 'bg-white text-[#0A0A0A] hover:bg-[var(--accent)] hover:text-white'
            }`}
          >
            Візит
          </button>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden flex items-center justify-center transition-colors cursor-pointer ${scrolled ? 'text-[#0A0A0A]' : 'text-white'}`}
            aria-label="Меню"
          >
            {mobileOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-white premium-border-b h-screen flex flex-col pt-12 px-6"
          >
            <div className="flex flex-col gap-8 items-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className="text-2xl font-light text-[#0A0A0A] tracking-tight hover:text-[var(--accent)] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={() => {
                  setMobileOpen(false)
                  onBookingClick()
                }}
                className="mt-8 w-full max-w-xs py-5 bg-[#0A0A0A] text-white text-xs tracking-widest uppercase font-semibold hover:bg-[var(--accent)] transition-colors cursor-pointer"
              >
                Призначити візит
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
