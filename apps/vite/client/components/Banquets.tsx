import { assetPath } from "../lib/assetPath"
import BanquetEnquiry from "./BanquetEnquiry"

export default function Banquets() {
  return (
    <section id="banquets" aria-labelledby="banquets-heading" className="scroll-mt-32">
      <div data-reveal className="mx-auto max-w-[1520px] px-ds-lg pt-ds-2xl lg:px-ds-2xl lg:pt-ds-3xl">
        <h2
          id="banquets-heading"
          className="max-w-[12ch] font-display text-[44px] leading-[0.95] tracking-[-0.02em] text-primary sm:text-[64px] xl:text-[88px]"
        >
          Dignitaries Banquets
        </h2>
        <p className="mt-ds-md max-w-[34rem] font-body text-[17px] leading-[1.6] text-muted-foreground">
          Weddings, anniversaries, conferences and kitty parties.
        </p>
      </div>

      <div data-reveal className="relative mt-ds-xl">
        <div className="h-[52vh] min-h-[380px] bg-muted lg:h-[72vh]">
          <img
            src={assetPath("mercury-stock/adobe-stock-453589489-1e7d23ee3091.jpg")}
            alt="Banquet hall laid out with set tables, flowers and a buffet line"
            loading="lazy"
            decoding="async"
            onError={(event) => {
              event.currentTarget.hidden = true
            }}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mx-auto max-w-[1520px] px-ds-lg lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-ds-2xl">
          <div className="mt-ds-md w-full bg-primary p-ds-lg sm:w-[440px] sm:p-ds-xl lg:mt-0">
            <p className="font-display text-[88px] leading-[0.85] tracking-[-0.03em] text-ring xl:text-[124px]">400</p>
            <p className="mt-ds-md font-display text-[26px] leading-[1.2] text-primary-foreground">
              guests in one hall, with rooms in the same hotel and free parking.
            </p>
          </div>
        </div>

        <div className="img-zoom absolute -bottom-ds-2xl right-ds-2xl hidden w-[22%] max-w-[320px] overflow-hidden border-[8px] border-background bg-muted lg:block">
          <img
            src={assetPath("mercury-stock/adobe-stock-1172414510-7a427922a7d0.jpg")}
            alt="Wedding stage dressed with flowers and warm lighting"
            loading="lazy"
            decoding="async"
            onError={(event) => {
              event.currentTarget.hidden = true
            }}
            className="block aspect-[4/5] w-full object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1520px] px-ds-lg py-ds-2xl lg:px-ds-2xl lg:pb-ds-3xl lg:pt-[160px]">
        <div className="grid grid-cols-1 gap-ds-2xl lg:grid-cols-12 lg:gap-ds-lg">
          <div data-reveal className="lg:col-span-6">
            <p className="font-display text-[30px] leading-[1.3] text-primary xl:text-[38px]">
              Family and out-of-town guests stay in the hotel’s own rooms.{" "}
              <span className="text-accent">Passions</span> handles the food. One number arranges all of it. Send your
              date using the form.
            </p>

            <h3 className="mt-ds-2xl font-display text-[24px] text-primary">What families ask first</h3>
            <dl className="mt-ds-md border-t border-foreground">
              <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[220px_1fr]">
                <dt className="font-body text-[17px] font-semibold text-foreground">Will everyone fit?</dt>
                <dd className="font-body text-[17px] text-muted-foreground">The hall takes up to 400 guests.</dd>
              </div>
              <div className="grid grid-cols-1 gap-ds-xs border-b border-border py-ds-md sm:grid-cols-[220px_1fr]">
                <dt className="font-body text-[17px] font-semibold text-foreground">Where do guests stay?</dt>
                <dd className="font-body text-[17px] text-muted-foreground">
                  Garden-view and Executive rooms, in the same hotel.
                </dd>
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

          <div data-reveal className="lg:col-span-5 lg:col-start-8">
            <BanquetEnquiry />
          </div>
        </div>
      </div>
    </section>
  )
}
