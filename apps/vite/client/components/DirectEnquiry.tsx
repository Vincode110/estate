import { ArrowUpRight } from "lucide-react"
import { waLink } from "../lib/hotel"
import { Reveal } from "./Motion"

const WA_WEDDING = waLink(
  "Namaste, I am planning a wedding / family function and would like to check the date at Dignitaries Banquets, Hotel Le Mariet. Date: ____ | Approx. guests: ____ | Rooms needed for family: Yes / No",
)
const WA_CORPORATE = waLink(
  "Namaste, I am organising a corporate meeting / conference and would like to discuss the setup at Hotel Le Mariet. Date: ____ | Attendees: ____ | Seating style: ____ | Rooms needed: ____ | AV requirements: ____",
)
const WA_TONIGHT = waLink(
  "Namaste, I need a room at Hotel Le Mariet for tonight. Guests: ____ | Expected arrival time: ____ | Please confirm availability and the direct rate.",
)

export default function DirectEnquiry() {
  return (
    <section aria-labelledby="direct-heading" className="mx-auto max-w-[1520px] px-ds-lg py-ds-2xl lg:px-ds-2xl lg:py-ds-3xl">
      <div className="grid grid-cols-1 gap-ds-xl lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h2 id="direct-heading" className="font-display text-[40px] leading-[1.05] tracking-[-0.02em] text-primary xl:text-[60px]">What are you <span className="italic text-accent">planning?</span></h2>
          <p className="mt-ds-md max-w-[22rem] font-body text-[17px] leading-[1.6] text-muted-foreground">Choose one. WhatsApp opens with a message to the front desk already written — you only fill in the blanks.</p>
        </Reveal>

        <ul className="border-t border-foreground lg:col-span-7 lg:col-start-6">
          <li className="border-b border-border">
            <Reveal delay={0.05}>
              <a href={WA_WEDDING} target="_blank" rel="noreferrer" className="group relative grid min-h-[104px] grid-cols-[32px_1fr] items-center gap-x-ds-md gap-y-ds-xs overflow-hidden py-ds-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:grid-cols-[56px_1fr_auto]">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none" />
                <span aria-hidden="true" className="relative font-label text-[13px] text-muted-foreground">01</span>
                <span className="relative font-display text-[28px] leading-[1.15] text-primary transition-transform duration-500 group-hover:translate-x-ds-sm motion-reduce:transition-none xl:text-[40px]">A wedding or family function</span>
                <span className="relative col-start-2 flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground group-hover:text-accent sm:col-start-auto sm:pr-ds-md">
                  Check the date on WhatsApp
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </li>
          <li className="border-b border-border">
            <Reveal delay={0.1}>
              <a href={WA_CORPORATE} target="_blank" rel="noreferrer" className="group relative grid min-h-[104px] grid-cols-[32px_1fr] items-center gap-x-ds-md gap-y-ds-xs overflow-hidden py-ds-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:grid-cols-[56px_1fr_auto]">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none" />
                <span aria-hidden="true" className="relative font-label text-[13px] text-muted-foreground">02</span>
                <span className="relative font-display text-[28px] leading-[1.15] text-primary transition-transform duration-500 group-hover:translate-x-ds-sm motion-reduce:transition-none xl:text-[40px]">A meeting or conference</span>
                <span className="relative col-start-2 flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground group-hover:text-accent sm:col-start-auto sm:pr-ds-md">
                  Discuss it on WhatsApp
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </li>
          <li className="border-b border-border">
            <Reveal delay={0.15}>
              <a href={WA_TONIGHT} target="_blank" rel="noreferrer" className="group relative grid min-h-[104px] grid-cols-[32px_1fr] items-center gap-x-ds-md gap-y-ds-xs overflow-hidden py-ds-lg focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:grid-cols-[56px_1fr_auto]">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none" />
                <span aria-hidden="true" className="relative font-label text-[13px] text-muted-foreground">03</span>
                <span className="relative font-display text-[28px] leading-[1.15] text-primary transition-transform duration-500 group-hover:translate-x-ds-sm motion-reduce:transition-none xl:text-[40px]">A room for tonight</span>
                <span className="relative col-start-2 flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground group-hover:text-accent sm:col-start-auto sm:pr-ds-md">
                  Ask on WhatsApp
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  )
}
