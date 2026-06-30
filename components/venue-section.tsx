export function VenueSection() {
  const address = "Rosewood Estate, 1200 Vineyard Lane, Napa, CA 94558"
  const mapsQuery = encodeURIComponent(address)

  return (
    <section id="venue" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            Where
          </p>
          <h2 className="mt-4 font-heading text-4xl font-light text-foreground sm:text-5xl">
            The Venue
          </h2>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-2 md:items-stretch">
          <div className="flex flex-col justify-center">
            <h3 className="font-heading text-3xl font-light text-foreground">
              Rosewood Estate
            </h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              1200 Vineyard Lane
              <br />
              Napa, California 94558
            </p>

            <div className="mt-8 space-y-4 border-t border-border pt-8">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-primary">
                  Parking
                </p>
                <p className="mt-1 text-muted-foreground">
                  Complimentary valet available at the main gate.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-primary">
                  Accommodation
                </p>
                <p className="mt-1 text-muted-foreground">
                  A room block is reserved at The Vineyard Inn, a short drive
                  from the estate.
                </p>
              </div>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block self-start border border-foreground/30 px-8 py-3 text-xs uppercase tracking-[0.25em] text-foreground transition-colors hover:bg-foreground hover:text-card"
            >
              Get Directions
            </a>
          </div>

          <div className="overflow-hidden rounded-sm border border-border">
            <iframe
              title="Map to Rosewood Estate"
              src={`https://maps.google.com/maps?q=${mapsQuery}&output=embed`}
              className="h-80 w-full md:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
