// Generates public/og.png (1200×630, LinkedIn preview) and public/apple-touch-icon.png.
// Run with `npm run images` after changing the name or the one-line description.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

const name = 'Miro Järvinen';
const line1 = 'Space software student building a CubeSat';
const line2 = 'on-board computer simulator and a LoRa';
const line3 = 'satellite ground station.';
const tags = 'FLIGHT SOFTWARE · GROUND STATIONS · TESTING';

const grid = Array.from({ length: 31 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="630"/>`).join('') +
  Array.from({ length: 16 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="1200" y2="${i * 40}"/>`).join('');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#fafaf8"/>
  <g stroke="#16181d" stroke-opacity="0.05" stroke-width="1">${grid}</g>
  <rect x="80" y="80" width="8" height="470" fill="#1f4fbf"/>
  <text x="128" y="150" font-family="Menlo, monospace" font-size="24" letter-spacing="3" fill="#545b67">${tags}</text>
  <text x="128" y="262" font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="88" font-weight="700" fill="#16181d">${name}</text>
  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" font-size="40" fill="#16181d">
    <text x="128" y="360">${line1}</text>
    <text x="128" y="414">${line2}</text>
    <text x="128" y="468">${line3}</text>
  </g>
  <g fill="none" stroke="#1f4fbf" stroke-width="3">
    <circle cx="1010" cy="470" r="70" stroke-dasharray="14 10"/>
  </g>
  <circle cx="1010" cy="470" r="20" fill="#1f4fbf"/>
  <circle cx="1060" cy="420" r="11" fill="#1f4fbf"/>
</svg>`;

await sharp(Buffer.from(og)).png().toFile('public/og.png');

const favicon = await readFile('public/favicon.svg');
await sharp(favicon, { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');

console.log('Wrote public/og.png and public/apple-touch-icon.png');
