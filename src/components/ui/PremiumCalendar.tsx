import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface PremiumCalendarProps {
  value: string // Format: "YYYY-MM-DD HH:mm"
  onChange: (value: string) => void
}

// Mock CRM Logic
const ALL_SLOTS = ['09:00', '10:30', '12:00', '14:30', '16:00', '17:30', '19:00']

interface TimeSlot {
  time: string
  available: boolean
}

const getSlotsForDate = (dateString: string): TimeSlot[] => {
  const date = new Date(dateString)
  const day = date.getDay()
  
  // Sundays are completely closed
  if (day === 0) return []
  
  // Saturdays have limited slots
  if (day === 6) {
    return [
      { time: '10:00', available: false },
      { time: '11:30', available: true },
      { time: '13:00', available: true }
    ]
  }

  // Random logic to simulate fully booked days (e.g., if date is divisible by 5)
  if (date.getDate() % 5 === 0) {
    return ALL_SLOTS.map(time => ({ time, available: false }))
  }

  // Standard weekday slots with mocked occupied times
  return ALL_SLOTS.map((time, index) => {
    // Deterministic mock: make some slots booked based on date
    const isBooked = (date.getDate() + index) % 3 === 0
    return { time, available: !isBooked }
  })
}

const MONTH_NAMES = [
  'Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 
  'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'
]

const DAYS_OF_WEEK = ['Пн', 'Вв', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд']

export function PremiumCalendar({ value, onChange }: PremiumCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  
  const selectedDateStr = value ? value.split(' ')[0] : null
  const selectedTimeStr = value && value.includes(' ') ? value.split(' ')[1] : null

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  
  // Adjust so Monday is 0, Sunday is 6
  const startingDayIndex = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1

  const today = useMemo(() => {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    return d
  }, [])

  // Generate calendar grid
  const days = useMemo(() => {
    const grid = []
    // Empty slots before 1st of month
    for (let i = 0; i < startingDayIndex; i++) {
      grid.push(null)
    }
    // Actual days
    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(currentDate.getFullYear(), currentDate.getMonth(), i)
      const dateString = `${dateObj.getFullYear()}-${String(dateObj.getMonth() + 1).padStart(2, '0')}-${String(dateObj.getDate()).padStart(2, '0')}`
      
      const isPast = dateObj < today
      const slots = getSlotsForDate(dateString)
      const isFullyBooked = !isPast && slots.length > 0 && slots.every(s => !s.available)

      grid.push({
        dayNumber: i,
        dateString,
        isPast,
        isFullyBooked,
        slots
      })
    }
    return grid
  }, [currentDate, startingDayIndex, daysInMonth, today])

  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  const handlePrevMonth = () => {
    const prevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    if (prevMonth >= new Date(today.getFullYear(), today.getMonth(), 1)) {
      setCurrentDate(prevMonth)
    }
  }

  const handleDayClick = (dateString: string, isPast: boolean, isFullyBooked: boolean) => {
    if (isPast || isFullyBooked) return
    // Reset time when changing date
    onChange(`${dateString}`)
  }

  const handleTimeClick = (time: string) => {
    if (selectedDateStr) {
      onChange(`${selectedDateStr} ${time}`)
    }
  }

  const slotsForSelectedDay = selectedDateStr ? getSlotsForDate(selectedDateStr) : []

  return (
    <div className="w-full">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-[#0A0A0A] font-medium text-lg">
          {MONTH_NAMES[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h4>
        <div className="flex gap-2">
          <button 
            type="button" 
            onClick={handlePrevMonth}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F5F5F7] transition-colors text-[#0A0A0A]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button 
            type="button" 
            onClick={handleNextMonth}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F5F5F7] transition-colors text-[#0A0A0A]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAYS_OF_WEEK.map(day => (
          <div key={day} className="text-center text-[#737373] text-[10px] uppercase tracking-widest font-semibold py-2">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {days.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} className="p-2" />

          const isSelected = day.dateString === selectedDateStr
          const isDisabled = day.isPast || day.isFullyBooked

          return (
            <div key={day.dateString} className={`relative group w-full ${isSelected ? 'z-10' : 'z-0'} hover:z-50`}>
              <button
                type="button"
                aria-disabled={isDisabled}
                onClick={() => !isDisabled && handleDayClick(day.dateString, day.isPast, day.isFullyBooked)}
                className={`
                  relative h-10 w-full flex items-center justify-center rounded-full text-sm transition-all duration-300 overflow-hidden
                  ${isSelected ? 'bg-[#0A0A0A] text-white font-medium shadow-md scale-105' : 'text-[#0A0A0A] hover:bg-[#F5F5F7]'}
                  ${isDisabled ? (day.isPast ? 'opacity-30 cursor-default hover:bg-transparent' : 'cursor-default') : 'cursor-pointer'}
                `}
              >
                <span className={`transition-all duration-300 block ${day.isFullyBooked && !day.isPast ? 'text-[#737373] group-hover:-translate-y-4 group-hover:opacity-0 line-through decoration-[#737373]/50' : ''}`}>
                  {day.dayNumber}
                </span>
                
                {day.dateString === `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}` && !isSelected && (
                  <span className={`absolute bottom-1 w-1 h-1 bg-[var(--accent)] rounded-full transition-opacity duration-300 ${day.isFullyBooked && !day.isPast ? 'group-hover:opacity-0' : ''}`} />
                )}

                {day.isFullyBooked && !day.isPast && (
                  <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold tracking-widest text-[#0A0A0A] opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    ЗАЙНЯТО
                  </span>
                )}
              </button>
            </div>
          )
        })}
      </div>

      {/* Time Slots Section */}
      <AnimatePresence mode="wait">
        {selectedDateStr && (
          <motion.div
            key="time-slots"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-[#E5E5E5] pt-4"
          >
            <h5 className="text-sm font-medium text-[#0A0A0A] mb-3">Доступний час:</h5>
            <div className="flex flex-wrap gap-2">
              {slotsForSelectedDay.map(slot => {
                const isTimeSelected = slot.time === selectedTimeStr
                return (
                  <div key={slot.time} className={`relative group ${isTimeSelected ? 'z-10' : 'z-0'} hover:z-50`}>
                    <button
                      type="button"
                      aria-disabled={!slot.available}
                      onClick={() => slot.available && handleTimeClick(slot.time)}
                      className={`
                        relative px-4 py-2 rounded-full text-sm transition-all duration-300 border overflow-hidden
                        ${!slot.available 
                          ? 'cursor-default bg-transparent border-transparent' 
                          : isTimeSelected 
                            ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-md' 
                            : 'bg-white text-[#0A0A0A] border-[#E5E5E5] hover:border-[#0A0A0A] hover:bg-[#F5F5F7]'
                        }
                      `}
                    >
                      <span className={`transition-all duration-300 block ${!slot.available ? 'text-[#737373] group-hover:-translate-y-4 group-hover:opacity-0 line-through decoration-[#737373]/50' : ''}`}>
                        {slot.time}
                      </span>
                      
                      {!slot.available && (
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold tracking-[0.15em] text-[#0A0A0A] opacity-0 translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                          ЗАЙНЯТО
                        </span>
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Calendar Legend */}
      <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex items-center justify-center gap-6 text-[10px] text-[#737373] uppercase tracking-widest font-medium">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          <span>Сьогодні</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="line-through decoration-[#737373] opacity-60">25</span>
          <span>Зайнято</span>
        </div>
      </div>
    </div>
  )
}
