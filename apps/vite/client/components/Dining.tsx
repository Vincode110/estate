import { assetPath } from "../lib/assetPath"
import { ImageReveal, Reveal } from "./Motion"

export default function Dining() {
  return (
    <section id="dining" aria-labelledby="dining-heading" className="scroll-mt-32 bg-muted">
      <div className="mx-auto max-w-[1520px] px-ds-lg py-ds-2xl lg:py-ds-3xl lg:px-ds-2xl">
        <Reveal>
          <div className="grid grid-cols-1 gap-ds-md border-b border-foreground pb-ds-lg lg:grid-cols-12 lg:items-end lg:gap-ds-lg">
            <span aria-hidden="true" className="font-display text-[28px] italic leading-none text-ring lg:col-span-1">iii.</span>
            <h2 id="dining-heading" className="font-display text-[48px] leading-[0.95] sm:text-[72px] tracking-[-0.03em] text-primary lg:col-span-7 xl:text-[112px]">Passions</h2>
            <p className="max-w-[26rem] font-body text-[17px] leading-[1.6] text-muted-foreground lg:col-span-4 lg:col-start-9">The hotel’s multi-cuisine restaurant and bar, open to guests and visitors.</p>
          </div>
        </Reveal>

        <div className="mt-ds-xl grid grid-cols-1 gap-ds-xl lg:grid-cols-12 lg:gap-ds-lg">
          <figure className="lg:col-span-5">
            <ImageReveal
              src={assetPath("mercury-stock/adobe-stock-1204706647-b4dcd21e7f96.jpg")}
              alt="Restaurant tables set for dinner under warm pendant lamps"
              className="aspect-[4/5]"
            />
            <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.06em] text-muted-foreground">Evening service.</figcaption>
          </figure>

          <div className="flex flex-col lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="font-display text-[30px] leading-[1.3] text-primary xl:text-[38px]">
                A hot meal off the highway, a Sunday family dinner, or the kitchen behind a <span className="italic text-accent">400-guest wedding.</span>
              </p>
            </Reveal>

            <figure className="mt-ds-xl">
              <ImageReveal
                src={assetPath("mercury-stock/adobe-stock-290257429-0c9e4d2e8313.jpg")}
                alt="Chef garnishing a plated dish before it goes to the table"
                className="aspect-[16/10]"
                delay={0.15}
              />
              <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.06em] text-muted-foreground">From the pass.</figcaption>
            </figure>

            <Reveal delay={0.1} className="mt-ds-xl border-t border-foreground pt-ds-md">
              <h3 className="font-label text-[13px] tracking-[0.12em] text-accent">ALSO AT THE HOTEL</h3>
              <ul className="mt-ds-sm flex flex-wrap gap-x-ds-lg gap-y-ds-xs">
                <li className="font-display text-[24px] text-primary">Free parking</li>
                <li className="font-display text-[24px] text-primary">24×7 room service</li>
                <li className="font-display text-[24px] text-primary">Wi-Fi</li>
                <li className="font-display text-[24px] text-primary">Travel desk</li>
                <li className="font-display text-[24px] text-primary">Fitness centre</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
