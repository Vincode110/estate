import { useState, type FormEvent } from "react"
import { Check, Send } from "lucide-react"
import { PHONE_DISPLAY, PHONE_TEL, waLink } from "../lib/hotel"

const EVENTS = ["Wedding", "Anniversary", "Kitty party", "Corporate conference", "Family celebration"]
const GUESTS = ["Up to 100", "100–200", "200–300", "300–400"]

function formatDate(value: string) {
  if (!value) return ""
  const d = new Date(value + "T00:00:00")
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" })
}

function todayISO() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export default function BanquetEnquiry() {
  const [sent, setSent] = useState(false)
  const [eventType, setEventType] = useState("")
  const [guests, setGuests] = useState("")
  const [errors, setErrors] = useState<{ event?: string; guests?: string }>({})
  const [date, setDate] = useState("")
  const [name, setName] = useState("")
  const [mobile, setMobile] = useState("")

  const message = [
    "Namaste, I would like to enquire about Dignitaries Banquets at Hotel Le Mariet.",
    "",
    `Function: ${eventType}`,
    `Expected guests: ${guests}`,
    `Preferred date: ${date ? formatDate(date) : "Not fixed yet, please share open dates"}`,
    `Name: ${name.trim() || "____"}`,
    `Mobile: ${mobile.trim() || "____"}`,
    "",
    "Please confirm availability and the next step.",
  ].join("\n")

  function send(event: FormEvent) {
    event.preventDefault()
    const next: { event?: string; guests?: string } = {}
    if (!eventType) next.event = "Choose the type of function so the hotel knows what you are planning."
    if (!guests) next.guests = "Choose an approximate guest count, even a rough range helps."
    setErrors(next)
    if (next.event || next.guests) {
      setSent(false)
      return
    }
    window.open(waLink(message), "_blank", "noopener,noreferrer")
    setSent(true)
  }

  return (
    <form onSubmit={send} aria-labelledby="enquiry-heading" className="bg-primary p-ds-lg text-primary-foreground sm:p-ds-xl">
      <h3 id="enquiry-heading" className="font-display text-[32px] leading-[1.1] text-primary-foreground">Is the hall free on your date?</h3>
      <p className="mt-ds-sm font-body text-[15px] text-primary-foreground/80">Three quick choices. Nothing is booked until the hotel confirms.</p>

      <fieldset className="mt-ds-lg" aria-describedby={errors.event ? "enq-event-err" : undefined}>
        <legend className="font-label text-[13px] tracking-[0.08em] text-primary-foreground">Type of function</legend>
        <div className="mt-ds-sm flex flex-wrap gap-ds-sm">
          {EVENTS.map((item, index) => (
            <button
              key={item}
              type="button"
              data-index={index}
              aria-pressed={eventType === item}
              onClick={() => { setEventType(item); setErrors((prev) => ({ ...prev, event: undefined })) }}
              className="min-h-11 rounded-md border border-primary-foreground/40 px-ds-md font-body text-[15px] text-primary-foreground hover:border-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-ring aria-pressed:bg-ring aria-pressed:text-primary"
            >
              {item}
            </button>
          ))}
        </div>
        {errors.event && <p id="enq-event-err" role="alert" className="mt-ds-sm font-body text-[15px] text-warning">{errors.event}</p>}
      </fieldset>

      <fieldset className="mt-ds-lg" aria-describedby={errors.guests ? "enq-guests-err" : undefined}>
        <legend className="font-label text-[13px] tracking-[0.08em] text-primary-foreground">Expected guests</legend>
        <div className="mt-ds-sm grid grid-cols-2 border border-primary-foreground/40 sm:grid-cols-4 [&>button:not(:last-child)]:border-primary-foreground/40">
          {GUESTS.map((item, index) => (
            <button
              key={item}
              type="button"
              data-index={index}
              aria-pressed={guests === item}
              onClick={() => { setGuests(item); setErrors((prev) => ({ ...prev, guests: undefined })) }}
              className="min-h-12 border-primary-foreground/40 px-ds-sm font-label text-[14px] text-primary-foreground not-last:border-r hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-pressed:bg-primary-foreground aria-pressed:text-primary"
            >
              {item}
            </button>
          ))}
        </div>
        {errors.guests && <p id="enq-guests-err" role="alert" className="mt-ds-sm font-body text-[15px] text-warning">{errors.guests}</p>}
      </fieldset>

      <div className="mt-ds-lg grid grid-cols-1 items-start gap-ds-md sm:grid-cols-2">
        <div className="ds-field sm:col-span-2">
          <label htmlFor="enq-date" className="block whitespace-nowrap font-label text-[12px] leading-snug text-primary-foreground">Preferred date <span className="text-primary-foreground/70">(leave blank if not fixed)</span></label>
          <input id="enq-date" type="date" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} className="ds-input min-h-12 w-full" />
        </div>
        <div className="ds-field">
          <label htmlFor="enq-name" className="block whitespace-nowrap font-label text-[12px] leading-snug text-primary-foreground">Your name <span className="text-primary-foreground/70">(optional)</span></label>
          <input id="enq-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rajinder Thakur" className="ds-input min-h-12 w-full" />
        </div>
        <div className="ds-field">
          <label htmlFor="enq-mobile" className="block whitespace-nowrap font-label text-[12px] leading-snug text-primary-foreground">Mobile <span className="text-primary-foreground/70">(optional)</span></label>
          <input id="enq-mobile" type="tel" inputMode="tel" autoComplete="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+91" className="ds-input min-h-12 w-full" />
        </div>
      </div>

      <button type="submit" className="mt-ds-xl flex min-h-13 w-full items-center justify-center gap-ds-sm rounded-md bg-ring px-ds-lg font-label text-[15px] font-medium tracking-[0.03em] text-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground">
        <Send className="h-4 w-4" aria-hidden="true" />
        Send enquiry on WhatsApp
      </button>
      <div aria-live="polite" className="mt-ds-md">
        {sent ? (
          <p className="flex items-start gap-ds-sm font-body text-[15px] text-primary-foreground">
            <Check className="mt-[3px] h-4 w-4 shrink-0 text-ring" aria-hidden="true" />
            <span>WhatsApp opened with your message, press send there. Nothing opened? <a href={waLink(message)} target="_blank" rel="noreferrer" className="underline decoration-ring underline-offset-4 hover:text-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground">Open it again</a> or call <a href={PHONE_TEL} className="underline decoration-ring underline-offset-4 hover:text-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground">{PHONE_DISPLAY}</a>.</span>
          </p>
        ) : (
          <p className="font-body text-[15px] text-primary-foreground/80">Opens WhatsApp with your details filled in. The hotel replies directly.</p>
        )}
      </div>
    </form>
  )
}
