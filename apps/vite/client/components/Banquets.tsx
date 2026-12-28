import { assetPath } from "../lib/assetPath"
import BanquetEnquiry from "./BanquetEnquiry"
import { Counter, ImageReveal, ParallaxImage, Reveal } from "./Motion"

export default function Banquets() {
  return (
    <section id="banquets" aria-labelledby="banquets-heading" className="scroll-mt-32">
      <div className="mx-auto max-w-[1520px] px-ds-lg pt-ds-2xl lg:pt-ds-3xl lg:px-ds-2xl">
        <Reveal>
          <div className="grid grid-cols-1 gap-ds-md border-b border-foreground pb-ds-lg lg:grid-cols-12 lg:items-end lg:gap-ds-lg">
            <span aria-hidden="true" className="font-display text-[28px] italic leading-none text-ring lg:col-span-1">ii.</span>
            <h2 id="banquets-heading" className="font-display text-[44px] leading-[0.95] sm:text-[72px] tracking-[-0.03em] text-primary lg:col-span-8 xl:text-[112px]">Dignitaries <span className="italic text-accent">Banquets</span></h2>
            <p className="max-w-[22rem] font-body text-[17px] leading-[1.6] text-muted-foreground lg:col-span-3 lg:col-start-10">Weddings, anniversaries, conferences and kitty parties.</p>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-ds-xl">
        <ParallaxImage
          src={assetPath("mercury-stock/adobe-stock-453589489-1e7d23ee3091.jpg")}
          alt="Banquet hall laid out with set tables, flowers and a buffet line"
          className="h-[62vh] min-h-[480px] lg:h-[86vh]"
        />
        <div className="mx-auto max-w-[1520px] px-ds-lg lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-ds-2xl">
          <Reveal className="-mt-ds-2xl w-full bg-primary p-ds-lg sm:w-[440px] sm:p-ds-xl lg:mt-0">
            <p className="font-display text-[120px] leading-[0.85] tracking-[-0.04em] text-ring xl:text-[160px]">
              <Counter to={400} />
            </p>
            <p className="mt-ds-md font-display text-[26px] leading-[1.2] text-primary-foreground">guests in one hall, with rooms in the same hotel and free parking.</p>
          </Reveal>
        </div>
        <div className="absolute -bottom-ds-2xl right-ds-2xl hidden w-[22%] max-w-[320px] border-[8px] border-background lg:block">
          <ImageReveal
            src={assetPath("mercury-stock/adobe-stock-1172414510-7a427922a7d0.jpg")}
            alt="Wedding stage dressed with flowers and warm lighting"
            className="aspect-[4/5]"
            delay={0.3}
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1520px] px-ds-lg py-ds-2xl lg:px-ds-2xl lg:pb-ds-3xl lg:pt-[160px]">
        <div className="grid grid-cols-1 gap-ds-2xl lg:grid-cols-12 lg:gap-ds-lg">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="font-display text-[30px] leading-[1.3] text-primary xl:text-[38px]">
                Family and out-of-town guests stay in the hotel’s own rooms. <span className="italic text-accent">Passions</span> handles the food. One number arranges all of it — send your date using the form.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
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
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
            <BanquetEnquiry />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
