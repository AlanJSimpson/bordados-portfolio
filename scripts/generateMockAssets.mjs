import { mkdirSync, writeFileSync } from 'node:fs'

const output = new URL('../public/images/', import.meta.url)
mkdirSync(output, { recursive: true })

const texture = `<pattern id="weave" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 1h8M1 0v8" stroke="#70675b" stroke-opacity=".055" stroke-width=".6"/></pattern>`
const defs = `<defs>
  <linearGradient id="paper" x2="0" y2="1"><stop stop-color="#eee9df"/><stop offset="1" stop-color="#e4ded3"/></linearGradient>
  <linearGradient id="cloth" x2=".82" y2="1"><stop stop-color="#fffefa"/><stop offset=".52" stop-color="#f2efe7"/><stop offset="1" stop-color="#d9d5cc"/></linearGradient>
  <linearGradient id="sage" x2=".9" y2="1"><stop stop-color="#a9b1a1"/><stop offset="1" stop-color="#68776c"/></linearGradient>
  <linearGradient id="ink" x2="0" y2="1"><stop stop-color="#36423e"/><stop offset="1" stop-color="#18201e"/></linearGradient>
  <linearGradient id="thread" x2=".9" y2="1"><stop stop-color="#bf9769"/><stop offset="1" stop-color="#8f6542"/></linearGradient>
  <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="18" stdDeviation="17" flood-color="#41392e" flood-opacity=".16"/></filter>
  ${texture}
</defs>`

const background = (tone = '#e6e0d6') => `<rect width="960" height="720" fill="url(#paper)"/><rect width="960" height="720" fill="${tone}" opacity=".18"/><circle cx="810" cy="100" r="245" fill="#fff" opacity=".18"/><path d="M0 554c206-42 372 39 570 3 139-25 274-5 390-42v205H0Z" fill="#c5bbad" opacity=".23"/><path d="M0 554c206-42 372 39 570 3 139-25 274-5 390-42" fill="none" stroke="#a79a89" stroke-opacity=".25"/>`

const detailFlower = (x, y, scale = 1, color = '#a57853') => `<g transform="translate(${x} ${y}) scale(${scale})" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M0 1c-9-7-16-1-10 5 3 3 7 2 10-5Zm0 0c7-9 14-5 10 2-2 4-6 4-10-2Zm0 0c10 1 10 9 3 11-4 1-6-3-3-11Zm0 0c-3 10-11 9-11 1 0-4 5-6 11-1Zm0 0c-9-5-5-13 2-10 4 2 3 6-2 10Z"/><circle r="2.3" fill="${color}"/><path d="M0 4v23m0-11c-7-7-12-3-9 2 2 3 6 2 9-2m0 7c5-7 10-4 8 1-1 3-5 2-8-1"/></g>`

const embroideredName = (text, x, y, size = 20, color = '#587067') => `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-family="Georgia,serif" font-style="italic" font-size="${size}" letter-spacing="1.2">${text}</text>`

