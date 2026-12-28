import { assetPath } from "../lib/assetPath"
import { PHONE_DISPLAY, WA_DATE } from "../lib/hotel"

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1520px] grid-cols-1 gap-ds-2xl px-ds-lg pt-ds-xl lg:grid-cols-12 lg:gap-ds-lg lg:px-ds-2xl lg:pt-ds-2xl">
        <div className="relative z-10 flex flex-col justify-center lg:col-span-5 lg:pb-ds-3xl">
          <p className="font-label text-[12px] tracking-[0.24em] text-accent">KISHANPURA, HIMACHAL PRADESH</p>
          <span aria-hidden="true" className="mt-ds-lg block h-px w-24 bg-ring" />
          <h1 className="mt-ds-lg font-display text-[48px] leading-[1.02] tracking-[-0.02em] text-primary sm:text-[64px] xl:text-[88px]">
            Stop on NH-105. Celebrate under one roof.
          </h1>
          <p className="mt-ds-lg max-w-[30rem] font-body text-[18px] leading-[1.6] text-muted-foreground xl:text-[19px]">
            Rooms, a 400-guest banquet hall, restaurant and conference space — about 20 km from Chandigarh/Panchkula.
          </p>
          <div className="mt-ds-xl flex flex-col gap-ds-md sm:flex-row sm:items-center">
            <a href={WA_DATE} target="_blank" rel="noreferrer" className="ds-button ds-button-primary min-h-12 px-ds-lg text-[14px]">Check your date on WhatsApp</a>
            <a href="tel:+919218645030" className="inline-flex min-h-12 items-center justify-center font-label text-[14px] tracking-[0.03em] text-foreground underline decoration-ring underline-offset-[6px] hover:text-accent focus-visible:outline-2 focus-visible:outline-ring sm:px-ds-md">Call {PHONE_DISPLAY}</a>
          </div>
        </div>

        <div className="relative lg:col-span-7 lg:-mr-ds-2xl">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted lg:aspect-auto lg:h-[720px]">
            <img
              src={assetPath("mercury-stock/adobe-stock-470762054-f65290370445.jpg")}
              alt="Hillside hotel buildings among green slopes in Himachal Pradesh at golden hour"
              className="h-full w-full object-cover"
              fetchPriority="high"
              onError={(event) => { event.currentTarget.hidden = true }}
            />
            <div className="pointer-events-none absolute inset-0 bg-ring/10 mix-blend-multiply" />
          </div>
          <p className="mt-ds-sm text-right font-label text-[12px] tracking-[0.1em] text-muted-foreground lg:absolute lg:-bottom-0 lg:right-ds-2xl lg:translate-y-full">
            FIG. 01 — THE HILLS ALONG THE BADDI–NALAGARH ROAD
          </p>

          <figure className="relative -mt-ds-2xl ml-ds-lg w-[58%] border-[6px] border-background bg-muted sm:w-[46%] lg:absolute lg:-left-[18%] lg:bottom-[-56px] lg:mt-0 lg:ml-0 lg:w-[38%]">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src={assetPath("mercury-stock/adobe-stock-473293948-ebbfd0352e3f.jpg")}
                alt="Morning tea set on a balcony table with a green hill view"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
            <figcaption className="bg-background pt-ds-sm font-label text-[12px] tracking-[0.08em] text-muted-foreground">Morning on a garden-view balcony</figcaption>
          </figure>
        </div>
      </div>

      <div className="mx-auto mt-ds-2xl max-w-[1520px] px-ds-lg lg:mt-[120px] lg:px-ds-2xl">
        <ul className="flex flex-wrap items-center gap-x-ds-lg gap-y-ds-sm border-y border-ring py-ds-md">
          <li className="font-label text-[13px] tracking-[0.12em] text-primary">400-PAX BANQUETS</li>
          <li aria-hidden="true" className="h-1 w-1 rotate-45 bg-ring" />
          <li className="font-label text-[13px] tracking-[0.12em] text-primary">GARDEN-VIEW ROOMS</li>
          <li aria-hidden="true" className="h-1 w-1 rotate-45 bg-ring" />
          <li className="font-label text-[13px] tracking-[0.12em] text-primary">24X7 ROOM SERVICE</li>
          <li aria-hidden="true" className="h-1 w-1 rotate-45 bg-ring" />
          <li className="font-label text-[13px] tracking-[0.12em] text-primary">FREE PARKING</li>
        </ul>
      </div>
    </section>
  )
}
