import type { CSSProperties } from "react"
import { assetPath } from "../lib/assetPath"
import { WA_ROOM_RATE } from "../lib/hotel"

export default function Rooms() {
  return (
    <section id="rooms" aria-labelledby="rooms-heading" className="scroll-mt-32 bg-secondary">
      <div className="mx-auto max-w-[1520px] px-ds-lg py-ds-2xl lg:py-ds-3xl lg:px-ds-2xl">
        <div data-reveal className="grid grid-cols-1 gap-ds-md border-b border-foreground pb-ds-lg lg:grid-cols-12 lg:items-end lg:gap-ds-lg">
          <h2 id="rooms-heading" className="font-display text-[40px] leading-[0.95] tracking-[-0.02em] text-primary sm:text-[56px] lg:col-span-7 xl:text-[76px]">Rooms</h2>
          <p className="max-w-[26rem] font-body text-[17px] leading-[1.6] text-muted-foreground lg:col-span-4 lg:col-start-9">Two kinds of room, kept clean and simple, with Wi-Fi and room service at any hour.</p>
        </div>

        <div className="mt-ds-xl grid grid-cols-1 gap-ds-xl lg:grid-cols-12 lg:gap-ds-lg">
          <figure data-reveal className="lg:col-span-7">
            <div className="img-zoom aspect-[4/3] overflow-hidden bg-muted lg:aspect-[5/4]">
              <img
                src={assetPath("mercury-stock/adobe-stock-477802618-c03fd1b79679.jpg")}
                alt="Freshly made bed with crisp white linen and folded towels"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
          </figure>

          <div className="flex flex-col lg:col-span-4 lg:col-start-9 lg:pt-[120px]">
            <article data-reveal style={{ "--reveal-delay": "120ms" } as CSSProperties}>
              <div className="img-zoom aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={assetPath("mercury-stock/adobe-stock-473293948-ebbfd0352e3f.jpg")}
                  alt="Morning tea on a balcony table with a green hill view"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                  onError={(event) => { event.currentTarget.hidden = true }}
                />
              </div>
              <h3 className="mt-ds-lg font-display text-[32px] font-semibold leading-[1.15] text-primary">Master Balcony Garden-View</h3>
              <p className="mt-ds-sm font-body text-[17px] leading-[1.6] text-muted-foreground">A balcony over the garden, for morning tea before the function or a quiet hour after the drive.</p>
            </article>

            <article data-reveal className="mt-ds-xl border-t border-border pt-ds-lg">
              <h3 className="font-display text-[32px] font-semibold leading-[1.15] text-primary">Executive</h3>
              <p className="mt-ds-sm font-body text-[17px] leading-[1.6] text-muted-foreground">Comfortable and practical, with a place to work, for business stays and conference guests.</p>
            </article>

            <div className="mt-auto pt-ds-xl">
              <a
                href={WA_ROOM_RATE}
                target="_blank"
                rel="noreferrer"
                className="ds-button ds-button-primary min-h-12 px-ds-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Ask today’s rate on WhatsApp
              </a>
              <p className="mt-ds-sm font-body text-[15px] text-muted-foreground">The front desk replies with the price for your dates.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
