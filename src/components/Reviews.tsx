export default function Reviews() {
  return (
    <section className="py-32 lg:py-48 bg-[#FAFAFA]" id="reviews">
      <div className="section-container max-w-5xl">
        <div className="flex flex-col items-center w-full">
          <h2 className="flex flex-col text-[#0A0A0A] tracking-tight leading-[1.05] mb-20 w-full">
            <span className="flex items-end text-3xl sm:text-4xl lg:text-5xl font-light text-[#737373] italic mb-6 -ml-4 lg:-ml-12">
              <span className="text-[6rem] lg:text-[10rem] font-serif leading-none text-[#1D1D1F] font-black mr-1 md:mr-2">«Ц</span>
              <span className="pb-2 lg:pb-5">е не просто стоматологія.</span>
            </span>
            <span className="text-4xl sm:text-6xl lg:text-[5.5rem] font-light md:pl-20 mb-4 clear-none">
              Вперше в житті я йшла <br className="hidden md:block" />
              до лікаря <span className="font-black italic text-[var(--accent)] drop-shadow-sm">без страху</span>,
            </span>
            <span className="text-3xl sm:text-5xl lg:text-6xl font-medium italic md:text-right mt-6 text-[#0A0A0A]">
              а вийшла з ідеальною усмішкою.»
            </span>
          </h2>
          
          <div className="flex flex-col items-center gap-2">
            <span className="w-12 h-[1px] bg-[#E5E5E5] mb-4" />
            <span className="text-[#0A0A0A] font-medium tracking-wide">
              Анна К.
            </span>
            <span className="text-[#737373] text-[10px] uppercase tracking-[0.2em] font-semibold">
              Пацієнтка клініки
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
