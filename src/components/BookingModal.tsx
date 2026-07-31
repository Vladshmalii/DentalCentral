import { motion, AnimatePresence } from 'framer-motion'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { PremiumCalendar } from './ui/PremiumCalendar'
import { useState, useEffect } from 'react'

const bookingSchema = z.object({
  name: z.string().min(2, "Ім'я занадто коротке"),
  phone: z.string().min(10, "Введіть коректний номер телефону"),
  service: z.string().min(1, "Оберіть напрямок"),
  description: z.string().optional(),
  datetime: z.string().min(1, "Оберіть дату та час візиту").refine((val) => val.includes(' '), {
    message: "Будь ласка, оберіть і дату, і час",
  }),
})

type BookingForm = z.infer<typeof bookingSchema>

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
}

const SERVICES = [
  { id: 'consultation', label: 'Первинна консультація' },
  { id: 'pain', label: 'Гострий біль / Терміново' },
  { id: 'surgery', label: 'Імплантація та Хірургія' },
  { id: 'aesthetics', label: 'Вініри та Естетика' },
  { id: 'orthodontics', label: 'Брекети / Елайнери' },
  { id: 'microscope', label: 'Лікування під мікроскопом' },
  { id: 'hygiene', label: 'Професійна гігієна' },
  { id: 'dont_know', label: 'Не впевнений(-а) / Потрібна порада' },
]

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [isSuccess, setIsSuccess] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  
  const { register, handleSubmit, control, formState: { errors }, reset } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  })

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const onSubmit = (data: BookingForm) => {
    console.log('CRM Booking Data:', data)
    setIsSuccess(true)
    setTimeout(() => {
      setIsSuccess(false)
      reset()
      onClose()
    }, 3000)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-3xl w-full max-w-[1050px] max-h-[92vh] flex flex-col pointer-events-auto shadow-[0_20px_60px_rgba(0,0,0,0.1)] overflow-hidden"
            >
              {/* Static Header */}
              <div className="flex justify-between items-center p-5 sm:px-8 sm:py-6 border-b border-[#E7E2D9] shrink-0 bg-white z-30">
                <h2 className="text-xl sm:text-2xl font-medium text-[#171614] tracking-tight">Запланувати візит</h2>
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#F1EDE5] transition-colors"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#171614" strokeWidth="1.5">
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Scrollable Form Content */}
              <div className="overflow-y-auto flex-1 p-1">
                {isSuccess ? (
                  <div className="p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                  <div className="w-16 h-16 bg-[var(--accent)] rounded-full flex items-center justify-center mb-6">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-medium text-[#171614] mb-2">Ваш запит прийнято</h3>
                  <p className="text-[#85807A] text-sm">Адміністратор зателефонує вам найближчим часом для підтвердження часу.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="p-5 sm:p-6 lg:p-8 grid md:grid-cols-[1fr_1.1fr] gap-6 lg:gap-10">
                  
                  {/* Left Column: Form Details */}
                  <div className="flex flex-col gap-4 lg:gap-5">
                    <div>
                      <label className="block text-sm font-medium text-[#171614] mb-2">Ваше ім'я</label>
                      <input
                        {...register('name')}
                        placeholder="Олександр Іванов"
                        className={`w-full p-4 bg-[#F1EDE5] border ${errors.name ? 'border-red-500' : 'border-transparent'} focus:border-[#171614] focus:bg-white outline-none transition-colors rounded-xl`}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#171614] mb-2">Телефон</label>
                      <input
                        {...register('phone')}
                        placeholder="+380"
                        className={`w-full p-4 bg-[#F1EDE5] border ${errors.phone ? 'border-red-500' : 'border-transparent'} focus:border-[#171614] focus:bg-white outline-none transition-colors rounded-xl`}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
                    </div>

                    {/* Custom Premium Dropdown */}
                    <div className="relative z-20">
                      <label className="block text-sm font-medium text-[#171614] mb-2">Напрямок лікування</label>
                      <Controller
                        name="service"
                        control={control}
                        render={({ field }) => (
                          <div className="relative">
                            <button
                              type="button"
                              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                              className={`w-full p-4 bg-[#F1EDE5] border ${errors.service ? 'border-red-500' : 'border-transparent'} focus:border-[#171614] outline-none transition-colors rounded-xl text-left flex justify-between items-center ${isDropdownOpen ? 'bg-white border-[#171614]' : ''}`}
                            >
                              <span className={field.value ? 'text-[#171614]' : 'text-[#85807A]'}>
                                {field.value ? SERVICES.find(s => s.id === field.value)?.label : 'Оберіть зі списку...'}
                              </span>
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}>
                                <path d="M6 9l6 6 6-6" />
                              </svg>
                            </button>

                            <AnimatePresence>
                              {isDropdownOpen && (
                                <motion.div
                                  initial={{ opacity: 0, y: -10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -10 }}
                                  transition={{ duration: 0.2 }}
                                  className="absolute w-full mt-2 bg-white border border-[#E7E2D9] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] overflow-hidden z-50 max-h-[240px] overflow-y-auto"
                                >
                                  {SERVICES.map((s) => (
                                    <button
                                      key={s.id}
                                      type="button"
                                      onClick={() => {
                                        field.onChange(s.id)
                                        setIsDropdownOpen(false)
                                      }}
                                      className="w-full text-left px-5 py-4 hover:bg-[#F1EDE5] transition-colors text-sm text-[#171614] border-b border-[#E7E2D9] last:border-b-0"
                                    >
                                      {s.label}
                                    </button>
                                  ))}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      />
                      {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>}
                    </div>

                    {/* Problem Description Area */}
                    <div>
                      <label className="block text-sm font-medium text-[#171614] mb-2">Що вас турбує?</label>
                      <textarea
                        {...register('description')}
                        placeholder="Наприклад: сильно болить зуб..."
                        rows={2}
                        className="w-full p-4 bg-[#F1EDE5] border border-transparent focus:border-[#171614] focus:bg-white outline-none transition-colors rounded-xl resize-none"
                      />
                    </div>

                    {/* Direct Call Alternative moved to Left Column to balance heights */}
                    <div className="mt-auto pt-6 text-left">
                      <p className="text-xs font-medium text-[#85807A] mb-2">Не хочете заповнювати форму?</p>
                      <a href="tel:+380000000000" className="inline-flex items-center gap-2 text-[var(--accent)] hover:text-[#171614] transition-colors font-bold text-sm sm:text-base">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        Зателефонуйте: +380 (XX) XXX-XX-XX
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Calendar & Time Picker */}
                  <div className="flex flex-col relative z-10">
                    <label className="block text-sm font-medium text-[#171614] mb-2">Оберіть дату та час</label>
                    <div className={`p-4 sm:p-5 bg-[#F1EDE5] rounded-3xl border flex flex-col justify-start flex-1 ${errors.datetime ? 'border-red-500' : 'border-transparent'}`}>
                      <Controller
                        name="datetime"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                          <PremiumCalendar 
                            value={field.value} 
                            onChange={field.onChange} 
                          />
                        )}
                      />
                    </div>
                    {errors.datetime && <p className="mt-1 text-xs text-red-500">{errors.datetime.message}</p>}

                    <button
                      type="submit"
                      className="w-full mt-4 py-4 bg-[var(--accent)] text-white font-medium rounded-2xl hover:bg-[var(--accent-hover)] transition-all shadow-md active:scale-[0.98]"
                    >
                      Підтвердити запис
                    </button>
                    <p className="text-center text-[#85807A] text-[9px] uppercase tracking-widest mt-3">
                      Натискаючи кнопку, ви погоджуєтеся на обробку персональних даних.
                    </p>
                  </div>

                </form>
              )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
