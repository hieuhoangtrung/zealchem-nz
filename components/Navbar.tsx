'use client'
import Link from 'next/link'
import { useState } from 'react'
import Logo from './Logo'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/cleaning-chemicals', label: 'Cleaning Chemicals' },
  { href: '/pool-chemicals', label: 'Pool Chemicals' },
  { href: '/packaging', label: 'Packaging Solutions' },
  { href: '/contact', label: 'Contact Us' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header>
      {/* Top bar */}
      <div className="bg-amber-800 text-white text-sm py-1 px-4 text-center">
        Zealand Packaging Solutions &nbsp;|&nbsp; <span className="italic">Operated By: Zealand Chemicals &amp; Tradings Ltd</span>
      </div>

      {/* Main nav */}
      <nav className="bg-gradient-to-r from-amber-700 to-amber-600 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <Link href="/">
            <Logo size={40} textColor="white" />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex gap-6">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} className="nav-link text-sm">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white focus:outline-none"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden bg-amber-700 px-4 pb-4 flex flex-col gap-3">
            {navLinks.map(l => (
              <Link key={l.href} href={l.href} className="nav-link text-sm" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
