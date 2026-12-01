import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, Scissors, X } from 'lucide-react'

const links = [
  ['Home', '/'],
  ['Our story', '/about'],
  ['Services', '/services'],
  ['Gallery', '/gallery'],
  ['Contact', '/contact'],
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Luxe Beauty Salon home">
          <span className="brand-mark"><Scissors size={17} strokeWidth={1.5} /></span>
          <span className="brand-copy">
            <span className="brand-name">LUXE</span>
            <span className="brand-caption">BEAUTY STUDIO</span>
          </span>
        </Link>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <Link className="button button-quiet" to="/login">Sign in</Link>
          <Link className="button button-primary" to="/booking">
            Book a visit <ArrowUpRight size={15} />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
