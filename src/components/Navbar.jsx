import { useState } from 'react'
import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Kontakt', href: '/#kontakt' },
  { label: 'Vores skole', href: '/#vores-skole' },
  { label: 'Undervisning', href: '/#undervisning' },
  { label: 'Skolebestyrelsen', href: '/#skolebestyrelsen' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* School name */}
          <Link to="/" className="text-xl font-bold text-brand-nav hover:text-brand-blue transition-colors tracking-tight">
            Fjordlandsskolen
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-5 py-5 text-sm font-normal text-brand-nav hover:text-brand-blue border-b-2 border-transparent hover:border-brand-blue transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Aula login */}
          <a
            href="https://www.aula.dk"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-brand-nav hover:text-brand-blue transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span><strong>Aula</strong> login</span>
          </a>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-brand-nav"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-3 py-2.5 text-sm font-normal text-brand-nav hover:text-brand-blue border-l-2 border-transparent hover:border-brand-blue transition-all"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.aula.dk"
            target="_blank"
            rel="noopener noreferrer"
            className="block px-3 py-2.5 text-sm font-bold text-brand-nav hover:text-brand-blue"
          >
            <strong>Aula</strong> login
          </a>
        </div>
      )}
    </header>
  )
}
