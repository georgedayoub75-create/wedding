export function SiteFooterAr() {
  return (
    <footer className="bg-foreground py-20 text-center text-card">
      <div className="mx-auto max-w-2xl px-6">
        <p className="font-arabic text-xs tracking-[0.2em] text-card/70">
          لا نطيق صبراً للاحتفال معكم
        </p>
        <h2 className="mt-6 font-arabic-heading text-5xl font-bold sm:text-6xl">
          جورج
          <span className="mx-3 font-light">&amp;</span>
          جيسي
        </h2>
        <div className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-4">
          <span className="h-px flex-1 bg-card/30" />
          <span className="font-arabic-heading text-sm tracking-[0.2em] text-card/80">
            ١٣ &middot; ٠٨ &middot; ٢٠٢٦
          </span>
          <span className="h-px flex-1 bg-card/30" />
        </div>
        <p className="mt-10 font-arabic text-xs tracking-[0.15em] text-card/50">
          قصر روزوود &middot; نابا، كاليفورنيا
        </p>
      </div>
    </footer>
  )
}
