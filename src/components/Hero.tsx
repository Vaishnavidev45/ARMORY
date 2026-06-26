'use client'
import { useEffect, useRef } from 'react'
import { IconArrowRight, IconZap } from './icons'

const CAPABILITIES = [
  'MULTI-MODEL ROUTING',
  'DISTRIBUTED EXECUTION',
  'REAL-TIME OBSERVABILITY',
  'VECTOR RETRIEVAL',
  'AUDIT & COMPLIANCE',
]

const LOGOS = ['Vercel', 'Linear', 'Notion', 'Figma', 'Stripe', 'Supabase']

// Shard field background
function ShardField() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-30"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="hg1" cx="30%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#114C5A" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#172B36" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="hg2" cx="80%" cy="30%" r="50%">
          <stop offset="0%" stopColor="#FFC801" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFC801" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#hg1)" />
      <rect width="1440" height="900" fill="url(#hg2)" />
      {[
        'M720,0 L900,200 L800,350 L600,300 Z',
        'M1000,100 L1200,0 L1440,180 L1300,350 L1100,280 Z',
        'M200,400 L400,300 L500,500 L300,600 Z',
        'M1100,500 L1300,400 L1440,600 L1200,700 Z',
        'M0,600 L200,500 L350,700 L100,800 Z',
        'M600,600 L850,550 L900,750 L700,800 Z',
      ].map((d, i) => (
        <path key={i} d={d}
          fill={i % 2 === 0 ? '#114C5A' : '#FFC801'}
          fillOpacity={0.04 + (i % 3) * 0.02}
          stroke={i % 2 === 0 ? '#114C5A' : '#FFC801'}
          strokeOpacity={0.1} strokeWidth="1"
        />
      ))}
      {Array.from({ length: 20 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 48} x2="1440" y2={i * 48}
          stroke="#F1F6F4" strokeOpacity="0.02" strokeWidth="1" />
      ))}
      {Array.from({ length: 30 }, (_, i) => (
        <line key={`v${i}`} x1={i * 48} y1="0" x2={i * 48} y2="900"
          stroke="#F1F6F4" strokeOpacity="0.02" strokeWidth="1" />
      ))}
    </svg>
  )
}

