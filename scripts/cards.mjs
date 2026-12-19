// Featured hero card and compact grid cards for the profile READMEs.
// Used by gen-assets.mjs (org profile) and by the personal profile generator.
const font = `font-family="'Segoe UI',Helvetica,Arial,sans-serif"`;
const mono = `font-family="'JetBrains Mono',Consolas,monospace"`;
const esc = (s) => s.replace(/&(?!amp;)/g, '&amp;');
const wrap = (text, n) => {
  const lines = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if ((cur + ' ' + w).trim().length > n) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
};
const defs = `<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#010403"/><stop offset="1" stop-color="#03120A"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3DE08A"/><stop offset=".5" stop-color="#2FE0B0"/><stop offset="1" stop-color="#E2FF7A"/></linearGradient>
<filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="55"/></filter>
<pattern id="d" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff" fill-opacity=".09"/></pattern></defs>`;
const svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${defs}${body}</svg>`;

const chipRow = (tags, c, x0, y, h, fs, pad) => {
  let x = x0;
  return tags.map((t) => {
    const w = Math.round(t.length * fs * 0.62 + pad * 2);
    const s = `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="${h / 2}" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-opacity=".75" stroke-width="1.5"/><text x="${w / 2}" y="${h / 2 + fs * 0.35}" text-anchor="middle" ${mono} font-size="${fs}" font-weight="700" fill="#fff">${esc(t)}</text></g>`;
    x += w + 10;
    return s;
  }).join('');
};

// Compact card for a 3-column grid (rendered at about 280px wide on GitHub).
export function gridCard({ n, title, kind, desc, tags, color: c }) {
  const W = 400, H = 280;
  return svg(W, H, `${title}: ${kind}`, `
<clipPath id="r"><rect width="${W}" height="${H}" rx="18"/></clipPath>
<g clip-path="url(#r)"><rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#d)"/>
<g filter="url(#b)"><ellipse cx="340" cy="20" rx="100" ry="60" fill="${c}" fill-opacity=".3"><animateTransform attributeName="transform" type="translate" values="0 0;-50 25;0 0" dur="9s" repeatCount="indefinite"/></ellipse></g>
<rect width="7" height="${H}" fill="${c}"/>
<text x="28" y="44" ${mono} font-size="17" font-weight="700" fill="${c}" letter-spacing="1.5">${String(n).padStart(2, '0')} / ${esc(kind.toUpperCase())}</text>
<text x="28" y="96" ${font} font-size="36" font-weight="800" fill="#fff" letter-spacing="-.5">${esc(title)}</text>
${wrap(desc, 30).map((l, j) => `<text x="28" y="${134 + j * 27}" ${font} font-size="20" fill="#d7e8de">${esc(l)}</text>`).join('')}
${chipRow(tags, c, 28, 196, 32, 15, 14)}
<text x="28" y="258" ${mono} font-size="17" font-weight="700" fill="${c}">VIEW LIVE ↗</text></g>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="18" fill="none" stroke="${c}" stroke-opacity=".5" stroke-width="1.5"/>`);
}

// Wide featured card with a drawn Shiftline checklist mockup on the right.
export function heroCard({ title, tagline, desc, tags, color: c }) {
  const W = 1200, H = 380;
  const ticket = (x, y, rot, no, kind, name, done, total, stamp) => {
    const pct = done / total;
    return `<g transform="translate(${x} ${y}) rotate(${rot})">
