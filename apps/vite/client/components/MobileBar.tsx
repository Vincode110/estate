import { Phone } from "lucide-react"
import { PHONE_TEL, WA_GENERAL } from "../lib/hotel"
import WhatsAppIcon from "./WhatsAppIcon"

export default function MobileBar() {
  return (
    <div role="region" aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background px-ds-md pt-ds-sm sm:hidden" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
      <div className="grid grid-cols-[1fr_1.4fr] gap-ds-sm">
        <a href={PHONE_TEL} className="ds-button ds-button-secondary min-h-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a href={WA_GENERAL} target="_blank" rel="noreferrer" aria-label="WhatsApp the hotel" className="ds-button ds-button-primary min-h-12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
          <WhatsAppIcon className="h-4 w-4 shrink-0" />
          WhatsApp
        </a>
      </div>
    </div>
  )
}
