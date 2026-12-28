import { assetPath } from "../lib/assetPath"

export default function Dining() {
  return (
    <section id="dining" aria-labelledby="dining-heading" className="scroll-mt-24 border-t border-border bg-muted">
      <div className="mx-auto grid max-w-[1520px] grid-cols-1 gap-ds-2xl px-ds-lg py-ds-3xl lg:grid-cols-12 lg:gap-ds-lg lg:px-ds-2xl">
        <div className="lg:col-span-5">
          <p className="font-label text-[12px] tracking-[0.24em] text-accent">PASSIONS — MULTI-CUISINE RESTAURANT &amp; BAR</p>
          <h2 id="dining-heading" className="mt-ds-md font-display text-[44px] leading-[1.04] tracking-[-0.02em] text-primary xl:text-[64px]">Food for travellers, families and celebrations alike.</h2>
          <p className="mt-ds-lg max-w-[30rem] font-body text-[18px] leading-[1.6] text-muted-foreground">A hot meal after the highway, a family dinner on a Sunday, or the kitchen behind a 400-guest function — Passions serves multi-cuisine food and keeps the bar open for the evening.</p>

          <figure className="mt-ds-2xl w-[80%] lg:w-[78%]">
            <div className="aspect-[4/3] overflow-hidden bg-background">
              <img
                src={assetPath("mercury-stock/adobe-stock-290257429-0c9e4d2e8313.jpg")}
                alt="Chef garnishing a plated dish with fresh greens before it goes out to the table"
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
            <figcaption className="ml-ds-xl mt-ds-sm font-label text-[12px] tracking-[0.08em] text-muted-foreground">Final garnish, straight from the pass</figcaption>
          </figure>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <figure className="lg:mt-[160px]">
            <div className="aspect-[4/5] overflow-hidden bg-background">
              <img
                src={assetPath("mercury-stock/adobe-stock-1204706647-b4dcd21e7f96.jpg")}
                alt="Restaurant tables set for dinner under warm pendant lamps"
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
            <figcaption className="mt-ds-sm text-right font-label text-[12px] tracking-[0.08em] text-muted-foreground">Warm lamps, evening service</figcaption>
          </figure>

          <div className="relative bg-background p-ds-lg lg:-ml-[22%] lg:-mt-[140px] lg:w-[78%] lg:p-ds-xl">
            <h3 className="font-label text-[13px] tracking-[0.2em] text-primary">ON ARRIVAL, YOU HAVE</h3>
            <ul className="mt-ds-md border-t border-ring">
              <li className="flex items-baseline justify-between gap-ds-md border-b border-border py-ds-md">
                <span className="font-display text-[24px] text-primary">Free Parking</span>
                <span className="font-label text-[12px] tracking-[0.1em] text-muted-foreground">ON NH-105</span>
              </li>
              <li className="flex items-baseline justify-between gap-ds-md border-b border-border py-ds-md">
                <span className="font-display text-[24px] text-primary">24x7 Room Service</span>
                <span className="font-label text-[12px] tracking-[0.1em] text-muted-foreground">ANY HOUR</span>
              </li>
              <li className="flex items-baseline justify-between gap-ds-md border-b border-border py-ds-md">
                <span className="font-display text-[24px] text-primary">Wi-Fi</span>
                <span className="font-label text-[12px] tracking-[0.1em] text-muted-foreground">ROOMS &amp; HALL</span>
              </li>
              <li className="flex items-baseline justify-between gap-ds-md border-b border-border py-ds-md">
                <span className="font-display text-[24px] text-primary">Travel Desk</span>
                <span className="font-label text-[12px] tracking-[0.1em] text-muted-foreground">ONWARD PLANS</span>
              </li>
              <li className="flex items-baseline justify-between gap-ds-md py-ds-md">
                <span className="font-display text-[24px] text-primary">Fitness Center</span>
                <span className="font-label text-[12px] tracking-[0.1em] text-muted-foreground">IN-HOUSE</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
