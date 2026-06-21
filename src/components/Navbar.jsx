import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollSpy } from '../hooks/useScrollSpy'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const SECTION_IDS = ['about', 'skills', 'experience', 'projects', 'contact']

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeId = useScrollSpy(SECTION_IDS)

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'rgba(10,10,10,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        <a
          href="#"
          style={{
            fontWeight: 700,
            fontSize: '1rem',
            color: 'var(--color-text)',
            textDecoration: 'none',
            letterSpacing: '-0.01em',
          }}
        >
          Dante<span style={{ color: 'var(--color-accent)' }}>.</span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Main navigation">
          <ul
            style={{
              display: 'flex',
              gap: '0.25rem',
              listStyle: 'none',
            }}
            className="hidden-mobile"
          >
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace('#', '')
              const isActive = activeId === id
              return (
                <li key={href}>
                  <a
                    href={href}
                    style={{
                      padding: '0.4rem 0.8rem',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: isActive ? 'var(--color-accent-hover)' : 'var(--color-muted-light)',
                      textDecoration: 'none',
                      borderRadius: 'var(--radius)',
                      background: isActive ? 'var(--color-accent-dim)' : 'transparent',
                      transition: 'color var(--transition), background var(--transition)',
                      display: 'block',
                    }}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Mobile hamburger */}
        <button
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--color-text)',
            cursor: 'pointer',
            padding: '0.4rem',
            display: 'none',
          }}
          className="show-mobile"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          style={{
            background: 'var(--color-surface)',
            borderTop: '1px solid var(--color-border)',
            padding: '1rem 1.5rem',
          }}
          className="show-mobile"
        >
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'block',
                    padding: '0.6rem 0.5rem',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    color: 'var(--color-muted-light)',
                    textDecoration: 'none',
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 641px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  )
}
