import { assetPath } from "../lib/assetPath"
import { PHONE_DISPLAY, WA_DATE } from "../lib/hotel"

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-[1520px] px-ds-lg pt-ds-2xl lg:px-ds-2xl lg:pt-[88px]">
      <div className="grid grid-cols-1 gap-ds-xl lg:grid-cols-12 lg:items-end">
        <h1 className="font-display text-[48px] leading-[1] tracking-[-0.025em] text-primary sm:text-[72px] lg:col-span-9 xl:text-[108px]">
          Rooms, a banquet hall and Passions, on the Baddi–Nalagarh road.
        </h1>
        <div className="lg:col-span-3 lg:pb-ds-sm">
          <p className="font-body text-[17px] leading-[1.6] text-muted-foreground">
            Kishanpura, about 20 km out of Chandigarh and Panchkula. Weddings for up to 400, rooms for the family, and free parking for everyone who drives in.
          </p>
        </div>
      </div>

      <figure className="mt-ds-2xl">
        <div className="aspect-[4/3] w-full overflow-hidden bg-muted sm:aspect-[16/9] lg:aspect-[21/9]">
          <img
            src={assetPath("mercury-stock/adobe-stock-470762054-f65290370445.jpg")}
            alt="Hillside buildings among green slopes in Himachal Pradesh at golden hour"
            className="h-full w-full object-cover"
            fetchPriority="high"
            onError={(event) => { event.currentTarget.hidden = true }}
          />
        </div>
        <div className="flex flex-col gap-ds-md border-b border-foreground py-ds-md sm:flex-row sm:items-center sm:justify-between">
          <figcaption className="font-label text-[12px] tracking-[0.08em] text-muted-foreground">Kishanpura, Himachal Pradesh. NH-105.</figcaption>
          <div className="flex flex-col gap-ds-sm sm:flex-row sm:items-center sm:gap-ds-lg">
            <a href="tel:+919218645030" className="inline-flex min-h-11 items-center font-label text-[14px] text-foreground underline decoration-ring underline-offset-[6px] hover:text-accent">Call {PHONE_DISPLAY}</a>
            <a href={WA_DATE} target="_blank" rel="noreferrer" className="ds-button ds-button-primary min-h-12 px-ds-lg">Check a date on WhatsApp</a>
          </div>
        </div>
      </figure>

      <dl className="grid grid-cols-2 border-b border-border lg:grid-cols-4">
        <div className="border-r border-border py-ds-lg pr-ds-md">
          <dt className="font-body text-[15px] text-muted-foreground">Banquet hall</dt>
          <dd className="mt-ds-xs font-display text-[30px] leading-[1.1] text-primary">Up to 400 guests</dd>
        </div>
        <div className="py-ds-lg pl-ds-md lg:border-r lg:border-border lg:pr-ds-md">
          <dt className="font-body text-[15px] text-muted-foreground">Rooms</dt>
          <dd className="mt-ds-xs font-display text-[30px] leading-[1.1] text-primary">Garden-view &amp; Executive</dd>
        </div>
        <div className="border-r border-t border-border py-ds-lg pr-ds-md lg:border-t-0 lg:pl-ds-md">
          <dt className="font-body text-[15px] text-muted-foreground">Room service</dt>
          <dd className="mt-ds-xs font-display text-[30px] leading-[1.1] text-primary">Round the clock</dd>
        </div>
        <div className="border-t border-border py-ds-lg pl-ds-md lg:border-t-0">
          <dt className="font-body text-[15px] text-muted-foreground">Parking</dt>
          <dd className="mt-ds-xs font-display text-[30px] leading-[1.1] text-primary">Free, on site</dd>
        </div>
      </dl>
    </section>
  )
}
