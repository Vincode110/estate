import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion"

export const EASE = [0.16, 1, 0.3, 1] as const

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export function ImageReveal({ src, alt, className, delay = 0 }: { src: string; alt: string; className?: string; delay?: number }) {
  return (
    <div className={`group overflow-hidden bg-muted ${className ?? ""}`}>
      <motion.div
        className="h-full w-full"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.2, delay, ease: EASE }}
      >
        <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover"
            initial={{ scale: 1.25 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.8, delay, ease: EASE }}
            onError={(event) => { event.currentTarget.hidden = true }}
          />
        </div>
      </motion.div>
    </div>
  )
}

export function ParallaxImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"])
  return (
    <div ref={ref} className={`relative overflow-hidden bg-muted ${className ?? ""}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y }}
        className="absolute inset-x-0 top-[-12%] h-[124%] w-full object-cover"
        onError={(event) => { event.currentTarget.hidden = true }}
      />
    </div>
  )
}

/** Counts up once when visible. Screen readers get the final number only. */
export function Counter({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView) return
    if (reduce) { setValue(to); return }
    const controls = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to, reduce])
  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{value}</span>
      <span className="sr-only">{to}</span>
    </span>
  )
}

/** Slow ticker. Pauses on hover/focus and has a visible pause control (WCAG 2.2.2). */
export function Marquee({ children, duration = 50, className }: { children: ReactNode; duration?: number; className?: string }) {
  const reduce = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const x = useMotionValue(0)
  const xPct = useTransform(x, (v) => `${v}%`)

  useAnimationFrame((_, delta) => {
    if (paused || hovered || reduce) return
    let next = x.get() - (delta / 1000) * (50 / duration)
    if (next <= -50) next += 50
    x.set(next)
  })

  return (
    <div className={`relative flex items-center ${className ?? ""}`}>
      <div
        className="flex flex-1 overflow-hidden"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.div className="flex shrink-0" style={{ x: xPct }}>
          <div className="flex shrink-0">{children}</div>
          <div className="flex shrink-0" aria-hidden="true">{children}</div>
        </motion.div>
      </div>
      {!reduce && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Play moving text" : "Pause moving text"}
          className="mx-ds-md flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-primary-foreground/40 text-primary-foreground hover:border-ring hover:text-ring focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      )}
    </div>
  )
}
