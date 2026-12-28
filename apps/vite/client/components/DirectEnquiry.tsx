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
    <section aria-labelledby="direct-heading" className="mx-auto max-w-[1520px] px-ds-lg py-ds-3xl lg:px-ds-2xl">
      <div className="grid grid-cols-1 gap-ds-xl lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="font-label text-[12px] tracking-[0.24em] text-accent">DIRECT, NO MIDDLEMAN</p>
          <h2 id="direct-heading" className="mt-ds-md font-display text-[44px] leading-[1.05] tracking-[-0.02em] text-primary xl:text-[60px]">Speak to the hotel <span className="italic text-accent">itself.</span></h2>
          <p className="mt-ds-md max-w-[22rem] font-body text-[17px] leading-[1.6] text-muted-foreground">Each line opens WhatsApp with a short message already written. Fill in the blanks and send.</p>
        </Reveal>

        <ul className="border-t border-foreground lg:col-span-7 lg:col-start-6">
          <li className="border-b border-border">
            <Reveal delay={0.05}>
              <a href={WA_WEDDING} target="_blank" rel="noreferrer" className="group relative grid min-h-[120px] grid-cols-[56px_1fr_auto] items-center gap-ds-md overflow-hidden py-ds-lg">
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-full origin-bottom scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <span className="relative font-label text-[13px] text-ring">01</span>
                <span className="relative font-display text-[30px] leading-[1.15] text-primary transition-transform duration-500 group-hover:translate-x-ds-md xl:text-[40px]">A wedding or family function</span>
                <span className="relative flex items-center gap-ds-xs pr-ds-md font-label text-[13px] text-muted-foreground group-hover:text-accent">
                  Check the date
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </li>
          <li className="border-b border-border">
            <Reveal delay={0.15}>
              <a href={WA_CORPORATE} target="_blank" rel="noreferrer" className="group relative grid min-h-[120px] grid-cols-[56px_1fr_auto] items-center gap-ds-md overflow-hidden py-ds-lg">
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-full origin-bottom scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <span className="relative font-label text-[13px] text-ring">02</span>
                <span className="relative font-display text-[30px] leading-[1.15] text-primary transition-transform duration-500 group-hover:translate-x-ds-md xl:text-[40px]">A meeting or conference</span>
                <span className="relative flex items-center gap-ds-xs pr-ds-md font-label text-[13px] text-muted-foreground group-hover:text-accent">
                  Discuss the setup
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </li>
          <li className="border-b border-border">
            <Reveal delay={0.25}>
              <a href={WA_TONIGHT} target="_blank" rel="noreferrer" className="group relative grid min-h-[120px] grid-cols-[56px_1fr_auto] items-center gap-ds-md overflow-hidden py-ds-lg">
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-full origin-bottom scale-y-0 bg-secondary transition-transform duration-500 ease-out group-hover:scale-y-100" />
                <span className="relative font-label text-[13px] text-ring">03</span>
                <span className="relative font-display text-[30px] leading-[1.15] text-primary transition-transform duration-500 group-hover:translate-x-ds-md xl:text-[40px]">A room for tonight</span>
                <span className="relative flex items-center gap-ds-xs pr-ds-md font-label text-[13px] text-muted-foreground group-hover:text-accent">
                  Message the desk
                  <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  )
}
