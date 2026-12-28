import SiteHeader from "../components/SiteHeader"
import Hero from "../components/Hero"
import DirectEnquiry from "../components/DirectEnquiry"
import Rooms from "../components/Rooms"
import Banquets from "../components/Banquets"
import Dining from "../components/Dining"
import Visit from "../components/Visit"
import SiteFooter from "../components/SiteFooter"
import MobileBar from "../components/MobileBar"
import { useScrollReveal } from "../lib/reveal"

export default function Index() {
  useScrollReveal()

  return (
    <div className="min-h-screen overflow-x-clip bg-background pb-[84px] font-body text-foreground sm:pb-0">
      <SiteHeader />
      <main>
        <Hero />
        <DirectEnquiry />
        <Rooms />
        <Banquets />
        <Dining />
        <Visit />
      </main>
      <SiteFooter />
      <MobileBar />
    </div>
  )
}
