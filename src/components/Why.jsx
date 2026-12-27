import { useState } from 'react'
import { whyUs, different } from '../content'
import { Reveal, SectionHead } from './ui'

export function WhyUs() {
  const [active, setActive] = useState(0)
  const t = whyUs.tabs[active]
  return (
    <section id="why" className="py-24 px-6">
      <SectionHead {...whyUs} />
      <div className="max-w-6xl mx-auto">
        <div role="tablist" className="flex justify-center gap-2 mb-10">
          {whyUs.tabs.map((x, i) => (
            <button
              key={x.id} role="tab" aria-selected={i === active} onClick={() => setActive(i)}
              className={`px-7 py-3 rounded-full text-sm font-semibold tracking-wide transition-colors ${i === active ? 'bg-navy text-ivory' : 'bg-sand text-navy hover:bg-navy/10'}`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div key={t.id} className="grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden bg-white shadow-xl shadow-navy/10 reveal in">
          <img src={t.image} alt={`${t.label} property`} className="w-full h-72 md:h-full object-cover" loading="lazy" />
          <div className="p-8 md:p-12">
            <h3 className="font-display text-3xl leading-snug">{t.hook}</h3>
            <p className="mt-5 text-navy/70 leading-relaxed">{t.body}</p>
            <ul className="mt-7 space-y-3">
              {t.points.map((p) => (
                <li key={p} className="flex gap-3 items-start">
                  <span className="mt-1 w-5 h-5 rounded-full bg-gold/20 text-gold grid place-items-center text-xs">✓</span>{p}
                </li>
              ))}
            </ul>
            <a href="#contact" className="inline-block mt-9 bg-navy text-ivory px-8 py-4 rounded-full font-semibold hover:bg-gold hover:text-navy transition-colors">{t.cta} →</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Different() {
  return (
    <section id="different" className="bg-sand py-24 px-6">
      <SectionHead {...different} />
      <div className="max-w-5xl mx-auto divide-y divide-navy/15">
        {different.items.map((d, i) => (
          <Reveal key={d.n} delay={i * 60} className="grid md:grid-cols-[100px_1fr_2fr] gap-3 md:gap-8 py-8 items-baseline group">
            <span className="font-display text-4xl text-gold">{d.n}</span>
            <h3 className="font-display text-2xl group-hover:text-navy-soft">{d.title}</h3>
            <p className="text-navy/70 leading-relaxed">{d.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
