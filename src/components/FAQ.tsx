'use client'
import { useState } from 'react'
import { IconChevronDown, IconChevronUp } from './icons'
import Reveal from './Reveal'

const FAQS = [
  {
    q: 'How does the model router work?',
    a: 'The router evaluates each request against your configured quality/cost profile and dispatches to the optimal model. It falls back automatically when a model is rate-limited or degraded, with full tracing at every hop.',
  },
  {
    q: 'Can I self-host Armory?',
    a: 'Yes — Enterprise plans include a fully containerized on-premise distribution. You bring the compute; we handle the orchestration plane, scheduler, and observability stack.',
  },
  {
    q: 'What does "isolated re-render" mean for pricing?',
    a: 'When you toggle billing cycle or currency, only the price digits update — no full-page re-render or React reconciliation for surrounding UI. This keeps your selection state intact and makes the UX feel instant.',
  },
  {
    q: 'Is there a free plan?',
    a: 'All paid plans start with a 14-day free trial, no credit card required. After that, Starter is $29/mo (or $23/mo billed annually).',
  },
  {
    q: 'How do I migrate from my existing scheduler?',
    a: 'We provide a CLI migration tool that scans for cron expressions, Airflow DAGs, and Temporal workflows and generates equivalent Armory configs. Most teams migrate in under a day.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section id="docs" className="py-24 border-t border-arctic-powder/8">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal className="mb-12">
          <p className="font-mono text-xs text-arctic-powder/30 uppercase tracking-widest mb-2">
            // FAQ
          </p>
          <h2 className="font-mono font-bold text-4xl text-arctic-powder leading-tight">
            Common questions.
          </h2>
        </Reveal>

        <div className="flex flex-col border border-arctic-powder/8">
          {FAQS.map((faq, i) => {
            const isOpen = open === i
            return (
              <div key={i} className="border-b border-arctic-powder/8 last:border-b-0">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 px-6 py-5 text-left
                             hover:bg-arctic-powder/2 transition-colors duration-[175ms]"
                >
                  <span className="font-mono text-sm font-semibold text-arctic-powder pr-8">{faq.q}</span>
                  {isOpen
                    ? <IconChevronUp size={16} className="text-forsythia flex-shrink-0" />
                    : <IconChevronDown size={16} className="text-arctic-powder/30 flex-shrink-0" />}
                </button>
                <div
                  className="overflow-hidden transition-all duration-[350ms] ease-in-out"
                  style={{ maxHeight: isOpen ? '200px' : '0' }}
                >
                  <p className="font-sans text-sm text-arctic-powder/60 leading-relaxed px-6 pb-5">
                    {faq.a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
