import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode } from 'swiper/modules'

import 'swiper/css'

interface Doctor {
  name: string
  specialty: string
  image: string
  experience: string
  bio: string
  education: string[]
}

const doctors: Doctor[] = [
  {
    name: 'Олександр Іванов',
    specialty: 'Головний лікар, Хірург-імплантолог',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop',
    experience: '15+ років',
    bio: 'Провідний експерт з щелепно-лицьової хірургії та дентальної імплантації. Спеціалізується на складних випадках реконструкції кісткової тканини та тотальному протезуванні на імплантатах за протоколами All-on-4 / All-on-6. Проводить лекції та майстер-класи для молодих хірургів.',
    education: [
      'Київський медичний університет (КМУ)',
      'Спеціалізація з хірургічної стоматології (НМАПО ім. П.Л. Шупика)',
      'Стажування у клініці "Straumann" (Базель, Швейцарія)',
    ]
  },
  {
    name: 'Марія Петрова',
    specialty: 'Естетичний стоматолог',
    image: 'https://images.unsplash.com/photo-1754715203698-70c7ad3a879d?q=80&w=1200&auto=format&fit=crop',
    experience: '9 років',
    bio: 'Віртуоз у створенні ідеальних усмішок. Марія спеціалізується на мікроінвазивній реставрації, художньому моделюванні та встановленні ультратонких керамічних вінірів. Її філософія — максимальне збереження власних тканин зуба та природна естетика.',
    education: [
      'Національний медичний університет ім. О.О. Богомольця',
      'Курс "Мікроскопна стоматологія" (Італія)',
      'Курс естетичної реабілітації "Style Italiano"',
    ]
  },
  {
    name: 'Дмитро Козлов',
    specialty: 'Ортодонт-гнатолог',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=1200&auto=format&fit=crop',
    experience: '12 років',
    bio: 'Експерт з виправлення прикусу та лікування дисфункцій скронево-нижньощелепного суглоба. Працює з найсучаснішими брекет-системами та елайнерами Invisalign. Дмитро не просто вирівнює зуби, він створює гармонійні пропорції всього обличчя.',
    education: [
      'Харківський національний медичний університет',
      'Спеціалізація з ортодонтії (НМАПО ім. П.Л. Шупика)',
      'Магістерська програма з гнатології (Віденський університет)',
    ]
  },
  {
    name: 'Олена Шевченко',
    specialty: 'Ендодонтист, мікроскопіст',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1200&auto=format&fit=crop',
    experience: '10 років',
    bio: 'Рятує зуби, від яких відмовилися інші лікарі. Спеціалізується на надточному лікуванні та переліковуванні кореневих каналів виключно під дентальним мікроскопом. Забезпечує абсолютну безболісність та надійність на довгі роки.',
    education: [
      'Львівський національний медичний університет',
      'Член Української Ендодонтичної Спільноти',
      'Спеціалізовані курси з мікроендодонтії (Ізраїль)',
    ]
  },
  {
    name: 'Андрій Мельник',
    specialty: 'Пародонтолог',
    image: 'https://images.unsplash.com/photo-1612531386530-97286d97c2d2?q=80&w=1200&auto=format&fit=crop',
    experience: '14 років',
    bio: 'Займається лікуванням захворювань ясен та мікрохірургією пародонта. Використовує сучасні лазерні технології та плазмоліфтинг для відновлення здоров\'я ясен. Його мета — міцний фундамент для кожного вашого зуба.',
    education: [
      'Одеський національний медичний університет',
      'Курс регенеративної пародонтології (Німеччина)',
      'Спеціалізація з терапевтичної та хірургічної пародонтології',
    ]
  },
  {
    name: 'Юлія Коваленко',
    specialty: 'Дитячий стоматолог',
    image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?q=80&w=1200&auto=format&fit=crop',
    experience: '7 років',
    bio: 'Знає, як зробити так, щоб дитина йшла до стоматолога з радістю. Працює за концепцією "лікування без сліз та утримання", застосовує безпечну седацію та лікування уві сні. Робить адаптацію дітей до стоматологічного крісла легкою та веселою.',
    education: [
      'Національний медичний університет ім. О.О. Богомольця',
      'Курси дитячої психології в стоматології',
      'Сучасні протоколи лікування тимчасових зубів',
    ]
  },
]

