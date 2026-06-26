'use client'
import { useState, useEffect } from 'react'
import { IconMenu, IconX, IconZap } from './icons'

const NAV_LINKS = ['Features', 'Pricing', 'Docs', 'Blog']

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-oceanic-noir/95 backdrop-blur-sm border-b border-arctic-powder/8'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 border border-forsythia flex items-center justify-center">
            <IconZap size={14} className="text-forsythia" />
          </div>
          <span className="font-mono font-bold text-lg tracking-tight text-arctic-powder">
            ARMORY
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="font-mono text-sm text-arctic-powder/60 hover:text-arctic-powder transition-colors duration-[175ms]"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="font-mono text-sm text-arctic-powder/70 hover:text-arctic-powder transition-colors duration-[175ms]"
          >
            Sign in
          </a>
          <a
            href="#pricing"
            className="font-mono text-sm px-4 py-2 bg-forsythia text-oceanic-noir font-semibold
                       hover:bg-forsythia/90 transition-colors duration-[175ms]"
          >
            Get started →
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-arctic-powder p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <IconX size={22} /> : <IconMenu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-oceanic-noir border-b border-arctic-powder/8 ${
          open ? 'max-h-80' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-mono text-sm text-arctic-powder/70 hover:text-arctic-powder"
              onClick={() => setOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#pricing"
            className="font-mono text-sm px-4 py-2 bg-forsythia text-oceanic-noir font-semibold text-center"
            onClick={() => setOpen(false)}
          >
            Get started →
          </a>
        </div>
      </div>
    </header>
  )
}
