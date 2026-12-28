import { assetPath } from "../lib/assetPath"
import { WA_ROOM_RATE } from "../lib/hotel"

export default function Rooms() {
  return (
    <section id="rooms" aria-labelledby="rooms-heading" className="scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-[1520px] px-ds-lg py-ds-3xl lg:px-ds-2xl">
        <div className="grid grid-cols-1 gap-ds-md border-b border-foreground pb-ds-lg lg:grid-cols-12 lg:items-end lg:gap-ds-lg">
          <span className="font-display text-[28px] leading-none text-ring lg:col-span-1">i.</span>
          <h2 id="rooms-heading" className="font-display text-[52px] leading-[1] tracking-[-0.02em] text-primary lg:col-span-6 xl:text-[76px]">Rooms</h2>
          <p className="max-w-[26rem] font-body text-[17px] leading-[1.6] text-muted-foreground lg:col-span-4 lg:col-start-9">Two kinds of room, kept clean and simple, with Wi-Fi and room service at any hour.</p>
        </div>

        <div className="mt-ds-xl grid grid-cols-1 gap-ds-xl lg:grid-cols-12 lg:gap-ds-lg">
          <figure className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={assetPath("mercury-stock/adobe-stock-477802618-c03fd1b79679.jpg")}
                alt="Freshly made bed with crisp white linen and folded towels"
                loading="lazy"
                className="h-full w-full object-cover"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
            </div>
            <figcaption className="mt-ds-sm font-label text-[12px] tracking-[0.06em] text-muted-foreground">Fresh linen for every arrival.</figcaption>
          </figure>

          <div className="flex flex-col lg:col-span-4 lg:col-start-9">
            <article>
              <div className="aspect-[3/2] overflow-hidden bg-muted">
                <img
                  src={assetPath("mercury-stock/adobe-stock-473293948-ebbfd0352e3f.jpg")}
                  alt="Morning tea on a balcony table with a green hill view"
                  loading="lazy"
                  className="h-full w-full object-cover"
                  onError={(event) => { event.currentTarget.hidden = true }}
                />
              </div>
              <h3 className="mt-ds-lg font-display text-[28px] font-semibold leading-[1.15] text-primary">Master Balcony Garden-View</h3>
              <p className="mt-ds-sm font-body text-[17px] leading-[1.6] text-muted-foreground">A balcony over the garden, for morning tea before the function or a quiet hour after the drive.</p>
            </article>

            <article className="mt-ds-xl border-t border-border pt-ds-lg">
              <h3 className="font-display text-[28px] font-semibold leading-[1.15] text-primary">Executive</h3>
              <p className="mt-ds-sm font-body text-[17px] leading-[1.6] text-muted-foreground">Comfortable and practical, with a place to work, for business stays and conference guests.</p>
            </article>

            <div className="mt-auto pt-ds-xl">
              <a href={WA_ROOM_RATE} target="_blank" rel="noreferrer" className="ds-button ds-button-primary min-h-12 px-ds-lg">Ask today’s direct rate</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
