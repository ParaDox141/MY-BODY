// Собирает папку www/ для Android-приложения из index.html.
// Шрифты Google заменяются на локальные (папка fonts/), чтобы всё работало без интернета.
import { readFileSync, writeFileSync, rmSync, mkdirSync, cpSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www', { recursive: true });
let html = readFileSync('index.html', 'utf8');
const before = html.length;
html = html
  .replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\n?/, '')
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com\/css2[^"]*">/, '<link rel="stylesheet" href="fonts/fonts.css">')
  .replace(/<link rel="manifest"[^>]*>\n?/, '');
// Отступы от вырезов экрана: Capacitor передаёт их через --safe-area-inset-*, если WebView старый
html = html.replace(/env\(safe-area-inset-(top|right|bottom|left),0px\)/g, 'var(--safe-area-inset-$1,env(safe-area-inset-$1,0px))');
// Карта и помощник: библиотеки внутри приложения, а не из интернета
html = html.replace("const LEAF_BASE = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';", "const LEAF_BASE = 'vendor/leaflet/';")
  .replace(/const AI_SDK = '[^']+';/, "const AI_SDK = './vendor/anthropic-sdk.mjs';");
if (!html.includes("'vendor/leaflet/'") || !html.includes("'./vendor/anthropic-sdk.mjs'")) throw new Error('Не нашёл адреса Leaflet или SDK в index.html');
if (!html.includes('fonts/fonts.css')) throw new Error('Не нашёл ссылку на Google Fonts в index.html');
writeFileSync('www/index.html', html);
cpSync('fonts', 'www/fonts', { recursive: true });
cpSync('icons', 'www/icons', { recursive: true });
cpSync('vendor', 'www/vendor', { recursive: true });
cpSync('node_modules/leaflet/dist/leaflet.js', 'www/vendor/leaflet/leaflet.js');
cpSync('node_modules/leaflet/dist/leaflet.css', 'www/vendor/leaflet/leaflet.css');
console.log(`www/ готова (index.html ${Math.round(before / 1024)} КБ)`);
