/**
 * Merender public/og.png (1200×630) dari komponen satori, memakai font yang
 * sama dengan situs. Jalankan ulang dengan `bun run og` setiap kali copy berubah.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontFile = (name) => readFile(path.join(root, 'scripts/fonts', name));

const [display, mono] = await Promise.all([
  fontFile('archivo-black.ttf'),
  fontFile('jetbrains-mono-400.ttf'),
]);

const el = (type, style, children) => ({ type, props: { style, children } });

const label = {
  fontFamily: 'JetBrains Mono',
  fontSize: 13,
  letterSpacing: '0.09em',
  color: 'rgba(255,255,255,0.7)',
};

const gridLine = (axis, at) =>
  el('div', {
    position: 'absolute',
    display: 'flex',
    ...(axis === 'v'
      ? { left: `${at}%`, top: '0px', width: '1px', height: '630px' }
      : { top: `${at}%`, left: '0px', height: '1px', width: '1200px' }),
    backgroundColor: 'rgba(255,255,255,0.08)',
  });

const headline = {
  fontFamily: 'Archivo Black',
  fontSize: 96,
  lineHeight: 0.92,
  letterSpacing: '-0.035em',
  color: '#ffffff',
};

const card = el(
  'div',
  {
    display: 'flex',
    position: 'relative',
    boxSizing: 'border-box',
    width: '1200px',
    height: '630px',
    backgroundColor: '#0039c8',
    overflow: 'hidden',
  },
  [
    gridLine('v', 25),
    gridLine('v', 50),
    gridLine('v', 75),
    gridLine('h', 33),
    gridLine('h', 66),
    el(
      'div',
      {
        display: 'flex',
        position: 'absolute',
        left: '26px',
        top: '26px',
        width: '1148px',
        height: '566px',
        boxSizing: 'border-box',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: '1px solid rgba(255,255,255,0.38)',
        borderRadius: '22px',
        padding: '36px 44px',
        fontFamily: 'JetBrains Mono',
      },
      [
        el('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'center' }, [
          el('span', { display: 'flex', ...label }, 'ROIYAN — UI/UX DESIGNER'),
          el('span', { display: 'flex', ...label, color: '#afff00' }, 'MALANG, INDONESIA'),
        ]),
        el('div', { display: 'flex', flexDirection: 'column', ...headline }, [
          el('div', { display: 'flex' }, 'DESIGNER WITH'),
          el('div', { display: 'flex', gap: '0.24em' }, [
            el('span', { display: 'flex' }, 'AN'),
            el('span', { display: 'flex', color: '#afff00' }, "ENGINEER'S"),
          ]),
          el('div', { display: 'flex' }, 'MINDSET.'),
        ]),
        el(
          'div',
          {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(255,255,255,0.28)',
            paddingTop: '16px',
          },
          [
            el('span', { display: 'flex', ...label, color: 'rgba(255,255,255,0.62)' }, 'ROIYAN.DESIGN / 04 CASE STUDIES'),
            el(
              'span',
              {
                display: 'flex',
                ...label,
                color: '#0039c8',
                backgroundColor: '#afff00',
                padding: '8px 14px',
                borderRadius: '999px',
              },
              'UI/UX · VISUAL · BUILD'
            ),
          ]
        ),
      ]
    ),
    el('div', {
      position: 'absolute',
      left: '0px',
      bottom: '0px',
      display: 'flex',
      width: '1200px',
      height: '10px',
      backgroundColor: '#afff00',
    }),
  ]
);

const svg = await satori(card, {
  width: 1200,
  height: 630,
  fonts: [
    { name: 'Archivo Black', data: display, weight: 900, style: 'normal' },
    { name: 'JetBrains Mono', data: mono, weight: 400, style: 'normal' },
  ],
});

const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
await writeFile(path.join(root, 'public/og.png'), png);
console.log(`public/og.png — ${png.length.toLocaleString()} bytes`);
