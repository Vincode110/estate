import { Phone, MessageCircle } from "lucide-react"
import { WA_GENERAL } from "../lib/hotel"

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background px-ds-md pt-ds-sm sm:hidden" style={{ paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))" }}>
      <div className="grid grid-cols-[1fr_1.4fr] gap-ds-sm">
        <a href="tel:+919218645030" className="ds-button ds-button-secondary min-h-12">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a href={WA_GENERAL} target="_blank" rel="noreferrer" className="ds-button ds-button-primary min-h-12">
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp the hotel
        </a>
      </div>
    </div>
  )
}
