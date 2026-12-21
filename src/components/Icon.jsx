const paths = {
  arrow: <><path d="M4.5 12h15"/><path d="m13 5.5 6.5 6.5-6.5 6.5"/></>,
  arrowUp: <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
  plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  stitch: <><path d="M4 12c2.6-6 5.3 6 8 0s5.3 6 8 0"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  whatsapp: <><path d="M20.2 11.8a8.3 8.3 0 0 1-12.3 7.3L4 20l1-3.8a8.3 8.3 0 1 1 15.2-4.4Z"/><path d="M9 9c.4 2.4 2.1 4.1 4.6 5l1.3-1.2 2 1c-.3 1.8-1.5 2.5-3.1 2.1-3.5-.8-6.5-3.6-7-6.5-.2-1.2.5-2.4 1.6-2.5L9 9Z"/></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></>,
  check: <><path d="m5 12 4 4L19 6"/></>,
  star: <><path d="m12 3 2.3 5.7L20 11l-5.7 2.3L12 19l-2.3-5.7L4 11l5.7-2.3L12 3Z"/></>,
}

export default function Icon({ name, size = 20, strokeWidth = 1.6, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name] ?? paths.stitch}
    </svg>
  )
}
