import { stats, awards, press } from '../content'
import { CountUp, Reveal, SectionHead } from './ui'

export function Achievements() {
  return (
    <section id="results" className="py-24 px-6">
      <SectionHead
        eyebrow="The numbers don't lie"
        title="While others make promises, we make records."
        intro="Behind every figure is a family who got more than they expected. Here is what that looks like at scale."
      />
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px bg-navy/10 rounded-3xl overflow-hidden border border-navy/10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} className="bg-ivory p-8 md:p-10 text-center">
            <p className="font-display text-5xl md:text-6xl text-navy"><CountUp {...s} /></p>
            <p className="mt-3 text-xs tracking-[0.2em] uppercase text-gold font-semibold">{s.label}</p>
            <p className="mt-3 text-sm text-navy/60">{s.note}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Awards() {
  return (
    <section id="awards" className="bg-navy text-ivory py-24 px-6">
      <SectionHead
        light
        eyebrow="Recognition"
        title="Trophies are nice. Trust is better."
        intro="The industry keeps handing us its highest honors. Our clients keep handing us their referrals. We cherish both."
      />
      <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {awards.map((a, i) => (
          <Reveal key={a.title} delay={i * 80} className="border border-gold/40 rounded-2xl p-6 text-center hover:bg-white/5 hover:-translate-y-1 transition">
            <svg viewBox="0 0 24 24" className="w-9 h-9 mx-auto text-gold" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
            </svg>
            <p className="font-display text-xl mt-4 leading-snug">{a.title}</p>
            <p className="text-sm text-ivory/60 mt-2">{a.org}</p>
            <p className="text-xs text-gold tracking-widest mt-3">{a.year}</p>
          </Reveal>
        ))}
      </div>
      <div className="max-w-6xl mx-auto mt-16 pt-10 border-t border-white/10 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-ivory/50 mb-6">As featured in</p>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 font-display italic text-xl text-ivory/70">
          {press.map((p) => <span key={p}>{p}</span>)}
        </div>
      </div>
    </section>
  )
}
