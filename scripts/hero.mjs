// Hero banner and rotating tagline for the org profile (called from gen-assets.mjs).
export function heroBanner({ svg, font, mono, logoGif }) {
  const W = 1200, H = 480;
  const messyLines = (y, ws) => ws.map((w, i) => `<rect x="24" y="${y + i * 13}" width="${w}" height="7" rx="3" fill="#7d8a82" fill-opacity=".55"/>`).join('');
  const navDots = Array.from({ length: 9 }, (_, i) => `<rect x="${24 + i * 44}" y="60" width="34" height="6" rx="3" fill="#7d8a82" fill-opacity=".6"/>`).join('');
  const fields = Array.from({ length: 6 }, (_, i) => `<rect x="${24 + (i % 2) * 200}" y="${222 + Math.floor(i / 2) * 18}" width="184" height="12" rx="2" fill="none" stroke="#7d8a82" stroke-opacity=".6"/>`).join('');
  const tiles = ['Home', 'Services', 'Contact'].map((t, i) => `<g transform="translate(${28 + i * 132} 214)"><rect width="120" height="62" rx="14" fill="#2EBD74" fill-opacity=".14" stroke="#3DE08A" stroke-opacity=".7"/><text x="60" y="38" text-anchor="middle" ${font} font-size="19" font-weight="700" fill="#fff">${t}</text></g>`).join('');
  const pill = (t, x, w) => `<g transform="translate(${x} 418)"><rect width="${w}" height="38" rx="19" fill="#2EBD74" fill-opacity=".14" stroke="#3DE08A" stroke-opacity=".6"/><text x="${w / 2}" y="25" text-anchor="middle" ${font} font-size="17" font-weight="700" fill="#E2FF7A">✓ ${t}</text></g>`;
  return svg(W, H, 'Team Redesign: we redesign confusing websites', `
<clipPath id="r"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<clipPath id="win"><rect x="0" y="40" width="440" height="290"/></clipPath>
<clipPath id="wipe"><rect x="0" y="40" width="0" height="290"><animate attributeName="width" values="0;440;440;0;0" keyTimes="0;.42;.55;.97;1" dur="9s" repeatCount="indefinite"/></rect></clipPath>
<g clip-path="url(#r)"><rect width="${W}" height="${H}" fill="url(#bg)"/>
<g filter="url(#b)">
<ellipse cx="220" cy="110" rx="280" ry="130" fill="#2EBD74" fill-opacity=".32"><animateTransform attributeName="transform" type="translate" values="0 0;200 50;60 -20;0 0" dur="16s" repeatCount="indefinite"/></ellipse>
<ellipse cx="700" cy="430" rx="300" ry="110" fill="#1A9E7C" fill-opacity=".34"><animateTransform attributeName="transform" type="translate" values="0 0;-180 -50;120 -20;0 0" dur="19s" repeatCount="indefinite"/></ellipse>
<ellipse cx="1040" cy="90" rx="250" ry="130" fill="#E2FF7A" fill-opacity=".22"><animateTransform attributeName="transform" type="translate" values="0 0;-140 60;40 90;0 0" dur="14s" repeatCount="indefinite"/></ellipse></g>
<rect width="${W}" height="${H}" fill="url(#d)"/>
<g transform="translate(60 34)"><rect width="300" height="40" rx="20" fill="#2EBD74" fill-opacity=".16" stroke="#3DE08A" stroke-opacity=".7"/>
<circle cx="22" cy="20" r="6" fill="#3DE08A"><animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite"/></circle>
<text x="42" y="26" ${mono} font-size="15" font-weight="700" fill="#E2FF7A" letter-spacing="2">WEBSITE REDESIGN STUDIO</text></g>
<clipPath id="lc"><rect x="60" y="96" width="520" height="149" rx="22"/></clipPath>
<image href="data:image/gif;base64,${logoGif}" x="60" y="96" width="520" height="149" clip-path="url(#lc)" preserveAspectRatio="xMidYMid slice"/>
<rect x="60.75" y="96.75" width="518.5" height="147.5" rx="22" fill="none" stroke="#3DE08A" stroke-opacity=".5" stroke-width="1.5"/>
<text x="60" y="318" ${font} font-size="62" font-weight="800" fill="#fff" letter-spacing="-1.5">We redesign</text>
<text x="60" y="384" ${font} font-size="62" font-weight="800" fill="url(#g)" letter-spacing="-1.5">confusing websites.</text>
<rect x="62" y="396" height="5" rx="2.5" fill="url(#g)"><animate attributeName="width" values="0;560;560;0" keyTimes="0;.5;.9;1" dur="5s" repeatCount="indefinite"/></rect>
${pill('Clear in five words', 60, 252)}${pill('Easy on phones', 324, 206)}${pill('Quick to open', 542, 196)}
<g transform="translate(710 62)">
<rect width="440" height="330" rx="18" fill="#07140d" stroke="#3DE08A" stroke-opacity=".55" stroke-width="1.5"/>
<rect width="440" height="40" rx="18" fill="#ffffff" fill-opacity=".06"/><rect y="22" width="440" height="18" fill="#ffffff" fill-opacity=".06"/>
<circle cx="24" cy="20" r="6" fill="#FF5F57"/><circle cx="44" cy="20" r="6" fill="#FEBC2E"/><circle cx="64" cy="20" r="6" fill="#28C840"/>
<rect x="100" y="9" width="250" height="22" rx="11" fill="#ffffff" fill-opacity=".08"/><text x="225" y="25" text-anchor="middle" ${mono} font-size="13" fill="#8FB5A2">yourbrand.com</text>
<g clip-path="url(#win)"><rect y="40" width="440" height="290" fill="#161b18"/>
${navDots}${messyLines(86, [392, 372, 300])}${messyLines(138, [380, 396, 350, 388, 330])}${fields}
<rect x="0" y="290" width="440" height="40" fill="#3a2a14"/><rect x="24" y="304" width="250" height="6" rx="3" fill="#d9a441" fill-opacity=".8"/><rect x="24" y="316" width="180" height="5" rx="2.5" fill="#d9a441" fill-opacity=".5"/><rect x="350" y="300" width="70" height="22" rx="4" fill="#d9a441"/>
<circle cx="404" cy="262" r="17" fill="#D8452A"/><rect x="394" y="257" width="20" height="3" rx="1.5" fill="#fff"/><rect x="394" y="264" width="13" height="3" rx="1.5" fill="#fff"/>
<g transform="translate(364 50)"><rect width="62" height="22" rx="11" fill="#D8452A"/><text x="31" y="15.5" text-anchor="middle" ${mono} font-size="12" font-weight="800" fill="#fff">OLD</text></g></g>
<g clip-path="url(#wipe)"><g clip-path="url(#win)"><rect y="40" width="440" height="290" fill="#03120A"/>
<g transform="translate(28 58)"><rect width="30" height="30" rx="9" fill="url(#g)"/><text x="15" y="21" text-anchor="middle" ${font} font-size="17" font-weight="800" fill="#03120A">y</text><text x="42" y="22" ${font} font-size="19" font-weight="800" fill="#fff">yourbrand</text></g>
<text x="28" y="140" ${font} font-size="34" font-weight="800" fill="#fff" letter-spacing="-.5">What you do,</text>
<text x="28" y="180" ${font} font-size="34" font-weight="800" fill="url(#g)" letter-spacing="-.5">at a glance.</text>
${tiles}
<rect x="28" y="294" width="170" height="26" rx="13" fill="#3DE08A"/><text x="113" y="312" text-anchor="middle" ${font} font-size="14" font-weight="800" fill="#03120A">Get in touch →</text>
<g transform="translate(364 50)"><rect width="62" height="22" rx="11" fill="#2EBD74"/><text x="31" y="15.5" text-anchor="middle" ${mono} font-size="12" font-weight="800" fill="#03120A">NEW</text></g></g>
<g><animateTransform attributeName="transform" type="translate" values="0 0;440 0;440 0;0 0;0 0" keyTimes="0;.42;.55;.97;1" dur="9s" repeatCount="indefinite"/><rect x="-1.5" y="40" width="3" height="290" fill="#E2FF7A"/><rect x="-7" y="40" width="14" height="290" fill="#E2FF7A" fill-opacity=".18"/></g></g>
</g>
</g>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="22" fill="none" stroke="#3DE08A" stroke-opacity=".45" stroke-width="1.5"/>`);
}

