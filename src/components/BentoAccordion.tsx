'use client'
import { useState } from 'react'
import { BENTO_FEATURES } from '../data/bento'
import { getIcon, GaugeWidget, SparklineWidget, CounterWidget, HeatmapWidget } from './icons'
import { IconChevronDown, IconChevronUp } from './icons'
import Reveal from './Reveal'

const ACCENT_COLORS: Record<string, string> = {
  forsythia: '#FFC801',
  saffron: '#FF9932',
  nocturnal: '#114C5A',
  mint: '#D9E8E2',
}

function FeatureWidget({ widget, metric, metricLabel, accent }: {
  widget?: string; metric?: string; metricLabel?: string; accent: string
}) {
  const color = ACCENT_COLORS[accent]
  if (!widget) return null
  if (widget === 'gauge' && metric)
    return <GaugeWidget value={parseFloat(metric)} label={metricLabel ?? ''} color={color} />
  if (widget === 'sparkline')
    return <SparklineWidget label={metricLabel} color={color} />
  if (widget === 'counter' && metric)
    return <CounterWidget value={metric} label={metricLabel ?? ''} color={color} />
  if (widget === 'heatmap')
    return <HeatmapWidget color={color} />
  return null
}

export default function BentoAccordion() {
  // Single shared activeIndex — works across both bento (desktop) and accordion (mobile)
  // No index needs to be "transferred" because both layouts read from the same state
  const [activeIndex, setActiveIndex] = useState<number>(0)

  const toggle = (i: number) => setActiveIndex(prev => (prev === i ? -1 : i))

  return (
    <section id="features" className="py-24 border-t border-arctic-powder/8">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-12">
          <p className="font-mono text-xs text-arctic-powder/30 uppercase tracking-widest mb-2">
            // Platform features
          </p>
          <h2 className="font-mono font-bold text-4xl md:text-5xl text-arctic-powder leading-tight">
            Everything your<br />
            <span className="text-forsythia">AI stack</span> needs.
          </h2>
        </Reveal>

        {/* ── Desktop: Bento Grid ─────────────────────────────────────────── */}
        <div
          className="hidden md:grid grid-cols-3 border border-arctic-powder/8"
          role="list"
          aria-label="Feature grid"
        >
          {BENTO_FEATURES.map((feat, i) => {
            const isActive = activeIndex === i
            const accentColor = ACCENT_COLORS[feat.accent]
            return (
              <Reveal
                key={feat.id}
                delay={i * 60}
                className={`relative p-6 border-r border-b border-arctic-powder/8 cursor-pointer
                            transition-colors duration-[350ms]
                            [&:nth-child(3n)]:border-r-0
                            ${isActive ? 'bg-arctic-powder/4' : 'hover:bg-arctic-powder/2'}`}
                // remove rounded, use sharp corners
              >
                <div
                  role="listitem"
                  onClick={() => toggle(i)}
                  aria-selected={isActive}
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && toggle(i)}
                  className="flex flex-col gap-4 h-full outline-none"
                >
                  {/* Active indicator strip */}
                  <div
                    className="absolute top-0 left-0 w-full h-0.5 transition-transform duration-[350ms] origin-left"
                    style={{
                      background: accentColor,
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />

                  {/* Vertical label */}
                  <div className="flex items-start justify-between">
                    <div
                      className="text-xs font-mono opacity-30"
                      style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', letterSpacing: '0.1em' }}
                    >
                      {`0${i + 1}`}
                    </div>
                    <div
                      className="flex items-center justify-center w-10 h-10 border"
                      style={{ borderColor: isActive ? accentColor : 'rgba(241,246,244,0.12)' }}
                    >
                      <span style={{ color: isActive ? accentColor : 'rgba(241,246,244,0.5)' }}>
                        {getIcon(feat.icon, 18)}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col gap-2">
                    <h3 className="font-mono font-semibold text-base text-arctic-powder">{feat.title}</h3>
                    <p className={`font-sans text-sm text-arctic-powder/50 leading-relaxed
                                   transition-all duration-[350ms] ${isActive ? 'text-arctic-powder/70' : ''}`}>
                      {feat.description}
                    </p>
                  </div>

                  {/* Widget (if any) */}
                  {isActive && feat.widget && (
                    <div className="pt-2 border-t border-arctic-powder/8 animate-fade-in">
                      <FeatureWidget
                        widget={feat.widget}
                        metric={feat.metric}
                        metricLabel={feat.metricLabel}
                        accent={feat.accent}
                      />
                    </div>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* ── Mobile: Accordion ───────────────────────────────────────────── */}
        <div className="md:hidden flex flex-col border border-arctic-powder/8" role="list" aria-label="Feature list">
          {BENTO_FEATURES.map((feat, i) => {
            const isActive = activeIndex === i
            const accentColor = ACCENT_COLORS[feat.accent]
            return (
              <div
                key={feat.id}
                className="border-b border-arctic-powder/8 last:border-b-0"
                role="listitem"
              >
                <button
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => toggle(i)}
                  aria-expanded={isActive}
                >
                  <div className="flex items-center gap-3">
                    <span style={{ color: isActive ? accentColor : 'rgba(241,246,244,0.5)' }}>
                      {getIcon(feat.icon, 18)}
                    </span>
                    <span className="font-mono text-sm font-semibold text-arctic-powder">{feat.title}</span>
                  </div>
                  {isActive
                    ? <IconChevronUp size={16} className="text-arctic-powder/40 flex-shrink-0" />
                    : <IconChevronDown size={16} className="text-arctic-powder/40 flex-shrink-0" />}
                </button>

                <div
                  className="overflow-hidden transition-all duration-[350ms] ease-in-out"
                  style={{ maxHeight: isActive ? '300px' : '0' }}
                >
                  <div className="px-5 pb-5 flex flex-col gap-3">
                    <p className="font-sans text-sm text-arctic-powder/60 leading-relaxed">{feat.description}</p>
                    {feat.widget && (
                      <div className="pt-3 border-t border-arctic-powder/8">
                        <FeatureWidget
                          widget={feat.widget}
                          metric={feat.metric}
                          metricLabel={feat.metricLabel}
                          accent={feat.accent}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
