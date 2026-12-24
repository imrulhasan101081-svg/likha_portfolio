import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Activity, CheckCircle2, GraduationCap, Microscope, Sprout } from 'lucide-react'
import { ONGOING_RESEARCH, PROFILE, THESIS_DATA } from '../data/profile'

export const ResearchSpotlight: React.FC = () => {
  const [selectedDoseId, setSelectedDoseId] = useState<string>(THESIS_DATA.doses[2].id)
  const [activePhyto, setActivePhyto] = useState<string>(THESIS_DATA.phytochemicals[0].name)

  const currentDose =
    THESIS_DATA.doses.find((d) => d.id === selectedDoseId) ?? THESIS_DATA.doses[0]
  const currentPhyto =
    THESIS_DATA.phytochemicals.find((p) => p.name === activePhyto) ?? THESIS_DATA.phytochemicals[0]

  return (
    <section
      id="research"
      className="relative overflow-hidden bg-[#0A1926] py-24 text-[#faf8f2] sm:py-32"
    >
      {/* Bespoke macro Senna siamea backdrop gently faded into deep navy */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={PROFILE.sennaArtwork}
          alt=""
          className="h-full w-full object-cover opacity-22 mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1926] via-[#0A1926]/82 to-[#0A1926]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1926] via-[#0A1926]/65 to-[#0A1926]/88" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="font-mono-spec inline-flex items-center gap-2 rounded-full border border-[#c29b57]/45 bg-[#c29b57]/12 px-3.5 py-1 text-[11px] uppercase tracking-[0.2em] text-[#e2c588]">
              <Microscope className="h-3.5 w-3.5" />
              {THESIS_DATA.eyebrow}
            </span>
            <h2 className="font-serif-display mt-5 text-3xl font-light leading-[1.1] tracking-[-0.02em] sm:text-5xl">
              {THESIS_DATA.title.split('Senna siamea')[0]}
              <span className="italic text-[#5eead4]">Senna siamea</span>
              {THESIS_DATA.title.split('Senna siamea')[1]}
            </h2>
          </div>

          <div className="glass-dark shrink-0 rounded-2xl p-4 sm:min-w-[290px]">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c29b57]/18 text-[#e2c588]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#c29b57]">
                  Thesis Supervisor
                </p>
                <p className="mt-0.5 font-serif-display text-base text-[#faf8f2]">
                  {THESIS_DATA.supervisor}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[#faf8f2]/65">
                  {THESIS_DATA.supervisorRole}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Interactive Study Grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Left Featured Botanical Image & Summary */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="glass-dark flex flex-col overflow-hidden rounded-[28px] lg:col-span-5"
          >
            <div className="relative h-64 overflow-hidden border-b border-white/10 sm:h-72">
              <img
                src={PROFILE.sennaArtwork}
                alt="Botanical study visual of Senna siamea leaves and blossoms in laboratory glass"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1926] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                <span className="font-mono-spec rounded-full border border-[#5eead4]/40 bg-[#061019]/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#5eead4]">
                  {THESIS_DATA.latinName}
                </span>
                <span className="font-mono-spec rounded-full bg-[#c29b57] px-2.5 py-1 text-[10px] font-semibold text-[#061019]">
                  OECD 407
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <p className="font-serif-display text-xl italic leading-snug text-[#e2c588]">
                  “{THESIS_DATA.outcomeHeadline}”
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#faf8f2]/75">
                  {THESIS_DATA.outcomeBody}
                </p>
              </div>

              {/* Interactive Phytochemistry Chips */}
              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#c29b57]">
                  Key Phytochemical Classes in Literature
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {THESIS_DATA.phytochemicals.map((phyto) => {
                    const active = phyto.name === activePhyto
                    return (
                      <button
                        key={phyto.name}
                        type="button"
                        onClick={() => setActivePhyto(phyto.name)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                          active
                            ? 'bg-[#5eead4] text-[#061019] shadow-[0_0_20px_rgba(94,234,212,0.45)]'
                            : 'border border-white/15 bg-white/5 text-[#faf8f2]/80 hover:border-[#5eead4]/50 hover:text-[#5eead4]'
                        }`}
                      >
                        {phyto.name}
                      </button>
                    )
                  })}
                </div>
                <p className="mt-3 font-mono-spec text-[11px] text-[#5eead4]/90">
                  → <span className="font-semibold text-[#faf8f2]">{currentPhyto.name}:</span>{' '}
                  {currentPhyto.role}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive OECD 407 Dose-Tier Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass-dark flex flex-col justify-between rounded-[28px] p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono-spec inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#5eead4]">
                    <Activity className="h-3.5 w-3.5" />
                    Interactive 28-Day Protocol Explorer
                  </span>
                  <h3 className="font-serif-display mt-1.5 text-2xl text-[#faf8f2]">
                    Select Oral Dose Tier (mg/kg/day)
                  </h3>
                </div>
                <span className="font-mono-spec rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-[11px] text-emerald-200">
                  {THESIS_DATA.model}
                </span>
              </div>

              {/* Dose Toggle Pills */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 rounded-2xl border border-white/10 bg-[#061019]/65 p-1.5">
                {THESIS_DATA.doses.map((tier) => {
                  const isActive = tier.id === selectedDoseId
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedDoseId(tier.id)}
                      className={`relative rounded-xl px-3 py-3 text-center transition-colors ${
                        isActive ? 'text-[#061019]' : 'text-[#faf8f2]/75 hover:text-[#faf8f2]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="doseActivePill"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#5eead4] to-[#14b8a6] shadow-[0_10px_28px_-10px_rgba(94,234,212,0.8)]"
                        />
                      )}
                      <span className="relative z-10 block font-mono-spec text-lg font-semibold sm:text-xl">
                        {tier.dose}
                      </span>
                      <span className="relative z-10 block text-[10px] uppercase tracking-[0.14em] opacity-80">
                        mg/kg/day
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Active Dose Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDose.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div>
                      <p className="font-serif-display text-xl text-[#e2c588]">
                        {currentDose.label} — {currentDose.dose} mg/kg/day
                      </p>
                      <p className="font-mono-spec mt-0.5 text-[11px] text-[#faf8f2]/60">
                        {currentDose.duration} · {currentDose.animals}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#14b8a6]/18 px-3 py-1 font-mono-spec text-[11px] text-[#5eead4]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {currentDose.mortality}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#faf8f2]/75">
                    {currentDose.summary}
                  </p>

                  {/* Endpoint Qualitative Meters */}
                  <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                    {currentDose.endpoints.map((ep) => (
                      <div
                        key={ep.label}
                        className="rounded-2xl border border-white/8 bg-[#061019]/55 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#faf8f2]">{ep.label}</span>
                          <span className="font-mono-spec text-[11px] text-[#5eead4]">
                            {ep.status}
                          </span>
                        </div>
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${ep.score}%` }}
                            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-[#0f766e] via-[#14b8a6] to-[#5eead4]"
                          />
                        </div>
                        <p className="mt-2 text-[11px] text-[#faf8f2]/58">{ep.note}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Study disclaimer note */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#c29b57]/25 bg-[#c29b57]/8 px-4 py-3 text-[11px] text-[#f2dfba]/90">
              <span>
                28-day endpoint summary visualizes qualitative thesis findings reported in CV
                documentation (no mortality · no major systemic toxicity).
              </span>
              <span className="font-mono-spec shrink-0 uppercase tracking-[0.14em] text-[#e2c588]">
                {THESIS_DATA.status}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Ongoing Research Companion Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="glass-dark mt-6 grid gap-6 rounded-[28px] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-8">
            <span className="font-mono-spec inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#5eead4]">
              <Sprout className="h-3.5 w-3.5" />
              {ONGOING_RESEARCH.badge} · {ONGOING_RESEARCH.institution}
            </span>
            <h3 className="font-serif-display mt-2 text-2xl font-light text-[#faf8f2] sm:text-3xl">
              {ONGOING_RESEARCH.title}
            </h3>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#faf8f2]/75">
              {ONGOING_RESEARCH.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
            {ONGOING_RESEARCH.focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-[#c29b57]/35 bg-[#c29b57]/10 px-3.5 py-1.5 text-xs font-medium text-[#f2dfba]"
              >
                {area}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
