/* Pruebas de SEO y enlaces. Sin dependencias: `node --test tests/seo-links.test.js` (o `npm test`)
   Con producción: `LIVE=1 node --test tests/seo-links.test.js` (o `npm test`) (hace pedidos HTTP a www.cosmart.com.ar y training.cosmart.com.ar). */
const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const WWW = 'https://www.cosmart.com.ar';
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.name === '.git' || e.name === 'node_modules' || e.name === 'tests' ? [] :
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(root);
const text = files.filter(f => /\.(html|js|xml|txt)$/.test(f));
const html = files.filter(f => f.endsWith('.html'));
const rel = f => path.relative(root, f);
const read = f => fs.readFileSync(f, 'utf8');

// Página local a la que apunta una URL del sitio (con la regla de Cloudflare Pages: /x -> x.html o x/index.html)
function localFor(p) {
  p = decodeURIComponent(p.split('#')[0].split('?')[0]);
  if (p === '' || p === '/') return 'index.html';
  const c = [p.slice(1), p.slice(1) + '.html', path.join(p.slice(1), 'index.html')];
  return c.find(x => fs.existsSync(path.join(root, x)) && fs.statSync(path.join(root, x)).isFile());
}
// Rutas que vive en otro Worker/repo detrás del mismo dominio (no están en este repo)
const EXTERNAS = new Set(['/bitacora']);

