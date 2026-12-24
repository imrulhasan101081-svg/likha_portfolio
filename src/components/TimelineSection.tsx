import React from 'react'
import { motion } from 'framer-motion'
import { GraduationCap, HeartHandshake } from 'lucide-react'
import { TIMELINE_ENTRIES } from '../data/profile'

export const TimelineSection: React.FC = () => {
  const education = TIMELINE_ENTRIES.filter((t) => t.kind === 'education')
  const volunteering = TIMELINE_ENTRIES.filter((t) => t.kind === 'volunteering')

  return (
    <section
      id="timeline"
      className="relative overflow-hidden bg-[#F2EDE2] py-24 text-[#111c26] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <span className="font-mono-spec text-[11px] uppercase tracking-[0.22em] text-[#0f766e]">
            Academic Path &amp; Community Impact
          </span>
          <h2 className="font-serif-display mt-3 text-3xl font-light tracking-[-0.02em] text-[#0a1926] sm:text-5xl">
            Education &amp; <span className="italic text-[#0f766e]">Volunteering</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-14">
          {/* Education Column */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a1926] text-[#5eead4]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="font-serif-display text-2xl text-[#0a1926]">Academic Foundation</h3>
            </div>

            <div className="relative space-y-6 border-l border-[#c29b57]/55 pl-7">
              {education.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="relative rounded-2xl border border-[#0a1926]/8 bg-white/88 p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <span className="absolute -left-[35px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#c29b57] bg-[#F2EDE2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0f766e]" />
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#7f6028]">
                      {item.period}
                    </span>
                    {item.metric && (
                      <span className="font-mono-spec rounded-full bg-[#0a1926] px-2.5 py-0.5 text-[10px] font-medium text-[#e2c588]">
                        {item.metric}
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif-display mt-2 text-xl font-medium text-[#0a1926]">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[#0f766e]">{item.institution}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4a5a68] sm:text-[13px]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Volunteering Column */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f766e] text-[#faf8f2]">
                <HeartHandshake className="h-5 w-5" />
              </span>
              <h3 className="font-serif-display text-2xl text-[#0a1926]">Community &amp; Volunteering</h3>
            </div>

            <div className="relative space-y-6 border-l border-[#0f766e]/40 pl-7">
              {volunteering.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: i * 0.08 }}
                  className="relative rounded-2xl border border-[#0a1926]/8 bg-white/88 p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <span className="absolute -left-[35px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0f766e] bg-[#F2EDE2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c29b57]" />
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#0f766e]">
                      {item.period}
                    </span>
                    {item.metric && (
                      <span className="font-mono-spec rounded-full bg-[#0f766e]/12 px-2.5 py-0.5 text-[10px] font-medium text-[#0f766e]">
                        {item.metric}
                      </span>
                    )}
                  </div>
                  <h4 className="font-serif-display mt-2 text-xl font-medium text-[#0a1926]">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-[#7f6028]">{item.institution}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4a5a68] sm:text-[13px]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
