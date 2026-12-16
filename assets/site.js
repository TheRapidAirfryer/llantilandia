/* Llantilandia · prototipo del sitio. Datos y precios de ejemplo. */
const LL = (() => {
  const WA = '50496064209';
  const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let uid = 0;

  /* Llanta dibujada en SVG: tread 'road' | 'at' | 'hd'; rim 'silver' | 'black' | 'steel' */
  function tire({ tread = 'road', rim = 'silver', spokes = 5, label = '' } = {}) {
    const id = 't' + (++uid);
    const rimStops = { silver: ['#ffffff', '#9a9a9a'], black: ['#8a8a8a', '#1e1e1e'], steel: ['#e8e8e8', '#b8b8b8'] }[rim];
    const dash = { road: '5 3.2', at: '11 5', hd: '8 4' }[tread];
    const w = { road: 9, at: 13, hd: 11 }[tread];
    let sp = '';
    if (rim === 'steel') {
      for (let i = 0; i < 8; i++) sp += `<circle cx="100" cy="72" r="5" fill="#2a2a2a" transform="rotate(${i * 45} 100 100)"/>`;
    } else {
      for (let i = 0; i < spokes; i++) {
        const a = i * 360 / spokes;
        sp += spokes > 6
          ? `<path d="M98 46h4l3 38h-10z" fill="url(#${id}r)" transform="rotate(${a} 100 100)"/>`
          : `<path d="M95 45h10l6 41H89z" fill="url(#${id}r)" transform="rotate(${a} 100 100)"/><path d="M95 45h3l-1 41h-8z" fill="rgba(0,0,0,.18)" transform="rotate(${a} 100 100)"/>`;
      }
    }
    let lugs = '';
    for (let i = 0; i < 5; i++) lugs += `<circle cx="100" cy="90" r="2.2" fill="#555" transform="rotate(${i * 72} 100 100)"/>`;
    const txt = label ? `<path id="${id}p" d="M100,100 m-76,0 a76,76 0 1,1 152,0" fill="none"/><text font-family="Archivo,sans-serif" font-weight="800" font-size="10" fill="#4a4a4a" letter-spacing="2" text-anchor="middle"><textPath href="#${id}p" startOffset="50%">${esc(label)}</textPath></text>` : '';
    return `<svg viewBox="0 0 200 200" role="img" aria-label="Llanta">
<defs><radialGradient id="${id}g" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#3d3d3d"/><stop offset=".7" stop-color="#171717"/><stop offset="1" stop-color="#050505"/></radialGradient>
<linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${rimStops[0]}"/><stop offset="1" stop-color="${rimStops[1]}"/></linearGradient></defs>
<circle cx="100" cy="100" r="98" fill="url(#${id}g)"/>
<circle cx="100" cy="100" r="${98 - w / 2}" fill="none" stroke="#0a0a0a" stroke-width="${w}" stroke-dasharray="${dash}"/>
<circle cx="100" cy="100" r="${98 - w - 1}" fill="none" stroke="#2c2c2c" stroke-width="1.4"/>
<path d="M30 62a78 78 0 0 1 52-40" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="6" stroke-linecap="round"/>
${txt}
<circle cx="100" cy="100" r="61" fill="url(#${id}r)"/>
<circle cx="100" cy="100" r="55" fill="${rim === 'steel' ? '#cfcfcf' : '#1b1b1b'}"/>
${sp}
<circle cx="100" cy="100" r="17" fill="url(#${id}r)" stroke="rgba(0,0,0,.35)"/>${lugs}
<circle cx="100" cy="100" r="6.5" fill="#e30613"/>
</svg>`;
  }

  const IMG = 'assets/img/llanta-default.webp';
  const img = (x, alt) => `<img src="${x && x.img || IMG}" srcset="${x && x.img || 'assets/img/llanta-default-400.webp 400w, ' + IMG + ' 800w'}" sizes="(max-width:760px) 45vw, 280px" alt="${esc(alt || 'Llanta')}" loading="lazy" width="800" height="800">`;
  const BRANDS = {
    Giti: '<span class="bl giti">Giti</span>',
    GTRadial: '<span class="bl gt"><span>GT</span>RADIAL</span>',
    Goodyear: '<span class="bl gy">GOODYEAR</span>',
    Savero: '<span class="bl sv">SAVERO</span>',
    Adventuro: '<span class="bl ad">ADVENTURO</span>'
  };
  const badge = (b, sm) => (BRANDS[b] || `<span class="bl">${esc(b)}</span>`).replace('class="bl', `class="bl${sm ? ' sm' : ''}`);

  /* Catálogo de ejemplo: modelos reales de las marcas, precios ficticios */
  const P = [
    { b: 'Giti', m: 'GitiComfort 228', w: 205, p: 55, r: 16, t: 'auto', d: 'Silenciosa y cómoda para ciudad y carretera.', pr: 1950, old: 0, tags: ['top'], tread: 'road', rim: 'silver', sp: 5 },
    { b: 'Giti', m: 'GitiXcursion XT71', w: 265, p: 70, r: 17, t: '4x4', d: 'Todo terreno con agarre en lodo y grava.', pr: 4350, old: 4890, tags: ['top', 'oferta', 'pickup'], tread: 'at', rim: 'black', sp: 6 },
    { b: 'GTRadial', m: 'Champiro FE2', w: 195, p: 65, r: 15, t: 'auto', d: 'Bajo consumo de combustible y larga duración.', pr: 1650, old: 1850, tags: ['top', 'oferta'], tread: 'road', rim: 'silver', sp: 10 },
    { b: 'Goodyear', m: 'Wrangler Workhorse AT', w: 245, p: 75, r: 16, t: '4x4', d: 'Resistente para trabajo pesado y campo.', pr: 4690, old: 0, tags: ['top', 'pickup'], tread: 'at', rim: 'black', sp: 5 },
    { b: 'Savero', m: 'Savero HT2', w: 265, p: 65, r: 17, t: 'pickup', d: 'Carretera para pickup y SUV, rodaje suave.', pr: 3790, old: 0, tags: ['pickup'], tread: 'road', rim: 'black', sp: 6 },
    { b: 'Adventuro', m: 'Adventuro AT3', w: 245, p: 70, r: 16, t: '4x4', d: 'Todo terreno con banda reforzada.', pr: 3990, old: 4390, tags: ['oferta', 'pickup'], tread: 'at', rim: 'silver', sp: 6 },
    { b: 'Goodyear', m: 'Assurance MaxLife', w: 215, p: 60, r: 16, t: 'auto', d: 'Más kilómetros por llanta, ideal para taxi y uso diario.', pr: 2450, old: 0, tags: [], tread: 'road', rim: 'silver', sp: 10 },
    { b: 'Giti', m: 'GitiSynergy H2', w: 185, p: 65, r: 14, t: 'auto', d: 'Económica y segura en lluvia.', pr: 1290, old: 1450, tags: ['oferta'], tread: 'road', rim: 'steel', sp: 0 },
    { b: 'GTRadial', m: 'Línea camión y bus', w: 1100, p: 0, r: 22, t: 'camion', d: 'Para camión y bus en rutas largas.', pr: 7900, old: 0, tags: [], tread: 'hd', rim: 'steel', sp: 0 },
    { b: 'Giti', m: 'GitiControl P10', w: 225, p: 45, r: 18, t: 'auto', d: 'Deportiva, gran respuesta en curvas.', pr: 3150, old: 0, tags: [], tread: 'road', rim: 'black', sp: 5 }
  ];
  const slug = x => (x.b + '-' + x.m).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const size = x => x.p ? `${x.w}/${x.p} R${x.r}` : `${x.w} R${x.r}`;
  const L = n => 'L ' + n.toLocaleString('en-US');

  function card(x) {
    const s = size(x);
    const pct = x.old ? Math.round((1 - x.pr / x.old) * 100) : 0;
    return `<article class="card">
<a class="pic" href="producto.html#${slug(x)}" aria-label="Ver ${esc(x.m)}">${badge(x.b, 1)}${pct ? `<span class="off">-${pct}%</span>` : ''}${img(x, x.b + ' ' + x.m + ' ' + s)}</a>
<div class="body"><h3><a href="producto.html#${slug(x)}" style="text-decoration:none">${esc(x.b === 'Savero' || x.b === 'Adventuro' ? 'GTRadial ' + x.m : x.m)}</a></h3><span class="size">${s}</span><p>${esc(x.d)}</p>
<div class="price"><b>${L(x.pr)}</b>${x.old ? `<s>${L(x.old)}</s>` : ''}<small>c/u, ISV incluido</small></div></div>
<div class="acts"><a class="btn wa" href="${wa(`Hola, quiero cotizar ${x.b} ${x.m} ${s}`)}" target="_blank" rel="noopener">Cotizar</a><a class="btn o" href="producto.html#${slug(x)}">Detalles</a></div>
</article>`;
  }

  const NAV = [['index.html', 'Inicio'], ['llantas.html', 'Llantas'], ['servicios.html', 'Servicios'], ['sucursales.html', 'Sucursales'], ['promociones.html', 'Promociones'], ['flotas.html', 'Flotas'], ['nosotros.html', 'Nosotros'], ['contacto.html', 'Contacto']];

  /* Tiendas conocidas por fuentes públicas; confirmar direcciones y horarios con el cliente */
  const S = [
    { c: 'San Pedro Sula', n: 'Bulevar Los Próceres', a: 'Blvd. Los Próceres', sun: true },
    { c: 'San Pedro Sula', n: 'Fernández Guzmán', a: '11 ave, 2-3 calle S.E., Col. Fernández Guzmán', tel: '2550-9142' },
    { c: 'Tegucigalpa', n: 'Anillo Periférico', a: 'Anillo Periférico, frente al Colegio de Ingenieros' },
    { c: 'La Ceiba', n: 'La Ceiba', a: 'Dirección por confirmar' },
    { c: 'El Progreso', n: 'El Progreso', a: 'Dirección por confirmar' },
    { c: 'Siguatepeque', n: 'Siguatepeque', a: 'Dirección por confirmar' },
    { c: 'Puerto Cortés', n: 'Puerto Cortés', a: 'Dirección por confirmar' },
    { c: 'Tocoa', n: 'Tocoa', a: 'Dirección por confirmar' },
    { c: 'Choluteca', n: 'Choluteca', a: 'Dirección por confirmar' }
  ];
  const HRS = 'Lunes a viernes 7:30 a 5:00 · Sábado 7:30 a 3:00';
  const maps = q => `https://www.google.com/maps/search/${encodeURIComponent('Llantilandia ' + q)}`;
  const LOGO = '<a class="logo" href="index.html" aria-label="Llantilandia, inicio"><b>llantilandia</b><i>y llegue lejos</i></a>';
  const WAICON = '<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.9c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 .9c.3.1.5.2.5.3.1.2.1.6-.1 1.2z"/></svg>';

  function chrome(current) {
    const h = document.getElementById('hd');
    if (h) h.outerHTML = `<div class="top"><div class="w"><span>Lunes a viernes 7:30 a 5:00 · Sábado 7:30 a 3:00 · Domingos en Blvd. Los Próceres</span><span class="hide">11 tiendas en todo el país</span><a href="${wa('Hola, quiero información de llantas')}" target="_blank" rel="noopener">WhatsApp 9606-4209</a></div></div>
<header class="hd"><div class="w">${LOGO}
<nav class="nav" id="nav" aria-label="Principal">${NAV.map(([u, t]) => `<a href="${u}"${t === current ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<a class="btn wa" href="${wa('Hola, quiero cotizar llantas')}" target="_blank" rel="noopener">Cotizar por WhatsApp</a>
<button class="burger" id="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></div></header>`;
    const f = document.getElementById('ft');
    if (f) f.outerHTML = `<footer class="ft"><div class="w">
<div>${LOGO}<p style="margin:14px 0 0;max-width:34ch">Importadores y distribuidores de llantas en Honduras. Venta al detalle y por mayor, con instalación incluida.</p></div>
<div><b>Tienda</b><a href="llantas.html">Llantas</a><a href="llantas.html">Rines de lujo</a><a href="servicios.html">Servicios</a><a href="promociones.html">Promociones</a></div>
<div><b>Empresa</b><a href="nosotros.html">Nosotros</a><a href="sucursales.html">Sucursales</a><a href="flotas.html">Flotas y mayoreo</a><a href="contacto.html">Contacto</a></div>
<div><b>Contacto</b><a href="tel:+50425509142">(+504) 2550-9142</a><a href="${wa('Hola')}" target="_blank" rel="noopener">WhatsApp 9606-4209</a><a href="mailto:info@llantilandia.com">info@llantilandia.com</a><a href="https://www.instagram.com/llantilandiahonduras/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/llantilandiahn" target="_blank" rel="noopener">Facebook</a></div>
</div><div class="copy"><div class="w" style="padding-block:0">© ${new Date().getFullYear()} Llantilandia Honduras. Prototipo: precios, descuentos y existencias de ejemplo.</div></div></footer>
<a class="waf" href="${wa('Hola, quiero cotizar llantas')}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${WAICON}</a>`;
    const b = document.getElementById('burger'), n = document.getElementById('nav');
    if (b) b.addEventListener('click', () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
  }

  return { slug, tire, img, badge, P, S, HRS, maps, card, size, wa, chrome, esc, L };
})();
