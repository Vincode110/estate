import { assetPath } from "../lib/assetPath"
import { WA_ROOM_RATE } from "../lib/hotel"

export default function Rooms() {
  return (
    <section id="rooms" aria-labelledby="rooms-heading" className="scroll-mt-24 bg-secondary">
      <div className="mx-auto grid max-w-[1520px] grid-cols-1 lg:grid-cols-12">
        <figure className="relative lg:col-span-7">
          <div className="aspect-[4/3] overflow-hidden bg-muted lg:aspect-auto lg:h-full lg:min-h-[760px]">
            <img
              src={assetPath("mercury-stock/adobe-stock-477802618-c03fd1b79679.jpg")}
              alt="Freshly made bed with crisp white linen and folded towels laid out for arriving guests"
              loading="lazy"
              className="h-full w-full object-cover"
              onError={(event) => { event.currentTarget.hidden = true }}
            />
          </div>
          <figcaption className="absolute bottom-0 left-ds-lg translate-y-1/2 bg-primary px-ds-md py-ds-sm font-label text-[12px] tracking-[0.1em] text-primary-foreground lg:left-ds-2xl">
            FRESH LINEN, MADE UP FOR EVERY ARRIVAL
          </figcaption>
        </figure>

        <div className="flex flex-col justify-center px-ds-lg pb-ds-2xl pt-[72px] lg:col-span-5 lg:px-ds-2xl lg:py-ds-3xl">
          <p className="font-label text-[12px] tracking-[0.24em] text-secondary-foreground">ROOMS</p>
          <h2 id="rooms-heading" className="mt-ds-md font-display text-[44px] leading-[1.04] tracking-[-0.02em] text-primary xl:text-[64px]">Quiet rooms after a long road.</h2>

          <div className="mt-ds-xl border-t border-ring pt-ds-lg">
            <h3 className="font-display text-[26px] font-semibold leading-[1.2] text-primary">Master Balcony Garden-View Rooms</h3>
            <p className="mt-ds-sm max-w-[28rem] font-body text-[17px] leading-[1.6] text-muted-foreground">Morning light, an open balcony over the garden, and space to unwind after the drive or a long day at the function.</p>
          </div>
          <div className="mt-ds-lg border-t border-ring pt-ds-lg">
            <h3 className="font-display text-[26px] font-semibold leading-[1.2] text-primary">Executive Rooms</h3>
            <p className="mt-ds-sm max-w-[28rem] font-body text-[17px] leading-[1.6] text-muted-foreground">Practical, comfortable and work-friendly — Wi-Fi, a proper place to sit, and room service whenever you need it.</p>
          </div>

          <div className="mt-ds-xl flex flex-col gap-ds-sm sm:flex-row sm:items-center sm:gap-ds-lg">
            <a href={WA_ROOM_RATE} target="_blank" rel="noreferrer" className="ds-button ds-button-primary min-h-12 self-start px-ds-lg">Ask today’s direct rate</a>
            <p className="font-body text-[15px] text-muted-foreground">The front desk replies with the rate for your dates.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
