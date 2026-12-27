import { useState } from 'react'
import { testimonials, cta, brand } from '../content'
import { Reveal, SectionHead } from './ui'

export function Testimonials() {
  return (
    <section id="stories" className="py-24 px-6">
      <SectionHead
        eyebrow="Client stories"
        title="Don't take our word for it. Take theirs."
        intro="Real results, in their own words."
      />
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <Reveal as="figure" key={t.name} delay={i * 120} className="bg-white rounded-3xl p-8 shadow-lg shadow-navy/10 flex flex-col">
            <p className="text-gold tracking-widest" aria-label="5 out of 5 stars">★★★★★</p>
            <blockquote className="font-display text-xl leading-relaxed mt-4 flex-1">“{t.quote}”</blockquote>
            <figcaption className="flex items-center gap-4 mt-8">
              <img src={t.image} alt="" className="w-12 h-12 rounded-full object-cover" loading="lazy" />
              <span><span className="block font-semibold">{t.name}</span><span className="text-sm text-navy/60">{t.role}</span></span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)
  const field = 'w-full bg-white/10 border border-white/25 rounded-xl px-4 py-3 placeholder:text-ivory/50 focus:outline-none focus:border-gold'
  return (
    <section id="contact" className="bg-navy text-ivory py-24 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-5xl leading-tight">{cta.title}</h2>
          <p className="mt-6 text-ivory/70 text-lg">{cta.text}</p>
          <p className="mt-8 text-gold">{brand.phone}<br />{brand.email}</p>
        </Reveal>
        <Reveal delay={120}>
          {sent ? (
            <p className="bg-white/10 rounded-2xl p-8 font-display text-2xl">Thank you. A private advisor will reach out within the hour.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-4">
              <input required aria-label="Full name" placeholder="Full name" className={field} />
              <input required type="email" aria-label="Email" placeholder="Email" className={field} />
              <input required aria-label="Property address" placeholder="Property address" className={field} />
              <button className="w-full bg-gold text-navy font-semibold py-4 rounded-full hover:bg-white transition-colors">{cta.button}</button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-navy text-ivory/50 text-xs text-center px-6 py-8 border-t border-white/10">
      © {new Date().getFullYear()} {brand.name} {brand.suffix}. Demo site: all statistics, awards and testimonials are fictional.
    </footer>
  )
}
