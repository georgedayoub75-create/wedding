export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <img
        src="/images/couple.jpeg"

        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-foreground/40" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-card">

        <h1 className="font-heading text-[44px] font-light leading-none tracking-tight text-balance -mt-4 mb-[136px] sm:text-7xl md:text-8xl">
          George
          <span className="mx-2 italic font-light sm:mx-3">&amp;</span>
          Jessy
        </h1>

        <div className="mx-auto flex max-w-sm items-center justify-center gap-4">
          <span className="h-px flex-1 bg-card/40" />
          <span className="text-xs uppercase tracking-[0.3em] text-card/90 -mb-[18px]">
            Are getting married
          </span>
          <span className="h-px flex-1 bg-card/40" />
        </div>

        <p className="mt-8 font-heading text-xl font-light tracking-wide leading-[1em] sm:text-3xl">
          13 . 08 . 2026<br />7:30 pm
        </p>

        <a
          href="#schedule"
          className="mt-10 inline-block border border-card/60 px-8 py-3 text-xs uppercase tracking-[0.25em] text-card transition-colors hover:bg-card hover:text-foreground"
        >
          View the Details
        </a>
      </div>
    </section>
  )
}
