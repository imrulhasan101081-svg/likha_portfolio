import React, { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_LINKS = [
  { label: 'About', href: '#profile' },
  { label: 'Sectors', href: '#sectors' },
  { label: 'Research', href: '#research' },
  { label: 'Lab Bench', href: '#lab-bench' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return
    e.preventDefault()
    setMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 82
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
          scrolled
            ? 'border border-[#c29b57]/30 bg-[#07131d]/90 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'border border-[#c29b57]/22 bg-[#0a1926]/72 backdrop-blur-md'
        }`}
      >
        <a
          href="#top"
          onClick={(e) => scrollTo(e, '#top')}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Farjana Fardous Likha home"
        >
          {/* Custom Pharmacy Crest Logo inside high-contrast Ivory & Brass badge */}
          <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#c29b57]/75 bg-[#FAF8F2] p-0.5 shadow-[0_6px_18px_-6px_rgba(0,0,0,0.45)] transition-all duration-300 group-hover:scale-105 group-hover:border-[#e2c588]">
            <picture>
              <source srcSet={PROFILE.logo} type="image/webp" />
              <img
                src={PROFILE.logoPng}
                alt="Farjana Fardous Likha Aspiring Pharmacist Logo"
                className="h-full w-full object-contain"
              />
            </picture>
          </span>
          <div className="leading-tight">
            <span className="block font-serif-display text-[15px] font-medium tracking-[-0.01em] text-[#faf8f2]">
              {PROFILE.name}
            </span>
            <span className="font-mono-spec block text-[10px] uppercase tracking-[0.2em] text-[#c29b57]">
              B.Pharm · Pharmaceutical Sciences
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#faf8f2]/78 transition-colors hover:bg-[#c29b57]/12 hover:text-[#e2c588]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvDownloadName}
            className="hidden items-center gap-2 rounded-full border border-[#c29b57]/65 bg-[#c29b57]/14 px-4 py-2 text-xs font-semibold tracking-wide text-[#f2dfba] transition-all hover:border-[#e2c588] hover:bg-[#c29b57]/26 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#c29b57]/40 bg-white/5 text-[#faf8f2] lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Subtle golden scroll progress line */}
      <motion.div
        style={{ scaleX }}
        className="mx-auto mt-1 h-[2px] max-w-6xl origin-left rounded-full bg-gradient-to-r from-[#c29b57] via-[#e2c588] to-[#5eead4] opacity-85"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile navigation"
            className="mx-auto mt-2 max-w-md overflow-hidden rounded-3xl border border-[#c29b57]/30 bg-[#07131d]/96 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-[#faf8f2]/88 transition-colors hover:bg-[#c29b57]/12 hover:text-[#e2c588]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvDownloadName}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl border border-[#c29b57]/60 bg-[#c29b57]/18 px-4 py-3 text-sm font-semibold text-[#f5e3be]"
              >
                <Download className="h-4 w-4" />
                <span>Download ATS CV</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
