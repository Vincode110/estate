import { assetPath } from "../lib/assetPath"
import BanquetEnquiry from "./BanquetEnquiry"

export default function Banquets() {
  return (
    <section id="banquets" aria-labelledby="banquets-heading" className="scroll-mt-24">
      <div className="mx-auto max-w-[1520px] px-ds-lg py-ds-3xl lg:px-ds-2xl">
        <div className="grid grid-cols-1 gap-ds-md border-b border-foreground pb-ds-lg lg:grid-cols-12 lg:items-end lg:gap-ds-lg">
          <span className="font-display text-[28px] leading-none text-ring lg:col-span-1">ii.</span>
          <h2 id="banquets-heading" className="font-display text-[52px] leading-[1] tracking-[-0.02em] text-primary lg:col-span-7 xl:text-[76px]">Dignitaries Banquets</h2>
          <p className="max-w-[26rem] font-body text-[17px] leading-[1.6] text-muted-foreground lg:col-span-4 lg:col-start-9">The hotel’s hall, for weddings, anniversaries, conferences and kitty parties.</p>
        </div>

        <div className="mt-ds-xl grid grid-cols-1 gap-ds-lg sm:grid-cols-12">
          <figure className="sm:col-span-8">
            <div className="aspect-[4/3] overflow-hidden bg-muted lg:aspect-[16/10]">
              <img
                src={assetPath("mercury-stock/adobe-stock-453589489-1e7d23ee3091.jpg")}
                alt="Banquet hall laid out with set tables, flowers and a buffet line"
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
            <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.06em] text-muted-foreground">Tables set for a reception.</figcaption>
          </figure>
          <figure className="sm:col-span-4">
            <div className="aspect-[4/5] overflow-hidden bg-muted sm:aspect-auto sm:h-[calc(100%-28px)]">
              <img
                src={assetPath("mercury-stock/adobe-stock-1172414510-7a427922a7d0.jpg")}
                alt="Wedding stage dressed with flowers and warm lighting"
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
            <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.06em] text-muted-foreground">The stage, dressed for the evening.</figcaption>
          </figure>
        </div>

        <div className="mt-ds-2xl grid grid-cols-1 gap-ds-2xl lg:grid-cols-12 lg:gap-ds-lg">
          <div className="lg:col-span-6">
            <p className="font-display text-[28px] leading-[1.3] text-primary xl:text-[34px]">
              The hall seats up to 400. Family and out-of-town guests stay in the hotel’s own rooms, Passions handles the food, and every car parks free.
            </p>

            <h3 className="mt-ds-2xl font-label text-[13px] tracking-[0.12em] text-accent">WHAT FAMILIES ASK FIRST</h3>
            <dl className="mt-ds-md border-t border-foreground">
              <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[220px_1fr]">
                <dt className="font-body text-[17px] font-semibold text-foreground">Will everyone fit?</dt>
                <dd className="font-body text-[17px] text-muted-foreground">The hall takes up to 400 guests.</dd>
              </div>
              <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[220px_1fr]">
                <dt className="font-body text-[17px] font-semibold text-foreground">Where do guests stay?</dt>
                <dd className="font-body text-[17px] text-muted-foreground">Garden-view and Executive rooms, in the same hotel.</dd>
              </div>
              <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[220px_1fr]">
                <dt className="font-body text-[17px] font-semibold text-foreground">Parking?</dt>
                <dd className="font-body text-[17px] text-muted-foreground">Free, at the hotel on NH-105.</dd>
              </div>
              <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[220px_1fr]">
                <dt className="font-body text-[17px] font-semibold text-foreground">Who do we talk to?</dt>
                <dd className="font-body text-[17px] text-muted-foreground">The front desk, on +91 92186 45030.</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <BanquetEnquiry />
          </div>
        </div>
      </div>
    </section>
  )
}
