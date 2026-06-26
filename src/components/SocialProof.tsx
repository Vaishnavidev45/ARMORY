import Reveal from './Reveal'

const TESTIMONIALS = [
  {
    company: 'Vercel',
    quote: 'Armory cut our AI pipeline build time from weeks to hours. The observability alone paid for itself on day one.',
    author: 'Sarah Chen',
    role: 'Staff Engineer',
    rating: 5,
  },
  {
    company: 'Linear',
    quote: "We route 40k AI calls a day through Armory. It's the invisible infrastructure that makes our product feel magical.",
    author: 'Marcus Webb',
    role: 'Head of Platform',
    rating: 5,
  },
  {
    company: 'Notion',
    quote: 'The model router alone saved us $80k/yr in inference costs by intelligently falling back to cheaper models.',
    author: 'Priya Nair',
    role: 'AI Product Lead',
    rating: 5,
  },
  {
    company: 'Figma',
    quote: 'Switching from our homegrown scheduler to Armory was the best engineering decision we made last year.',
    author: 'Tom Adeyemi',
    role: 'Principal Engineer',
    rating: 5,
  },
]

export default function SocialProof() {
  return (
    <section className="py-24 border-t border-arctic-powder/8">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="mb-12">
          <p className="font-mono text-xs text-arctic-powder/30 uppercase tracking-widest mb-2">
            // What teams say
          </p>
          <h2 className="font-mono font-bold text-4xl md:text-5xl text-arctic-powder leading-tight">
            Trusted by the teams<br />
            <span className="text-deep-saffron">shipping the future.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-arctic-powder/8">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.company}
              delay={i * 80}
              className="relative p-8 border-r border-b border-arctic-powder/8
                         [&:nth-child(2n)]:border-r-0
                         [&:nth-child(n+3)]:border-b-0
                         hover:bg-arctic-powder/2 transition-colors duration-[350ms]"
            >
              {/* Vertical company label */}
              <div
                className="absolute left-3 top-8 font-mono text-xs text-arctic-powder/20 select-none"
                style={{ writingMode: 'vertical-rl', letterSpacing: '0.15em', textTransform: 'uppercase' }}
              >
                {t.company}
              </div>

              <div className="pl-6 flex flex-col gap-4 h-full">
                {/* Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <svg key={si} width="12" height="12" viewBox="0 0 24 24" fill="#FFC801" aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                <blockquote className="font-sans text-base text-arctic-powder/80 leading-relaxed italic flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-2 border-t border-arctic-powder/8 pt-4">
                  <div className="w-6 h-6 bg-nocturnal flex items-center justify-center">
                    <span className="font-mono font-bold text-xs text-forsythia">
                      {t.author[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-arctic-powder/80 font-semibold">{t.author}</p>
                    <p className="font-mono text-xs text-arctic-powder/40">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 border-l border-r border-b border-arctic-powder/8">
          {[
            { v: '500k+', l: 'Workflows deployed' },
            { v: '99.98%', l: 'Uptime SLA' },
            { v: '< 100ms', l: 'Median cold start' },
          ].map(({ v, l }) => (
            <Reveal key={l} className="flex flex-col items-center py-8 border-r last:border-r-0 border-arctic-powder/8 gap-1">
              <span className="font-mono font-bold text-3xl text-forsythia">{v}</span>
              <span className="font-mono text-xs text-arctic-powder/40">{l}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
