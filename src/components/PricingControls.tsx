'use client'
import { useState } from 'react'
import type { BillingCycle, Currency } from '../data/pricing'

const CURRENCIES: Currency[] = ['USD', 'INR', 'EUR']
const CURRENCY_LABELS: Record<Currency, string> = { USD: 'USD $', INR: 'INR ₹', EUR: 'EUR €' }

function dispatch(billing: BillingCycle, currency: Currency) {
  if (typeof window !== 'undefined') {
    window.__pricingState = { billing, currency }
    window.dispatchEvent(new CustomEvent('pricing-change'))
  }
}

export default function PricingControls() {
  const [billing, setBilling] = useState<BillingCycle>('monthly')
  const [currency, setCurrency] = useState<Currency>('USD')

  function handleBilling(b: BillingCycle) {
    setBilling(b)
    dispatch(b, currency)
  }

  function handleCurrency(c: Currency) {
    setCurrency(c)
    dispatch(billing, c)
  }

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
      {/* Billing toggle */}
      <div className="flex border border-arctic-powder/12" role="group" aria-label="Billing cycle">
        {(['monthly', 'annual'] as BillingCycle[]).map(b => (
          <button
            key={b}
            onClick={() => handleBilling(b)}
            aria-pressed={billing === b}
            className={`font-mono text-xs px-4 py-2 capitalize transition-colors duration-[175ms] ${
              billing === b
                ? 'bg-forsythia text-oceanic-noir font-semibold'
                : 'bg-transparent text-arctic-powder/50 hover:text-arctic-powder'
            }`}
          >
            {b}
            {b === 'annual' && (
              <span className={`ml-1.5 font-semibold ${billing === b ? 'text-oceanic-noir/70' : 'text-deep-saffron'}`}>
                −20%
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Currency selector */}
      <div className="flex border border-arctic-powder/12" role="group" aria-label="Currency">
        {CURRENCIES.map(c => (
          <button
            key={c}
            onClick={() => handleCurrency(c)}
            aria-pressed={currency === c}
            className={`font-mono text-xs px-3 py-2 transition-colors duration-[175ms] ${
              currency === c
                ? 'bg-arctic-powder/10 text-arctic-powder font-semibold'
                : 'bg-transparent text-arctic-powder/40 hover:text-arctic-powder'
            }`}
          >
            {CURRENCY_LABELS[c]}
          </button>
        ))}
      </div>
    </div>
  )
}
