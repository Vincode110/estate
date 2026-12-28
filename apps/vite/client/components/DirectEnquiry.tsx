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
        <div className="lg:col-span-4 lg:col-start-2">
          <p className="font-label text-[12px] tracking-[0.24em] text-accent">NO BROKER · NO OTA RUNAROUND</p>
          <h2 id="direct-heading" className="mt-ds-md font-display text-[40px] leading-[1.05] tracking-[-0.015em] text-primary xl:text-[56px]">Tell the hotel directly.</h2>
          <p className="mt-ds-md max-w-[24rem] font-body text-[17px] leading-[1.6] text-muted-foreground">Pick the line that fits. Each one opens WhatsApp with your enquiry already written — fill in the blanks and send.</p>
        </div>

        <ul className="border-t border-foreground lg:col-span-6 lg:col-start-7">
          <li className="grid grid-cols-1 items-center gap-ds-md border-b border-border py-ds-lg sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-display text-[26px] leading-[1.2] text-primary xl:text-[30px]">Wedding or family function</h3>
              <p className="mt-ds-xs font-body text-[16px] text-muted-foreground">Date, guest count, rooms for family.</p>
            </div>
            <a href={WA_WEDDING} target="_blank" rel="noreferrer" className="ds-button ds-button-primary min-h-12 px-ds-lg">
              Check date on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
          <li className="grid grid-cols-1 items-center gap-ds-md border-b border-border py-ds-lg sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-display text-[26px] leading-[1.2] text-primary xl:text-[30px]">Corporate meeting or conference</h3>
              <p className="mt-ds-xs font-body text-[16px] text-muted-foreground">Seating, AV needs, rooms for attendees.</p>
            </div>
            <a href={WA_CORPORATE} target="_blank" rel="noreferrer" className="ds-button ds-button-secondary min-h-12 px-ds-lg">
              Discuss setup on WhatsApp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
          <li className="grid grid-cols-1 items-center gap-ds-md border-b border-border py-ds-lg sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-display text-[26px] leading-[1.2] text-primary xl:text-[30px]">Room for tonight</h3>
              <p className="mt-ds-xs font-body text-[16px] text-muted-foreground">
                On the road already? Call, or{" "}
                <a href={WA_TONIGHT} target="_blank" rel="noreferrer" className="text-foreground underline decoration-ring underline-offset-4 hover:text-accent">message the desk instead</a>.
              </p>
            </div>
            <a href="tel:+919218645030" className="ds-button ds-button-secondary min-h-12 px-ds-lg">Call the front desk</a>
          </li>
        </ul>
      </div>
    </section>
  )
}
