const events = [
  {
    time: "3:30 PM",
    title: "Guest Arrival",
    description: "Welcome drinks served on the garden terrace.",
  },
  {
    time: "4:00 PM",
    title: "Ceremony",
    description: "We exchange our vows beneath the rose arbor.",
  },
  {
    time: "5:00 PM",
    title: "Cocktail Hour",
    description: "Canapés, music, and conversation on the lawn.",
  },
  {
    time: "6:30 PM",
    title: "Dinner & Toasts",
    description: "A seated dinner in the Grand Hall.",
  },
  {
    time: "8:30 PM",
    title: "Dancing",
    description: "Celebrate with us late into the evening.",
  },
]

export function ScheduleSection() {
  return (
    <section id="schedule" className="bg-secondary py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">
            The Day
          </p>
          <h2 className="mt-4 font-heading text-4xl font-light text-foreground sm:text-5xl">
            Schedule of Events
          </h2>
        </div>

        <ol className="mt-16 space-y-0">
          {events.map((event, i) => (
            <li
              key={event.title}
              className="grid grid-cols-[5rem_1fr] gap-6 sm:grid-cols-[7rem_1fr] sm:gap-10"
            >
              <div className="text-right">
                <span className="font-heading text-xl font-medium text-primary sm:text-2xl">
                  {event.time}
                </span>
              </div>
              <div className="relative border-l border-border pb-12 pl-6 sm:pl-10">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                {i === events.length - 1 && (
                  <span className="absolute -left-px bottom-0 h-12 w-px bg-secondary" />
                )}
                <h3 className="font-heading text-2xl font-light text-foreground">
                  {event.title}
                </h3>
                <p className="mt-1 leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
