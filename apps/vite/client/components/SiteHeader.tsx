import { PHONE_DISPLAY, WA_GENERAL } from "../lib/hotel"

export default function SiteHeader() {
  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-[1520px] flex-col gap-ds-xs px-ds-lg py-ds-sm sm:flex-row sm:items-center sm:justify-between lg:px-ds-2xl">
          <p className="font-label text-[12px] tracking-[0.06em] text-primary-foreground">
            Custom concept preview prepared for Hotel Le Mariet by Vineet, Panchkula
          </p>
          <p className="font-label text-[12px] tracking-[0.06em] text-ring">
            A sample design — not the live website
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex max-w-[1520px] items-center justify-between gap-ds-lg px-ds-lg py-ds-md lg:px-ds-2xl">
          <a href="#top" className="flex min-h-11 flex-col justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            <span className="font-display text-[22px] leading-none tracking-[0.14em] text-primary lg:text-[26px]">HOTEL LE MARIET</span>
            <span className="mt-[6px] font-label text-[11px] tracking-[0.28em] text-muted-foreground">BADDI · NH-105 · KISHANPURA</span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-ds-xl lg:flex">
            <a href="#rooms" className="flex min-h-11 items-center font-body text-[16px] text-foreground underline-offset-8 hover:underline hover:decoration-ring focus-visible:outline-2 focus-visible:outline-ring">Rooms</a>
            <a href="#banquets" className="flex min-h-11 items-center font-body text-[16px] text-foreground underline-offset-8 hover:underline hover:decoration-ring focus-visible:outline-2 focus-visible:outline-ring">Banquets</a>
            <a href="#dining" className="flex min-h-11 items-center font-body text-[16px] text-foreground underline-offset-8 hover:underline hover:decoration-ring focus-visible:outline-2 focus-visible:outline-ring">Dining</a>
            <a href="#visit" className="flex min-h-11 items-center font-body text-[16px] text-foreground underline-offset-8 hover:underline hover:decoration-ring focus-visible:outline-2 focus-visible:outline-ring">Visit</a>
          </nav>

          <div className="flex items-center gap-ds-lg">
            <a href="tel:+919218645030" className="hidden min-h-11 items-center font-label text-[13px] tracking-[0.04em] text-muted-foreground hover:text-foreground xl:flex">{PHONE_DISPLAY}</a>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="ds-button ds-button-primary hidden min-h-11 px-ds-lg sm:inline-flex">WhatsApp to Book</a>
          </div>
        </div>
      </header>
    </>
  )
}
