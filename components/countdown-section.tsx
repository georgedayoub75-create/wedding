"use client"

import { useEffect, useState } from "react"

// August 13, 2026 at 7:30 PM Syria time (EEST, UTC+3)
const WEDDING_DATE = new Date("2026-08-13T16:30:00Z") // 7:30 PM Syria = 16:30 UTC+3 = 13:30 UTC

function getTimeLeft() {
  const diff = WEDDING_DATE.getTime() - Date.now()
  const clamp = Math.max(diff, 0)
  return {
    days: Math.floor(clamp / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamp / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamp / (1000 * 60)) % 60),
    seconds: Math.floor((clamp / 1000) % 60),
  }
}

export function CountdownSection() {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null)

  useEffect(() => {
    setTime(getTimeLeft())
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: "Days", value: time?.days },
    { label: "Hours", value: time?.hours },
    { label: "Minutes", value: time?.minutes },
    { label: "Seconds", value: time?.seconds },
  ]

  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-primary">
          Counting down to forever
        </p>
        <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-6">
          {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center">
              <span className="font-heading text-4xl font-light text-foreground tabular-nums sm:text-6xl">
                {unit.value !== undefined
                  ? String(unit.value).padStart(2, "0")
                  : "--"}
              </span>
              <span className="mt-2 text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground sm:text-xs">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
