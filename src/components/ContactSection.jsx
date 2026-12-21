import { useState } from 'react'
import { siteConfig } from '../data/siteConfig.js'
import Icon from './Icon.jsx'
import Reveal from './Reveal.jsx'

export default function ContactSection({ category, setCategory }) {
  const [summary, setSummary] = useState('')
  const [copied, setCopied] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const name = values.get('name').trim()
    const phone = values.get('phone').trim()
    const email = values.get('email').trim()
    const quantity = values.get('quantity')
    const service = siteConfig.formCategories.find((item) => item.value === values.get('category'))?.label
    const description = values.get('description').trim()
    setSummary(`Olá, Alba! Gostaria de solicitar um orçamento.\n\nNome: ${name}\nWhatsApp: ${phone}${email ? `\nE-mail: ${email}` : ''}\nServiço: ${service}\nQuantidade estimada: ${quantity}\n\nSobre o projeto:\n${description}`)
    setCopied(false)
  }

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = summary
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.append(textarea)
      textarea.select()
      document.execCommand('copy')
      textarea.remove()
      setCopied(true)
    }
  }

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(summary)}`

  return (
    <section className="section contact-section" id="contato">
      <div className="container">
        <Reveal className="section-heading section-heading--contact">
          <p className="eyebrow"><span className="eyebrow-mark" /> Vamos conversar</p>
          <h2>Uma ideia bonita começa <em>por aqui.</em></h2>
          <p>Conte um pouco sobre o que você imaginou. A gente responde com atenção e prepara um caminho para o seu bordado.</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-info-card" delay={70}>
            <div className="contact-info-top">
              <BrandSeal />
              <h3>Estamos por perto.</h3>
              <p>Atendimento próximo, do primeiro desenho à peça pronta.</p>
            </div>
            <div className="contact-links">
              <a href={`https://wa.me/${siteConfig.contact.whatsapp}`} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Icon name="whatsapp" /></span><span><small>WhatsApp</small><strong>{siteConfig.contact.whatsappLabel}</strong></span><Icon name="arrowUp" size={16} /></a>
              <a href={siteConfig.contact.instagram} target="_blank" rel="noreferrer"><span className="contact-link-icon"><Icon name="instagram" /></span><span><small>Instagram</small><strong>{siteConfig.contact.instagramLabel}</strong></span><Icon name="arrowUp" size={16} /></a>
              <a href={`mailto:${siteConfig.contact.email}`}><span className="contact-link-icon"><Icon name="mail" /></span><span><small>E-mail</small><strong>{siteConfig.contact.email}</strong></span><Icon name="arrowUp" size={16} /></a>
              <div className="contact-link-static"><span className="contact-link-icon"><Icon name="pin" /></span><span><small>Onde estamos</small><strong>{siteConfig.brand.city}</strong></span></div>
            </div>
            <div className="contact-hours"><Icon name="clock" size={17} /><span>{siteConfig.contact.hours}<small>{siteConfig.contact.serviceNote}</small></span></div>
            {siteConfig.brand.contactsAreMock && <p className="mock-contact-note">Contatos demonstrativos para esta prévia. Substitua os dados em <code>siteConfig.js</code> antes de publicar.</p>}
          </Reveal>

          <Reveal className="contact-form-card" delay={130}>
            <div className="form-card-heading"><span className="form-step">01 <span /> orçamento</span><p>Compartilhe os primeiros detalhes</p></div>
            <form className="contact-form" onSubmit={submit} onChange={() => { setSummary(''); setCopied(false) }}>
              <div className="form-row">
                <label>Seu nome<input name="name" autoComplete="name" placeholder="Como podemos chamar você?" required maxLength="100" /></label>
                <label>WhatsApp / telefone<input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" required maxLength="30" /></label>
              </div>
              <div className="form-row">
                <label>E-mail <span className="optional-label">opcional</span><input name="email" type="email" autoComplete="email" placeholder="voce@email.com" maxLength="150" /></label>
                <label>O que vamos bordar?<select id="service-category" name="category" value={category} onChange={(event) => setCategory(event.target.value)} required><option value="" disabled>Escolha uma categoria</option>{siteConfig.formCategories.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select></label>
              </div>
              <div className="form-row form-row--last">
                <label>Quantidade estimada<input name="quantity" type="number" min="1" max="100000" placeholder="Ex.: 12 peças" required /></label>
                <label className="form-description">Conte sobre a sua ideia<textarea name="description" rows="3" placeholder="Peças, cores, nomes ou qualquer detalhe importante…" required minLength="8" maxLength="1200" /></label>
              </div>
              <div className="form-submit-row"><p>Sem compromisso. A gente conversa a partir daqui.</p><button className="button" type="submit">Preparar solicitação <Icon name="arrow" size={17} /></button></div>
            </form>
            {summary && <div className="form-success" role="status" aria-live="polite">
              <div className="success-title"><span><Icon name="check" size={17} /></span><strong>Seu pedido está prontinho.</strong></div>
              <p>Escolha como prefere continuar. Você pode abrir o WhatsApp com a mensagem preparada ou copiar o resumo.</p>
              <div className="success-actions"><a className="button button--dark" href={whatsappUrl} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={18} /> Abrir WhatsApp</a><button className="button button--outline" type="button" onClick={copySummary}><Icon name={copied ? 'check' : 'copy'} size={17} />{copied ? 'Resumo copiado' : 'Copiar resumo'}</button></div>
            </div>}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function BrandSeal() {
  return <div className="brand-seal" aria-hidden="true"><svg viewBox="0 0 44 44"><path d="M22 4v36M5 22h34M10 10c6 0 8 5 12 12 4-7 6-12 12-12M10 34c6 0 8-5 12-12 4 7 6 12 12 12"/><circle cx="22" cy="22" r="2.5"/></svg></div>
}
