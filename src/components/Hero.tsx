import React, { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, FlaskConical, MapPin, ShieldCheck } from 'lucide-react'
import { PROFILE } from '../data/profile'

const HeroScene3D = lazy(() =>
  import('./HeroScene3D').then((m) => ({ default: m.HeroScene3D })),
)

export const Hero: React.FC = () => {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#0A1926] pt-28 pb-16 sm:pt-32 lg:pt-24 lg:pb-10"
    >
      {/* Atmospheric layered radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[680px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.22)_0%,rgba(15,118,110,0.08)_45%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-[-12%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(194,155,87,0.16)_0%,rgba(10,25,38,0)_68%)] blur-2xl"
      />
      <div aria-hidden="true" className="grain-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#5eead4]/25 bg-[#0f766e]/16 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#5eead4]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5eead4]" />
            </span>
            <span className="font-mono-spec text-[11px] uppercase tracking-[0.16em] text-[#b9fff4]">
              {PROFILE.roleBadge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif-display text-4xl font-light leading-[1.05] tracking-[-0.025em] text-[#faf8f2] sm:text-6xl xl:text-[4.35rem]"
          >
            {PROFILE.headlineTop}
            <br />
            <span className="italic text-[#e2c588]">{PROFILE.headlineBottom}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#faf8f2]/76 sm:text-[1.05rem]"
          >
            I’m <strong className="font-semibold text-[#faf8f2]">{PROFILE.name}</strong> —{' '}
            researching the acute and sub-acute safety of local medicinal plants under{' '}
            <span className="font-mono-spec text-[0.9em] text-[#5eead4]">OECD 407</span>, backed
            by PCR &amp; molecular diagnostics training and{' '}
            <span className="font-mono-spec text-[0.9em] text-[#e2c588]">EU-GMP</span> exposure at
            Nevian Lifescience PLC.
          </motion.p>

          {/* CTA Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#sectors"
              onClick={(e) => {
                e.preventDefault()
                const el = document.querySelector('#sectors')
                if (el) {
                  window.scrollTo({
                    top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 82),
                    behavior: 'smooth',
                  })
                }
              }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#c29b57] to-[#e2c588] px-6 py-3.5 text-sm font-semibold text-[#061019] shadow-[0_14px_38px_-12px_rgba(194,155,87,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_46px_-10px_rgba(226,197,136,0.75)]"
            >
              <FlaskConical className="h-4 w-4" />
              <span>Pharma Sector Fit</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#research"
              onClick={(e) => {
                e.preventDefault()
                const el = document.querySelector('#research')
                if (el) {
                  window.scrollTo({
                    top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 82),
                    behavior: 'smooth',
                  })
                }
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#5eead4]/40 bg-[#14b8a6]/10 px-5 py-3.5 text-sm font-semibold text-[#b9fff4] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#5eead4] hover:bg-[#14b8a6]/20"
            >
              <span>Thesis Research</span>
            </a>

            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvDownloadName}
              className="inline-flex items-center gap-2 rounded-full border border-[#c29b57]/55 bg-white/4 px-5 py-3.5 text-sm font-semibold text-[#f5e3be] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#e2c588] hover:bg-[#c29b57]/16"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>
          </motion.div>

          {/* Compact credibility pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.42 }}
            className="mt-9 flex flex-wrap items-center gap-5 border-t border-white/10 pt-5 text-xs text-[#faf8f2]/65"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#c29b57]" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#5eead4]" />
              EU-GMP In-plant Trained · Sept 2026
            </span>
          </motion.div>
        </div>

        {/* Right 3D Stage + Floating Frosted Portrait Frame */}
        <div className="relative flex min-h-[420px] items-center justify-center sm:min-h-[500px] lg:col-span-6 lg:min-h-[600px]">
          {/* Live Interactive Three.js Sculpture */}
          <div className="absolute inset-0">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-48 w-48 animate-pulse rounded-full bg-[#14b8a6]/15 blur-2xl" />
                </div>
              }
            >
              <HeroScene3D />
            </Suspense>
          </div>

          {/* Arched Frosted Glass Portrait Card overlaying the lower-right orbit */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dark relative z-10 mt-auto self-end rounded-t-[999px] rounded-b-[28px] p-2.5 sm:mr-2 lg:mr-0 lg:mb-4 xl:self-end"
          >
            <div className="relative w-[220px] overflow-hidden rounded-t-[999px] rounded-b-[20px] border border-[#c29b57]/45 sm:w-[255px]">
              <picture>
                <source srcSet={PROFILE.portrait} type="image/webp" />
                <img
                  src={PROFILE.portraitFallback}
                  alt="Portrait of Farjana Fardous Likha"
                  className="aspect-[4/4.35] w-full object-cover object-top"
                  loading="eager"
                />
              </picture>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#061019]/90 via-[#061019]/35 to-transparent"
              />
              <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[10px]">
                <span className="font-mono-spec uppercase tracking-[0.16em] text-[#5eead4]">
                  BRACU · PhR
                </span>
                <span className="rounded-full border border-[#c29b57]/55 bg-[#0a1926]/80 px-2 py-0.5 font-mono-spec text-[#e2c588]">
                  ’22–’26
                </span>
              </div>
            </div>
          </motion.div>

          {/* Floating scientific callout badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.55 }}
            className="glass-dark animate-float-slow absolute top-10 left-0 z-10 hidden max-w-[195px] rounded-2xl p-3.5 sm:block"
          >
            <span className="font-mono-spec text-[10px] uppercase tracking-[0.18em] text-[#c29b57]">
              Active Thesis Model
            </span>
            <p className="mt-1 font-serif-display text-sm italic text-[#faf8f2]">
              Senna siamea
            </p>
            <p className="mt-0.5 font-mono-spec text-[10px] text-[#5eead4]">
              312.5 – 1250 mg/kg/day
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
