import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { Achievements, Awards } from './components/Proof'
import { WhyUs, Different } from './components/Why'
import { Testimonials, Contact, Footer } from './components/Closing'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Achievements />
        <Awards />
        <WhyUs />
        <Different />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
