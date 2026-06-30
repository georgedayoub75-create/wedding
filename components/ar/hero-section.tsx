export function HeroSectionAr() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <img
        src="/images/couple.jpeg"
        alt="جورج وجيسي"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-foreground/40" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-card">
        <h1 className="font-arabic-heading text-[44px] font-bold leading-none tracking-tight text-balance -mt-4 mb-[136px] sm:text-7xl md:text-8xl">
          جورج
          <span className="mx-2 font-light sm:mx-3">&amp;</span>
          جيسي
        </h1>

        <div className="mx-auto flex max-w-sm items-center justify-center gap-4">
          <span className="h-px flex-1 bg-card/40" />
          <span className="font-arabic text-xs tracking-[0.2em] text-card/90 -mb-[18px]">
            على وشك الزواج
          </span>
          <span className="h-px flex-1 bg-card/40" />
        </div>

        <p className="mt-8 font-arabic-heading text-xl font-light tracking-wide leading-[1.4em] sm:text-3xl">
          ١٣ . ٠٨ . ٢٠٢٦
          <br />
          ٧:٣٠ مساءً
        </p>

        <a
          href="#schedule"
          className="mt-10 inline-block border border-card/60 px-8 py-3 font-arabic text-xs tracking-[0.15em] text-card transition-colors hover:bg-card hover:text-foreground"
        >
          عرض التفاصيل
        </a>
      </div>
    </section>
  )
}
