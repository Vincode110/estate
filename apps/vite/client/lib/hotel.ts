export const PHONE_DISPLAY = "+91 92186 45030"
export const PHONE_TEL = "tel:+919218645030"
export const BACKUP_DISPLAY = "+91 92161 00260"
export const BACKUP_TEL = "tel:+919216100260"
export const WA_NUMBER = "919218645030"
export const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Hotel Le Mariet, Baddi Nalagarh Road, NH-105, Kishanpura, Himachal Pradesh")

export function waLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`
}

export const WA_GENERAL = waLink(
  "Namaste, I found Hotel Le Mariet online and would like to make an enquiry. Please share availability.",
)
export const WA_DATE = waLink(
  "Namaste, I would like to check if Dignitaries Banquets is available for my function. Date: ____ | Guests: ____ | Type of function: ____",
)
export const WA_ROOM_RATE = waLink(
  "Namaste, could you share today's direct rate for a room at Hotel Le Mariet? Check-in: ____ | Nights: ____ | Guests: ____ | Room preference: Master Balcony Garden-View / Executive",
)
