import { siteConfig } from '../data/siteConfig.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function HeroSection() {
  return (
    <section className="hero-section" id="inicio">
      <div className="container hero-grid">
        <Reveal className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-mark" /> Bordado computadorizado sob medida</p>
          <h1>Precisão industrial.<br /><em>Cuidado em cada ponto.</em></h1>
          <p className="hero-description">Bordados para camisas, jalecos, enxoval infantil e peças personalizadas — feitos para durar e feitos para você.</p>
          <div className="hero-actions"><a className="button" href="#contato">Solicitar orçamento <Icon name="arrow" size={17} /></a><a className="text-link" href="#portfolio">Explorar portfólio <span><Icon name="arrowUp" size={15} /></span></a></div>
          <div className="hero-footnote"><span className="hero-footnote-line" /><span>Pedidos unitários ou em lote</span><span className="hero-footnote-dot">·</span><span>Atendimento próximo</span></div>
        </Reveal>

        <Reveal className="hero-visual" delay={120}>
          <div className="hero-image-shell"><img src={siteConfig.images['hero-machine'].src} alt={siteConfig.images['hero-machine'].description} fetchPriority="high" />
            <div className="hero-image-topline"><span>ALBA / EST. 2024</span><span>ATELIER · 01</span></div>
            <div className="hero-seal"><svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="39"/><circle cx="45" cy="45" r="31"/><path d="M45 21v48M24 45h42m-34-16c8 0 10 7 13 16 4-9 6-16 14-16m-27 32c8 0 10-7 13-16 4 9 6 16 14 16"/></svg><span>feito<br />com cuidado</span></div>
          </div>
          <div className="hero-caption"><span className="caption-line" /> Bordado computadorizado <span>·</span> acabamento sob medida <span className="hero-caption-number">01 / 04</span></div>
          <div className="hero-floating-note"><span className="floating-note-icon"><Icon name="stitch" size={20} /></span><span><strong>Um ponto de cada vez</strong><small>Precisão que se sente no toque</small></span></div>
        </Reveal>
      </div>
      <a className="hero-scroll" href="#diferenciais" aria-label="Continuar para os diferenciais"><span>Role para descobrir</span><span className="scroll-line" /></a>
    </section>
  )
}
