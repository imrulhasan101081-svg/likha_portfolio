import React from 'react'
import { motion } from 'framer-motion'
import { Award, BriefcaseMedical, Dna, FlaskConical, Leaf, ShieldCheck } from 'lucide-react'
import { HERO_METRICS, PROFILE } from '../data/profile'
import { DnaAccent } from './DnaAccent'

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Quality Control & EU-GMP',
    text: 'Observed EU-GMP & ANVISA-certified manufacturing and IPQC workflows at Nevian Lifescience PLC (formerly Novartis Bangladesh).',
  },
  {
    icon: Leaf,
    title: 'Preclinical R&D & Toxicology',
    text: 'Executed 28-day OECD Guideline 407 sub-acute toxicity testing on Senna siamea bark extract across 312.5–1250 mg/kg/day.',
  },
  {
    icon: Dna,
    title: 'Molecular Diagnostics',
    text: 'Certified hands-on command of primer designing, DNA extraction, PCR workflows, and agarose gel electrophoresis.',
  },
  {
    icon: BriefcaseMedical,
    title: 'Pharma Marketing & Leadership',
    text: 'Executive leadership as Additional Director (BULDF) & Secretary (BUReD) — ready for PMD, brand strategy, and medical affairs.',
  },
]

export const MetricsAndProfile: React.FC = () => {
  return (
    <section
      id="profile"
      className="relative overflow-hidden bg-[#FAF8F2] py-20 text-[#111c26] sm:py-28"
    >
      {/* Subtle architectural DNA motif in margin */}
      <DnaAccent
        tone="light"
        className="absolute -right-8 top-12 hidden h-[440px] w-[140px] opacity-65 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-ivory -mt-28 mb-20 grid grid-cols-2 divide-y divide-[#0a1926]/8 overflow-hidden rounded-[28px] sm:-mt-32 md:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
        >
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="group flex flex-col justify-between p-6 transition-colors hover:bg-[#0f766e]/[0.035]"
            >
              <div className="font-serif-display flex items-baseline gap-0.5 text-3xl font-normal text-[#0a1926] sm:text-4xl">
                <span>{item.value}</span>
                {'unit' in item && item.unit && (
                  <span className="font-mono-spec text-base text-[#0f766e]">{item.unit}</span>
                )}
              </div>
              <div className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#0f766e]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-[#4a5a68]">{item.sub}</p>
              </div>
              <span className="mt-4 block h-[2px] w-8 rounded-full bg-[#c29b57]/55 transition-all duration-300 group-hover:w-14 group-hover:bg-[#0f766e]" />
            </div>
          ))}
        </motion.div>

        {/* Detailed Executive About Me Split */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <span className="font-mono-spec inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#0f766e]">
              <FlaskConical className="h-3.5 w-3.5 text-[#c29b57]" />
              About Me · Executive Profile
            </span>
            <h2 className="font-serif-display mt-4 text-3xl font-light leading-[1.12] tracking-[-0.02em] text-[#0a1926] sm:text-5xl">
              Scientific depth,{' '}
              <span className="italic text-[#0f766e]">built for modern pharma.</span>
            </h2>
            <div className="brass-rule mt-7 max-w-xs" />

            <div className="mt-8 rounded-2xl border border-[#c29b57]/35 bg-[#0A1926] p-5 text-[#faf8f2] shadow-lg">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#c29b57]/50 bg-[#c29b57]/15 text-[#e2c588]">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#c29b57]">
                    Career Objective
                  </p>
                  <p className="text-xs font-medium text-[#faf8f2]/90">
                    Ready for graduate &amp; entry-level roles across QC/QA, Production, R&amp;D,
                    Regulatory Affairs, and Product Management (PMD).
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="text-lg font-medium leading-[1.68] text-[#0A1926] sm:text-[1.22rem]">
              {PROFILE.summary}
            </p>
            <div className="mt-5 space-y-4 text-[0.98rem] leading-[1.78] text-[#33414e]">
              {PROFILE.detailedBio.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Four Industrial Discipline Pillars */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((p, i) => {
                const Icon = p.icon
                return (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.55, delay: i * 0.06 }}
                    className="rounded-2xl border border-[#0a1926]/10 bg-white/88 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c29b57]/55 hover:shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c29b57]/40 bg-[#0A1926] text-[#e2c588]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <h3 className="font-serif-display text-lg font-medium text-[#0a1926]">
                        {p.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#4a5a68]">{p.text}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
