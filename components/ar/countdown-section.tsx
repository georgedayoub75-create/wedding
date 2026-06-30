"use client"

import { useEffect, useState } from "react"

// ١٣ آب ٢٠٢٦ الساعة ٧:٣٠ مساءً بتوقيت سوريا (UTC+3)
const WEDDING_DATE = new Date("2026-08-13T16:30:00Z")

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

function toArabicDigits(value: string) {
  const map = "٠١٢٣٤٥٦٧٨٩"
  return value.replace(/[0-9]/g, (d) => map[Number(d)])
}

export function CountdownSectionAr() {
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null)

  useEffect(() => {
    setTime(getTimeLeft())
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: "يوم", value: time?.days },
    { label: "ساعة", value: time?.hours },
    { label: "دقيقة", value: time?.minutes },
    { label: "ثانية", value: time?.seconds },
  ]

  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="font-arabic text-xs tracking-[0.2em] text-primary">
          العد التنازلي إلى الأبد
        </p>
        <div className="mt-10 grid grid-cols-4 gap-3 sm:gap-6">
          {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center">
              <span className="font-arabic-heading text-4xl font-bold text-foreground tabular-nums sm:text-6xl">
                {unit.value !== undefined
                  ? toArabicDigits(String(unit.value).padStart(2, "0"))
                  : "--"}
              </span>
              <span className="mt-2 font-arabic text-[0.7rem] tracking-[0.15em] text-muted-foreground sm:text-sm">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
