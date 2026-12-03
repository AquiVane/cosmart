# Revisión SEO y enlaces — 03/12/2026

Rama `claude/seo-www-hreflang-training-links` (PR en borrador). No se desplegó nada ni se tocó Cloudflare ni Search Console.

## 1. Versión final: con www (verificado en producción)
> Actualización: mientras esta rama estaba en revisión, `main` recibió el commit «Sitio con www en todas las URLs y mejoras de PageSpeed en la home». Se mergeó `main` y lo que aporta esta rama sobre eso es: hreflang eliminado, esquema WebSite, bloque de catálogo de Training, pruebas y checklist. Los tests de www sirven ahora como red de seguridad.

- `https://cosmart.com.ar/` → **301** → `https://www.cosmart.com.ar/` (conserva ruta; sin bucles; `www` responde 200).
- Cambiado en el repo: canonical, og:url, og:image, JSON-LD (Organization + **WebSite nuevo**), enlaces internos, `robots.txt` (Sitemap), `sitemap.xml`, `llms.txt`, `cookie-banner.js` y las 31 páginas con URLs sin www.
- Sin tocar a propósito: subdominios (training, euforia, design, etc.), `_headers` (`frame-ancestors` conserva el dominio raíz), alarma anticlon, animación de la órbita.
- **hreflang eliminado** en todo el sitio: 21 países apuntando a la misma URL no son versiones localizadas. Si algún día hay variantes reales, agregarlas con enlaces recíprocos.
- Sitemap: 14 URLs, ninguna privada (sin `/brujula/asesoria`, gracias, checkout ni plataforma vieja).

## 2. Home → Training
- Nuevo bloque HTML `nav.tr-list` (visible sin carrusel ni JS) bajo «Ver todo el catálogo de Training», fondo oscuro con texto claro.
- En venta (8, las del carrusel): System Operating IA, IA para Emprendedores, Tu primera vez con la IA, Tu primer plan en una hoja, La P de precio, Estrategia de Contenido 2026/27, Productos Ganadores, Crea apps con IA.
- Gratis (confirmadas en Inventario COSMART): 5 formas de usar IA, 10 contenidos (`/leadmagnet-contenidosrrss`), Tu primera ruta de marketing, Newsletter.
- **No linkeadas por estado no confirmado:** `/crea-y-vende-tu-app` y `/crea-y-vende-tu-app-clases-grabadas` (no figuran en el Inventario del 04/11), `/cursos/capacitacion-marketing` (prelanzamiento), `/marketing`, `/registro-cutralco` (institucional) y todo checkout/preview.
- Jerarquía de la home y servicios sin cambios.

## 3. Pendientes que NO se resuelven en este repo
| Qué | Dónde |
|---|---|
| `https://www.cosmart.com.ar/bitacora/sitemap.xml` en producción lista URLs **sin www** (y robots lo referencia). Lo genera otro Worker/repo. | Worker/repo de la Bitácora |
| Mientras no se despliegue esta rama, producción sigue con canonical/sitemap sin www. Después de mergear, correr `npm run test:live`. | Merge + deploy |
| `training.cosmart.com.ar/leadmagnet-contenidosrrss` tiene canonical a `/descargas/guiagratuita-contenidosrrss`. Revisar si es intencional. | Repo `training` |
| El Inventario COSMART del Hub está fechado 04/11; actualizar estados (p. ej. mentoría «Crea y vende tu app»). | Hub |
| Pedir a Search Console re-inspección y enviar `https://www.cosmart.com.ar/sitemap.xml` tras el deploy. | Manual |

## 4. Crawl de IA
**Verificado en producción (curl, 03/12/2026):**
- `robots.txt` efectivo (www, raíz, training, euforia): bloque «Cloudflare Managed content» con `Content-Signal: search=yes, ai-train=no`, `Disallow: /` para GPTBot, ClaudeBot, CCBot, Google-Extended, etc. **No hay ninguna regla para OAI-SearchBot** → robots.txt lo permite (cae en `User-agent: *` / `Allow: /`).
- Pedidos con User-Agent `OAI-SearchBot` a `/` de www, training y euforia: **200**. Con `GPTBot`: **403** (bloqueado por Cloudflare; es lo esperado y no se toca). Googlebot: 200.
- Límite de la prueba: Cloudflare reconoce a los bots verificados por IP, así que un User-Agent simulado **no prueba** lo que verá el OAI-SearchBot real.
- Login/admin: `training.cosmart.com.ar/admin`, `/login` y `/carrito` responden 200 (son páginas estáticas con login propio; el control es de la app, no de robots). Quedan sin `noindex` en robots salvo lo que ya tenía cada repo — revisar aparte.

**Requiere acceso a Cloudflare (manual, no hecho):**
1. Cloudflare → zona `cosmart.com.ar` → **AI Crawl Control → Crawlers**.
2. Buscar **OAI-SearchBot** (OpenAI, ChatGPT Search). Si figura como *Blocked*, cambiarlo a **Allow**.
3. No cambiar GPTBot, permisos de entrenamiento, otros bots ni reglas globales.
4. Repetir en cada zona/dominio si hay más de una. Fuentes: https://developers.openai.com/api/docs/bots y https://developers.cloudflare.com/ai-crawl-control/get-started/
5. Verificar luego en Cloudflare → AI Crawl Control → Metrics que OAI-SearchBot figure con respuestas 200.

## 5. Checklist de revisión
- [ ] `npm test` en verde (14 pruebas locales).
- [ ] Abrir la home en celu y escritorio: la órbita y el carrusel no cambiaron; el bloque «Catálogo de Training» se ve con fondo oscuro y texto blanco.
- [ ] Tocar cada enlace del bloque (12) y los 9 puertos: abren su landing correcta.
- [ ] Ver código fuente de la home: un solo canonical con www, sin `hreflang`.
- [ ] Tras el merge/deploy: `npm run test:live` en verde; `curl -I https://cosmart.com.ar/` = 301 a www.
- [ ] `https://www.cosmart.com.ar/sitemap.xml` y `robots.txt` sin URLs sin www.
- [ ] Bitácora: sitemap corregido (ver 3).
- [ ] Manual Cloudflare: OAI-SearchBot en Allow (ver 4).
- [ ] Search Console: enviar sitemap nuevo.
