import { TIERS } from '../data/pricing'
import IsolatedPrice from './IsolatedPrice'
import PricingControls from './PricingControls'
import { IconCheck, IconArrowRight } from './icons'
import Reveal from './Reveal'

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-oceanic-noir border-t border-arctic-powder/8">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-12">
          <p className="font-mono text-xs text-arctic-powder/30 uppercase tracking-widest mb-2">
            // Pricing
          </p>
          <h2 className="font-mono font-bold text-4xl md:text-5xl text-arctic-powder leading-tight">
            Simple, transparent<br />
            <span className="text-forsythia">pricing.</span>
          </h2>
        </Reveal>

        <PricingControls />

        <div className="grid grid-cols-1 md:grid-cols-3 border border-arctic-powder/8">
          {TIERS.map((tier, i) => (
            <Reveal
              key={tier.key}
              delay={i * 80}
              className={`relative flex flex-col p-8 border-r border-arctic-powder/8 last:border-r-0
                          ${tier.featured
                            ? 'bg-nocturnal'
                            : 'bg-transparent hover:bg-arctic-powder/2'
                          } transition-colors duration-[350ms]`}
            >
              {/* Top accent bar on featured */}
              {tier.featured && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-forsythia" />
              )}

              {/* Tier header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-mono font-bold text-lg text-arctic-powder">
                    {tier.name}
                  </h3>
                  {tier.featured && (
                    <span className="font-mono text-xs px-2 py-0.5 bg-forsythia text-oceanic-noir font-bold tracking-wider">
                      POPULAR
                    </span>
                  )}
                </div>
                <p className="font-mono text-xs text-arctic-powder/40">
                  {tier.tagline}
                </p>
              </div>

              {/* Price — DOM-isolated, no React re-render */}
              <IsolatedPrice tier={tier.key} featured={tier.featured} />

              <div className="my-6 h-px bg-arctic-powder/8" />

              {/* Features list */}
              <ul className="flex flex-col gap-3 flex-1 mb-8">
                {tier.features.map(feat => (
                  <li key={feat} className="flex items-center gap-2">
                    <IconCheck
                      size={14}
                      className={tier.featured ? 'text-forsythia' : 'text-arctic-powder/40'}
                    />
                    <span className="font-sans text-sm text-arctic-powder/70">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#"
                className={`group flex items-center justify-center gap-2 font-mono text-sm font-semibold
                            px-6 py-3 transition-colors duration-[175ms] ${
                  tier.featured
                    ? 'bg-forsythia text-oceanic-noir hover:bg-forsythia/90'
                    : 'border border-arctic-powder/20 text-arctic-powder hover:border-forsythia/50 hover:text-forsythia'
                }`}
              >
                {tier.cta}
                <IconArrowRight
                  size={14}
                  className="transition-transform duration-[175ms] group-hover:translate-x-1"
                />
              </a>
            </Reveal>
          ))}
        </div>

        <p className="font-mono text-xs text-arctic-powder/30 text-center mt-6">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  )
}
