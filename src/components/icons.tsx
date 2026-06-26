'use client'
import React, { useEffect, useRef } from 'react'

interface IconProps {
  className?: string
  size?: number
}

const base = (size = 24, children: React.ReactNode, className = '') => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
)

export const IconCpu = ({ size, className }: IconProps) =>
  base(size, <>
    <rect x="5" y="5" width="14" height="14" rx="1" />
    <rect x="9" y="9" width="6" height="6" />
    <line x1="9" y1="1" x2="9" y2="5" /><line x1="15" y1="1" x2="15" y2="5" />
    <line x1="9" y1="19" x2="9" y2="23" /><line x1="15" y1="19" x2="15" y2="23" />
    <line x1="1" y1="9" x2="5" y2="9" /><line x1="1" y1="15" x2="5" y2="15" />
    <line x1="19" y1="9" x2="23" y2="9" /><line x1="19" y1="15" x2="23" y2="15" />
  </>, className)

export const IconEye = ({ size, className }: IconProps) =>
  base(size, <>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </>, className)

export const IconRouter = ({ size, className }: IconProps) =>
  base(size, <>
    <rect x="2" y="14" width="20" height="6" rx="1" />
    <line x1="6" y1="14" x2="6" y2="10" />
    <line x1="12" y1="14" x2="12" y2="4" />
    <line x1="18" y1="14" x2="18" y2="10" />
    <circle cx="6" cy="9" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="3" r="1" fill="currentColor" stroke="none" />
    <circle cx="18" cy="9" r="1" fill="currentColor" stroke="none" />
    <circle cx="6" cy="17.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="18" cy="17.5" r="1" fill="currentColor" stroke="none" />
  </>, className)

export const IconDatabase = ({ size, className }: IconProps) =>
  base(size, <>
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
    <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
  </>, className)

export const IconTrigger = ({ size, className }: IconProps) =>
  base(size, <>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </>, className)

export const IconLock = ({ size, className }: IconProps) =>
  base(size, <>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </>, className)

export const IconMenu = ({ size, className }: IconProps) =>
  base(size, <>
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </>, className)

export const IconX = ({ size, className }: IconProps) =>
  base(size, <>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </>, className)

export const IconArrowRight = ({ size, className }: IconProps) =>
  base(size, <>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </>, className)

export const IconCheck = ({ size, className }: IconProps) =>
  base(size, <>
    <polyline points="20 6 9 17 4 12" />
  </>, className)

export const IconChevronDown = ({ size, className }: IconProps) =>
  base(size, <polyline points="6 9 12 15 18 9" />, className)

export const IconChevronUp = ({ size, className }: IconProps) =>
  base(size, <polyline points="18 15 12 9 6 15" />, className)

export const IconZap = ({ size, className }: IconProps) =>
  base(size, <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />, className)

export const IconStar = ({ size, className }: IconProps) =>
  base(size, <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />, className)

// ── Data widgets ────────────────────────────────────────────────────────────

interface GaugeWidgetProps { value: number; label: string; color?: string }
export function GaugeWidget({ value, label, color = '#FFC801' }: GaugeWidgetProps) {
  const pct = Math.min(100, Math.max(0, value))
  const r = 36
  const circ = 2 * Math.PI * r
  const dashLen = (pct / 100) * circ * 0.75
  const dashOff = circ * 0.125
  return (
    <div className="flex flex-col items-center gap-1 select-none">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-[135deg]">
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(241,246,244,0.08)" strokeWidth="8"
            strokeDasharray={`${circ * 0.75} ${circ * 0.25}`} strokeDashoffset={`-${dashOff}`} strokeLinecap="round" />
          <circle cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={`${dashLen} ${circ - dashLen}`} strokeDashoffset={`-${dashOff}`} strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 1s ease-out' }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0">
          <span className="font-mono font-bold text-sm" style={{ color }}>{value}%</span>
        </div>
      </div>
      <span className="text-xs font-mono opacity-60">{label}</span>
    </div>
  )
}

interface SparklineWidgetProps { label?: string; color?: string }
export function SparklineWidget({ label = 'p99 latency', color = '#FF9932' }: SparklineWidgetProps) {
  const vals = [42, 38, 55, 31, 48, 22, 36, 29, 14, 18, 12, 14]
  const max = Math.max(...vals)
  const W = 160, H = 60
  const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * W},${H - (v / max) * H * 0.85}`)
  const path = `M ${pts.join(' L ')}`
  const peakIdx = vals.indexOf(Math.max(...vals))
  const peakX = (peakIdx / (vals.length - 1)) * W
  const peakY = H - (vals[peakIdx] / max) * H * 0.85
  return (
    <div className="flex flex-col gap-1 select-none">
      <div className="flex justify-between items-baseline">
        <span className="font-mono font-bold text-sm" style={{ color }}>14.2ms</span>
        <span className="text-xs font-mono opacity-40">↓ 38%</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 60 }}>
        <defs>
          <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${path} L ${W},${H} L 0,${H} Z`} fill="url(#spark-fill)" />
        <path d={path} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <circle cx={peakX} cy={peakY} r="3" fill={color} />
        <rect x={peakX - 18} y={peakY - 22} width={36} height={16} rx="2" fill={color} fillOpacity="0.9" />
        <text x={peakX} y={peakY - 11} textAnchor="middle" fill="#172B36" fontSize="8" fontFamily="monospace" fontWeight="bold">peak</text>
      </svg>
      <span className="text-xs font-mono opacity-60">{label}</span>
    </div>
  )
}

interface CounterWidgetProps { value: string; label: string; color?: string }
export function CounterWidget({ value, label, color = '#D9E8E2' }: CounterWidgetProps) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.animation = 'none'
    void el.offsetWidth
    el.style.animation = 'count-up 0.6s ease-out forwards'
  }, [value])
  return (
    <div className="flex flex-col gap-1 select-none">
      <span ref={ref} className="font-mono font-bold text-2xl" style={{ color }}>{value}</span>
      <span className="text-xs font-mono opacity-60">{label}</span>
    </div>
  )
}

interface HeatmapWidgetProps { color?: string }
export function HeatmapWidget({ color = '#FFC801' }: HeatmapWidgetProps) {
  const rows = 4, cols = 12
  const data = Array.from({ length: rows * cols }, () => Math.random())
  return (
    <div className="flex flex-col gap-1 select-none">
      <span className="font-mono font-bold text-sm" style={{ color }}>Activity</span>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 2 }}>
        {data.map((v, i) => (
          <div key={i} style={{
            width: 10, height: 10,
            background: color,
            opacity: 0.1 + v * 0.9,
            borderRadius: 1,
          }} />
        ))}
      </div>
      <span className="text-xs font-mono opacity-60">audit events / 24h</span>
    </div>
  )
}

export function getIcon(name: string, size = 20, className = '') {
  switch (name) {
    case 'cpu':      return <IconCpu size={size} className={className} />
    case 'eye':      return <IconEye size={size} className={className} />
    case 'router':   return <IconRouter size={size} className={className} />
    case 'database': return <IconDatabase size={size} className={className} />
    case 'trigger':  return <IconTrigger size={size} className={className} />
    case 'lock':     return <IconLock size={size} className={className} />
    default:         return <IconZap size={size} className={className} />
  }
}