function garment(type, embroidery = 'flower', color = 'cloth') {
  const fill = color === 'sage' ? 'url(#sage)' : color === 'ink' ? 'url(#ink)' : 'url(#cloth)'
  const stroke = color === 'ink' ? '#48534d' : '#cec9bf'
  const shirt = `<path d="M360 200 434 172h92l74 28 90 92-67 65-48-48v246H337V309l-48 48-67-65 90-92 48-28Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/><path d="m434 172 46 46 46-46-31 83h-31l-30-83Z" fill="#e4e0d7" stroke="${stroke}" stroke-width="2.5"/><path d="m480 255-20 26 20 15 20-15-20-26Z" fill="#8c6a4f"/><path d="M480 295v218M346 319v183m268-183v183" fill="none" stroke="#c9c3b8" stroke-width="2"/><path d="M542 359h53v43h-53z" fill="none" stroke="#bcb5a8" stroke-width="2"/>`
  const coat = `<path d="m356 177 74-26h100l75 26 82 100-64 56-43-43v246H342V290l-43 43-64-56 82-100 39-26Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/><path d="m430 151 50 53 50-53-32 104h-36l-32-104Zm50 104v255" fill="#f5f2ec" stroke="#c9c4bb" stroke-width="2.6"/><path d="M531 343h65v61h-65zM363 343h65v61h-65z" fill="none" stroke="#bbb4a8" stroke-width="2.5"/><path d="m537 409 52 0" stroke="#d0cbc1" stroke-width="2"/>`
  const apron = `<path d="M391 178h178l-20 83 98 283H313l98-283-20-83Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/><path d="M415 180c1-74 129-74 130 0M395 218l-83 43m258-43 83 43" fill="none" stroke="#8e795f" stroke-width="13" stroke-linecap="round"/><path d="M399 368h163v104H399z" fill="none" stroke="#bbb3a5" stroke-width="2.5"/><path d="M480 368v103" stroke="#bbb3a5" stroke-width="2"/>`
  const tote = `<path d="M315 286h330l-25 272H340l-25-272Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/><path d="M386 298v-91c0-112 188-112 188 0v91" fill="none" stroke="#aa9a84" stroke-width="18" stroke-linecap="round"/><path d="M403 299v-88c0-89 154-89 154 0v88" fill="none" stroke="#ded8cc" stroke-width="6"/><path d="M337 328h286" stroke="#d6d0c6" stroke-width="2"/>`
  const cap = `<path d="M245 409c11-133 105-207 240-213 120-6 207 65 229 177-83-17-157-22-230-8-81 16-153 33-239 44Z" fill="${fill}" stroke="${stroke}" stroke-width="3"/><path d="M245 409c99-53 240-81 365-58 64 12 108 33 124 58-95 42-191 60-295 50-75-7-139-23-194-50Z" fill="#d5d0c6" stroke="#bbb4a8" stroke-width="3"/><path d="M480 202v166m-96-133 34 155m162-135-28 133" fill="none" stroke="#c9c3b8" stroke-width="2"/>`
  if (type === 'shirt') return `${shirt}${embroidery === 'cross' ? '<path d="M553 374v29m-14-14h28" stroke="#9a624a" stroke-width="4" stroke-linecap="round"/>' : detailFlower(562, 376, .75)}${embroideredName('A', 565, 420, 18)}`
  if (type === 'coat') return `${coat}<path d="M558 361v26m-13-13h26" stroke="#9a624a" stroke-width="3" stroke-linecap="round"/>${embroideredName('Dra. Clara', 565, 424, 13)}`
  if (type === 'apron') return `${apron}${embroideredName('atelier', 480, 414, 22, '#886348')}${detailFlower(526, 433, .45, '#aa7957')}`
  if (type === 'tote') return `${tote}${detailFlower(480, 391, 1.2, '#92714f')}${embroideredName('A', 480, 464, 22)}`
  if (type === 'cap') return `${cap}${embroideredName('casa', 480, 339, 23, '#b58b62')}`
  return `${shirt}${embroideredName('Alba', 565, 419, 15)}`
}

function machine() {
  return `<ellipse cx="489" cy="565" rx="311" ry="36" fill="#71695d" opacity=".13"/><g filter="url(#shadow)">
    <path d="M218 497h547v49H218z" fill="#35413d"/><path d="M269 543h39v49h-39zm416 0h39v49h-39z" fill="#242c29"/>
    <path d="M298 213c0-31 25-56 56-56h245c50 0 91 41 91 91v53H501v-45H354v55h-56v-98Z" fill="url(#ink)"/>
    <path d="M369 182h236c21 0 39 17 39 39v18H370v-57Z" fill="#46544d"/><path d="M333 284h358v30H333z" fill="#222a27"/>
    <path d="M379 284h57v213h-57zm254-43h41v256h-41z" fill="#252d2a"/><path d="M414 318h197v28H414z" fill="#56625b"/>
    <circle cx="554" cy="212" r="29" fill="#c4a175"/><circle cx="554" cy="212" r="17" fill="#29312e"/><path d="M568 225 633 293" stroke="#d0aa77" stroke-width="9" stroke-linecap="round"/>
    <rect x="467" y="366" width="209" height="129" rx="3" fill="#d6d0c4" stroke="#7c8179" stroke-width="8"/><circle cx="571" cy="431" r="74" fill="none" stroke="#aa9b84" stroke-width="9"/><circle cx="571" cy="431" r="62" fill="none" stroke="#e8e0d2" stroke-width="5"/><path d="M505 435c17-27 37-38 64-35 27 3 41 15 66 36" fill="none" stroke="#8c664b" stroke-width="3" stroke-dasharray="2 4"/>
    ${detailFlower(571, 423, .95, '#8d7056')}
    <path d="M664 376v81" stroke="#d1b184" stroke-width="5" stroke-linecap="round"/><circle cx="663" cy="462" r="6" fill="#dec08e"/>
    <rect x="348" y="235" width="34" height="9" rx="4" fill="#d4b27e"/><circle cx="354" cy="210" r="8" fill="#bb8e5e"/>
  </g><path d="M233 574h547" stroke="#b8a98e" stroke-width="2" stroke-dasharray="2 9" opacity=".7"/>`
}