export function taglineBanner({ svg, mono, lines }) {
  const W = 1200, H = 130;
  return svg(W, H, lines.map((l) => l.join(' ')).join(' '), `
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="22" fill="#2EBD74" fill-opacity=".06" stroke="#2EBD74" stroke-opacity=".55" stroke-width="1.5"/>
<rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="22" fill="none" stroke="#E2FF7A" stroke-opacity=".8" stroke-width="2" stroke-dasharray="90 1400"><animate attributeName="stroke-dashoffset" values="0;-1490" dur="6s" repeatCount="indefinite"/></rect>
<text x="44" y="78" ${mono} font-size="44" font-weight="700" fill="#3DE08A">&gt;</text>
<text x="${W - 44}" y="78" text-anchor="end" ${mono} font-size="44" font-weight="700" fill="#3DE08A">_<animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite"/></text>
${lines.map(([q, a], i) => `<text x="600" y="76" text-anchor="middle" ${mono} font-size="38" font-weight="700" fill="#fff" opacity="${i === 0 ? 1 : 0}"><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${(i / lines.length).toFixed(3)};${(i / lines.length + 0.03).toFixed(3)};${(i / lines.length + 0.22).toFixed(3)};${(i / lines.length + 0.25).toFixed(3)};1" dur="12s" repeatCount="indefinite"/>${q} <tspan fill="url(#g)">${a}</tspan></text>`).join('')}
<rect x="60" y="108" width="1080" height="4" rx="2" fill="#fff" fill-opacity=".08"/>
<rect x="60" y="108" width="0" height="4" rx="2" fill="url(#g)"><animate attributeName="width" values="0;1080" dur="3s" repeatCount="indefinite"/></rect>`);
}
