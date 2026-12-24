import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  BriefcaseMedical,
  CheckCircle2,
  Factory,
  FileCheck2,
  FlaskConical,
  ShieldCheck,
} from 'lucide-react'
import { PHARMA_SECTORS } from '../data/profile'

const SECTOR_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'qc-qa': ShieldCheck,
  production: Factory,
  marketing: BriefcaseMedical,
  rnd: FlaskConical,
  regulatory: FileCheck2,
}

export const IndustryReadiness: React.FC = () => {
  const [activeId, setActiveId] = useState(PHARMA_SECTORS[0].id)
  const activeSector = PHARMA_SECTORS.find((s) => s.id === activeId) ?? PHARMA_SECTORS[0]
  const ActiveIcon = SECTOR_ICONS[activeSector.id] ?? ShieldCheck

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const el = document.querySelector('#contact')
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 82
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
  }

  return (
    <section
      id="sectors"
      className="relative overflow-hidden bg-[#0A1926] py-20 text-[#faf8f2] sm:py-28"
    >
      <div aria-hidden="true" className="grain-overlay absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(194,155,87,0.12)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono-spec inline-flex items-center gap-2 rounded-full border border-[#c29b57]/45 bg-[#c29b57]/12 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#e2c588]">
              Pharmaceutical Industry Readiness
            </span>
            <h2 className="font-serif-display mt-4 text-3xl font-light leading-[1.1] tracking-[-0.02em] sm:text-5xl">
              Prepared to deliver value across{' '}
              <span className="italic text-[#e2c588]">every pharma department.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#faf8f2]/70">
            Select any pharmaceutical sector below to inspect how Farjana’s laboratory, EU-GMP,
            and leadership credentials translate directly into day-one team impact.
          </p>
        </div>

        {/* Sector Selector Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {PHARMA_SECTORS.map((sector) => {
            const Icon = SECTOR_ICONS[sector.id] ?? ShieldCheck
            const selected = sector.id === activeId
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveId(sector.id)}
                className={`relative inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wide transition-all ${
                  selected
                    ? 'border-[#e2c588] bg-[#c29b57] text-[#061019] shadow-[0_10px_28px_-10px_rgba(226,197,136,0.75)]'
                    : 'border-white/14 bg-white/[0.04] text-[#faf8f2]/80 hover:border-[#c29b57]/55 hover:text-[#e2c588]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{sector.shortTitle}</span>
              </button>
            )
          })}
        </div>

        {/* Active Sector Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSector.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="glass-dark mt-7 grid gap-8 rounded-[30px] p-7 sm:p-10 lg:grid-cols-12"
          >
            {/* Left Pitch */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c29b57]/50 bg-[#c29b57]/16 text-[#e2c588]">
                    <ActiveIcon className="h-5 w-5" />
                  </span>
                  <span className="font-mono-spec rounded-full border border-[#5eead4]/35 bg-[#14b8a6]/12 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#5eead4]">
                    {activeSector.badge}
                  </span>
                </div>

                <h3 className="font-serif-display mt-5 text-2xl font-light text-[#faf8f2] sm:text-3xl">
                  {activeSector.title}
                </h3>
                <p className="mt-2 font-serif-display text-lg italic text-[#e2c588]">
                  {activeSector.headline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#faf8f2]/78 sm:text-[0.98rem]">
                  {activeSector.pitch}
                </p>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#c29b57]">
                  Target Roles
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeSector.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-[#c29b57]/40 bg-[#c29b57]/10 px-3.5 py-1 text-xs font-medium text-[#f5e3be]"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Evidence & Competencies */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#061019]/65 p-6 lg:col-span-5">
              <div>
                <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#5eead4]">
                  Verified Evidence from Profile
                </p>
                <div className="mt-4 space-y-4">
                  {activeSector.evidence.map((ev) => (
                    <div key={ev.label} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5eead4]" />
                      <div>
                        <p className="text-xs font-semibold text-[#faf8f2]">{ev.label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#faf8f2]/68">
                          {ev.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="font-mono-spec mt-7 text-[10px] uppercase tracking-[0.18em] text-[#c29b57]">
                  Sector Competencies
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeSector.competencies.map((comp) => (
                    <span
                      key={comp}
                      className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1 font-mono-spec text-[11px] text-[#faf8f2]/85"
                    >
                      {comp}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                onClick={scrollToContact}
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-[#c29b57]/60 bg-[#c29b57]/16 px-5 py-2.5 text-xs font-semibold text-[#f5e3be] transition-all hover:bg-[#c29b57] hover:text-[#061019]"
              >
                <span>Inquire for {activeSector.shortTitle} Roles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
