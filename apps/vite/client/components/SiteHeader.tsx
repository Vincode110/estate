import { useEffect, useState } from "react"
import { PHONE_DISPLAY, WA_GENERAL } from "../lib/hotel"

const SECTIONS = ["rooms", "banquets", "dining", "visit"]

function useActiveSection() {
  const [active, setActive] = useState("")
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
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
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:left-ds-md focus:top-ds-md focus:z-[60] focus:bg-background focus:px-ds-md focus:py-ds-sm focus:font-label focus:text-[14px] focus:text-foreground focus:outline-2 focus:outline-ring">
        Skip to content
      </a>

      <div className="bg-primary">
        <p className="mx-auto max-w-[1520px] px-ds-lg py-[7px] text-center font-label text-[11px] tracking-[0.06em] text-primary-foreground/80 lg:px-ds-2xl">
          Concept preview for Hotel Le Mariet, prepared by Vineet, Panchkula. Not the live website.
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto grid max-w-[1520px] grid-cols-[1fr_auto] items-center gap-ds-lg px-ds-lg py-ds-sm lg:grid-cols-[1fr_auto_1fr] lg:px-ds-2xl">
          <nav aria-label="Main" className="hidden items-center gap-ds-lg lg:flex">
            <a href="#rooms" aria-current={active === "rooms" ? "true" : undefined} className="flex min-h-11 items-center font-body text-[15px] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline hover:decoration-ring focus-visible:outline-2 focus-visible:outline-ring aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-ring aria-[current=true]:decoration-2">Rooms</a>
            <a href="#banquets" aria-current={active === "banquets" ? "true" : undefined} className="flex min-h-11 items-center font-body text-[15px] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline hover:decoration-ring focus-visible:outline-2 focus-visible:outline-ring aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-ring aria-[current=true]:decoration-2">Banquets</a>
            <a href="#dining" aria-current={active === "dining" ? "true" : undefined} className="flex min-h-11 items-center font-body text-[15px] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline hover:decoration-ring focus-visible:outline-2 focus-visible:outline-ring aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-ring aria-[current=true]:decoration-2">Restaurant</a>
            <a href="#visit" aria-current={active === "visit" ? "true" : undefined} className="flex min-h-11 items-center font-body text-[15px] text-muted-foreground underline-offset-8 hover:text-foreground hover:underline hover:decoration-ring focus-visible:outline-2 focus-visible:outline-ring aria-[current=true]:text-foreground aria-[current=true]:underline aria-[current=true]:decoration-ring aria-[current=true]:decoration-2">Location</a>
          </nav>

          <a href="#top" aria-label="Hotel Le Mariet, back to top" className="flex min-h-11 flex-col justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:items-center">
            <span className="font-label text-[10px] tracking-[0.4em] text-muted-foreground">HOTEL</span>
            <span className="font-display text-[28px] leading-none tracking-[-0.01em] text-primary lg:text-[32px]">Le Mariet</span>
          </a>

          <div className="flex items-center justify-end gap-ds-lg">
            <a href="tel:+919218645030" className="hidden min-h-11 items-center font-label text-[13px] tracking-[0.02em] text-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-ring xl:flex">{PHONE_DISPLAY}</a>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="ds-button ds-button-secondary hidden min-h-11 px-ds-md sm:inline-flex">WhatsApp the desk</a>
          </div>
        </div>

        <nav aria-label="Sections" className="border-t border-border lg:hidden">
          <div className="mx-auto flex max-w-[1520px] justify-between gap-ds-md overflow-x-auto px-ds-lg">
            <a href="#rooms" aria-current={active === "rooms" ? "true" : undefined} className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent font-body text-[15px] text-muted-foreground aria-[current=true]:border-ring aria-[current=true]:text-foreground">Rooms</a>
            <a href="#banquets" aria-current={active === "banquets" ? "true" : undefined} className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent font-body text-[15px] text-muted-foreground aria-[current=true]:border-ring aria-[current=true]:text-foreground">Banquets</a>
            <a href="#dining" aria-current={active === "dining" ? "true" : undefined} className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent font-body text-[15px] text-muted-foreground aria-[current=true]:border-ring aria-[current=true]:text-foreground">Restaurant</a>
            <a href="#visit" aria-current={active === "visit" ? "true" : undefined} className="flex min-h-11 shrink-0 items-center border-b-2 border-transparent font-body text-[15px] text-muted-foreground aria-[current=true]:border-ring aria-[current=true]:text-foreground">Location</a>
          </div>
        </nav>
      </header>
    </>
  )
}
