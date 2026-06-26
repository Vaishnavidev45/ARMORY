import { IconZap, IconArrowRight } from './icons'

export default function Footer() {
  return (
    <footer className="border-t border-arctic-powder/8">
      {/* Newsletter CTA */}
      <div className="border-b border-arctic-powder/8 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="font-mono text-xs text-arctic-powder/30 uppercase tracking-widest mb-2">
              // Stay updated
            </p>
            <h3 className="font-mono font-bold text-2xl text-arctic-powder">
              AI infrastructure,<br />
              <span className="text-forsythia">delivered weekly.</span>
            </h3>
          </div>
          <div className="flex gap-0 w-full md:w-auto max-w-sm">
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 bg-transparent border border-arctic-powder/20 border-r-0 px-4 py-3
                         font-mono text-sm text-arctic-powder placeholder-arctic-powder/30
                         focus:outline-none focus:border-forsythia/50 transition-colors duration-[175ms]"
            />
            <button className="bg-forsythia text-oceanic-noir font-mono font-semibold text-sm px-5 py-3
                               hover:bg-forsythia/90 transition-colors duration-[175ms] whitespace-nowrap
                               flex items-center gap-1">
              Subscribe <IconArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border border-forsythia flex items-center justify-center">
            <IconZap size={12} className="text-forsythia" />
          </div>
          <span className="font-mono font-bold text-sm text-arctic-powder tracking-tight">ARMORY</span>
        </div>

        <div className="flex flex-wrap gap-6">
          {['Privacy', 'Terms', 'Security', 'Status', 'Docs', 'Blog'].map(link => (
            <a
              key={link}
              href="#"
              className="font-mono text-xs text-arctic-powder/40 hover:text-arctic-powder/80 transition-colors duration-[175ms]"
            >
              {link}
            </a>
          ))}
        </div>

        <p className="font-mono text-xs text-arctic-powder/30">
          © {new Date().getFullYear()} Armory, Inc.
        </p>
      </div>
    </footer>
  )
}
