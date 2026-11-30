// Иконки для браузерной версии (PWA) из assets/*.svg
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('icons', { recursive: true });
const round = s => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}"><rect width="${s}" height="${s}" rx="${s * 0.22}" fill="#fff"/></svg>`);
async function rounded(size, out) {
  const img = await sharp('assets/icon.svg').resize(size, size).png().toBuffer();
  await sharp(img).composite([{ input: round(size), blend: 'dest-in' }]).png().toFile(out);
}
await rounded(192, 'icons/icon-192.png');
await rounded(512, 'icons/icon-512.png');
await sharp('assets/icon.svg').resize(512, 512).png().toFile('icons/maskable-512.png');
await sharp('assets/icon.svg').resize(180, 180).png().toFile('icons/apple-touch-icon.png');
// исходники для @capacitor/assets (иконка Android и заставка)
for (const n of ['icon-foreground', 'icon-background', 'splash', 'splash-dark']) {
  const size = n.startsWith('splash') ? 2732 : 1024;
  await sharp(`assets/${n}.svg`).resize(size, size).png().toFile(`assets/${n}.png`);
}
await sharp('assets/icon.svg').resize(1024, 1024).png().toFile('assets/icon-only.png');
console.log('icons ok');
