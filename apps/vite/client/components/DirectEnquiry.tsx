import { ArrowUpRight } from "lucide-react"
import { waLink } from "../lib/hotel"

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
        <div className="lg:col-span-4">
          <h2 id="direct-heading" className="font-display text-[36px] leading-[1.1] tracking-[-0.015em] text-primary xl:text-[44px]">Speak to the hotel itself.</h2>
          <p className="mt-ds-md max-w-[22rem] font-body text-[17px] leading-[1.6] text-muted-foreground">Each link opens WhatsApp with a short message already written. Fill in the blanks and send it to the front desk.</p>
        </div>

        <ul className="border-t border-foreground lg:col-span-7 lg:col-start-6">
          <li className="border-b border-border">
            <a href={WA_WEDDING} target="_blank" rel="noreferrer" className="group grid min-h-[88px] grid-cols-[1fr_auto] items-center gap-ds-md py-ds-md">
              <span className="font-display text-[26px] leading-[1.2] text-primary group-hover:text-accent xl:text-[30px]">A wedding or family function</span>
              <span className="flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground group-hover:text-accent">
                Check the date
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </li>
          <li className="border-b border-border">
            <a href={WA_CORPORATE} target="_blank" rel="noreferrer" className="group grid min-h-[88px] grid-cols-[1fr_auto] items-center gap-ds-md py-ds-md">
              <span className="font-display text-[26px] leading-[1.2] text-primary group-hover:text-accent xl:text-[30px]">A meeting or conference</span>
              <span className="flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground group-hover:text-accent">
                Discuss the setup
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </li>
          <li className="border-b border-border">
            <a href={WA_TONIGHT} target="_blank" rel="noreferrer" className="group grid min-h-[88px] grid-cols-[1fr_auto] items-center gap-ds-md py-ds-md">
              <span className="font-display text-[26px] leading-[1.2] text-primary group-hover:text-accent xl:text-[30px]">A room for tonight</span>
              <span className="flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground group-hover:text-accent">
                Message the desk
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
