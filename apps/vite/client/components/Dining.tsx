import { assetPath } from "../lib/assetPath"

export default function Dining() {
  return (
    <section id="dining" aria-labelledby="dining-heading" className="scroll-mt-24 bg-muted">
      <div className="mx-auto max-w-[1520px] px-ds-lg py-ds-3xl lg:px-ds-2xl">
        <div className="grid grid-cols-1 gap-ds-md border-b border-foreground pb-ds-lg lg:grid-cols-12 lg:items-end lg:gap-ds-lg">
          <span className="font-display text-[28px] leading-none text-ring lg:col-span-1">iii.</span>
          <h2 id="dining-heading" className="font-display text-[52px] leading-[1] tracking-[-0.02em] text-primary lg:col-span-7 xl:text-[76px]">Passions</h2>
          <p className="max-w-[26rem] font-body text-[17px] leading-[1.6] text-muted-foreground lg:col-span-4 lg:col-start-9">The hotel’s multi-cuisine restaurant and bar.</p>
        </div>

        <div className="mt-ds-xl grid grid-cols-1 gap-ds-lg lg:grid-cols-12">
          <figure className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden bg-background">
              <img
                src={assetPath("mercury-stock/adobe-stock-1204706647-b4dcd21e7f96.jpg")}
                alt="Restaurant tables set for dinner under warm pendant lamps"
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
            <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.06em] text-muted-foreground">Evening service.</figcaption>
          </figure>

          <div className="flex flex-col lg:col-span-6 lg:col-start-7">
            <p className="font-display text-[28px] leading-[1.3] text-primary xl:text-[34px]">
              A hot meal off the highway, a Sunday family dinner, or the kitchen behind a 400-guest wedding. The same cooks do all three.
            </p>

            <figure className="mt-ds-xl">
              <div className="aspect-[16/10] overflow-hidden bg-background">
                <img
                  src={assetPath("mercury-stock/adobe-stock-290257429-0c9e4d2e8313.jpg")}
                  alt="Chef garnishing a plated dish before it goes to the table"
                  loading="lazy"
                  className="h-full w-full object-cover"
                  onError={(event) => { event.currentTarget.hidden = true }}
                />
              </div>
              <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.06em] text-muted-foreground">From the pass.</figcaption>
            </figure>

            <div className="mt-ds-xl border-t border-foreground pt-ds-md">
              <h3 className="font-label text-[13px] tracking-[0.12em] text-accent">ALSO AT THE HOTEL</h3>
              <ul className="mt-ds-sm flex flex-wrap gap-x-ds-lg gap-y-ds-xs">
                <li className="font-display text-[22px] text-primary">Free parking</li>
                <li className="font-display text-[22px] text-primary">24×7 room service</li>
                <li className="font-display text-[22px] text-primary">Wi-Fi</li>
                <li className="font-display text-[22px] text-primary">Travel desk</li>
                <li className="font-display text-[22px] text-primary">Fitness centre</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
