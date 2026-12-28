import { BACKUP_DISPLAY, BACKUP_TEL, PHONE_DISPLAY, PHONE_TEL } from "../lib/hotel"

export default function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto grid max-w-[1520px] grid-cols-1 gap-ds-xl px-ds-lg py-ds-2xl lg:grid-cols-12 lg:px-ds-2xl">
        <div className="lg:col-span-5">
          <p className="font-display text-[32px] leading-none tracking-[0.02em] text-primary">Hotel Le Mariet</p>
          <address className="mt-ds-md font-body text-[17px] not-italic leading-[1.6] text-muted-foreground">Baddi-Nalagarh Road, NH-105, Kishanpura, HP</address>
        </div>
        <div className="lg:col-span-4">
          <p className="font-display text-[24px] leading-none text-primary">Front desk</p>
          <p className="mt-ds-sm font-body text-[17px] text-foreground">
            <a href={PHONE_TEL} className="inline-flex min-h-11 items-center underline decoration-accent underline-offset-4 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{PHONE_DISPLAY}</a>
            <span className="px-ds-sm text-muted-foreground" aria-hidden="true">·</span>
            <a href={BACKUP_TEL} className="inline-flex min-h-11 items-center text-muted-foreground hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Backup {BACKUP_DISPLAY}</a>
          </p>
        </div>
        <div className="lg:col-span-3 lg:text-right">
          <p className="font-label text-[12px] tracking-[0.06em] leading-[1.6] text-muted-foreground">Concept preview prepared for Hotel Le Mariet by Vineet, Panchkula.</p>
        </div>
      </div>
      <div className="mx-auto max-w-[1520px] px-ds-lg lg:px-ds-2xl">
        <span aria-hidden="true" className="block h-px w-full bg-ring" />
      </div>
      <div className="h-ds-xl" />
    </footer>
  )
}
