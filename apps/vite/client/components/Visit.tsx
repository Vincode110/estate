import { MapPin } from "lucide-react"
import { motion } from "framer-motion"
import { EASE, Reveal } from "./Motion"
import { DIRECTIONS_URL, PHONE_DISPLAY, WA_GENERAL } from "../lib/hotel"

export default function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-heading" className="scroll-mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1520px] grid-cols-1 gap-ds-2xl px-ds-lg py-ds-3xl lg:grid-cols-12 lg:px-ds-2xl">
        <Reveal className="lg:col-span-6">
          <span className="font-display text-[28px] leading-none text-ring">iv.</span>
          <h2 id="visit-heading" className="mt-ds-md font-display text-[52px] leading-[1] tracking-[-0.02em] text-primary-foreground xl:text-[112px]">Finding <span className="italic text-ring">us</span></h2>
          <p className="mt-ds-lg max-w-[34rem] font-body text-[18px] leading-[1.6] text-primary-foreground/85">Baddi–Nalagarh Road (NH-105), Kishanpura. About 20 km from Chandigarh and Panchkula, with free parking when you arrive.</p>

          <div className="mt-ds-xl flex flex-col gap-ds-md sm:flex-row sm:flex-wrap">
            <a href="tel:+919218645030" className="inline-flex min-h-12 items-center justify-center rounded-md bg-ring px-ds-lg font-label text-[14px] font-medium tracking-[0.03em] text-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground">Call {PHONE_DISPLAY}</a>
            <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md border border-primary-foreground px-ds-lg font-label text-[14px] tracking-[0.03em] text-primary-foreground hover:bg-primary-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">WhatsApp the hotel</a>
            <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-ds-sm px-ds-md font-label text-[14px] tracking-[0.03em] text-primary-foreground underline decoration-ring underline-offset-[6px] hover:text-ring focus-visible:outline-2 focus-visible:outline-ring">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
          </div>
        </Reveal>

        <figure className="lg:col-span-5 lg:col-start-8">
          <div className="border border-primary-foreground/25 p-ds-lg lg:p-ds-xl">
            <svg viewBox="0 0 400 300" role="img" aria-labelledby="route-title" className="h-auto w-full">
              <title id="route-title">Schematic route from Chandigarh and Panchkula along NH-105 to Kishanpura, about 20 km</title>
              <motion.path d="M40 250 C 120 240, 140 170, 210 150 S 320 80, 360 50" fill="none" stroke="var(--ring)" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 2.4, ease: EASE }} />
              <path d="M40 250 C 120 240, 140 170, 210 150 S 320 80, 360 50" fill="none" stroke="var(--primary-foreground)" strokeWidth="1" strokeDasharray="2 8" opacity="0.5" transform="translate(0 10)" />
              <rect x="34" y="244" width="12" height="12" fill="var(--primary-foreground)" />
              <motion.rect x="352" y="42" width="16" height="16" transform="rotate(45 360 50)" fill="var(--accent)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, delay: 2.2 }} />
            </svg>
            <div className="mt-ds-md flex items-start justify-between gap-ds-md border-t border-primary-foreground/25 pt-ds-md">
              <p className="font-label text-[12px] tracking-[0.1em] text-primary-foreground/85">CHANDIGARH / PANCHKULA</p>
              <p className="font-label text-[12px] tracking-[0.1em] text-ring">≈ 20 KM · NH-105</p>
              <p className="text-right font-label text-[12px] tracking-[0.1em] text-primary-foreground">HOTEL LE MARIET, KISHANPURA</p>
            </div>
          </div>
          <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.08em] text-primary-foreground/70">Schematic — not to scale</figcaption>
        </figure>
      </div>
    </section>
  )
}
