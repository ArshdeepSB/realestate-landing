import { useEffect, useState } from 'react'
import { brand, nav } from '../content'

export default function Navbar() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 60)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid || open ? 'bg-ivory/95 backdrop-blur shadow-sm text-navy' : 'text-white'}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#top" className="font-display text-2xl tracking-wide">
          {brand.name} <span className="text-gold italic">{brand.suffix}</span>
        </a>
        <nav className="hidden lg:flex items-center gap-9 text-sm tracking-wide">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-gold transition-colors">{n.label}</a>
          ))}
          <a href="#contact" className="bg-gold text-navy font-semibold px-6 py-3 rounded-full hover:bg-white transition-colors">Get Your Home Value</a>
        </nav>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="lg:hidden p-2">
          <span className="block w-6 h-0.5 bg-current mb-1.5" /><span className="block w-6 h-0.5 bg-current mb-1.5" /><span className="block w-6 h-0.5 bg-current" />
        </button>
      </div>
      {open && (
        <div className="lg:hidden px-6 pb-6 flex flex-col gap-4 bg-ivory text-navy">
          {nav.map((n) => (<a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>))}
          <a href="#contact" onClick={() => setOpen(false)} className="bg-navy text-ivory text-center py-3 rounded-full">Get Your Home Value</a>
        </div>
      )}
    </header>
  )
}
