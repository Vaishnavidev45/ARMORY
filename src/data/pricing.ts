export type BillingCycle = 'monthly' | 'annual'
export type Currency = 'USD' | 'INR' | 'EUR'
export type TierKey = 'starter' | 'pro' | 'enterprise'

// Regional tariff multipliers
export const CURRENCY_CONFIG: Record<Currency, { symbol: string; multiplier: number; locale: string }> = {
  USD: { symbol: '$',  multiplier: 1.00,   locale: 'en-US' },
  INR: { symbol: '₹',  multiplier: 83.50,  locale: 'en-IN' },
  EUR: { symbol: '€',  multiplier: 0.92,   locale: 'de-DE' },
}

// Annual discount
export const ANNUAL_MULTIPLIER = 0.80

// Base monthly prices in USD
export const BASE_PRICES: Record<TierKey, number> = {
  starter:    29,
  pro:        79,
  enterprise: 199,
}

export interface Tier {
  key: TierKey
  name: string
  tagline: string
  featured: boolean
  features: string[]
  cta: string
}

export const TIERS: Tier[] = [
  {
    key: 'starter',
    name: 'Starter',
    tagline: 'For solo builders',
    featured: false,
    cta: 'Start free',
    features: [
      '3 active workflows',
      '10k executions / mo',
      'Community support',
      'Basic analytics',
      'REST API access',
    ],
  },
  {
    key: 'pro',
    name: 'Pro',
    tagline: 'For growing teams',
    featured: true,
    cta: 'Start trial',
    features: [
      'Unlimited workflows',
      '500k executions / mo',
      'Priority support',
      'Advanced analytics',
      'Webhook triggers',
      'Team collaboration',
      'Custom integrations',
    ],
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    tagline: 'For scale',
    featured: false,
    cta: 'Contact sales',
    features: [
      'Unlimited everything',
      'SLA guarantees',
      'Dedicated engineer',
      'SSO / SAML',
      'Audit logs',
      'On-premise option',
      'Custom contracts',
    ],
  },
]

// Compute price given all dimensions
export function computePrice(
  tier: TierKey,
  billing: BillingCycle,
  currency: Currency
): { monthly: number; total: number; symbol: string } {
  const base = BASE_PRICES[tier]
  const { multiplier, symbol } = CURRENCY_CONFIG[currency]
  const billingFactor = billing === 'annual' ? ANNUAL_MULTIPLIER : 1
  const monthly = Math.round(base * billingFactor * multiplier)
  const total = Math.round(monthly * (billing === 'annual' ? 12 : 1))
  return { monthly, total, symbol }
}
