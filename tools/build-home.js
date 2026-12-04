/* Genera el HTML fijo de la home (órbita, puertos y biblioteca) a partir de los datos de home/home.js.
   Así buscadores e IAs leen todo sin ejecutar JavaScript.
   Uso: node tools/build-home.js   (después de cambiar PORTS, PRODUCTS o SHELF en home/home.js) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const js = fs.readFileSync(path.join(root, 'home/home.js'), 'utf8');
const dataSrc = js.slice(0, js.indexOf('var KB = ['));
const ctx = {}; vm.createContext(ctx); vm.runInContext(dataSrc, ctx);
const { PORTS, PRODUCTS, SHELF, ICONS, WA } = ctx;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const svg = id => '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[id] + '</svg>';
const two = n => ('0' + n).slice(-2);
const blank = 'target="_blank" rel="noopener"';
const wa = p => WA + encodeURIComponent('Hola! Vengo del sitio de COSMART y me interesa ' + p.name + ' (' + p.label + ')');
const first = p => p.desc.split('. ')[0].replace(/\.$/, '') + '.';

const orbit = PORTS.map((p, i) =>
  `<div class="sat" style="--a:${i * 40}deg"><a href="${esc(p.url)}" ${blank} aria-label="${esc(p.name === p.label ? p.name : p.name + ' — ' + p.label)}">${svg(p.id)}<em>${esc(p.label)}</em></a></div>`).join('\n');

const sheetInner = (p, i) =>
  `<div class="sheet-head"><span class="sheet-ico">${svg(p.id)}</span><span class="sheet-count"><b>${two(i + 1)}</b> / ${two(PORTS.length)}</span></div>` +
  `<small>${esc(p.name)}</small><h3>${esc(p.label)}</h3><p>${esc(p.desc)}</p><ul>` +
  p.items.map((t, k) => `<li><i>${two(k + 1)}</i><span>${esc(t)}</span></li>`).join('') +
  `</ul><div class="btns"><a class="btn btn-red" href="${esc(wa(p))}" ${blank}>Contactar</a><a class="btn btn-ghost" href="${esc(p.url)}" ${blank}>Ver más de ${esc(p.name)}</a></div>`;

const ports = PORTS.map((p, i) =>
  `<article class="port${i === 0 ? ' open' : ''}" id="puerto-${p.id}" data-i="${i}">
  <h3 class="port-h"><button type="button" class="top" aria-controls="ficha-puerto"><span class="n">${two(i + 1)}</span><span class="w">${esc(p.label)}.</span><span class="nm">${esc(p.name)}</span></button></h3>
  <p class="d">${esc(first(p))}</p>
</article>`).join('\n');

const cards = PORTS.map((p, i) =>
  `<article class="pcard sheet" id="ficha-${p.id}" data-i="${i}"><div class="sheet-head"><span class="sheet-ico">${svg(p.id)}</span><span class="sheet-count"><b>${two(i + 1)}</b> / ${two(PORTS.length)}</span></div>` +
  `<small>${esc(p.name)}</small><p class="pcard-t">${esc(p.label)}</p><p>${esc(p.desc)}</p><ul>` +
  p.items.map((t, k) => `<li><i>${two(k + 1)}</i><span>${esc(t)}</span></li>`).join('') +
  `</ul><div class="btns"><a class="btn btn-red" href="${esc(wa(p))}" ${blank}>Contactar</a><a class="btn btn-ghost" href="${esc(p.url)}" ${blank}>Ver más de ${esc(p.name)}</a></div></article>`).join('\n');

const side = `<div class="sheet" id="ficha-puerto" aria-live="polite"><div class="sheet-in">${sheetInner(PORTS[0], 0)}</div></div>`;

const books = SHELF.map((k, i) => { const b = PRODUCTS[k];
  return `<a class="book" href="${esc(b.url)}" ${blank} data-k="${k}"><img src="${esc(b.img)}" alt="${esc(b.title)}" width="720" height="540"${i < 3 ? '' : ' loading="lazy"'} decoding="async"></a>`; }).join('\n');
const b0 = PRODUCTS[SHELF[0]];
const info = `<span class="tag">${esc(b0.tag)}</span><h3>${esc(b0.title)}</h3><p>${esc(b0.text)}</p>
      <a class="btn btn-red" ${blank} href="${esc(b0.url)}">${esc(b0.cta)} →</a>`;

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
function put(name, content) {
  const re = new RegExp('<!--gen:' + name + '-->[\\s\\S]*?<!--/gen:' + name + '-->');
  if (!re.test(html)) throw new Error('Falta el marcador gen:' + name + ' en index.html');
  html = html.replace(re, () => '<!--gen:' + name + '-->\n' + content + '\n<!--/gen:' + name + '-->');
}
put('orbit', orbit); put('cards', cards); put('ports', ports); put('side', side); put('books', books); put('info', info);
fs.writeFileSync(path.join(root, 'index.html'), html);
console.log('index.html actualizado: ' + PORTS.length + ' puertos, ' + SHELF.length + ' programas.');
