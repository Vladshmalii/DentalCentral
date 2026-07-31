const PARTNERS = ['Straumann', 'Invisalign', '3Shape', 'ITI', 'CEREC']

export default function TrustBar() {
  return (
    <section className="bg-white premium-border-b">
      <div className="section-container py-7 flex flex-col sm:flex-row items-center justify-between gap-6">

        {/* Rating */}
        <div className="flex items-center gap-3">
          <div className="flex gap-[3px] text-[#171614]">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.9 6.6L22 9.3l-5.5 4.8L18 21l-6-3.9L6 21l1.5-6.9L2 9.3l7.1-.7z" />
              </svg>
            ))}
          </div>
          <span className="text-sm font-medium text-[#171614]">4.9</span>
          <span className="text-sm text-[var(--muted)] font-light">· 1500+ відгуків пацієнтів</span>
        </div>

        {/* Partner wordmarks */}
        <div className="flex items-center gap-8 sm:gap-10 flex-wrap justify-center opacity-70">
          {PARTNERS.map((p) => (
            <span key={p} className="serif italic text-sm text-[var(--muted)] tracking-tight">
              {p}
            </span>
          ))}
        </div>

      </div>
    </section>
  )
}