<rect width="250" height="118" rx="8" fill="#F2EFE6"/>
<rect x="0" y="0" width="250" height="118" rx="8" fill="none" stroke="#0b1f14" stroke-opacity=".12"/>
<text x="16" y="26" ${mono} font-size="12" fill="#6b7a70">NO. ${no}</text>
<rect x="168" y="12" width="66" height="22" rx="4" fill="${kind === 'OPENING' ? '#D8452A' : '#13201a'}"/><text x="201" y="28" text-anchor="middle" ${mono} font-size="11" font-weight="700" fill="#fff">${kind}</text>
<text x="16" y="66" ${font} font-size="24" font-weight="800" fill="#0b1f14">${name}</text>
<rect x="16" y="86" width="170" height="10" rx="5" fill="#0b1f14" fill-opacity=".12"/>
<rect x="16" y="86" width="0" height="10" rx="5" fill="#16a34a"><animate attributeName="width" values="0;${Math.round(170 * pct)};${Math.round(170 * pct)}" keyTimes="0;.35;1" dur="6s" repeatCount="indefinite"/></rect>
<text x="234" y="96" text-anchor="end" ${mono} font-size="15" font-weight="700" fill="#0b1f14">${done}/${total}</text>
${stamp ? `<g transform="translate(176 46) rotate(-10)"><rect width="66" height="26" rx="4" fill="none" stroke="#16a34a" stroke-width="2.5"/><text x="33" y="19" text-anchor="middle" ${mono} font-size="13" font-weight="800" fill="#16a34a">DONE</text></g>` : ''}
</g>`;
  };
  return svg(W, H, `${title}: ${tagline}`, `
<clipPath id="r"><rect width="${W}" height="${H}" rx="22"/></clipPath>
<g clip-path="url(#r)"><rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#d)"/>
<g filter="url(#b)"><ellipse cx="980" cy="120" rx="260" ry="130" fill="${c}" fill-opacity=".28"><animateTransform attributeName="transform" type="translate" values="0 0;-120 40;0 0" dur="12s" repeatCount="indefinite"/></ellipse>
<ellipse cx="160" cy="360" rx="240" ry="90" fill="#2EBD74" fill-opacity=".22"/></g>
<rect width="9" height="${H}" fill="${c}"/>
<g transform="translate(60 40)"><rect width="260" height="40" rx="20" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-opacity=".7"/>
<circle cx="22" cy="20" r="6" fill="${c}"><animate attributeName="opacity" values="1;.25;1" dur="2s" repeatCount="indefinite"/></circle>
<text x="42" y="26" ${mono} font-size="15" font-weight="700" fill="${c}" letter-spacing="2">FEATURED · 01</text></g>
<text x="60" y="150" ${font} font-size="78" font-weight="800" fill="#fff" letter-spacing="-2">${esc(title)}</text>
<text x="60" y="198" ${font} font-size="32" font-weight="700" fill="url(#g)">${esc(tagline)}</text>
${wrap(desc, 66).map((l, j) => `<text x="60" y="${240 + j * 30}" ${font} font-size="22" fill="#d7e8de">${esc(l)}</text>`).join('')}
${chipRow(tags, c, 60, 304, 36, 17, 16)}
<text x="470" y="329" ${mono} font-size="20" font-weight="700" fill="${c}">VIEW LIVE ↗</text>
${ticket(740, 40, -5, '01', 'OPENING', 'FOH Opening', 25, 25, true)}
${ticket(850, 150, 4, '03', 'OPENING', 'BOH Opening', 17, 29, false)}
${ticket(720, 236, -2, '02', 'CLOSING', 'FOH Closing', 9, 22, false)}
</g>
<rect x=".75" y=".75" width="${W - 1.5}" height="${H - 1.5}" rx="22" fill="none" stroke="${c}" stroke-opacity=".5" stroke-width="1.5"/>`);
}

// Slim call-to-action banner.
export function nextBanner({ line1, line2 }) {
  const W = 1200, H = 150;
  return svg(W, H, `${line1} ${line2}`, `<clipPath id="r"><rect width="${W}" height="${H}" rx="18"/></clipPath><g clip-path="url(#r)"><rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#d)"/></g>
<rect x="1.5" y="1.5" width="${W - 3}" height="${H - 3}" rx="18" fill="none" stroke="#3DE08A" stroke-opacity=".8" stroke-width="2" stroke-dasharray="8 10"><animate attributeName="stroke-dashoffset" from="0" to="-72" dur="3s" repeatCount="indefinite"/></rect>
<text x="${W / 2}" y="66" text-anchor="middle" ${font} font-size="42" font-weight="800" fill="url(#g)">${esc(line1)}</text>
<text x="${W / 2}" y="108" text-anchor="middle" ${font} font-size="24" fill="#fff">${esc(line2)}</text>`);
}
