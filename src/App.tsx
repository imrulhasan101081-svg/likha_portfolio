import { useEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { MetricsAndProfile } from './components/MetricsAndProfile'
import { IndustryReadiness } from './components/IndustryReadiness'
import { ResearchSpotlight } from './components/ResearchSpotlight'
import { LabBench } from './components/LabBench'
import { IndustryLeadership } from './components/IndustryLeadership'
import { TimelineSection } from './components/TimelineSection'
import { ContactFooter } from './components/ContactFooter'

export function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A1926] text-[#FAF8F2]">
        <Navbar />
        <main>
          <Hero />
          <MetricsAndProfile />
          <IndustryReadiness />
          <ResearchSpotlight />
          <LabBench />
          <IndustryLeadership />
          <TimelineSection />
        </main>
        <ContactFooter />
      </div>
    </MotionConfig>
  )
}

export default App
