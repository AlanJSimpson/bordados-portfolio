import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../data/siteConfig.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

const filters = [
  { label: 'Todos', value: 'todos' },
  { label: 'Camisas & uniformes', value: 'uniformes' },
  { label: 'Jalecos', value: 'jalecos' },
  { label: 'Fraldas & infantil', value: 'infantil' },
  { label: 'Especiais', value: 'especiais' },
]

export default function PortfolioSection({ onChooseCategory }) {
  const [filter, setFilter] = useState('todos')
  const [activeItem, setActiveItem] = useState(null)
  const closeButton = useRef(null)
  const lastTrigger = useRef(null)
  const filtered = filter === 'todos' ? siteConfig.portfolio : siteConfig.portfolio.filter((item) => item.category === filter)

  useEffect(() => {
    if (!activeItem) return undefined
    const opener = lastTrigger.current
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveItem(null)
      if (event.key === 'Tab') {
        const focusable = document.querySelectorAll('.lightbox-panel button:not([disabled]), .lightbox-panel a[href], .lightbox-panel [tabindex]:not([tabindex="-1"])')
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (!first || !last) return
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      opener?.focus?.()
    }
  // Keep the modal listener mounted while switching between projects.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(activeItem)])

  const requestSimilar = () => {
    const category = activeItem.category
    setActiveItem(null)
    onChooseCategory(category)
  }

  return (
    <section className="section portfolio-section" id="portfolio">
      <div className="container">
        <Reveal className="section-heading section-heading--split">
          <div>
            <p className="eyebrow"><span className="eyebrow-mark" /> Alguns trabalhos</p>
            <h2>Peças que contam <em>histórias.</em></h2>
          </div>
          <p className="section-intro">Um olhar sobre possibilidades de ponto, cor e acabamento. Cada projeto começa com uma boa conversa.</p>
        </Reveal>

        <Reveal className="portfolio-controls" delay={80}>
          <div className="portfolio-filters" role="group" aria-label="Filtrar portfólio por categoria">
            {filters.map((item) => <button key={item.value} className={`filter-chip${filter === item.value ? ' is-active' : ''}`} type="button" aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>{item.label}</button>)}
          </div>
          <span className="project-count">{filtered.length.toString().padStart(2, '0')} projetos</span>
        </Reveal>

        <div className="portfolio-grid" aria-live="polite">
          {filtered.map((item, index) => (
            <Reveal key={item.id} className={`portfolio-card portfolio-card--${index % 3}`} delay={index * 55}>
              <button className="portfolio-card-button" type="button" onClick={(event) => { lastTrigger.current = event.currentTarget; setActiveItem(item) }} aria-label={`Ver detalhes de ${item.title}`}>
                <span className="portfolio-image-wrap"><img src={item.image} alt={item.imageAlt} loading="lazy" /><span className="portfolio-image-overlay"><span>Ver projeto <Icon name="arrowUp" size={18} /></span></span></span>
                <span className="portfolio-card-meta"><span className="portfolio-card-category">{item.categoryLabel}</span><span className="portfolio-card-title-row"><span><strong>{item.title}</strong><small>{item.finish}</small></span><span className="portfolio-open-icon"><Icon name="arrowUp" size={16} /></span></span></span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeItem && (
        <div className="lightbox" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setActiveItem(null)}>
          <div className="lightbox-panel" role="dialog" aria-modal="true" aria-labelledby="lightbox-title" aria-describedby="lightbox-description">
            <button className="lightbox-close" type="button" ref={closeButton} aria-label="Fechar projeto" onClick={() => setActiveItem(null)}><Icon name="close" size={22} /></button>
            <div className="lightbox-image"><img src={activeItem.image} alt={activeItem.imageAlt} /></div>
            <div className="lightbox-content">
              <p className="eyebrow"><span className="eyebrow-mark" />{activeItem.categoryLabel}</p>
              <h2 id="lightbox-title">{activeItem.title}</h2>
              <p className="lightbox-finish">{activeItem.finish}</p>
              <p id="lightbox-description">Um exemplo de como a escolha dos pontos e das linhas pode transformar uma peça com delicadeza e personalidade.</p>
              <span className="mock-project-note"><Icon name="stitch" size={16} />{activeItem.note}</span>
              <button type="button" className="button" onClick={requestSimilar}>Quero um bordado parecido <Icon name="arrow" size={17} /></button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
