const secondary = [
  {
    quote: 'Найделікатніший лікар, якого я зустрічала. Пояснили кожен крок ще до того, як я встигла запитати.',
    name: 'Ірина В.',
    service: 'Ортодонтія',
  },
  {
    quote: 'Імплантацію зробили без жодного дня простою в роботі. Все чітко, за розкладом, без сюрпризів.',
    name: 'Максим Т.',
    service: 'Імплантація',
  },
  {
    quote: 'Дитина йде на прийом сама, без слів переконання. Для нас це і є показник якості клініки.',
    name: 'Оксана П.',
    service: 'Дитяча стоматологія',
  },
]

export default function Testimonials() {
  return (
    <section className="py-32 lg:py-40 bg-[#FBFAF7]" id="reviews">
      <div className="section-container max-w-5xl">
        <div className="flex flex-col items-center w-full">
          <h2 className="flex flex-col text-[#171614] tracking-tight leading-[1.05] mb-20 w-full">
            <span className="flex items-end text-3xl sm:text-4xl lg:text-5xl font-light text-[#85807A] italic mb-6 -ml-4 lg:-ml-12">
              <span className="serif text-[6rem] lg:text-[10rem] leading-none text-[#201F1B] mr-1 md:mr-2">«Ц</span>
              <span className="pb-2 lg:pb-5">е не просто стоматологія.</span>
            </span>
            <span className="text-4xl sm:text-6xl lg:text-[5.5rem] font-light md:pl-20 mb-4 clear-none">
              Вперше в житті я йшла <br className="hidden md:block" />
              до лікаря <span className="serif italic text-[var(--accent)]">без страху</span>,
            </span>
            <span className="text-3xl sm:text-5xl lg:text-6xl font-medium italic md:text-right mt-6 text-[#171614]">
              а вийшла з ідеальною усмішкою.»
            </span>
          </h2>

          <div className="flex flex-col items-center gap-2 mb-24">
            <span className="w-12 h-[1px] bg-[#E7E2D9] mb-4" />
            <span className="text-[#171614] font-medium tracking-wide">
              Анна К.
            </span>
            <span className="text-[#85807A] text-[10px] uppercase tracking-[0.2em] font-semibold">
              Пацієнтка клініки
            </span>
          </div>
        </div>

        {/* Secondary testimonials — editorial, hairline-divided */}
        <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E7E2D9] border-t border-[#E7E2D9]">
          {secondary.map((t) => (
            <div key={t.name} className="py-10 sm:px-10 sm:first:pl-0 sm:last:pr-0">
              <p className="text-[#171614] font-light leading-relaxed mb-6">
                «{t.quote}»
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#171614]">{t.name}</span>
                <span className="eyebrow text-[var(--accent)]">{t.service}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
