import { useEffect, useState } from 'react'
import { siteConfig } from '../data/siteConfig.js'
import BrandLogo from './BrandLogo.jsx'
import Icon from './Icon.jsx'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}${menuOpen ? ' site-header--menu-open' : ''}`}>
      <div className="header-inner container">
        <BrandLogo onClick={closeMenu} />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {siteConfig.nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a className="button button--small header-cta" href="#contato">Solicitar orçamento <Icon name="arrow" size={16} /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((value) => !value)}>
          <Icon name={menuOpen ? 'close' : 'menu'} size={23} />
        </button>
      </div>
      <div className={`mobile-nav-wrap${menuOpen ? ' is-open' : ''}`}>
        <button className="mobile-nav-scrim" type="button" tabIndex={menuOpen ? 0 : -1} aria-label="Fechar menu" onClick={closeMenu} />
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Navegação móvel" aria-hidden={!menuOpen}>
          <p className="eyebrow">Explore a Alba</p>
          {siteConfig.nav.map((item, index) => <a key={item.href} href={item.href} onClick={closeMenu} tabIndex={menuOpen ? 0 : -1} style={{ '--menu-delay': `${index * 35}ms` }}>{item.label}<Icon name="arrowUp" size={16} /></a>)}
          <a className="button mobile-nav-cta" href="#contato" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>Solicitar orçamento <Icon name="arrow" size={16} /></a>
          <span className="mobile-nav-note">Feito com atenção, ponto a ponto.</span>
        </nav>
      </div>
    </header>
  )
}
