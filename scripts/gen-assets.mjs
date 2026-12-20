// Generates the SVGs used by profile/README.md. Run: node scripts/gen-assets.mjs
import fs from 'fs';
import { orgHero, row, steps } from './ui.mjs';
const out = 'assets/';
const logoGif = fs.readFileSync(out + 'logo-hero.gif').toString('base64'); // built by scripts/build-logo.py

fs.writeFileSync(out + 'masthead.svg', orgHero({
  logoGif,
  lead: 'We redesign',
  accent: 'confusing websites.',
  sub: "Send us your link. We'll make it clear and easy to use.",
  ticks: ['Clear in five words', 'Easy on phones', 'Quick to open'],
}));

const work = [
  ['shiftline', 'Shiftline', 'Digital shift checklists for hospitality teams. PDF reports, no logins.', 'Next.js · React · TypeScript', 'shiftline.teamredesign.com', '#B5D86A'],
  ['hotel', 'Hotel Hera Lodge', 'Official website of a hotel in Tilganga, Kathmandu.', 'Next.js · React · TypeScript', 'hotelheralodge.com', '#3DE08A'],
  ['reservations', 'HHL Reservations', 'Online guest reservations for Hotel Hera Lodge.', 'Next.js · PWA · Apps Script', 'reserve.hotelheralodge.com', '#6EE7A8'],
  ['teamredesign', 'Team Redesign', 'Website redesign studio. We redesign confusing websites.', 'Next.js · React · TypeScript', 'teamredesign.com', '#E2FF7A'],
];
work.forEach(([id, title, desc, stack, domain, accent], i) => fs.writeFileSync(`${out}r-${id}.svg`, row({ n: i + 1, title, desc, stack, domain, accent })));

fs.writeFileSync(out + 'steps.svg', steps([
  { n: '01', title: 'Send your link', desc: 'Email us the address of your website and what bothers you about it.' },
  { n: '02', title: 'We redesign it', desc: 'We work out what is confusing, then design and build a better version.' },
  { n: '03', title: 'Go live', desc: 'We put your new site online and check that everything works.' },
]));
