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
    <section aria-labelledby="direct-heading" className="mx-auto max-w-[1520px] px-ds-lg py-ds-2xl lg:px-ds-2xl lg:py-ds-3xl">
      <div className="grid grid-cols-1 gap-ds-xl lg:grid-cols-12">
        <div data-reveal className="lg:col-span-4">
          <h2 id="direct-heading" className="font-display text-[32px] leading-tight tracking-[-0.02em] text-primary sm:text-[40px] xl:text-[52px]">What are you planning?</h2>
          <p className="mt-ds-md max-w-[22rem] font-body text-[17px] leading-[1.6] text-muted-foreground">Choose one. WhatsApp opens with a message to the front desk already written. You only fill in the blanks.</p>
        </div>

        <ul className="border-t border-foreground lg:col-span-7 lg:col-start-6">
          <li className="border-b border-border">
            <a
              href={WA_WEDDING}
              target="_blank"
              rel="noreferrer"
              className="group grid min-h-[88px] grid-cols-1 items-center gap-ds-md py-ds-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:grid-cols-[1fr_auto]"
            >
              <span className="font-display text-[26px] leading-[1.15] text-primary underline-offset-4 decoration-1 group-hover:underline xl:text-[34px]">A wedding or family function</span>
              <span className="flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground transition-colors duration-200">
                Check the date on WhatsApp
                <ArrowUpRight className="h-5 w-5 transition-colors duration-200 group-hover:text-primary" aria-hidden="true" />
              </span>
            </a>
          </li>
          <li className="border-b border-border">
            <a
              href={WA_CORPORATE}
              target="_blank"
              rel="noreferrer"
              className="group grid min-h-[88px] grid-cols-1 items-center gap-ds-md py-ds-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:grid-cols-[1fr_auto]"
            >
              <span className="font-display text-[26px] leading-[1.15] text-primary underline-offset-4 decoration-1 group-hover:underline xl:text-[34px]">A meeting or conference</span>
              <span className="flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground transition-colors duration-200">
                Discuss it on WhatsApp
                <ArrowUpRight className="h-5 w-5 transition-colors duration-200 group-hover:text-primary" aria-hidden="true" />
              </span>
            </a>
          </li>
          <li className="border-b border-border">
            <a
              href={WA_TONIGHT}
              target="_blank"
              rel="noreferrer"
              className="group grid min-h-[88px] grid-cols-1 items-center gap-ds-md py-ds-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:grid-cols-[1fr_auto]"
            >
              <span className="font-display text-[26px] leading-[1.15] text-primary underline-offset-4 decoration-1 group-hover:underline xl:text-[34px]">A room for tonight</span>
              <span className="flex items-center gap-ds-xs font-label text-[13px] text-muted-foreground transition-colors duration-200">
                Ask on WhatsApp
                <ArrowUpRight className="h-5 w-5 transition-colors duration-200 group-hover:text-primary" aria-hidden="true" />
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
