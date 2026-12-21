'use client'

import { useState } from 'react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-navy border-b border-white/[0.08]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 h-[76px] flex items-center justify-between gap-6">
        <a href="#top" className="shrink-0 inline-flex items-center" aria-label="Atomize AI home">
          <img
            src="/logo-primary.svg"
            alt="Atomize AI"
            width={162}
            height={28}
            className="h-7 w-auto"
          />
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-normal text-white/80 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="btn-primary inline-flex items-center justify-center px-5 py-2.5 text-[14px] leading-none"
          >
            Book a free consultation
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-white/[0.16] rounded-[8px] text-white"
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M3 6H17M3 10H17M3 14H17" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-white/[0.08] bg-navy px-5 py-6"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-4 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-[16px] font-normal text-white/90 hover:text-white py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-primary w-full inline-flex items-center justify-center px-5 py-3 text-[15px]"
          >
            Book a free consultation
          </a>
        </div>
      )}
    </header>
  )
}
