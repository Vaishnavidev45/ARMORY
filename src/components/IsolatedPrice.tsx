'use client'
import { useEffect, useRef } from 'react'
import { computePrice } from '../data/pricing'
import type { TierKey } from '../data/pricing'

interface IsolatedPriceProps {
  tier: TierKey
  featured: boolean
}

declare global {
  interface Window {
    __pricingState?: { billing: 'monthly' | 'annual'; currency: 'USD' | 'INR' | 'EUR' }
  }
}

export default function IsolatedPrice({ tier, featured }: IsolatedPriceProps) {
  const symbolRef  = useRef<HTMLSpanElement>(null)
  const amountRef  = useRef<HTMLSpanElement>(null)
  const sublabelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    function update() {
      const { billing, currency } = window.__pricingState ?? { billing: 'monthly', currency: 'USD' }
      const { monthly, total, symbol } = computePrice(tier, billing, currency)
      if (symbolRef.current)   symbolRef.current.textContent  = symbol
      if (amountRef.current)   amountRef.current.textContent  = String(monthly)
      if (sublabelRef.current) sublabelRef.current.textContent =
        billing === 'annual'
          ? `${symbol}${total} billed yearly`
          : 'billed monthly'
    }
    update()
    window.addEventListener('pricing-change', update)
    return () => window.removeEventListener('pricing-change', update)
  }, [tier])

  const { monthly, symbol } = computePrice(tier, 'monthly', 'USD')

  // All cards sit on dark backgrounds now — arctic-powder text throughout
  // Featured card gets forsythia accent on the amount
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline gap-0.5">
        <span
          ref={symbolRef}
          className={`font-mono text-xl font-semibold ${featured ? 'text-forsythia' : 'text-arctic-powder/60'}`}
        >
          {symbol}
        </span>
        <span
          ref={amountRef}
          className={`font-mono text-5xl font-bold ${featured ? 'text-forsythia' : 'text-arctic-powder'}`}
        >
          {monthly}
        </span>
        <span className="font-mono text-sm text-arctic-powder/30 ml-1">/mo</span>
      </div>
      <span ref={sublabelRef} className="font-mono text-xs text-arctic-powder/30">
        billed monthly
      </span>
    </div>
  )
}
