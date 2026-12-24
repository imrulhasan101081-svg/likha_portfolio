import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, Check, Lightbulb, Sparkles, TestTube2 } from 'lucide-react'
import { CERTIFICATION, DIGITAL_AND_LANGUAGES, LAB_SKILLS } from '../data/profile'

const LADDER_BANDS = [
  { label: '2.0 kb', top: 16 },
  { label: '1.5 kb', top: 24 },
  { label: '1.0 kb', top: 34 },
  { label: '750 bp', top: 46 },
  { label: '500 bp', top: 58 },
  { label: '300 bp', top: 72 },
  { label: '100 bp', top: 84 },
]

export const LabBench: React.FC = () => {
  const [uvOn, setUvOn] = useState(true)
  const [selectedSkillId, setSelectedSkillId] = useState(LAB_SKILLS[0].id)

  const activeSkill = LAB_SKILLS.find((s) => s.id === selectedSkillId) ?? LAB_SKILLS[0]

  return (
    <section
      id="lab-bench"
      className="relative overflow-hidden bg-[#061019] py-24 text-[#faf8f2] sm:py-32"
    >
      {/* Subtle UV ambient bloom */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/4 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-700 ${
          uvOn
            ? 'bg-[radial-gradient(circle,rgba(20,184,166,0.2)_0%,transparent_70%)] opacity-100'
            : 'opacity-0'
        }`}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading Row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono-spec inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#5eead4]">
              <TestTube2 className="h-3.5 w-3.5 text-[#c29b57]" />
              Interactive Molecular Lab Bench
            </span>
            <h2 className="font-serif-display mt-3 text-3xl font-light tracking-[-0.02em] sm:text-5xl">
              Laboratory Skills &amp;{' '}
              <span className="italic text-[#e2c588]">Gel Transilluminator</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[#faf8f2]/70 sm:text-base">
              Toggle the UV lamp and select any fluorescent lane below to inspect Farjana’s
              hands-on molecular biology, extraction, and preclinical testing capabilities.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setUvOn((v) => !v)}
            className={`inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-all md:self-auto ${
              uvOn
                ? 'border-[#5eead4]/70 bg-[#14b8a6]/20 text-[#b9fff4] shadow-[0_0_28px_-4px_rgba(94,234,212,0.55)]'
                : 'border-white/20 bg-white/5 text-[#faf8f2]/70 hover:border-white/40'
            }`}
          >
            <Lightbulb className={`h-4 w-4 ${uvOn ? 'text-[#5eead4]' : 'text-[#faf8f2]/50'}`} />
            <span>UV Lamp: {uvOn ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Interactive Gel Box + Details Panel */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Simulated Agarose Gel Electrophoresis Tray */}
          <div className="lg:col-span-7">
            <div
              className={`relative overflow-hidden rounded-[28px] border p-5 transition-all duration-700 sm:p-7 ${
                uvOn
                  ? 'border-[#5eead4]/35 bg-[radial-gradient(ellipse_at_center,#0d323e_0%,#06131c_70%)] shadow-[inset_0_0_70px_rgba(20,184,166,0.2),0_28px_70px_-24px_rgba(0,0,0,0.85)]'
                  : 'border-white/10 bg-[#0b1620] shadow-2xl'
              }`}
            >
              {/* Tray top header */}
              <div className="mb-5 flex items-center justify-between font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#faf8f2]/60">
                <span>1.5% Agarose Gel · TAE Buffer</span>
                <span className={uvOn ? 'text-[#5eead4]' : 'text-[#faf8f2]/45'}>
                  {uvOn ? '302 nm UV Active' : 'Ambient Light'}
                </span>
              </div>

              {/* Gel Matrix Grid */}
              <div className="relative grid h-[330px] grid-cols-6 gap-2 rounded-2xl border border-white/10 bg-[#030b12]/70 p-3 sm:h-[360px] sm:gap-3 sm:p-4">
                {/* Lane 0: DNA Ladder */}
                <div className="relative flex flex-col items-center">
                  <span className="font-mono-spec mb-2 text-[9px] uppercase tracking-widest text-[#c29b57]">
                    Ladder
                  </span>
                  <div className="h-2.5 w-full rounded-sm bg-white/12" />
                  <div className="relative mt-2 w-full flex-1">
                    {LADDER_BANDS.map((band) => (
                      <div
                        key={band.label}
                        className="absolute inset-x-0 flex items-center gap-1"
                        style={{ top: `${band.top}%` }}
                      >
                        <div
                          className={`h-[4px] w-full rounded-full transition-all duration-500 ${
                            uvOn
                              ? 'bg-[#e2c588]/85 shadow-[0_0_10px_rgba(226,197,136,0.65)]'
                              : 'bg-white/15'
                          }`}
                        />
                        <span className="hidden font-mono-spec text-[8px] text-[#e2c588]/75 sm:inline">
                          {band.label.replace(' ', '')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lanes 1–5: Interactive Skill Lanes */}
                {LAB_SKILLS.map((skill, idx) => {
                  const selected = skill.id === selectedSkillId
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkillId(skill.id)}
                      onMouseEnter={() => setSelectedSkillId(skill.id)}
                      aria-label={`Inspect ${skill.name}`}
                      className={`group relative flex flex-col items-center rounded-xl px-1 py-1 transition-all focus:outline-none ${
                        selected
                          ? 'bg-[#5eead4]/[0.08] ring-1 ring-[#5eead4]/45'
                          : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <span
                        className={`font-mono-spec mb-2 text-[9px] uppercase tracking-wider transition-colors ${
                          selected ? 'text-[#5eead4]' : 'text-[#faf8f2]/55'
                        }`}
                      >
                        L0{idx + 1}
                      </span>
                      {/* Sample well */}
                      <div
                        className={`h-2.5 w-full rounded-sm transition-colors ${
                          selected ? 'bg-[#5eead4]/45' : 'bg-white/12'
                        }`}
                      />
                      {/* Migrating Bands */}
                      <div className="relative mt-2 w-full flex-1">
                        <div
                          className={`uv-band absolute inset-x-0.5 rounded-full ${
                            uvOn
                              ? selected
                                ? 'uv-band-active opacity-100 scale-y-125'
                                : 'uv-band-active opacity-55 group-hover:opacity-90'
                              : 'uv-band-dim opacity-45'
                          }`}
                          style={{ top: `${skill.bandTop}%`, height: `${skill.bandHeight}px` }}
                        />
                        {skill.secondaryBandTop && (
                          <div
                            className={`uv-band absolute inset-x-1 rounded-full ${
                              uvOn
                                ? selected
                                  ? 'uv-band-active opacity-75'
                                  : 'uv-band-active opacity-30'
                                : 'uv-band-dim opacity-25'
                            }`}
                            style={{ top: `${skill.secondaryBandTop}%`, height: '4px' }}
                          />
                        )}
                      </div>
                      <span
                        className={`font-mono-spec mt-2 truncate text-[8px] uppercase tracking-wider sm:text-[9px] ${
                          selected ? 'text-[#faf8f2]' : 'text-[#faf8f2]/45'
                        }`}
                      >
                        {skill.shortLabel}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Mobile-friendly quick selector pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {LAB_SKILLS.map((skill, idx) => (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkillId(skill.id)}
                    className={`rounded-full px-3 py-1 font-mono-spec text-[10px] transition-all ${
                      skill.id === selectedSkillId
                        ? 'bg-[#5eead4] font-semibold text-[#061019]'
                        : 'border border-white/12 bg-white/5 text-[#faf8f2]/70 hover:border-[#5eead4]/40'
                    }`}
                  >
                    0{idx + 1} · {skill.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Selected Skill Details */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="glass-dark flex-1 rounded-[28px] p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-spec rounded-full border border-[#5eead4]/35 bg-[#14b8a6]/12 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#5eead4]">
                      {activeSkill.lanePosition} · {activeSkill.mw}
                    </span>
                    <span className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#c29b57]">
                      {activeSkill.category}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-5 text-2xl font-light text-[#faf8f2] sm:text-3xl">
                    {activeSkill.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#faf8f2]/75">
                    {activeSkill.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {activeSkill.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2.5 text-sm text-[#faf8f2]/88">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14b8a6]/20 text-[#5eead4]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-white/10 pt-4 font-mono-spec text-[11px] text-[#e2c588]">
                    Source: {activeSkill.source}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Certification Callout */}
            <div className="rounded-[24px] border border-[#c29b57]/45 bg-gradient-to-br from-[#0f3d3a] via-[#0b2730] to-[#0a1926] p-6 shadow-xl">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#e2c588]/50 bg-[#c29b57]/16 text-[#e2c588]">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#e2c588]">
                    Certification
                  </span>
                  <h4 className="font-serif-display mt-0.5 text-xl text-[#faf8f2]">
                    {CERTIFICATION.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#faf8f2]/80">
                    {CERTIFICATION.subtitle}
                  </p>
                  <p className="mt-2 font-mono-spec text-[11px] text-[#5eead4]">
                    {CERTIFICATION.issuer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Supporting Competencies Strip */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {/* Core Competencies */}
          <div className="glass-dark rounded-[24px] p-6">
            <span className="font-mono-spec inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#c29b57]">
              <Sparkles className="h-3.5 w-3.5" />
              Core Competencies
            </span>
            <div className="mt-4 flex flex-wrap gap-2">
              {DIGITAL_AND_LANGUAGES.competencies.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-white/14 bg-white/5 px-3.5 py-1.5 text-xs text-[#faf8f2]/88"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Digital Proficiency */}
          <div className="glass-dark rounded-[24px] p-6">
            <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#5eead4]">
              Digital Proficiency
            </span>
            <div className="mt-4 flex flex-wrap gap-2">
              {DIGITAL_AND_LANGUAGES.software.map((sw) => (
                <span
                  key={sw}
                  className="rounded-xl border border-[#5eead4]/25 bg-[#14b8a6]/10 px-3.5 py-2 font-mono-spec text-xs text-[#b9fff4]"
                >
                  {sw}
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="glass-dark rounded-[24px] p-6">
            <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#c29b57]">
              Languages
            </span>
            <div className="mt-4 space-y-3.5">
              {DIGITAL_AND_LANGUAGES.languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#faf8f2]">{lang.name}</span>
                    <span className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#5eead4]">
                      {lang.level}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.pct}%` }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#c29b57] to-[#5eead4]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
