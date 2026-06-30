export function StorySection() {
  return (
    <section id="story" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2 md:gap-16">
        <div className="relative">
          <img
            src="/images/gallery-1.png"
            alt="Olivia and James embracing"
            className="aspect-[4/5] w-full rounded-sm object-cover"
          />
          <div className="absolute -bottom-4 -right-4 -z-10 hidden h-full w-full rounded-sm border border-accent md:block" />
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Our Story
          </p>
          <h2 className="mt-4 font-heading text-4xl font-light leading-tight text-foreground text-balance sm:text-5xl">
            A love worth celebrating
          </h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            What began as a chance meeting at a little corner cafe blossomed
            into a love neither of us saw coming. Six years, countless
            adventures, and one very persistent question later, here we are.
          </p>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We would be honored to have you with us as we begin this next
            chapter, surrounded by the people we love most.
          </p>
          <p className="mt-8 font-heading text-3xl font-light italic text-foreground">
            Olivia &amp; James
          </p>
        </div>
      </div>
    </section>
  )
}
