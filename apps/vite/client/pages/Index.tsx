import { MotionConfig } from "framer-motion"
import SiteHeader from "../components/SiteHeader"
import Hero from "../components/Hero"
import DirectEnquiry from "../components/DirectEnquiry"
import Rooms from "../components/Rooms"
import Banquets from "../components/Banquets"
import Dining from "../components/Dining"
import Visit from "../components/Visit"
import SiteFooter from "../components/SiteFooter"
import MobileBar from "../components/MobileBar"

export default function Index() {
  return (
    <MotionConfig reducedMotion="user">
    <main className="min-h-screen overflow-x-clip bg-background pb-[84px] font-body text-foreground motion-safe:scroll-smooth sm:pb-0">
      <SiteHeader />
      <Hero />
      <DirectEnquiry />
      <Rooms />
      <Banquets />
      <Dining />
      <Visit />
      <SiteFooter />
      <MobileBar />
    </main>
    </MotionConfig>
  )
}
