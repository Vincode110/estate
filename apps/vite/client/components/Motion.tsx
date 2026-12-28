import { useEffect, useRef, useState, type ReactNode } from "react"
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion"

export const EASE = [0.16, 1, 0.3, 1] as const

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, delay, ease: EASE }}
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
        transition={{ duration: 1.3, delay, ease: EASE }}
      >
        <div className="h-full w-full transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]">
          <motion.img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover"
            initial={{ scale: 1.3 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 2, delay, ease: EASE }}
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

export function Counter({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 2.2, ease: EASE, onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])
  return <span ref={ref} className={className}>{value}</span>
}

export function Marquee({ children, duration = 45 }: { children: ReactNode; duration?: number }) {
  return (
    <div className="flex overflow-hidden">
      <motion.div
        className="flex shrink-0"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">{children}</div>
      </motion.div>
    </div>
  )
}
