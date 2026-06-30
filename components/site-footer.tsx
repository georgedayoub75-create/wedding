export function SiteFooter() {
  return (
    <footer className="bg-foreground py-20 text-center text-card">
      <div className="mx-auto max-w-2xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-card/70">
          We can&apos;t wait to celebrate with you
        </p>
        <h2 className="mt-6 font-heading text-5xl font-light sm:text-6xl">
          Olivia
          <span className="mx-3 italic font-light">&amp;</span>
          James
        </h2>
        <div className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-4">
          <span className="h-px flex-1 bg-card/30" />
          <span className="text-xs uppercase tracking-[0.3em] text-card/80">
            06 &middot; 14 &middot; 2027
          </span>
          <span className="h-px flex-1 bg-card/30" />
        </div>
        <p className="mt-10 text-xs uppercase tracking-[0.2em] text-card/50">
          Rosewood Estate &middot; Napa, California
        </p>
      </div>
    </footer>
  )
}
