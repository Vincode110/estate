import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../lib/assetPath"
import { PHONE_DISPLAY, WA_DATE } from "../lib/hotel"
import { EASE, Marquee } from "./Motion"

const line = {
  hidden: { y: "110%" },
  visible: (i: number) => ({ y: "0%", transition: { duration: 1.1, delay: 0.35 + i * 0.12, ease: EASE } }),
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"])
  const panelY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"])

  return (
    <section id="top" ref={ref} tabIndex={-1} className="relative bg-primary focus:outline-none">
      <div className="relative min-h-[calc(100svh-140px)] overflow-hidden lg:min-h-[calc(100svh-96px)]">
        <motion.div style={{ y: imageY }} className="absolute inset-0">
          <motion.img
            src={assetPath("mercury-stock/adobe-stock-470762054-f65290370445.jpg")}
            alt="Hillside buildings among green slopes in Himachal Pradesh at golden hour"
            className="h-full w-full object-cover"
            fetchPriority="high"
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.6, ease: EASE }}
            onError={(event) => { event.currentTarget.hidden = true }}
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-primary/25" />

        <div className="relative mx-auto flex min-h-[calc(100svh-140px)] max-w-[1520px] items-end justify-between gap-ds-xl px-ds-lg pb-ds-lg pt-[38vh] sm:pb-ds-xl lg:min-h-[calc(100svh-96px)] lg:px-ds-2xl lg:pb-ds-2xl lg:pt-ds-3xl">
          <motion.div style={{ y: panelY }} className="w-full max-w-[940px]">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
              className="bg-primary p-ds-lg sm:p-ds-xl lg:p-ds-2xl"
            >
              <div className="flex items-center gap-ds-md">
                <motion.div
                  className="h-px w-16 origin-left bg-ring"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.3, ease: EASE }}
                />
                <p className="font-label text-[12px] tracking-[0.24em] text-ring">KISHANPURA · HIMACHAL PRADESH</p>
              </div>

              <h1 className="mt-ds-lg font-display text-[44px] leading-[1] tracking-[-0.025em] text-primary-foreground sm:text-[72px] xl:text-[96px]">
                <span className="block overflow-hidden pb-[0.08em]">
                  <motion.span className="block" custom={0} variants={line} initial="hidden" animate="visible">
                    <span>Celebrate,</span>
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <motion.span className="block" custom={1} variants={line} initial="hidden" animate="visible">
                    <span className="italic text-ring">stay the night,</span>
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-[0.08em]">
                  <motion.span className="block" custom={2} variants={line} initial="hidden" animate="visible">
                    <span>right on NH-105.</span>
                  </motion.span>
                </span>
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
                className="mt-ds-lg flex flex-col gap-ds-lg lg:flex-row lg:items-end lg:justify-between"
              >
                <p className="max-w-[26rem] font-body text-[17px] leading-[1.6] text-primary-foreground/80">
                  Rooms, a 400-guest banquet hall and Passions restaurant, about 20 km from Chandigarh and Panchkula.
                </p>
                <div className="flex flex-col gap-ds-sm sm:flex-row sm:items-center sm:gap-ds-lg">
                  <a href={WA_DATE} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-md bg-ring px-ds-lg font-label text-[14px] font-medium tracking-[0.03em] text-primary transition-colors hover:bg-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground">Check a date on WhatsApp</a>
                  <a href="tel:+919218645030" className="inline-flex min-h-11 items-center font-label text-[14px] text-primary-foreground underline decoration-ring underline-offset-[6px] hover:text-ring focus-visible:outline-2 focus-visible:outline-ring">or call {PHONE_DISPLAY}</a>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: EASE }}
            className="hidden w-[280px] shrink-0 xl:block"
          >
            <a href="#banquets" className="group block border-t-2 border-ring bg-background p-ds-lg hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <span className="block font-label text-[12px] tracking-[0.16em] text-muted-foreground">DIGNITARIES BANQUETS</span>
              <span className="mt-ds-sm block font-display text-[96px] leading-[0.9] tracking-[-0.03em] text-primary">400</span>
              <span className="mt-ds-sm block font-body text-[15px] text-muted-foreground">guests in one hall, with rooms in the same hotel.</span>
              <span className="mt-ds-md block font-label text-[13px] text-foreground underline decoration-ring underline-offset-4 group-hover:text-accent">See the hall</span>
            </a>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-ring/40 py-ds-sm">
        <Marquee>
          <ul className="flex shrink-0 items-center">
            <li className="flex items-center gap-ds-xl pr-ds-xl font-display text-[24px] italic text-primary-foreground sm:text-[30px]">Weddings<span aria-hidden="true" className="h-2 w-2 rotate-45 bg-ring" /></li>
            <li className="flex items-center gap-ds-xl pr-ds-xl font-display text-[24px] italic text-primary-foreground sm:text-[30px]">Anniversaries<span aria-hidden="true" className="h-2 w-2 rotate-45 bg-ring" /></li>
            <li className="flex items-center gap-ds-xl pr-ds-xl font-display text-[24px] italic text-primary-foreground sm:text-[30px]">Conferences<span aria-hidden="true" className="h-2 w-2 rotate-45 bg-ring" /></li>
            <li className="flex items-center gap-ds-xl pr-ds-xl font-display text-[24px] italic text-primary-foreground sm:text-[30px]">Kitty parties<span aria-hidden="true" className="h-2 w-2 rotate-45 bg-ring" /></li>
            <li className="flex items-center gap-ds-xl pr-ds-xl font-display text-[24px] italic text-primary-foreground sm:text-[30px]">Garden-view rooms<span aria-hidden="true" className="h-2 w-2 rotate-45 bg-ring" /></li>
            <li className="flex items-center gap-ds-xl pr-ds-xl font-display text-[24px] italic text-primary-foreground sm:text-[30px]">24×7 room service<span aria-hidden="true" className="h-2 w-2 rotate-45 bg-ring" /></li>
            <li className="flex items-center gap-ds-xl pr-ds-xl font-display text-[24px] italic text-primary-foreground sm:text-[30px]">Free parking<span aria-hidden="true" className="h-2 w-2 rotate-45 bg-ring" /></li>
            <li className="flex items-center gap-ds-xl pr-ds-xl font-display text-[24px] italic text-primary-foreground sm:text-[30px]">Passions restaurant &amp; bar<span aria-hidden="true" className="h-2 w-2 rotate-45 bg-ring" /></li>
          </ul>
        </Marquee>
      </div>
    </section>
  )
}
