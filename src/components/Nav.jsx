import { useEffect, useState } from 'react'
import Logo from './ui/Logo'
import site, { isEnabled } from '../lib/site'
import useActiveSection from '../hooks/useActiveSection'
import Icon from './ui/Icon'
import './Nav.css'

const links = site.nav.filter((link) => isEnabled(link.target))

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(links.map((link) => link.target))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled || open ? 'nav--solid' : ''}`}>
      <div className="nav__bar container">
        <a className="nav__brand" href="#top" onClick={close} aria-label={`${site.name}, back to top`}>
          <Logo className="nav__logo" />
        </a>

        <nav id="site-nav" className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={close}
              aria-current={active === link.target ? 'true' : undefined}
            >
              {link.label}
            </a>
          ))}
          {isEnabled('waitlist') && (
            <a className="btn btn--primary nav__cta" href="#waitlist" onClick={close}>
              Join the waitlist
            </a>
          )}
        </nav>

        <button
          type="button"
          className="icon-btn nav__toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
    </header>
  )
}
