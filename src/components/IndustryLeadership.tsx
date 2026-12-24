import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Building2, Calendar, Compass, MapPin, ShieldCheck, Users } from 'lucide-react'
import { EXPERIENCE_AND_LEADERSHIP, PROFILE } from '../data/profile'

const TiltCard: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -y * 6, ry: x * 6 })
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={className}
    >
      {children}
    </div>
  )
}

export const IndustryLeadership: React.FC = () => {
  const [nevian, buldf, bured] = EXPERIENCE_AND_LEADERSHIP

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#FAF8F2] py-24 text-[#111c26] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="max-w-3xl">
          <span className="font-mono-spec inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#0f766e]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#c29b57]" />
            Industry &amp; Leadership
          </span>
          <h2 className="font-serif-display mt-3 text-3xl font-light tracking-[-0.02em] text-[#0a1926] sm:text-5xl">
            From <span className="italic text-[#0f766e]">EU-GMP production floors</span> to
            executive student leadership.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4a5a68] sm:text-base">
            Combining regulated industrial pharmacy exposure with multi-year executive
            stewardship across research and leadership organizations at BRAC University.
          </p>
        </div>

        {/* Flagship EU-GMP Feature Card (Nevian Lifescience PLC) */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-12"
        >
          <TiltCard className="group relative overflow-hidden rounded-[32px] bg-[#0A1926] text-[#faf8f2] shadow-[0_32px_70px_-28px_rgba(10,25,38,0.45)]">
            <div className="grid lg:grid-cols-12">
              {/* Architectural lab visual */}
              <div className="relative min-h-[260px] overflow-hidden lg:col-span-5">
                <img
                  src={PROFILE.labGmpArtwork}
                  alt="Modern EU-GMP pharmaceutical laboratory aesthetic"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1926] via-[#0A1926]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#0A1926]/30 lg:to-[#0A1926]" />
                <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                  <span className="font-mono-spec rounded-full border border-[#5eead4]/45 bg-[#061019]/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#5eead4] backdrop-blur-md">
                    EU-GMP Certified
                  </span>
                  <span className="font-mono-spec rounded-full border border-[#c29b57]/55 bg-[#061019]/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-[#e2c588] backdrop-blur-md">
                    ANVISA
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-spec inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#5eead4]">
                      <Building2 className="h-3.5 w-3.5" />
                      {nevian.kind}
                    </span>
                    <span className="font-mono-spec inline-flex items-center gap-1.5 text-xs text-[#e2c588]">
                      <Calendar className="h-3.5 w-3.5" />
                      {nevian.period}
                    </span>
                  </div>

                  <h3 className="font-serif-display mt-4 text-3xl font-light text-[#faf8f2] sm:text-4xl">
                    {nevian.title} — <span className="italic text-[#e2c588]">{nevian.organization}</span>
                  </h3>
                  <p className="mt-1.5 font-mono-spec text-xs text-[#5eead4]/85">
                    {nevian.legacy}
                  </p>
                  <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#faf8f2]/78 sm:text-[0.98rem]">
                    {nevian.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#faf8f2]/65">
                      <MapPin className="h-3.5 w-3.5 text-[#c29b57]" />
                      {nevian.location}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {nevian.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#5eead4]/25 bg-[#14b8a6]/12 px-3 py-1 text-[11px] font-medium text-[#b9fff4]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Secondary Leadership Grid: BULDF & BUReD */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[buldf, bured].map((role, idx) => {
            const Icon = idx === 0 ? Users : Compass
            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
              >
                <TiltCard className="glass-ivory flex h-full flex-col justify-between rounded-[28px] p-7 sm:p-8 hover:border-[#0f766e]/35">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0a1926] text-[#e2c588] shadow-md">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono-spec rounded-full border border-[#c29b57]/45 bg-[#c29b57]/12 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#7f6028]">
                        {role.period}
                      </span>
                    </div>

                    <p className="font-mono-spec mt-6 text-[10px] uppercase tracking-[0.2em] text-[#0f766e]">
                      {role.kind}
                    </p>
                    <h3 className="font-serif-display mt-1.5 text-2xl font-medium text-[#0a1926] sm:text-3xl">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#0f766e]">
                      {role.organization}
                    </p>
                    <p className="mt-1 text-xs text-[#4a5a68]">{role.legacy}</p>

                    <p className="mt-4 text-sm leading-relaxed text-[#2e3d4b]">
                      {role.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[#0a1926]/8 pt-5">
                    {role.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#0a1926]/10 bg-[#faf8f2] px-3 py-1 text-[11px] font-medium text-[#0a1926]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
