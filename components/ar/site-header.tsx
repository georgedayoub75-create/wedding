"use client"

import { useState } from "react"

const links = [
  { label: "قصتنا", href: "#story" },
  { label: "البرنامج", href: "#schedule" },
  { label: "المكان", href: "#venue" },
  { label: "الصور", href: "#gallery" },
]

export function SiteHeaderAr() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a
          href="#top"
          className="font-arabic-heading text-2xl tracking-wide text-card"
        >
          جورج &amp; جيسي
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-arabic text-sm tracking-wide text-card/90 transition-colors hover:text-card"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/"
              className="border border-card/50 px-3 py-1.5 text-xs uppercase tracking-wide text-card/90 transition-colors hover:bg-card hover:text-foreground"
            >
              English
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="/"
            className="border border-card/50 px-3 py-1.5 text-xs uppercase text-card/90"
          >
            EN
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
            aria-label="فتح القائمة"
            aria-expanded={open}
          >
            <span className="h-px w-6 bg-card" />
            <span className="h-px w-6 bg-card" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-4 rounded-md border border-border bg-card/95 px-6 py-4 backdrop-blur md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-arabic text-sm tracking-wide text-card-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
