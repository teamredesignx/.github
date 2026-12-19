// Generates the featured card, grid cards and CTA banner for the org profile.
// Run: node scripts/gen-cards.mjs
import fs from 'fs';
import { gridCard, heroCard, nextBanner } from './cards.mjs';
const out = 'assets/';
fs.writeFileSync(out + 'f-shiftline.svg', heroCard({
  title: 'Shiftline',
  tagline: 'Open right. Close clean. Prove it every shift.',
  desc: 'Phone-friendly opening and closing checklists with temperature logs, signatures and PDF reports. No logins.',
  tags: ['Next.js', 'React', 'TypeScript'],
  color: '#B5D86A',
}));
const grid = [
  ['hotel', 'Hotel Hera Lodge', 'Hotel · Kathmandu', 'Official website of a hotel in Tilganga, Kathmandu.', ['Next.js 16', 'React 19'], '#2EBD74'],
  ['reservations', 'HHL Reservations', 'Guest bookings', 'Online guest reservations for Hotel Hera Lodge.', ['Next.js', 'PWA'], '#B5D86A'],
  ['teamredesign', 'Team Redesign', 'Redesign studio', 'Our own site: we redesign confusing websites.', ['Next.js 16', 'React 19'], '#6EE7A8'],
  ['foldline', 'Foldline Studio', 'Sample project', 'A fictitious web design studio site, built as a sample.', ['Next.js 16', 'Tailwind 4'], '#3DE08A'],
  ['pragati', 'Digital Pragati', 'Lead generation', 'Lead-gen sites for Nepali businesses.', ['Next.js', 'Backend'], '#E2FF7A'],
  ['sitebazaar', 'SiteBazaar', 'Marketplace', 'A website marketplace styled like an auction house.', ['Next.js', 'GSAP'], '#6EE7A8'],
];
grid.forEach(([id, title, kind, desc, tags, color], i) => fs.writeFileSync(`${out}g-${id}.svg`, gridCard({ n: i + 2, title, kind, desc, tags, color })));
fs.writeFileSync(out + 'w-next.svg', nextBanner({ line1: 'Your site is next', line2: 'Tell us what is holding your website back.' }));