export default function Doctors() {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)

  useEffect(() => {
    if (selectedDoctor) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [selectedDoctor])

  return (
    <section className="py-32 bg-white overflow-hidden" id="doctors">
      <div className="section-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-light text-[#171614] tracking-tight leading-[1.1] mb-6">
              Команда <br className="hidden sm:block" />
              <span className="serif italic">клініки</span>
            </h2>
            <p className="text-[#85807A] font-light max-w-xl text-lg sm:text-xl">
              Експерти з багаторічним досвідом, які формують нові стандарти якості.
            </p>
          </div>
          
          {/* Swiper Drag Hint */}
          <div className="flex items-center gap-4 text-[var(--accent)] opacity-80">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" className="animate-pulse">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span className="text-xs uppercase tracking-[0.2em] font-medium">Тягніть</span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square" className="animate-pulse">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Swiper Carousel */}
      <div className="pl-6 sm:pl-12 lg:pl-20">
        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={32} // gap-8 equivalent
          slidesPerView="auto"
          freeMode={true}
          grabCursor={true}
          speed={800}
          autoplay={{
            delay: 2500,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          className="pb-12"
        >
          {doctors.map((doc, i) => (
            <SwiperSlide 
              key={i} 
              className="!w-[280px] sm:!w-[340px] md:!w-[400px] xl:!w-[460px] 2xl:!w-[520px] shrink-0 group relative"
            >
              <div 
                className="relative aspect-[3/4] overflow-hidden mb-6 bg-[#FBFAF7] transition-transform duration-700 ease-out hover:scale-[0.98] cursor-pointer"
                onClick={() => setSelectedDoctor(doc)}
              >
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="text-white text-xs tracking-widest uppercase font-medium">
                    Профіль
                  </span>
                  <div className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              <div className="px-2 flex items-start gap-4">
                <span className="eyebrow text-[var(--muted-2)] pt-2">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="serif text-2xl text-[#171614] tracking-tight mb-2 transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-[var(--muted)] text-sm font-light uppercase tracking-widest">
                    {doc.specialty}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Doctor Modal */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-12"
          >
            {/* Backdrop */}
            <div 
              className="absolute inset-0 bg-[#171614]/90 backdrop-blur-md cursor-pointer" 
              onClick={() => setSelectedDoctor(null)} 
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-white max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedDoctor(null)}
                className="absolute top-4 right-4 md:top-6 md:right-6 p-2 bg-white/50 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none text-[#171614] hover:text-[var(--accent)] transition-colors z-20 cursor-pointer rounded-full"
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="square">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>

              {/* Photo Side */}
              <div className="w-full md:w-5/12 aspect-square md:aspect-auto relative bg-[#FBFAF7]">
                <img 
                  src={selectedDoctor.image} 
                  alt={selectedDoctor.name} 
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
              </div>

              {/* Info Side */}
              <div className="w-full md:w-7/12 p-8 sm:p-12 lg:p-16 flex flex-col">
                <div className="mb-8">
                  <span className="text-[var(--accent)] text-[10px] uppercase tracking-[0.2em] font-semibold mb-4 block">
                    Досвід роботи: {selectedDoctor.experience}
                  </span>
                  <h3 className="serif text-3xl sm:text-4xl text-[#171614] tracking-tight mb-2">
                    {selectedDoctor.name}
                  </h3>
                  <p className="text-[#85807A] text-sm uppercase tracking-widest">
                    {selectedDoctor.specialty}
                  </p>
                </div>

                <div className="mb-10 flex-grow">
                  <p className="text-[#171614] font-light leading-relaxed mb-8">
                    {selectedDoctor.bio}
                  </p>
                  
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#85807A] mb-4">
                      Освіта та сертифікація
                    </h4>
                    <ul className="space-y-3">
                      {selectedDoctor.education.map((item, idx) => (
                        <li key={idx} className="flex items-start text-sm font-light text-[#171614]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 mr-3 flex-shrink-0" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
