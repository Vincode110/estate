import { assetPath } from "../lib/assetPath"
import { PHONE_DISPLAY, PHONE_TEL, WA_DATE } from "../lib/hotel"

export default function Hero() {
  return (
    <section id="top" tabIndex={-1} className="relative bg-primary focus:outline-none">
      <div className="relative flex min-h-[620px] flex-col overflow-hidden bg-primary lg:min-h-[720px]">
        {/* Lowercase fetchpriority avoids React 18's unknown-prop warning; the spread keeps @types/react 18 happy, which only types fetchPriority. */}
        <img
          src={assetPath("mercury-stock/adobe-stock-470762054-f65290370445.jpg")}
          alt="Hillside buildings among green slopes in Himachal Pradesh at golden hour"
          className="anim-settle absolute inset-0 h-full w-full object-cover"
          loading="eager"
          decoding="async"
          {...({ fetchpriority: "high" } as const)}
          onError={(event) => {
            event.currentTarget.hidden = true
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-primary/25" />

        <div className="relative mx-auto flex w-full max-w-[1520px] flex-1 items-end justify-between gap-ds-xl px-ds-lg pb-ds-lg pt-ds-3xl sm:pb-ds-xl lg:px-ds-2xl lg:pb-ds-2xl">
          <div className="anim-rise w-full max-w-[940px] bg-primary p-ds-lg sm:p-ds-xl lg:p-ds-2xl">
            <h1 className="font-display text-[40px] leading-[1.02] tracking-[-0.02em] text-primary-foreground sm:text-[64px] xl:text-[84px]">
              <span className="anim-line"><span>Celebrate, </span></span>
              <span className="anim-line"><span>stay the night, </span></span>
              <span className="anim-line"><span className="text-ring">right on NH-105.</span></span>
            </h1>

            <p className="anim-rise anim-delay-1 mt-ds-lg max-w-[34rem] font-body text-[17px] leading-[1.6] text-primary-foreground/85">
              Rooms, a 400-guest banquet hall and Passions restaurant, about 20 km from Chandigarh and Panchkula.
            </p>

            <div className="anim-rise anim-delay-2 mt-ds-lg flex flex-col gap-ds-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-ds-lg">
              <a
                href={WA_DATE}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-ring px-ds-lg font-label text-[14px] font-medium tracking-[0.03em] text-primary transition-colors duration-200 hover:bg-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground"
              >
                Check a date on WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-12 items-center font-label text-[14px] text-primary-foreground underline decoration-ring underline-offset-[6px] transition-colors duration-200 hover:text-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                or call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="anim-rise anim-delay-3 border-t border-ring/40 py-ds-sm">
        <ul className="mx-auto flex max-w-[1520px] flex-wrap items-center gap-x-ds-md gap-y-ds-xs px-ds-lg font-display text-[19px] leading-snug text-primary-foreground sm:gap-x-ds-lg sm:text-[22px] lg:px-ds-2xl">
          <li className="flex items-center gap-ds-md sm:gap-ds-lg">
            Weddings
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ring" />
          </li>
          <li className="flex items-center gap-ds-md sm:gap-ds-lg">
            Anniversaries
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ring" />
          </li>
          <li className="flex items-center gap-ds-md sm:gap-ds-lg">
            Conferences
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ring" />
          </li>
          <li className="flex items-center gap-ds-md sm:gap-ds-lg">
            Kitty parties
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ring" />
          </li>
          <li className="flex items-center gap-ds-md sm:gap-ds-lg">
            Garden-view rooms
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ring" />
          </li>
          <li className="flex items-center gap-ds-md sm:gap-ds-lg">
            24×7 room service
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ring" />
          </li>
          <li className="flex items-center gap-ds-md sm:gap-ds-lg">
            Free parking
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ring" />
          </li>
          <li>Passions restaurant &amp; bar</li>
        </ul>
      </div>
    </section>
  )
}
