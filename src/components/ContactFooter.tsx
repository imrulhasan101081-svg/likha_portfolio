import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react'
import { PROFILE } from '../data/profile'

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#0A1926] pt-24 pb-12 text-[#faf8f2] sm:pt-32"
    >
      {/* Atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.22)_0%,transparent_70%)] blur-3xl"
      />
      <div aria-hidden="true" className="grain-overlay absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="glass-dark relative overflow-hidden rounded-[36px] px-7 py-14 text-center sm:px-14 sm:py-20"
        >
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-[#c29b57]/70 bg-[#FAF8F2] p-1.5 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.6)]">
            <picture>
              <source srcSet={PROFILE.logo} type="image/webp" />
              <img
                src={PROFILE.logoPng}
                alt="Farjana Fardous Likha Pharmacy Crest"
                className="h-full w-full object-contain"
              />
            </picture>
          </div>

          <span className="font-mono-spec inline-flex items-center gap-2 rounded-full border border-[#5eead4]/35 bg-[#0f766e]/16 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#5eead4]">
            Open to Pharmacy · R&amp;D · QA/QC Opportunities
          </span>

          <h2 className="font-serif-display mx-auto mt-6 max-w-3xl text-3xl font-light leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-6xl">
            Let’s collaborate on{' '}
            <span className="italic text-[#e2c588]">evidence-based healthcare.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#faf8f2]/72 sm:text-base">
            Available for pharmaceutical research collaborations, graduate roles in QA/QC,
            pharmacovigilance, clinical or industrial pharmacy, and postgraduate scholarship
            inquiries.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0f766e] to-[#14b8a6] px-6 py-3.5 text-sm font-semibold text-[#061019] shadow-[0_14px_38px_-12px_rgba(20,184,166,0.75)] transition-transform hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              <span>Email Farjana</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/6 px-6 py-3.5 text-sm font-medium text-[#faf8f2] transition-all hover:border-[#5eead4]/55 hover:text-[#5eead4]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#5eead4]" />
                  <span>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Email Address</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.cvUrl}
              download={PROFILE.cvDownloadName}
              className="inline-flex items-center gap-2 rounded-full border border-[#c29b57]/60 bg-[#c29b57]/14 px-6 py-3.5 text-sm font-semibold text-[#f5e3be] transition-all hover:border-[#e2c588] hover:bg-[#c29b57]/24"
            >
              <Download className="h-4 w-4" />
              <span>Download ATS CV</span>
            </a>
          </div>

          {/* Social Links Row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#061019]/55 px-4 py-2 text-xs font-medium text-[#faf8f2]/85 transition-colors hover:border-[#5eead4]/50 hover:text-[#5eead4]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>

            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#061019]/55 px-4 py-2 text-xs font-medium text-[#faf8f2]/85 transition-colors hover:border-[#e2c588]/60 hover:text-[#e2c588]"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>{PROFILE.instagramDisplay}</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>

            <a
              href={PROFILE.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-[#061019]/55 px-4 py-2 text-xs font-medium text-[#faf8f2]/85 transition-colors hover:border-[#5eead4]/50 hover:text-[#5eead4]"
            >
              <span className="font-serif-display text-sm font-semibold leading-none">f</span>
              <span>Facebook</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/8 px-4 py-2 text-xs text-[#faf8f2]/55">
              <MapPin className="h-3.5 w-3.5 text-[#c29b57]" />
              {PROFILE.location}
            </span>
          </div>
        </motion.div>

        <div className="brass-rule mt-12 opacity-60" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-[#faf8f2]/50 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · B.Pharm (Hons), BRAC University.
          </p>
          <p className="font-mono-spec text-[10px] uppercase tracking-[0.16em]">
            Botanical Apothecary × Precision Clinical Lab
          </p>
        </div>
      </div>
    </footer>
  )
}
