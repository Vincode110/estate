import { PHONE_DISPLAY, WA_GENERAL } from "../lib/hotel"

export default function SiteHeader() {
  return (
    <>
      <div className="bg-primary">
        <p className="mx-auto max-w-[1520px] px-ds-lg py-[7px] text-center font-label text-[11px] tracking-[0.06em] text-primary-foreground/80 lg:px-ds-2xl">
          Concept preview for Hotel Le Mariet, prepared by Vineet, Panchkula. Not the live website.
        </p>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto grid max-w-[1520px] grid-cols-[1fr_auto] items-center gap-ds-lg px-ds-lg py-ds-sm lg:grid-cols-[1fr_auto_1fr] lg:px-ds-2xl">
          <nav aria-label="Main" className="hidden items-center gap-ds-lg lg:flex">
            <a href="#rooms" className="flex min-h-11 items-center font-body text-[15px] text-foreground underline-offset-8 hover:underline hover:decoration-ring">Rooms</a>
            <a href="#banquets" className="flex min-h-11 items-center font-body text-[15px] text-foreground underline-offset-8 hover:underline hover:decoration-ring">Banquets</a>
            <a href="#dining" className="flex min-h-11 items-center font-body text-[15px] text-foreground underline-offset-8 hover:underline hover:decoration-ring">Passions</a>
            <a href="#visit" className="flex min-h-11 items-center font-body text-[15px] text-foreground underline-offset-8 hover:underline hover:decoration-ring">Finding us</a>
          </nav>

          <a href="#top" className="flex min-h-11 flex-col justify-center lg:items-center">
            <span className="font-label text-[10px] tracking-[0.4em] text-muted-foreground">HOTEL</span>
            <span className="font-display text-[28px] leading-none tracking-[-0.01em] text-primary lg:text-[32px]">Le Mariet</span>
          </a>

          <div className="flex items-center justify-end gap-ds-lg">
            <a href="tel:+919218645030" className="hidden min-h-11 items-center font-label text-[13px] tracking-[0.02em] text-foreground hover:text-accent xl:flex">{PHONE_DISPLAY}</a>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="ds-button ds-button-secondary hidden min-h-11 px-ds-md sm:inline-flex">WhatsApp the desk</a>
          </div>
        </div>
      </header>
    </>
  )
}