// Split text into animated letter spans
function AnimatedText({
  text,
  className = '',
  startDelay = 0,
  letterDelay = 40,
  isAccent = false,
}: {
  text: string
  className?: string
  startDelay?: number
  letterDelay?: number
  isAccent?: boolean
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          data-letter
          aria-hidden="true"
          style={{
            display: 'inline-block',
            opacity: 0,
            transform: 'translateY(12px)',
            // whitespace preserved
            whiteSpace: char === ' ' ? 'pre' : 'normal',
            color: isAccent && char !== ' ' ? '#FFC801' : undefined,
          }}
          data-delay={startDelay + i * letterDelay}
        >
          {char}
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return

    // 1. Animate every [data-letter] span — letter by letter
    const letters = el.querySelectorAll<HTMLElement>('[data-letter]')
    letters.forEach((span) => {
      const delay = parseInt(span.dataset.delay ?? '0', 10)
      span.animate(
        [
          { opacity: 0, transform: 'translateY(12px)' },
          { opacity: 1, transform: 'translateY(0px)' },
        ],
        {
          duration: 300,
          delay,
          easing: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
          fill: 'forwards',
        }
      )
    })

    // 2. Animate block elements (badge, subtext, buttons, right col) after headline
    const blocks = el.querySelectorAll<HTMLElement>('[data-block]')
    blocks.forEach((block) => {
      const delay = parseInt(block.dataset.delay ?? '0', 10)
      block.style.opacity = '0'
      block.animate(
        [
          { opacity: 0, transform: 'translateY(18px)' },
          { opacity: 1, transform: 'translateY(0px)' },
        ],
        {
          duration: 500,
          delay,
          easing: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
          fill: 'forwards',
        }
      )
    })

    // 3. Animate capability lines sliding in from left, staggered
    const caps = el.querySelectorAll<HTMLElement>('[data-cap]')
    caps.forEach((cap) => {
      const delay = parseInt(cap.dataset.delay ?? '0', 10)
      cap.style.opacity = '0'
      cap.animate(
        [
          { opacity: 0, transform: 'translateX(-20px)' },
          { opacity: 1, transform: 'translateX(0px)' },
        ],
        {
          duration: 400,
          delay,
          easing: 'cubic-bezier(0.0, 0.0, 0.2, 1)',
          fill: 'forwards',
        }
      )
    })
  }, [])

  // Timing constants
  // Badge: 0ms
  // Headline line 1: 200ms → each letter 40ms apart, "The command" = 11 chars → ends ~640ms
  // Headline line 2: starts after line 1, ~700ms
  // Headline line 3: starts after line 2, ~1100ms
  // Subtext: 1400ms
  // Buttons: 1600ms
  // Right col caps: 1200ms (staggered)
  // Right col logos: 1700ms
  // Right col metrics: 1900ms

  const LINE1 = 'The command'   // 11 chars × 40ms = 440ms → ends 200+440 = 640ms
  const LINE2 = 'center for'    // accent word is separate
  const LINE2_ACCENT = 'center'
  const LINE2_REST = ' for'
  const LINE3 = 'production AI.'

  const BADGE_DELAY = 0
  const L1_START = 180
  const L2_START = L1_START + LINE1.length * 40 + 80
  const L3_START = L2_START + LINE2.length * 40 + 80
  const SUBTEXT_DELAY = L3_START + LINE3.length * 40 + 120
  const BUTTONS_DELAY = SUBTEXT_DELAY + 220
  const CAPS_START = L2_START        // start staggering caps alongside headline
  const LOGOS_DELAY = BUTTONS_DELAY + 100
  const METRICS_DELAY = LOGOS_DELAY + 150

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-end pb-20 pt-32 overflow-hidden"
      aria-label="Hero"
    >
      <ShardField />

      {/* Pulsing orb */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 pointer-events-none">
        <div className="absolute inset-0 rounded-full bg-nocturnal/20 animate-[pulse-ring_3s_ease-out_infinite]" />
        <div className="absolute inset-8 rounded-full bg-nocturnal/10" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">

          {/* ── LEFT col ── */}
          <div className="flex flex-col gap-6">

            {/* Badge */}
            <div
              data-block
              data-delay={BADGE_DELAY}
              className="inline-flex items-center gap-2 border border-forsythia/30 px-3 py-1 w-fit"
            >
              <span className="w-1.5 h-1.5 bg-forsythia rounded-full animate-pulse" />
              <span className="font-mono text-xs text-forsythia uppercase tracking-widest">
                Now in public beta
              </span>
            </div>

            {/* Headline — letter-by-letter */}
            <h1 className="font-mono font-bold text-5xl sm:text-6xl lg:text-7xl leading-none tracking-tight text-arctic-powder">
              {/* Line 1 */}
              <span className="block">
                <AnimatedText text={LINE1} startDelay={L1_START} letterDelay={40} />
              </span>
              {/* Line 2 — "center" in forsythia, rest normal */}
              <span className="block">
                <AnimatedText
                  text={LINE2_ACCENT}
                  startDelay={L2_START}
                  letterDelay={40}
                  isAccent
                />
                <AnimatedText
                  text={LINE2_REST}
                  startDelay={L2_START + LINE2_ACCENT.length * 40}
                  letterDelay={40}
                />
              </span>
              {/* Line 3 */}
              <span className="block">
                <AnimatedText text={LINE3} startDelay={L3_START} letterDelay={40} />
              </span>
            </h1>

            {/* Subtext */}
            <p
              data-block
              data-delay={SUBTEXT_DELAY}
              className="font-sans text-lg text-arctic-powder/60 max-w-md leading-relaxed"
            >
              Build, deploy, and monitor AI workflows at any scale.
              Sub-100ms execution. Zero config observability.
            </p>

            {/* Buttons */}
            <div
              data-block
              data-delay={BUTTONS_DELAY}
              className="flex flex-col sm:flex-row gap-3 pt-2"
            >
              <a
                href="#pricing"
                className="group inline-flex items-center gap-2 bg-forsythia text-oceanic-noir font-mono font-semibold
                           px-6 py-3 hover:bg-forsythia/90 transition-colors duration-[175ms]"
              >
                Start building
                <IconArrowRight size={16} className="transition-transform duration-[175ms] group-hover:translate-x-1" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 border border-arctic-powder/20 text-arctic-powder font-mono
                           px-6 py-3 hover:border-arctic-powder/50 transition-colors duration-[175ms]"
              >
                <IconZap size={16} className="text-forsythia" />
                See demo
              </a>
            </div>
          </div>

          {/* ── RIGHT col ── */}
          <div className="flex flex-col gap-8 lg:pb-4">

            {/* Capabilities — each line slides in */}
            <div>
              <p
                data-cap
                data-delay={CAPS_START - 60}
                className="font-mono text-xs text-arctic-powder/30 uppercase tracking-widest mb-2"
              >
                Core capabilities
              </p>
              {CAPABILITIES.map((cap, i) => (
                <div
                  key={cap}
                  data-cap
                  data-delay={CAPS_START + i * 100}
                  className="flex items-center gap-3 group cursor-default py-0.5"
                >
                  <span className="w-4 h-px bg-forsythia/40 group-hover:w-8 group-hover:bg-forsythia transition-all duration-[175ms]" />
                  <span className="font-mono text-xs text-arctic-powder/50 group-hover:text-arctic-powder/90 transition-colors duration-[175ms] tracking-wider">
                    {cap}
                  </span>
                </div>
              ))}
            </div>

            {/* Logos grid */}
            <div data-block data-delay={LOGOS_DELAY}>
              <p className="font-mono text-xs text-arctic-powder/30 uppercase tracking-widest mb-3">
                Trusted by pioneers
              </p>
              <div className="grid grid-cols-3 gap-px border border-arctic-powder/8">
                {LOGOS.map(logo => (
                  <div
                    key={logo}
                    className="px-3 py-2 border border-arctic-powder/4 flex items-center justify-center
                               hover:bg-arctic-powder/4 transition-colors duration-[175ms]"
                  >
                    <span className="font-mono text-xs text-arctic-powder/40 hover:text-arctic-powder/70 transition-colors duration-[175ms]">
                      {logo}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Live metrics */}
            <div data-block data-delay={METRICS_DELAY} className="flex gap-6 border-t border-arctic-powder/8 pt-6">
              {[
                { v: '99.98%', l: 'uptime' },
                { v: '<100ms', l: 'cold start' },
                { v: '500k+',  l: 'daily runs' },
              ].map(({ v, l }) => (
                <div key={l} className="flex flex-col gap-0.5">
                  <span className="font-mono font-bold text-xl text-forsythia">{v}</span>
                  <span className="font-mono text-xs text-arctic-powder/40">{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