test('ninguna URL del dominio raíz sin www (salvo frame-ancestors de _headers)', () => {
  const malas = [];
  for (const f of text) {
    const m = read(f).match(/(?<![\w.-])https?:\/\/cosmart\.com\.ar[^\s"'<)]*/g);
    if (m) malas.push(rel(f) + ': ' + m.slice(0, 2).join(', '));
  }
  assert.deepEqual(malas, []);
});

test('canonical y og:url de cada página apuntan a www y coinciden', () => {
  const errores = [];
  for (const f of html) {
    const s = read(f);
    const c = (s.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    const o = (s.match(/<meta property="og:url" content="([^"]+)"/) || [])[1];
    // Páginas de la plataforma vieja: su canonical apunta a la versión vigente en Training (a propósito)
    const aTraining = /^cosmart-training-/.test(rel(f)) && c && c.startsWith('https://training.cosmart.com.ar/');
    for (const [n, v] of [['canonical', c], ['og:url', o]])
      if (v && !aTraining && !v.startsWith(WWW + '/')) errores.push(`${rel(f)} ${n} -> ${v}`);
    if (c && o && c !== o) errores.push(`${rel(f)} canonical (${c}) != og:url (${o})`);
  }
  assert.deepEqual(errores, []);
});

test('la home tiene canonical, og:url y og:image exactos', () => {
  const s = read(path.join(root, 'index.html'));
  assert.match(s, /<link rel="canonical" href="https:\/\/www\.cosmart\.com\.ar\/">/);
  assert.match(s, /<meta property="og:url" content="https:\/\/www\.cosmart\.com\.ar\/">/);
  assert.match(s, /<meta property="og:image" content="https:\/\/www\.cosmart\.com\.ar\//);
});

test('JSON-LD de la home: Organization y WebSite con www y JSON válido', () => {
  const s = read(path.join(root, 'index.html'));
  const bloques = [...s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const tipos = bloques.map(b => b['@type']);
  assert.ok(tipos.includes('Organization') && tipos.includes('WebSite'), 'faltan Organization/WebSite: ' + tipos);
  for (const b of bloques) if (b.url) assert.ok(b.url.startsWith(WWW), b['@type'] + ' url ' + b.url);
});

test('hreflang: sin listas de países hacia la misma página (solo es / x-default autorreferidos)', () => {
  const errores = [];
  for (const f of html) {
    const s = read(f);
    const c = (s.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    for (const m of s.matchAll(/<link rel="alternate" hreflang="([^"]+)"\s+href="([^"]+)"/g)) {
      const [, lang, href] = m;
      if (!/^(es|x-default)$/.test(lang)) errores.push(`${rel(f)}: hreflang ${lang} (variante de país sin página propia)`);
      else if (href.replace(/\/$/, '') !== (c || '').replace(/\/$/, '')) errores.push(`${rel(f)}: hreflang ${lang} no apunta al canonical`);
    }
  }
  assert.deepEqual(errores, [], 'dejar solo variantes reales con enlaces recíprocos');
});

test('robots.txt: sitemaps con www y rutas privadas bloqueadas', () => {
  const r = read(path.join(root, 'robots.txt'));
  const sm = [...r.matchAll(/^Sitemap:\s*(\S+)/gim)].map(m => m[1]);
  assert.ok(sm.length >= 1);
  for (const u of sm) assert.ok(u.startsWith(WWW + '/'), u);
  assert.match(r, /Disallow:\s*\/brujula\/asesoria\b/);
});

test('sitemap: URLs únicas, con www, existentes y sin páginas privadas', () => {
  const x = read(path.join(root, 'sitemap.xml'));
  const locs = [...x.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.ok(locs.length > 0);
  assert.equal(new Set(locs).size, locs.length, 'URLs repetidas');
  const privadas = /(asesoria|gracias|checkout|carrito|admin|login|registro|reset|plataforma|prototipo|preview|test|demo|certificado|cosmart-training)/i;
  for (const u of locs) {
    assert.ok(u.startsWith(WWW + '/'), 'sin www o subdominio: ' + u);
    const p = new URL(u).pathname;
    assert.ok(!privadas.test(p), 'privada/prueba en sitemap: ' + u);
    assert.ok(EXTERNAS.has(p) || localFor(p), 'no existe en el repo: ' + u);
    if (localFor(p) && !EXTERNAS.has(p)) {
      const s = read(path.join(root, localFor(p)));
      assert.ok(!/<meta name="robots" content="[^"]*noindex/i.test(s), 'noindex en sitemap: ' + u);
      const c = (s.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
      assert.equal(c, u.replace(/\/$/, '') === WWW ? WWW + '/' : u, 'canonical distinto en ' + u);
    }
  }
  assert.ok(locs.includes(WWW + '/'));
});

const home = read(path.join(root, 'index.html'));
const hrefs = [...home.matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>/g)].map(m => ({ tag: m[0], href: m[1] }));

test('home: los 9 puertos están como enlaces HTML (sin depender de la animación)', () => {
  const orbita = home.slice(home.indexOf('<!--gen:orbit-->'), home.indexOf('<!--/gen:orbit-->'));
  for (const h of ['www.cosmart.com.ar/brujula', 'training.cosmart.com.ar', 'rumbovoraz.cosmart.com.ar', 'comunicos.cosmart.com.ar',
    'design.cosmart.com.ar', 'mpg.cosmart.com.ar', 'euforia.cosmart.com.ar', 'talent.cosmart.com.ar', 'shows.cosmart.com.ar'])
    assert.ok(orbita.includes(`href="https://${h}"`), 'falta en la órbita: ' + h);
  const ports = home.slice(home.indexOf('<!--gen:ports-->'), home.indexOf('<!--/gen:ports-->'));
  assert.equal((ports.match(/<article class="port/g) || []).length, 9);
});

test('home: catálogo de Training en texto con las landings confirmadas', () => {
  const nav = (home.match(/<nav class="tr-list"[\s\S]*?<\/nav>/) || [])[0];
  assert.ok(nav, 'falta <nav class="tr-list">');
  const T = 'https://training.cosmart.com.ar';
  for (const p of ['/hace-que-la-ia-escriba-como-tu-marca', '/iaprincipiantes', '/tu-primera-vez-con-la-ia', '/tu-plan-de-marketing-en-una-hoja',
    '/precio', '/contenidosrrss', '/productos-ganadores', '/crea-apps-con-ia-sin-saber-programar',
    '/leadmagnet-iaprincipiantes', '/leadmagnet-contenidosrrss', '/guia/capacitacion-marketing', '/newsletter'])
    assert.ok(nav.includes(`href="${T}${p}"`), 'falta ' + p);
  assert.ok(!/(carrito|checkout|preview|admin|reserva-mentoria)/.test(nav), 'enlace a checkout/preview/admin en el catálogo');
  assert.ok(home.includes(`href="${T}/tienda"`));
});

test('home: ningún enlace vacío, "#" suelto ni javascript:, y los _blank llevan noopener', () => {
  const malos = hrefs.filter(h => !h.href || h.href === '#' || /^javascript:/i.test(h.href)).map(h => h.tag.slice(0, 80));
  assert.deepEqual(malos, []);
  const sinRel = hrefs.filter(h => /target="_blank"/.test(h.tag) && !/rel="[^"]*noopener/.test(h.tag)).map(h => h.href);
  assert.deepEqual(sinRel, []);
});

test('home: enlaces internos (mismo dominio) existen en el repo y las anclas #id existen', () => {
  const ids = new Set([...home.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
  const rotos = [];
  for (const { href } of hrefs) {
    if (href.startsWith('#')) { if (href.length > 1 && !ids.has(href.slice(1))) rotos.push(href); continue; }
    if (href.startsWith(WWW + '/') || href === WWW) {
      const p = new URL(href).pathname;
      if (!EXTERNAS.has(p) && !localFor(p)) rotos.push(href);
    } else if (href.startsWith('/') && !localFor(href)) rotos.push(href);
  }
  assert.deepEqual(rotos, []);
});

test('home: cada enlace tiene nombre accesible (texto o aria-label)', () => {
  const anchors = [...home.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
  const sin = anchors.filter(([, attrs, inner]) => !/aria-label="[^"]+"/.test(attrs) &&
    !inner.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').trim() && !/<img[^>]*\salt="[^"]+"/.test(inner)).map(a => a[0].slice(0, 90));
  assert.deepEqual(sin, []);
});

test('home: scripts y CSS locales con versión (?v=) y existentes', () => {
  for (const m of home.matchAll(/(?:src|href)="(\/home\/[^"?]+\.(?:css|js))(\?v=[^"]+)?"/g)) {
    assert.ok(m[2], 'sin ?v= ' + m[1]);
    assert.ok(fs.existsSync(path.join(root, m[1])), 'no existe ' + m[1]);
  }
});

test('home: el CSS del catálogo de Training existe (no se pierde en un merge)', () => {
  assert.match(read(path.join(root, 'home/home.css')), /\.tr-list\s*\{/);
  assert.match(home, /<script type="application\/ld\+json">[^<]*"@type":"WebSite"/);
});

test('llms.txt: enlaces del dominio con www', () => {
  const l = read(path.join(root, 'llms.txt'));
  assert.ok(!/https?:\/\/cosmart\.com\.ar/.test(l));
});

// ───── Producción (opcional) ─────
const LIVE = process.env.LIVE === '1';
test('LIVE: raíz → www con 301 sin bucles; canonical/robots/sitemap en producción', { skip: !LIVE }, async () => {
  const r = await fetch('https://cosmart.com.ar/', { redirect: 'manual' });
  assert.equal(r.status, 301); assert.equal(r.headers.get('location'), WWW + '/');
  const h = await fetch(WWW + '/', { redirect: 'manual' });
  assert.equal(h.status, 200);
  const body = await h.text();
  assert.match(body, /<link rel="canonical" href="https:\/\/www\.cosmart\.com\.ar\/">/);
  const rb = await (await fetch(WWW + '/robots.txt')).text();
  assert.match(rb, /Sitemap:\s*https:\/\/www\.cosmart\.com\.ar\/sitemap\.xml/);
  const sm = await (await fetch(WWW + '/sitemap.xml')).text();
  assert.ok(!/<loc>https:\/\/cosmart\.com\.ar/.test(sm), 'el sitemap en producción aún tiene URLs sin www');
});
test('LIVE: landings de Training del catálogo responden 200 en producción', { skip: !LIVE }, async () => {
  const T = 'https://training.cosmart.com.ar';
  const urls = [...home.matchAll(/href="(https:\/\/training\.cosmart\.com\.ar[^"]*)"/g)].map(m => m[1]);
  for (const u of new Set(urls)) { const r = await fetch(u, { redirect: 'follow' }); assert.equal(r.status, 200, u + ' -> ' + r.status); }
});
