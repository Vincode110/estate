import { assetPath } from "../lib/assetPath"
import BanquetEnquiry from "./BanquetEnquiry"

export default function Banquets() {
  return (
    <section id="banquets" aria-labelledby="banquets-heading" className="scroll-mt-24 pt-ds-3xl">
      <div className="mx-auto max-w-[1520px] px-ds-lg lg:px-ds-2xl">
        <div className="grid grid-cols-1 items-end gap-ds-lg lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="font-label text-[12px] tracking-[0.24em] text-accent">DIGNITARIES BANQUETS</p>
            <p className="mt-ds-sm font-display text-[120px] leading-[0.85] tracking-[-0.04em] text-ring xl:text-[168px]">400</p>
            <p className="mt-ds-sm font-label text-[13px] tracking-[0.14em] text-muted-foreground">GUESTS · ONE HALL</p>
          </div>
          <div className="lg:col-span-8 lg:col-start-5">
            <h2 id="banquets-heading" className="font-display text-[44px] leading-[1.02] tracking-[-0.02em] text-primary sm:text-[60px] xl:text-[80px]">400 guests. One hall. No last-minute chaos.</h2>
            <p className="mt-ds-lg max-w-[40rem] font-body text-[18px] leading-[1.6] text-muted-foreground">Weddings, anniversaries, conferences and kitty parties — with rooms upstairs for family and attendees, Passions restaurant for the food, and free parking for every car that arrives.</p>
          </div>
        </div>
      </div>

      <div className="relative mt-ds-2xl">
        <div className="aspect-[16/10] w-full overflow-hidden bg-muted lg:aspect-auto lg:h-[820px]">
          <img
            src={assetPath("mercury-stock/adobe-stock-453589489-1e7d23ee3091.jpg")}
            alt="Banquet hall laid out for a celebration, with set tables, floral arrangements and a buffet line"
            loading="lazy"
            className="h-full w-full object-cover"
            onError={(event) => { event.currentTarget.hidden = true }}
          />
          <div className="pointer-events-none absolute inset-0 bg-ring/10 mix-blend-multiply" />
        </div>

        <div className="mx-auto max-w-[1520px] lg:absolute lg:inset-x-0 lg:top-[120px] lg:px-ds-2xl">
          <div className="relative -mt-ds-2xl px-ds-md lg:mt-0 lg:ml-auto lg:w-[560px] lg:px-0">
            <BanquetEnquiry />
          </div>
        </div>

        <div className="mx-auto max-w-[1520px] px-ds-lg lg:px-ds-2xl">
          <div className="grid grid-cols-1 gap-ds-xl py-ds-2xl lg:grid-cols-12 lg:pb-ds-3xl lg:pt-[260px]">
            <figure className="lg:col-span-4 lg:-mt-[380px]">
              <div className="aspect-[4/5] overflow-hidden border-[6px] border-background bg-muted">
                <img
                  src={assetPath("mercury-stock/adobe-stock-1172414510-7a427922a7d0.jpg")}
                  alt="Indian wedding stage dressed with flowers and warm lighting"
                  loading="lazy"
                  className="h-full w-full object-cover"
                  onError={(event) => { event.currentTarget.hidden = true }}
                />
              </div>
              <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.08em] text-muted-foreground">Stage dressed for the evening function</figcaption>
            </figure>

            <div className="lg:col-span-6 lg:col-start-6">
              <h3 className="font-display text-[30px] font-semibold leading-[1.17] text-primary">What families and organisers ask first</h3>
              <dl className="mt-ds-lg border-t border-foreground">
                <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[180px_1fr]">
                  <dt className="font-label text-[13px] tracking-[0.1em] text-accent">WILL EVERYONE FIT?</dt>
                  <dd className="font-body text-[17px] text-foreground">The hall takes up to 400 guests.</dd>
                </div>
                <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[180px_1fr]">
                  <dt className="font-label text-[13px] tracking-[0.1em] text-accent">WHERE DO GUESTS STAY?</dt>
                  <dd className="font-body text-[17px] text-foreground">Garden-view and executive rooms in the same building.</dd>
                </div>
                <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[180px_1fr]">
                  <dt className="font-label text-[13px] tracking-[0.1em] text-accent">PARKING?</dt>
                  <dd className="font-body text-[17px] text-foreground">Free parking at the hotel, right on NH-105.</dd>
                </div>
                <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[180px_1fr]">
                  <dt className="font-label text-[13px] tracking-[0.1em] text-accent">WHO DO WE TALK TO?</dt>
                  <dd className="font-body text-[17px] text-foreground">The hotel itself — one number, +91 92186 45030.</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
