import { useState } from 'react'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import TrustBar from '@/components/TrustBar'
import BeforeAfter from '@/components/BeforeAfter'
import Services from '@/components/Services'
import Doctors from '@/components/Doctors'
import Technology from '@/components/Technology'
import Statistics from '@/components/Statistics'
import Testimonials from '@/components/Testimonials'
import Certifications from '@/components/Certifications'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import Contacts from '@/components/Contacts'
import Footer from '@/components/Footer'
import BookingModal from '@/components/BookingModal'

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)

  const openBooking = () => setBookingOpen(true)
  const closeBooking = () => setBookingOpen(false)

  return (
    <HelmetProvider>
      <Helmet>
        <title>Dental Central — Естетична Стоматологія</title>
        <meta
          name="description"
          content="Dental Central — клініка естетичної стоматології. Високі стандарти, сучасні протоколи лікування та бездоганний сервіс у самому центрі міста."
        />
      </Helmet>

      {/* Global Film Grain Overlay */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.04] mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>

      <Header onBookingClick={openBooking} />
      
      <main className="bg-white">
        <HeroSection onBookingClick={openBooking} />
        <TrustBar />
        <BeforeAfter />
        <Services />
        <Doctors />
        <Technology />
        <Statistics />
        <Testimonials />
        <Certifications />
        <FAQ />
        <CTASection onBookingClick={openBooking} />
        <Contacts />
      </main>
      
      <Footer />
      
      <BookingModal isOpen={bookingOpen} onClose={closeBooking} />
    </HelmetProvider>
  )
}
