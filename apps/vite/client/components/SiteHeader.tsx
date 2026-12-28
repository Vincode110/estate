import { useEffect, useState } from "react"
import { PHONE_DISPLAY, PHONE_TEL, WA_GENERAL } from "../lib/hotel"

const SECTIONS = ["rooms", "banquets", "dining", "visit"]

function useActiveSection() {
  const [active, setActive] = useState("")
  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        })
        setActive(SECTIONS.find((id) => visible.has(id)) ?? "")
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

export default function SiteHeader() {
  const active = useActiveSection()

  return (
    <>
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-ds-md focus:top-ds-md focus:z-[60] focus:bg-background focus:px-ds-md focus:py-ds-sm focus:font-label focus:text-[14px] focus:text-foreground focus:outline-2 focus:outline-primary">
        Skip to content
      </a>

      <aside aria-label="Preview notice" className="bg-primary">
        <p className="mx-auto max-w-[1520px] px-ds-lg py-[7px] text-center font-label text-[11px] text-primary-foreground/80 lg:px-ds-2xl">
          Concept preview for Hotel Le Mariet, prepared by Vineet, Panchkula. Not the live website.
        </p>
      </aside>

      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto grid max-w-[1520px] grid-cols-[1fr_auto] items-center gap-ds-lg px-ds-lg py-ds-sm lg:grid-cols-[1fr_auto_1fr] lg:px-ds-2xl">
          <nav aria-label="Main" className="hidden items-center gap-ds-lg lg:flex">
            <a href="#rooms" aria-current={active === "rooms" ? "true" : undefined} className="flex min-h-11 items-center font-body text-[15px] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline hover:decoration-primary focus-visible:outline-2 focus-visible:outline-primary aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-primary aria-[current=true]:decoration-2">Rooms</a>
            <a href="#banquets" aria-current={active === "banquets" ? "true" : undefined} className="flex min-h-11 items-center font-body text-[15px] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline hover:decoration-primary focus-visible:outline-2 focus-visible:outline-primary aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-primary aria-[current=true]:decoration-2">Banquets</a>
            <a href="#dining" aria-current={active === "dining" ? "true" : undefined} className="flex min-h-11 items-center font-body text-[15px] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline hover:decoration-primary focus-visible:outline-2 focus-visible:outline-primary aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-primary aria-[current=true]:decoration-2">Restaurant</a>
            <a href="#visit" aria-current={active === "visit" ? "true" : undefined} className="flex min-h-11 items-center font-body text-[15px] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline hover:decoration-primary focus-visible:outline-2 focus-visible:outline-primary aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-primary aria-[current=true]:decoration-2">Location</a>
          </nav>

          <a href="#top" className="flex min-h-11 flex-col justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary lg:items-center">
            <span className="font-label text-[11px] text-muted-foreground">Hotel</span>
            <span className="font-display text-[28px] leading-none tracking-[-0.01em] text-primary lg:text-[32px]">Le Mariet</span>
          </a>

          <div className="flex items-center justify-end gap-ds-lg">
            <a href={PHONE_TEL} className="hidden min-h-11 items-center font-label text-[13px] text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-primary xl:flex">{PHONE_DISPLAY}</a>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="ds-button ds-button-secondary hidden min-h-11 px-ds-md sm:inline-flex">WhatsApp the hotel</a>
          </div>
        </div>

        <nav aria-label="Sections" className="border-t border-border lg:hidden">
          <div className="mx-auto flex max-w-[1520px] justify-between gap-ds-md overflow-x-auto px-ds-lg">
            <a href="#rooms" aria-current={active === "rooms" ? "true" : undefined} className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent font-body text-[15px] text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary aria-[current=true]:border-primary aria-[current=true]:text-foreground">Rooms</a>
            <a href="#banquets" aria-current={active === "banquets" ? "true" : undefined} className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent font-body text-[15px] text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary aria-[current=true]:border-primary aria-[current=true]:text-foreground">Banquets</a>
            <a href="#dining" aria-current={active === "dining" ? "true" : undefined} className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent font-body text-[15px] text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary aria-[current=true]:border-primary aria-[current=true]:text-foreground">Restaurant</a>
            <a href="#visit" aria-current={active === "visit" ? "true" : undefined} className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent font-body text-[15px] text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary aria-[current=true]:border-primary aria-[current=true]:text-foreground">Location</a>
          </div>
        </nav>
      </header>
    </>
  )
}
