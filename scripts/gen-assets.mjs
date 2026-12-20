// Generates the SVGs used by profile/README.md in the style of teamredesign.com. Run: node scripts/gen-assets.mjs
import fs from 'fs';
const out = 'assets/';
const INK = '#15151b', PAPER = '#f2f2ef', INDIGO = '#5b5bf0', SOFT = '#a9abc9';
const sans = `font-family="Archivo,'Helvetica Neue',Helvetica,Arial,sans-serif"`;
const mono = `font-family="'JetBrains Mono',Consolas,monospace"`;
const esc = (s) => s.replace(/&(?!amp;)/g, '&amp;');
const wrap = (t, n) => { const l = []; let c = ''; for (const w of t.split(' ')) { if ((c + ' ' + w).trim().length > n) { l.push(c); c = w; } else c = (c + ' ' + w).trim(); } if (c) l.push(c); return l; };
const svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}"><defs><radialGradient id="g" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${INDIGO}" stop-opacity=".55"/><stop offset="1" stop-color="${INDIGO}" stop-opacity="0"/></radialGradient></defs>${body}</svg>`;
const logoGif = fs.readFileSync(out + 'logo-hero.gif').toString('base64'); // built by scripts/build-logo.py

// Hero: ink panel, indigo glow, light/bold headline, floating pills, cream button.
const pill = (x, y, t, w) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="44" rx="22" fill="${PAPER}"/><circle cx="24" cy="22" r="9" fill="${INDIGO}"/><text x="44" y="29" ${sans} font-size="18" font-weight="600" fill="${INK}">${t}</text></g>`;
fs.writeFileSync(out + 't-hero.svg', svg(1200, 460, 'Team Redesign: we redesign confusing websites. Send us your link and we will make it clear and easy to use.', `<clipPath id="c"><rect width="1200" height="460" rx="24"/></clipPath><g clip-path="url(#c)">
<rect width="1200" height="460" fill="${INK}"/><ellipse cx="930" cy="300" rx="420" ry="300" fill="url(#g)"/>
<clipPath id="lc"><rect x="64" y="56" width="300" height="86" rx="14"/></clipPath>
<image href="data:image/gif;base64,${logoGif}" x="64" y="56" width="300" height="86" clip-path="url(#lc)" preserveAspectRatio="xMidYMid slice"/>
<text x="62" y="250" ${sans} font-size="86" fill="${PAPER}" letter-spacing="-3"><tspan font-weight="300">We</tspan><tspan font-weight="800" dx="24">redesign</tspan></text>
<text x="62" y="335" ${sans} font-size="86" font-weight="300" fill="${PAPER}" letter-spacing="-3">confusing websites</text>
<text x="64" y="385" ${sans} font-size="24" fill="${SOFT}">Send us your link. We'll make it clear and easy to use.</text>
<g transform="translate(64 408)"><rect width="270" height="0" fill="none"/></g>
${pill(800, 58, 'Opens in 0.4s', 210)}${pill(930, 118, 'Clear in five words', 232)}${pill(860, 178, 'Easy on phones', 218)}</g>`));

// Work row: cream card, indigo index, title + one line, domain and "view live site" pill.
const rowSvg = (n, title, desc, domain) => svg(1200, 120, `${title}: ${desc} (${domain})`, `<rect width="1200" height="120" rx="20" fill="${PAPER}"/>
<text x="44" y="72" ${mono} font-size="22" font-weight="700" fill="${INDIGO}">${String(n).padStart(2, '0')}</text>
<text x="104" y="55" ${sans} font-size="34" font-weight="800" fill="${INK}" letter-spacing="-.5">${esc(title)}</text>
<text x="104" y="90" ${sans} font-size="21" fill="#5b5b66">${esc(desc)}</text>
<text x="876" y="50" text-anchor="end" ${mono} font-size="17" fill="#6b6b78">${esc(domain)}</text>
<g transform="translate(900 38)"><rect width="260" height="46" rx="23" fill="${INK}"/><text x="130" y="30" text-anchor="middle" ${sans} font-size="16" font-weight="700" letter-spacing="1.5" fill="${PAPER}">VIEW LIVE SITE ↗</text></g>`);
[['shiftline', 'Shiftline', 'Shift checklists for hospitality teams', 'shiftline.teamredesign.com'],
 ['hotel', 'Hotel Hera Lodge', 'Hotel website, Kathmandu', 'hotelheralodge.com'],
 ['reservations', 'HHL Reservations', 'Online guest reservations', 'reserve.hotelheralodge.com'],
 ['teamredesign', 'Team Redesign', 'Website redesign studio', 'teamredesign.com']]
  .forEach(([id, t, d, dom], i) => fs.writeFileSync(`${out}t-${id}.svg`, rowSvg(i + 1, t, d, dom)));

// How it works: three numbered columns on ink.
const steps = [['1', 'Send us your link', 'Just email the address of your website. That is it to start.'], ['2', 'We redesign it', "We work out what's confusing, then design and build a better version."], ['3', 'Your new site goes live', 'We put it online and check that everything works.']];
fs.writeFileSync(out + 't-steps.svg', svg(1200, 270, 'How it works: 1 send us your link, 2 we redesign it, 3 your new site goes live.', `<rect width="1200" height="270" rx="24" fill="${INK}"/><ellipse cx="1100" cy="270" rx="360" ry="170" fill="url(#g)" opacity=".6"/>
${steps.map(([n, t, d], i) => `<g transform="translate(${64 + i * 376} 0)"><circle cx="24" cy="68" r="24" fill="${INDIGO}"/><text x="24" y="77" text-anchor="middle" ${sans} font-size="26" font-weight="800" fill="#fff">${n}</text><text y="140" ${sans} font-size="29" font-weight="800" fill="${PAPER}" letter-spacing="-.5">${esc(t)}</text>${wrap(d, 34).map((l, j) => `<text y="${176 + j * 26}" ${sans} font-size="19" fill="${SOFT}">${esc(l)}</text>`).join('')}</g>`).join('')}`));

// Closing call to action.
fs.writeFileSync(out + 't-cta.svg', svg(1200, 240, 'Is your website confusing? Email contact@teamredesign.com', `<rect width="1200" height="240" rx="24" fill="${INK}"/><ellipse cx="600" cy="250" rx="520" ry="150" fill="url(#g)" opacity=".7"/>
<text x="600" y="84" text-anchor="middle" ${sans} font-size="46" font-weight="800" fill="${PAPER}" letter-spacing="-1">Is your website confusing?</text>
<text x="600" y="126" text-anchor="middle" ${sans} font-size="22" fill="${SOFT}">Tell us about your website, and we'll help you take the next step.</text>
<g transform="translate(400 154)"><rect width="400" height="52" rx="26" fill="${PAPER}"/><text x="200" y="34" text-anchor="middle" ${mono} font-size="20" font-weight="700" fill="${INK}">contact@teamredesign.com</text></g>`));
