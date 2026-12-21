export default function BrandLogo({ light = false, onClick }) {
  return (
    <a className={`brand-logo${light ? ' brand-logo--light' : ''}`} href="#inicio" aria-label="Alba Bordados — início" onClick={onClick}>
      <svg className="brand-mark" viewBox="0 0 38 38" aria-hidden="true">
        <path d="M19 3.5v31M5 19h28" />
        <path d="M8 8c6 0 8 4 11 11 3-7 5-11 11-11M8 30c6 0 8-4 11-11 3 7 5 11 11 11" />
        <circle cx="19" cy="19" r="2.2" />
      </svg>
      <span className="brand-wordmark"><span>Alba</span><small>BORDADOS</small></span>
    </a>
  )
}
