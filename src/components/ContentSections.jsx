import { useEffect, useState } from 'react'
import { siteConfig } from '../data/siteConfig.js'
import BrandLogo from './BrandLogo.jsx'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export function Differentiators() {
  return <section className="differentiators" id="diferenciais" aria-label="Diferenciais da Alba"><div className="container differentiator-track">{siteConfig.differentiators.map((item, index) => <div className="differentiator-item" key={item}><span className="differentiator-symbol">{index === 3 ? <Icon name="stitch" size={21} /> : <span>0{index + 1}</span>}</span><span>{item}</span>{index < siteConfig.differentiators.length - 1 && <span className="differentiator-separator" aria-hidden="true">✳</span>}</div>)}</div></section>
}

export function ServicesSection() {
  return <section className="section services-section" id="servicos"><div className="container">
    <Reveal className="section-heading section-heading--split"><div><p className="eyebrow"><span className="eyebrow-mark" /> O que bordamos</p><h2>Um bom bordado encontra <em>seu lugar.</em></h2></div><p className="section-intro">Da rotina de trabalho aos momentos que ficam para sempre, cada peça recebe o mesmo cuidado.</p></Reveal>
    <div className="services-grid">{siteConfig.services.map((service, index) => <Reveal className="service-card" key={service.id} delay={index * 70}><a href="#contato" className="service-card-link" aria-label={`Solicitar orçamento de ${service.title}`}>
      <div className="service-image"><img src={service.image} alt={service.imageAlt} loading="lazy" /><span className="service-index">0{index + 1} <Icon name="arrowUp" size={16} /></span><span className="service-image-wash" /></div>
      <div className="service-card-content"><p>{service.examples}</p><h3>{service.title}</h3><span className="service-description">{service.description}</span><span className="service-card-more">Conheça as possibilidades <Icon name="arrow" size={16} /></span></div>
    </a></Reveal>)}</div>
  </div></section>
}

export function TechnologySection() {
  return <section className="technology-section" id="maquinas"><div className="container technology-grid">
    <Reveal className="technology-copy"><p className="eyebrow eyebrow--light"><span className="eyebrow-mark" /> Precisão que inspira confiança</p><h2>Máquina precisa.<br /><em>Olhar atento.</em></h2><p className="technology-intro">A tecnologia abre novas possibilidades para cada desenho. O cuidado garante que elas façam sentido em cada tecido e em cada peça.</p><a href="#processo" className="text-link text-link--light">Conheça nosso processo <span><Icon name="arrowUp" size={15} /></span></a>
      <div className="technology-highlights">{siteConfig.machineHighlights.map((item, index) => <div className="technology-highlight" key={item.value}><span className="technology-highlight-no">0{index + 1}</span><span><strong>{item.value}</strong><small>{item.label}</small></span></div>)}</div>
    </Reveal>
    <Reveal className="technology-visual" delay={130}><div className="technology-image"><img src={siteConfig.images['machines-detail'].src} alt={siteConfig.images['machines-detail'].description} loading="lazy" /><span className="image-index"><Icon name="stitch" size={16} /> ESTRUTURA / ALBA</span></div><div className="technology-note"><span>01</span><p>Um desenho ganha vida,<br />ponto após ponto.</p><span className="technology-note-flower">✳</span></div></Reveal>
  </div><svg className="tech-thread" viewBox="0 0 500 180" aria-hidden="true"><path d="M4 174C112 171 62 23 180 16s89 146 192 137S420 74 496 66" /></svg></section>
}

export function ProcessSection() {
  return <section className="section process-section" id="processo"><div className="container">
    <Reveal className="section-heading section-heading--center"><p className="eyebrow"><span className="eyebrow-mark" /> Um caminho simples</p><h2>Da ideia ao último <em>arremate.</em></h2><p className="section-intro">Você participa das decisões. A gente cuida de cada etapa.</p></Reveal>
    <div className="process-track"><svg className="process-stitch-line" viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M6 30c72-28 112 28 180 0s112 28 180 0 112 28 180 0 112 28 180 0 112 28 180 0 73 16 88 0" /></svg>
      {siteConfig.process.map((step, index) => <Reveal className="process-step" key={step.number} delay={index * 90}><span className="process-number">{step.number}<span className="process-knot" /></span><h3>{step.title}</h3><p>{step.description}</p></Reveal>)}
    </div>
    <div className="process-note"><span className="process-note-dot" /> A matriz só vai para a máquina depois da sua aprovação.</div>
  </div></section>
}

