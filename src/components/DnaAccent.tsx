import React from 'react'

export const DnaAccent: React.FC<{ className?: string; tone?: 'light' | 'dark' }> = ({
  className = '',
  tone = 'dark',
}) => {
  const strokeMain = tone === 'light' ? 'rgba(15, 118, 110, 0.25)' : 'rgba(94, 234, 212, 0.28)'
  const strokeGold = tone === 'light' ? 'rgba(194, 155, 87, 0.35)' : 'rgba(226, 197, 136, 0.35)'

  return (
    <svg
      viewBox="0 0 120 360"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {Array.from({ length: 14 }).map((_, i) => {
        const y = 20 + i * 24
        const phase = (i / 13) * Math.PI * 2.5
        const x1 = 60 + Math.sin(phase) * 34
        const x2 = 60 - Math.sin(phase) * 34
        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y}
              x2={x2}
              y2={y}
              stroke={i % 2 === 0 ? strokeMain : strokeGold}
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <circle cx={x1} cy={y} r="3.4" fill={strokeMain} />
            <circle cx={x2} cy={y} r="2.8" fill={strokeGold} />
          </g>
        )
      })}
      <path
        d="M60 12 C110 60, 10 120, 60 180 C110 240, 10 300, 60 348"
        stroke={strokeMain}
        strokeWidth="1.5"
      />
      <path
        d="M60 12 C10 60, 110 120, 60 180 C10 240, 110 300, 60 348"
        stroke={strokeGold}
        strokeWidth="1.5"
      />
    </svg>
  )
}
