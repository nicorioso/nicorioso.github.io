/**
 * Revisa el sitio ya compilado, sin dependencias: rutas y anclas, igualdad entre
 * idiomas, contenido sin JavaScript y peso del JavaScript.
 * Uso: npm run build && npm run verify. Respeta BASE_PATH, como la compilación.
 */
import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = 'dist';
const BASE = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const JS_LIMIT = 25 * 1024; // presupuesto de AGENTS.md

const problems = [];
const fail = (page, message) => problems.push(`${page}: ${message}`);
const all = (text, pattern) => [...text.matchAll(pattern)].map((m) => m[1]);

/** Archivo de dist/ al que apunta una URL interna; null si se sale de la ruta base. */
function toFile(url) {
  if (!url.startsWith(`${BASE}/`)) return null;
  const file = join(DIST, decodeURI(url.slice(BASE.length)));
  return url.endsWith('/') ? join(file, 'index.html') : file;
}

const pages = new Map(
  globSync('**/*.html', { cwd: DIST }).map((name) => [name.replaceAll('\\', '/'), readFileSync(join(DIST, name), 'utf8')]),
);
if (pages.size === 0) fail(DIST, 'no hay páginas; ejecuta antes npm run build');

let links = 0;
function checkLinks(page, html) {
  const srcset = all(html, /srcset="([^"]+)"/g).flatMap((s) => s.split(',').map((part) => part.trim().split(/\s+/)[0]));
  for (const url of [...all(html, /\s(?:href|src|component-url|renderer-url)="([^"]+)"/g), ...srcset]) {
    if (/^[a-z][a-z\d+.-]*:/i.test(url)) continue; // externo, mailto: o data:
    links++;
    const [route, anchor] = url.split('#');
    const file = route ? toFile(route) : join(DIST, page);
    if (!file || !existsSync(file)) fail(page, `enlace roto: ${url}`);
    else if (anchor && !readFileSync(file, 'utf8').includes(`id="${anchor}"`)) fail(page, `ancla inexistente: ${url}`);
  }
}

/** Lo que debe coincidir entre idiomas: encabezados, anclas, imágenes y enlaces. */
const shape = (html) => ({
  encabezados: all(html, /<h([1-6])[\s>]/g).join(''),
  anclas: all(html, /\s(id)="/g).length, // los títulos de los casos generan ids traducidos
  imágenes: all(html, /<(img)\s/g).length,
  enlaces: all(html, /<(a)\s/g).length,
});

function checkLanguages(page, html) {
  const lang = page.startsWith('es/') ? 'es' : 'en';
  if (!html.includes(`<html lang="${lang}"`)) fail(page, `falta lang="${lang}"`);
  const other = lang === 'es' ? page.slice(3) : `es/${page}`;
  const twin = pages.get(other);
  if (!twin) return fail(page, `falta la versión ${other}`);
  if (lang === 'es') return; // la pareja ya se compara desde el inglés
  const [a, b] = [shape(html), shape(twin)];
  for (const key of Object.keys(a)) {
    if (a[key] !== b[key]) fail(page, `${key} sin coincidir con ${other}: ${a[key]} y ${b[key]}`);
  }
}

function checkStaticContent(page, html) {
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
  const text = main.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  if (text.trim().length < 200) fail(page, 'casi sin texto en el HTML; no se leería sin JavaScript');
  if (all(html, /<(h1)[\s>]/g).length !== 1) fail(page, 'debe tener un único h1');
  if (html.includes('class="pending"')) fail(page, 'publica un aviso de dato pendiente');
}

/**
 * JavaScript de la primera carga, comprimido: los archivos de la página, lo que importan
 * y lo escrito en el HTML. No cuenta los import() dinámicos, que se piden solo si hacen falta.
 */
function scriptWeight(html) {
  const seen = new Set();
  const visit = (file) => {
    if (!file || seen.has(file) || !existsSync(file)) return;
    seen.add(file);
    for (const name of all(readFileSync(file, 'utf8'), /(?:from|import)\s*["'`]\.\/([\w.@-]+\.js)["'`]/g)) {
      visit(join(DIST, '_astro', name));
    }
  };
  all(html, /\s(?:src|href|component-url|renderer-url)="([^"]+\.js)"/g).forEach((url) => visit(toFile(url)));
  const inline = all(html, /<script(?![^>]*(?:\ssrc=|ld\+json))[^>]*>([\s\S]*?)<\/script>/g).join('');
  return [...seen].reduce((sum, file) => sum + gzipSync(readFileSync(file)).length, gzipSync(inline).length);
}

let heaviest = 0;
for (const [page, html] of pages) {
  checkLinks(page, html);
  checkLanguages(page, html);
  checkStaticContent(page, html);
  const weight = scriptWeight(html);
  heaviest = Math.max(heaviest, weight);
  if (weight > JS_LIMIT) fail(page, `${kb(weight)} de JavaScript; el límite es ${kb(JS_LIMIT)}`);
}

function kb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

if (problems.length > 0) {
  console.error(`${problems.length} problemas:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`${pages.size} páginas y ${links} enlaces internos correctos. JavaScript: ${kb(heaviest)} como máximo.`);