export function AboutSection() {
  return <section className="section about-section" id="sobre"><div className="container about-grid">
    <Reveal className="about-visual"><div className="about-image-main"><img src={siteConfig.images['about-atelier'].src} alt={siteConfig.images['about-atelier'].description} loading="lazy" /><span className="about-image-caption">UM ATELIÊ COM ESPAÇO PARA IDEIAS</span></div><div className="about-image-detail"><img src={siteConfig.images['service-fraldas'].src} alt="Detalhe de tecido delicado com bordado floral" loading="lazy" /><span>mãos atentas,<br />pontos precisos</span></div><div className="about-stamp"><span>feito para</span><strong>durar</strong><svg viewBox="0 0 80 22" aria-hidden="true"><path d="M2 11c9-17 13 17 22 0s13 17 22 0 13 17 22 0 9 0 10 0" /></svg></div></Reveal>
    <Reveal className="about-copy" delay={100}><p className="eyebrow"><span className="eyebrow-mark" /> {siteConfig.about.eyebrow}</p><h2>{siteConfig.about.title}</h2>{siteConfig.about.paragraphs.map((paragraph) => <p className="about-paragraph" key={paragraph}>{paragraph}</p>)}<div className="about-signature"><svg viewBox="0 0 42 42" aria-hidden="true"><path d="M21 3v36M4 21h34M9 9c6 0 8 5 12 12 4-7 6-12 12-12M9 33c6 0 8-5 12-12 4 7 6 12 12 12"/></svg><span><strong>Alba Bordados</strong><small>Acabamento feito com intenção</small></span></div></Reveal>
  </div></section>
}

export function TestimonialsSection() {
  return <section className="testimonials-section" aria-labelledby="testimonials-title"><div className="container"><Reveal className="testimonials-heading"><p className="eyebrow"><span className="eyebrow-mark" /> Palavras que acolhem</p><h2 id="testimonials-title">O cuidado aparece <em>nos detalhes.</em></h2></Reveal><div className="testimonials-grid">{siteConfig.testimonials.map((item, index) => <Reveal className="testimonial-card" key={item.author} delay={index * 75}><span className="quote-mark">“</span><p className="testimonial-quote">{item.quote}</p><div className="testimonial-author"><span className="author-monogram">{item.author.split(' ').map((name) => name[0]).join('').slice(0, 2)}</span><span><strong>{item.author}</strong><small>{item.role}</small></span><span className="testimonial-stars" aria-label="5 de 5"><span>✳</span><span>✳</span><span>✳</span><span>✳</span><span>✳</span></span></div></Reveal>)}</div></div></section>
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)
  return <section className="section faq-section" id="faq"><div className="container faq-grid"><Reveal className="faq-heading"><p className="eyebrow"><span className="eyebrow-mark" /> Boas perguntas</p><h2>Antes de dar o <em>primeiro ponto.</em></h2><p>Ficou alguma dúvida? Aqui estão algumas respostas para começar.</p><a className="text-link" href="#contato">Prefere conversar? <span><Icon name="arrowUp" size={15} /></span></a><div className="faq-thread-mark"><Icon name="stitch" size={34} /></div></Reveal><Reveal className="faq-list" delay={100}>{siteConfig.faq.map((item, index) => { const isOpen = openIndex === index; return <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.question}><h3><button id={`faq-question-${index}`} type="button" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex(isOpen ? -1 : index)}><span className="faq-number">0{index + 1}</span><span>{item.question}</span><span className="faq-toggle"><Icon name={isOpen ? 'close' : 'plus'} size={17} /></span></button></h3><div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`}><p>{item.answer}</p></div></div>})}</Reveal></div></section>
}

export function Footer() {
  return <footer className="site-footer"><div className="container"><div className="footer-top"><div className="footer-brand"><BrandLogo light /><p>{siteConfig.brand.tagline}</p></div><div className="footer-nav"><span className="footer-label">Navegue</span>{siteConfig.nav.slice(0, 4).map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div><div className="footer-contact"><span className="footer-label">Fale com a gente</span><a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a><a href={`https://wa.me/${siteConfig.contact.whatsapp}`} target="_blank" rel="noreferrer">{siteConfig.contact.whatsappLabel}</a><a href={siteConfig.contact.instagram} target="_blank" rel="noreferrer">Instagram ↗</a></div><div className="footer-note"><span className="footer-label">Da primeira ideia ao último ponto.</span><a href="#contato" className="footer-contact-cta">Vamos conversar <Icon name="arrowUp" size={17} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.brand.name}. Todos os pontos reservados.</span><a href="#inicio">Voltar ao início ↑</a></div></div></footer>
}

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 500)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const message = encodeURIComponent('Olá, Alba! Quero conversar sobre um bordado personalizado.')
  return <a className={`floating-whatsapp${visible ? ' is-visible' : ''}`} href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${message}`} aria-label="Fale com a Alba pelo WhatsApp" target="_blank" rel="noreferrer"><Icon name="whatsapp" size={23} /><span>Vamos conversar</span></a>
}
