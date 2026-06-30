"use client"

import { useState } from "react"

const links = [
  { label: "Our Story", href: "#story" },
  { label: "Schedule", href: "#schedule" },
  { label: "Venue", href: "#venue" },
  { label: "Gallery", href: "#gallery" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a
          href="#top"
          className="font-heading text-xl tracking-[0.25em] text-card uppercase"
        >
          G &amp; J
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-card/90 transition-colors hover:text-card"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/ar"
              className="border border-card/50 px-3 py-1.5 font-arabic text-xs tracking-wide text-card/90 transition-colors hover:bg-card hover:text-foreground"
            >
              العربية
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="/ar"
            className="border border-card/50 px-3 py-1.5 font-arabic text-xs text-card/90"
          >
            العربية
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
            aria-label="Toggle navigation menu"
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
                  className="text-xs uppercase tracking-[0.2em] text-card-foreground"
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
