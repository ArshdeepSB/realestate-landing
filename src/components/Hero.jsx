import { hero } from '../content'

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden text-white">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={hero.video}
        poster={hero.poster}
        autoPlay muted loop playsInline preload="metadata"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/65 to-navy/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-40 grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center w-full">
        <div>
          <p className="inline-flex items-center gap-3 text-gold tracking-[0.25em] uppercase text-xs font-semibold mb-6">
            <span className="w-10 h-px bg-gold" />{hero.eyebrow}
          </p>
          <h1 className="font-display text-5xl md:text-7xl leading-[1.05] font-semibold">{hero.title}</h1>
          <p className="mt-7 text-lg md:text-xl text-white/80 max-w-xl leading-relaxed">{hero.subtitle}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact" className="bg-gold text-navy font-semibold px-8 py-4 rounded-full hover:bg-white transition-colors">{hero.primary}</a>
            <a href="#results" className="border border-white/50 px-8 py-4 rounded-full hover:bg-white/10 transition-colors">{hero.secondary} →</a>
          </div>
        </div>

        <div className="hidden lg:flex justify-center">
          <figure className="relative">
            <div className="absolute -inset-3 border border-gold/60 rounded-t-full rounded-b-3xl" />
            <img src={hero.portrait} alt="Rohit Memhi, principal agent" className="relative w-80 h-[28rem] object-cover rounded-t-full rounded-b-3xl shadow-2xl" />
            <figcaption className="absolute -bottom-6 -left-10 bg-ivory text-navy px-6 py-4 rounded-2xl shadow-xl">
              <p className="font-display text-lg leading-tight">Rohit Memhi</p>
              <p className="text-xs tracking-widest uppercase text-gold">Principal &amp; Founder</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
