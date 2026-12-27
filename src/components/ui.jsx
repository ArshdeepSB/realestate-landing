import { useEffect, useRef, useState } from 'react'

export function useInView(options = { threshold: 0.2 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect() }
    }, options)
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen]
}

export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }) {
  const [ref, seen] = useInView({ threshold: 0.15 })
  return (
    <Tag ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${seen ? 'in' : ''} ${className}`}>
      {children}
    </Tag>
  )
}

export function CountUp({ value, prefix = '', suffix = '', decimals = 0 }) {
  const [ref, seen] = useInView({ threshold: 0.5 })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) { setN(value); return }
    const start = performance.now()
    const dur = 1800
    let raf
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1)
      setN(value * (1 - Math.pow(1 - p, 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, value])
  return (
    <span ref={ref}>
      {prefix}{n.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}
    </span>
  )
}

export function SectionHead({ eyebrow, title, intro, light = false }) {
  return (
    <Reveal className="max-w-3xl mx-auto text-center mb-14">
      <p className="text-gold tracking-[0.25em] uppercase text-xs font-semibold mb-4">{eyebrow}</p>
      <h2 className={`font-display text-4xl md:text-5xl leading-tight ${light ? 'text-ivory' : 'text-navy'}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg ${light ? 'text-ivory/70' : 'text-navy/70'}`}>{intro}</p>}
    </Reveal>
  )
}