function swaddle(variant = 0) {
  const tint = variant % 3 === 1 ? '#d6dbd2' : variant % 3 === 2 ? '#e9dacf' : '#ebe4d9'
  const greeting = ['Lia', 'bem-vinda', 'cheguei'][variant % 3]
  const flowerColor = ['#b17f58', '#75867a', '#a66f69'][variant % 3]
  return `<g filter="url(#shadow)"><path d="M233 418 336 238q18-28 49-18l344 77q37 8 43 46l-37 215-479-44-23-74Z" fill="${tint}" stroke="#c8c0b4" stroke-width="3"/><path d="m238 438 508 50-12 70-476-41-22-79Z" fill="#f7f3ec" stroke="#d0c9bd" stroke-width="3"/><path d="m335 241 132 55-77 91-153-46Z" fill="#f6f2ea" stroke="#d2cbbf" stroke-width="3"/><path d="M306 399c101 55 245 82 437 78" fill="none" stroke="#b8ad9d" stroke-width="2" stroke-dasharray="3 8"/>${detailFlower(487, 381, .9, flowerColor)}${detailFlower(559, 419, .54, '#859185')}${embroideredName(greeting, 482, 456, 18, '#758178')}</g>`
}

function atelier() {
  return `<path d="M0 500h960v220H0z" fill="#9a8872" opacity=".36"/><path d="M77 506V120h806v386" fill="none" stroke="#b9ad9c" stroke-width="4"/><path d="M78 237h805M78 395h805" stroke="#b9ad9c" stroke-width="4"/><path d="M115 225h726m-727 158h727" stroke="#80786c" stroke-opacity=".35" stroke-width="2"/>
    ${[0,1,2,3,4,5].map((i) => { const x=150+i*119; const h=117+(i%3)*17; const colors=['#a97b56','#78877b','#c1b4a0','#8a6b55','#6e7d71','#c19567']; return `<g transform="translate(${x} ${238-h})"><path d="M16 ${h-74}h58l10 59q-3 16-39 17-36-1-39-17l10-59Z" fill="${colors[i]}"/><path d="M21 ${h-77}q0-12 24-12t24 12v12H21z" fill="#e9e3d9"/><path d="M30 ${h-62}v47m20-47v47" stroke="#fff" stroke-opacity=".3" stroke-width="3"/></g>`; }).join('')}
    ${[0,1,2,3].map((i) => `<g transform="translate(${178+i*155} 405)"><path d="M0 61 18 0h81l18 61Z" fill="${['#e5dfd4','#cfb797','#ddd8cd','#b1b9ac'][i]}"/><path d="M18 0h81M9 34h98" stroke="#b8ad9e" stroke-width="2"/><path d="M47 14v35" stroke="#8a7056" stroke-width="2" stroke-dasharray="2 5"/></g>`).join('')}
    <path d="M101 594h758" stroke="#eee7dc" stroke-width="3"/><path d="M157 590v54m654-54v54" stroke="#63594c" stroke-width="8"/>`
}

function render(kind, variant = 0) {
  let art
  if (kind === 'machine') art = machine()
  else if (kind === 'atelier') art = atelier()
  else if (kind === 'swaddle') art = swaddle(variant)
  else art = garment(kind, kind === 'coat' ? 'cross' : 'flower', variant % 2 ? 'sage' : 'cloth')
  const decor = `<path d="M0 92h110M850 92h110M0 630h130m700 0h130" stroke="#9f896e" stroke-opacity=".26" stroke-width="2" stroke-dasharray="2 8"/><circle cx="90" cy="92" r="3" fill="#9e744b" opacity=".5"/><circle cx="870" cy="630" r="3" fill="#9e744b" opacity=".5"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 720" role="img" aria-label="Ilustração editorial de bordado computadorizado" preserveAspectRatio="xMidYMid slice">${defs}<rect width="960" height="720" fill="#eee9df"/>${background(variant % 2 ? '#d8ddd4' : '#e4d7c8')}<rect width="960" height="720" fill="url(#weave)" opacity=".55"/><path d="M76 118h808v484H76z" fill="none" stroke="#fbf9f4" stroke-opacity=".56" stroke-width="2"/>${decor}<g>${art}</g></svg>`
}

const assets = {
  'hero-machine.svg': ['machine', 0],
  'service-camisas.svg': ['shirt', 0],
  'service-jalecos.svg': ['coat', 0],
  'service-fraldas.svg': ['swaddle', 0],
  'service-personalizados.svg': ['tote', 1],
  'portfolio-01.svg': ['shirt', 1],
  'portfolio-02.svg': ['coat', 0],
  'portfolio-03.svg': ['swaddle', 1],
  'portfolio-04.svg': ['apron', 0],
  'portfolio-05.svg': ['cap', 1],
  'portfolio-06.svg': ['swaddle', 2],
  'machines-detail.svg': ['machine', 1],
  'about-atelier.svg': ['atelier', 0],
}

for (const [name, [kind, variant]] of Object.entries(assets)) {
  writeFileSync(new URL(name, output), render(kind, variant), 'utf8')
}
