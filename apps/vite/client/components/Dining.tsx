import { assetPath } from "../lib/assetPath"

export default function Dining() {
  return (
    <section id="dining" aria-labelledby="dining-heading" className="scroll-mt-32 bg-muted">
      <div className="mx-auto max-w-[1520px] px-ds-lg py-ds-2xl lg:px-ds-2xl lg:py-ds-3xl">
        <div data-reveal className="flex flex-col gap-ds-sm lg:flex-row lg:items-baseline lg:gap-ds-xl">
          <h2
            id="dining-heading"
            className="font-display text-[40px] leading-[0.95] tracking-[-0.02em] text-primary sm:text-[56px] xl:text-[76px]"
          >
            Passions
          </h2>
          <p className="max-w-[26rem] font-body text-[17px] leading-[1.6] text-muted-foreground">
            The hotel’s multi-cuisine restaurant and bar, open to guests and visitors.
          </p>
        </div>

        <div className="mt-ds-xl grid grid-cols-1 gap-ds-xl lg:grid-cols-12 lg:gap-ds-lg">
          <figure data-reveal className="lg:col-span-5">
            <div className="img-zoom aspect-[4/5] overflow-hidden bg-background">
              <img
                src={assetPath("mercury-stock/adobe-stock-1204706647-b4dcd21e7f96.jpg")}
                alt="Restaurant tables set for dinner under warm pendant lamps"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
          </figure>

          <div className="flex flex-col lg:col-span-6 lg:col-start-7">
            <p className="font-display text-[30px] leading-[1.3] text-primary xl:text-[38px]">
              A hot meal off the highway, a Sunday family dinner, or the kitchen behind a <span className="text-accent">400-guest wedding.</span>
            </p>

            <figure data-reveal className="img-zoom mt-ds-xl">
              <div className="aspect-[16/10] overflow-hidden bg-background">
                <img
                  src={assetPath("mercury-stock/adobe-stock-290257429-0c9e4d2e8313.jpg")}
                  alt="Chef garnishing a plated dish before it goes to the table"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                  onError={(event) => { event.currentTarget.hidden = true }}
                />
              </div>
            </figure>

            <div className="mt-ds-xl border-t border-foreground">
              <h3 className="mt-ds-xl font-display text-[24px] text-primary">Also at the hotel</h3>
              <ul className="mt-ds-sm flex flex-wrap gap-x-ds-lg gap-y-ds-xs">
                <li className="font-display text-[22px] text-primary xl:text-[24px]">Free parking</li>
                <li className="font-display text-[22px] text-primary xl:text-[24px]">24×7 room service</li>
                <li className="font-display text-[22px] text-primary xl:text-[24px]">Wi-Fi</li>
                <li className="font-display text-[22px] text-primary xl:text-[24px]">Travel desk</li>
                <li className="font-display text-[22px] text-primary xl:text-[24px]">Fitness centre</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
