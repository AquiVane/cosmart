/* Home COSMART — datos, interacción y reglas comunes */
/* Información que conoce el AI OS de la home. Todo sale de las páginas de cada vertical y de la tienda de Training. */
var WA = 'https://api.whatsapp.com/send?phone=5491123605739&text=';
var MAIL = 'mailto:info@cosmart.com.ar';
var T = 'https://training.cosmart.com.ar';
var ICONS = {
  brujula: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  training: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  rumbo: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  comunicos: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  design: '<path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
  mpg: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  euforia: '<path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
  talent: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',
  shows: '<path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z"/>'
};

/* label = cómo se ve en la órbita y en la lista (lo que la gente entiende) */
var PORTS = [
  {id:'brujula', name:'Brújula', label:'Estrategia', url:'https://www.cosmart.com.ar/brujula', file:'brujula',
   desc:'Marketing, comunicación y liderazgo integrados en un solo plan, con Vaneh como tu directora de marketing externa (Fractional CMO).',
   items:['Estrategia integral de marketing','Asesoría estratégica','Auditoría de marketing gratis','Liderazgo consciente']},
  {id:'training', name:'Training', label:'Capacitación', url:T, file:'training',
   desc:'Cursos, guías y e-books prácticos para dejar de improvisar, tomar mejores decisiones y crecer con estrategia.',
   items:['Cursos con IA integrada','Guías y e-books para leer en el celular','Casos reales y metodología probada']},
  {id:'rumbo', name:'Rumbo Voraz', label:'Publicidad', url:'https://rumbovoraz.cosmart.com.ar', file:'rumbo_voraz',
   desc:'Publicidad digital en Meta Ads y Google Ads para empresas y pymes de toda Latinoamérica. Resultados reales sin desperdiciar presupuesto.',
   items:['Campañas en Meta y Google','De cero a resultados en 4 pasos','Evaluamos tu proyecto sin costo']},
  {id:'comunicos', name:'ComuniCOS', label:'Redes Sociales', url:'https://comunicos.cosmart.com.ar', file:'comunicos',
   desc:'Gestión profesional de redes sociales para que tu marca sea vista y amada: planificación, publicación, comunidad y reportes.',
   items:['Estrategia, no improvisación','Planificación y publicación','Comunidad y reportes']},
  {id:'design', name:'Design', label:'Diseño y edición', url:'https://design.cosmart.com.ar', file:'design',
   desc:'Identidad visual, branding, landing pages y contenido para redes. La IA ejecuta, el diseñador piensa.',
   items:['Identidad visual y branding','Landing pages que venden','Contenido y edición para redes']},
  {id:'mpg', name:'MPG', label:'Automatizaciones', url:'https://mpg.cosmart.com.ar', file:'mpg',
   desc:'Flujos de conversación para tu chatbot de WhatsApp, Instagram o Telegram que suenan a persona real. Tu negocio responde solo, sin sonar a robot.',
   items:['Investigamos tu negocio','Diseñamos los flujos de conversación','IA supervisada por humanos']},
  {id:'euforia', name:'Euforia', label:'Creadoras UGC', url:'https://euforia.cosmart.com.ar', file:'euforia',
   desc:'Creadoras de contenido UGC reales, verificadas y alineadas con tu marca: moda, belleza, gastronomía, turismo y más.',
   items:['Creadoras verificadas','Contenido auténtico que vende','Para marcas y para creadoras']},
  {id:'talent', name:'Talent', label:'Talentos', url:'https://talent.cosmart.com.ar', file:'talent',
   desc:'Representación artística con estrategia digital para cantantes, bailarines, actores y autores de toda Latinoamérica.',
   items:['Marca personal y redes','Portfolio y CV artístico','Contratación y representación']},
  {id:'shows', name:'Shows', label:'Shows', url:'https://shows.cosmart.com.ar', file:'shows',
   desc:'Shows en vivo de Germán Aquino para eventos sociales y corporativos en CABA y Gran Buenos Aires: con luces LED, baile o cantando en vivo.',
   items:['Shows con luces LED','Germán en vivo','Eventos sociales y corporativos']}
];

var PRODUCTS = {
  sistema:  {tag:'Guía · IA', title:'System Operating IA', text:'32 páginas y plantilla editable para que la IA escriba con tu voz, tu oferta y tus reglas.', img:T+'/images/producto-guia-ia-marca/01-principal.webp', url:T+'/hace-que-la-ia-escriba-como-tu-marca', cta:'Ver guía'},
  ia:       {tag:'Curso · IA', title:'IA para Emprendedores', text:'El documento maestro de tu marca aplicado a imágenes, textos de venta, mails y una semana de trabajo.', img:T+'/images/producto-iaprincipiantes/01-principal.webp', url:T+'/iaprincipiantes', cta:'Ver programa'},
  primera:  {tag:'Guía · IA', title:'Tu primera vez con la IA', text:'Un banco de respuestas para atender a tus clientas, con plan de 7 días y 8 prompts.', img:T+'/images/producto-tu-primera-vez-con-la-ia/01-principal.webp', url:T+'/tu-primera-vez-con-la-ia', cta:'Ver guía'},
  plan:     {tag:'Guía · Marketing', title:'Tu primer plan de marketing en una hoja', text:'Oferta, público, canales y una meta para los próximos 30 días.', img:T+'/images/producto-tu-plan-de-marketing-en-una-hoja/01-principal.webp', url:T+'/tu-plan-de-marketing-en-una-hoja', cta:'Ver guía'},
  precio:   {tag:'E-book · Negocio', title:'La P de precio', text:'Calculá precios y prepará tus negociaciones. Pensado para leer en el celular.', img:T+'/images/producto-la-p-de-precio/01-principal.webp', url:T+'/precio', cta:'Ver e-book'},
  contenido:{tag:'Curso · Contenido', title:'Estrategia de Contenido 2026/27', text:'Ideas, formatos validados en Instagram y TikTok y tu asistente de IA.', img:T+'/images/producto-contenidosrrss/01-principal.webp', url:T+'/contenidosrrss', cta:'Ver curso'},
  ganadores:{tag:'Curso · E-commerce', title:'Productos Ganadores', text:'El sistema para elegir qué vender antes de invertir.', img:T+'/images/producto-productosganadores/01-principal.webp', url:T+'/productos-ganadores', cta:'Ver curso'},
  apps:     {tag:'Cuaderno · IA', title:'Crea apps con IA sin saber programar', text:'El método 4D para crear tu primera app con IA.', img:T+'/images/producto-crea-apps-con-ia-sin-saber-programar/01-principal.webp', url:T+'/crea-apps-con-ia-sin-saber-programar', cta:'Ver cuaderno'}
};
var SHELF = ['sistema','ia','primera','plan','precio','contenido','ganadores','apps'];

/* Lo que sabe responder el AI OS. k = palabras que lo activan (sin tildes, en minúscula). */
var KB = [
  {k:['hola','buenas','buen dia','buenas tardes','que tal'], a:'¡Hola! Contame qué necesitás para tu negocio y te digo por dónde empezar.'},
  {k:['escriba como','voz de marca','mi voz','tono','prompt','chatgpt','que la ia','system operating','sistema operativo','documento maestro'], a:'Empezá por tu System Operating IA: es la base para que todo lo que te escriba la IA suene a vos.', p:['sistema','ia']},
  {k:['empezar con ia','nunca use','desde cero','principiante','no se usar','aprender ia','inteligencia artificial','usar ia'], a:'Hay un camino pensado para eso. Arrancá con algo concreto y después lo llevás a todo tu negocio.', p:['primera','ia']},
  {k:['que precio','poner precio','ponerle precio','calcular precio','cuanto cobrar','cuanto cobro','cobrar','tarifa','negociar','negociacion'], a:'Eso tiene método. Este e-book te ayuda a calcular tu precio y a defenderlo cuando te negocian.', p:['precio']},
  {k:['cuanto cuesta','cuanto sale','cuanto vale','precio del','precio de la','costo','valor del'], a:'El precio actualizado de cada programa está en su página de Training. Si es tu primera compra, con el código EMBARQUE10 tenés 10% de descuento.', l:[['Ver la tienda',T+'/tienda',1]]},
  {k:['descuento','cupon','codigo','promo','oferta'], a:'En tu primera compra en COSMART Training tenés 10% de descuento con el código EMBARQUE10.', l:[['Ver la tienda',T+'/tienda',1]]},
  {k:['plan de marketing','estrategia','planificar','organizar mi marketing','no se por donde empezar','marketing'], a:'Si querés hacerlo vos, empezá con el plan en una hoja. Si preferís que lo armemos juntas, Brújula es la estrategia integral con Vaneh.', p:['plan'], port:'brujula'},
  {k:['auditoria','diagnostico','analizar mi negocio','revisar mi negocio','fractional','cmo','consultoria','asesoria'], a:'Vaneh hace una auditoría de marketing gratis para detectar oportunidades reales en tu negocio. Está en Brújula.', port:'brujula'},
  {k:['estrategia de contenido','publicar','contenido','ideas','instagram','tiktok','reels','que subo'], a:'Para crear vos el contenido, tenés Estrategia de Contenido 2026/27. Si querés que nos ocupemos de tus redes, está ComuniCOS.', p:['contenido'], port:'comunicos'},
  {k:['redes sociales','community','gestion de redes','manejar mis redes','manejen'], a:'ComuniCOS gestiona tus redes: planificación, publicación, comunidad y reportes.', port:'comunicos'},
  {k:['vender online','ecommerce','e-commerce','tienda online','que vender','dropshipping','producto ganador'], a:'Antes de invertir, elegí bien qué vender. Para eso está Productos Ganadores.', p:['ganadores']},
  {k:['app','aplicacion','programar','sin codigo','software'], a:'Se puede sin saber programar. Este cuaderno te guía paso a paso con el método 4D.', p:['apps']},
  {k:['publicidad','anuncio','ads','meta ads','google ads','pauta','campana','facebook ads'], a:'De publicidad se ocupa Rumbo Voraz: Meta Ads y Google Ads, y evalúan tu proyecto sin costo.', port:'rumbo'},
  {k:['diseno','logo','branding','identidad visual','landing','pagina web','sitio web','web','flyer','edicion','video'], a:'Design se ocupa de identidad visual, branding, landing pages y contenido para redes.', port:'design'},
  {k:['chatbot','bot','automatizar','automatizacion','responda solo','respuestas automaticas','flujo'], a:'MPG diseña los flujos de conversación de tu chatbot de WhatsApp, Instagram o Telegram para que suene a persona real.', port:'mpg'},
  {k:['ugc','creadora','creador','influencer','contenido autentico'], a:'En Euforia encontrás creadoras UGC verificadas y alineadas con tu marca. Si sos creadora, también podés sumarte.', port:'euforia'},
  {k:['artista','cantante','bailarin','actor','actriz','autor','representacion','manager'], a:'Talent hace representación artística con estrategia digital para tu carrera.', port:'talent'},
  {k:['show','evento','fiesta','casamiento','cumpleanos','led','animacion','corporativo'], a:'Shows hace espectáculos en vivo de Germán Aquino para eventos sociales y corporativos en CABA y GBA: con luces LED, baile o cantando en vivo.', port:'shows'},
  {k:['empresa','equipo','liderazgo','lideres','capacitacion para','conferencia','charla','rrhh'], a:'Para empresas está Liderazgo 360° BienSmart: capacitación, consultoría 1:1 para directivos y conferencias.', l:[['Consultar para mi empresa',WA+encodeURIComponent('Hola! Me interesa Liderazgo 360° BienSmart para mi empresa'),1],['Ver la sección','#empresas',0]]},
  {k:['membresia','faro','vip','suscripcion'], a:'La Membresía Faro VIP está por abrir. Si te anotás ahora congelás el precio de fundador.', l:[['Anotarme','#faro',0]]},
  {k:['vaneh','quien sos','quienes son','fundadora','quien esta'], a:'COSMART lo fundó y lo dirige Vaneh Fernández, con más de 10 años en marketing digital en Latinoamérica.', port:'brujula'},
  {k:['curso','cursos','capacitacion','aprender','guia','ebook','e-book','libro'], a:'Toda la formación está en COSMART Training: cursos, guías y e-books. También la podés recorrer en la biblioteca de arriba.', l:[['Ir a Training',T+'/tienda',1]]},
  {k:['contacto','contactar','hablar con','whatsapp','mail','correo','telefono','llamar'], a:'Escribinos cuando quieras, te respondemos nosotros.', contact:true}
];
var STARTERS = ['Quiero que la IA escriba como mi marca','No sé qué precio ponerle a lo que vendo','Necesito publicidad','No sé qué publicar en redes','¿Tienen descuento?','Quiero hablar con alguien'];

/* Propuesta F: órbita, puertos, biblioteca y AI OS */
var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
function svg(id){ return '<svg viewBox="0 0 24 24">' + ICONS[id] + '</svg>'; }
function link(text, href, blank, cls){
  var a = document.createElement('a'); a.textContent = text; a.href = href;
  if (blank) { a.target = '_blank'; a.rel = 'noopener'; }
  if (cls) a.className = cls; return a;
}

/* ---------- Órbita: cada ícono abre su puerto en pestaña nueva ---------- */
(function(){
  var spin = document.getElementById('spin');
  PORTS.forEach(function(p, i){
    var s = document.createElement('div'); s.className = 'sat'; s.style.setProperty('--a', (i * 40) + 'deg');
    var a = document.createElement('a'); a.href = p.url; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', p.name === p.label ? p.name : p.name + ' — ' + p.label);
    a.innerHTML = svg(p.id) + '<em></em>'; a.querySelector('em').textContent = p.label;
    s.appendChild(a); spin.appendChild(s);
  });
})();

/* ---------- Puertos: palabras grandes + ficha ----------
   Escritorio: al pasar el mouse cambia la ficha de la derecha.
   Celu: cada puerto se abre solo al llegar al centro de la pantalla (y también con un toque). */
(function(){
  var list = document.getElementById('ports'), side = document.getElementById('side');
  var wide = matchMedia('(min-width: 900px)'), hover = matchMedia('(hover: hover)'), n = PORTS.length;
  function fill(inner, p, i){
    inner.innerHTML = '<div class="sheet-head"><span class="sheet-ico">' + svg(p.id) + '</span><span class="sheet-count"><b>' + ('0' + (i + 1)).slice(-2) + '</b> / ' + ('0' + n).slice(-2) + '</span></div><small></small><h3></h3><p></p><ul></ul><div class="btns"></div>';
    inner.querySelector('small').textContent = p.name;
    inner.querySelector('h3').textContent = p.label;
    inner.querySelector('p').textContent = p.desc;
    var ul = inner.querySelector('ul');
    p.items.forEach(function(t, k){ var li = document.createElement('li'); li.innerHTML = '<i>' + ('0' + (k + 1)).slice(-2) + '</i><span></span>'; li.lastChild.textContent = t; ul.appendChild(li); });
    var bt = inner.querySelector('.btns');
    bt.appendChild(link('Contactar', WA + encodeURIComponent('Hola! Vengo del sitio de COSMART y me interesa ' + p.name + ' (' + p.label + ')'), true, 'btn btn-red'));
    bt.appendChild(link('Ver más', p.url, true, 'btn btn-ghost'));
  }
  /* Ficha grande de escritorio */
  var sheet = document.createElement('div'); sheet.className = 'sheet';
  sheet.innerHTML = '<div class="sheet-in"></div>'; side.appendChild(sheet);
  var inner = sheet.firstChild;
  var rows = [], folds = [];
  PORTS.forEach(function(p, i){
    var b = document.createElement('button'); b.type = 'button'; b.className = 'port';
    b.innerHTML = '<span class="top"><span class="n">' + ('0' + (i + 1)).slice(-2) + '</span><span class="w"></span><span class="nm"></span></span><span class="d"></span>';
    b.querySelector('.w').textContent = p.label + '.';
    b.querySelector('.nm').textContent = p.name;
    b.querySelector('.d').textContent = p.desc.split('. ')[0].replace(/\.$/, '') + '.';
    b.onclick = function(){ if (wide.matches) show(i); else toggle(i); };
    b.onmouseenter = function(){ if (wide.matches && hover.matches) show(i); };
    b.onfocus = function(){ if (wide.matches) show(i); };
    /* Ficha plegada de celu, debajo de cada palabra */
    var f = document.createElement('div'); f.className = 'fold';
    f.innerHTML = '<div><div class="sheet"><div class="sheet-in"></div></div></div>';
    fill(f.querySelector('.sheet-in'), p, i);
    list.appendChild(b); list.appendChild(f);
    rows.push(b); folds.push(f);
  });
  var cur = -1, swapT = null;
  function show(i){
    if (i === cur) return;
    var first = cur === -1; cur = i;
    rows.forEach(function(r, j){ r.classList.toggle('open', j === i); });
    clearTimeout(swapT);
    if (first || RM) fill(inner, PORTS[i], i);
    else { inner.classList.add('swap'); swapT = setTimeout(function(){ fill(inner, PORTS[i], i); inner.classList.remove('swap'); }, 220); }
  }
  /* Celu: acordeón con el scroll. Se abre el puerto que entra en pantalla y se cierra el anterior.
     El cambio de alto es instantáneo y se compensa el scroll, así la página no salta; lo que se anima es la ficha. */
  var mcur = -1, ticking = false;
  function setMobile(b){
    if (b === mcur) return;
    var anchor = b >= 0 ? rows[b] : (mcur >= 0 ? rows[mcur] : null);
    var before = anchor ? anchor.getBoundingClientRect().top : 0;
    if (mcur >= 0) { rows[mcur].classList.remove('open'); folds[mcur].classList.remove('show'); }
    if (b >= 0) { rows[b].classList.add('open'); folds[b].classList.add('show'); }
    mcur = b;
    if (anchor) { var diff = anchor.getBoundingClientRect().top - before; if (Math.abs(diff) > 1) window.scrollBy(0, diff); }
  }
  function onScroll(){
    ticking = false;
    if (wide.matches) return;
    var line = innerHeight * 0.72, b = -1;
    for (var i = 0; i < rows.length; i++) { if (rows[i].getBoundingClientRect().top < line) b = i; else break; }
    /* Para volver a uno anterior, el actual tiene que haber bajado bastante (evita que titile) */
    if (b < mcur && rows[mcur].getBoundingClientRect().top < innerHeight * 0.88) return;
    setMobile(b);
  }
  addEventListener('scroll', function(){ if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, {passive: true});
  addEventListener('resize', onScroll);
  function toggle(i){ setMobile(i === mcur ? -1 : i); }
  document.documentElement.style.overflowAnchor = 'none';
  function sync(){ if (wide.matches) { var c = cur < 0 ? 0 : cur; cur = -1; show(c); } }
  wide.addEventListener('change', sync); sync();
})();

/* ---------- Biblioteca 3D con flechas ---------- */
(function(){
  var shelf = document.getElementById('shelf'), info = document.getElementById('info'), cur = 0, auto = null, touched = false;
  var books = SHELF.map(function(k){ return PRODUCTS[k]; }), n = books.length;
  var els = books.map(function(b, i){
    var d = document.createElement('div'); d.className = 'book';
    var im = document.createElement('img'); im.src = b.img; im.alt = b.title; im.loading = i < 3 ? 'eager' : 'lazy';
    d.appendChild(im);
    d.onclick = function(){ if (i === cur) window.open(b.url, '_blank', 'noopener'); else go(i, true); };
    shelf.appendChild(d); return d;
  });
  function render(){
    els.forEach(function(d, i){
      var o = i - cur; if (o > n / 2) o -= n; if (o < -n / 2) o += n;
      var a = Math.abs(o);
      d.style.transform = 'translateX(' + (o * 58) + '%) rotateY(' + (-o * 38) + 'deg) scale(' + (1 - Math.min(a, 3) * .16) + ')';
      d.style.zIndex = 10 - a; d.style.opacity = a > 2 ? 0 : 1; d.style.filter = a ? 'brightness(.5)' : 'none';
      d.classList.toggle('cur', a === 0);
    });
    var b = books[cur];
    info.classList.add('fade');
    setTimeout(function(){
      info.querySelector('.tag').textContent = b.tag; info.querySelector('h3').textContent = b.title; info.querySelector('p').textContent = b.text;
      var l = info.querySelector('a'); l.href = b.url; l.textContent = b.cta + ' →';
      info.classList.remove('fade');
    }, 180);
    document.getElementById('num').textContent = ('0' + (cur + 1)).slice(-2) + ' / ' + ('0' + n).slice(-2);
    document.getElementById('bar').style.width = ((cur + 1) / n * 100) + '%';
  }
  function go(i, user){ cur = (i + n) % n; render(); if (user) { touched = true; clearInterval(auto); auto = null; } }
  document.getElementById('prev').onclick = function(){ go(cur - 1, true); };
  document.getElementById('next').onclick = function(){ go(cur + 1, true); };
  var x0 = null;
  shelf.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive: true});
  shelf.addEventListener('touchend', function(e){ if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), true); x0 = null; });
  render();
  if (!RM) new IntersectionObserver(function(es){ es.forEach(function(e){
    if (e.isIntersecting && !auto && !touched) auto = setInterval(function(){ go(cur + 1); }, 2000);
    else if (!e.isIntersecting) { clearInterval(auto); auto = null; }
  }); }, {threshold: .4}).observe(shelf);
})();

/* ---------- AI OS: responde solo con la información cargada ---------- */
var log = document.getElementById('log'), busy = false;
function norm(t){ return ' ' + t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]+/g, ' ').replace(/\s+/g, ' ') + ' '; }
function add(el){ log.appendChild(el); log.scrollTop = log.scrollHeight; return el; }
function bubble(cls, text){ var d = document.createElement('div'); d.className = 'msg ' + cls; d.textContent = text; return add(d); }
function links(arr){ var w = document.createElement('div'); w.className = 'links'; arr.forEach(function(l, i){ w.appendChild(link(l[0], l[1], l[2], i === 0 ? 'main' : '')); }); return add(w); }
function contactLinks(){ return links([['WhatsApp', WA + encodeURIComponent('Hola! Vengo del sitio de COSMART y tengo una consulta'), 1], ['info@cosmart.com.ar', MAIL, 1]]); }
function productCard(p){
  var c = document.createElement('div'); c.className = 'prod';
  c.innerHTML = '<img alt=""><div><small></small><h3></h3><p></p></div>';
  var im = c.querySelector('img'); im.src = p.img; im.alt = p.title; im.onload = function(){ log.scrollTop = log.scrollHeight; };
  c.querySelector('small').textContent = p.tag; c.querySelector('h3').textContent = p.title; c.querySelector('p').textContent = p.text;
  var w = document.createElement('div'); w.className = 'links'; w.appendChild(link(p.cta + ' →', p.url, true, 'main'));
  c.lastChild.appendChild(w); return add(c);
}
function portCard(id){
  var p = PORTS.filter(function(x){ return x.id === id; })[0];
  return links([['Ver ' + p.name + ' (' + p.label + ')', p.url, 1], ['Contactar', WA + encodeURIComponent('Hola! Vengo del sitio de COSMART y me interesa ' + p.name), 1]]);
}
function findAnswer(q){
  var t = norm(q), best = null, score = 0;
  KB.forEach(function(it){
    var s = 0; it.k.forEach(function(k){ if (t.indexOf(' ' + k) !== -1) s += k.length; });
    if (s > score) { score = s; best = it; }
  });
  return best;
}
function reply(q){
  if (busy || !q.trim()) return; busy = true;
  bubble('me', q.trim());
  var t = document.createElement('div'); t.className = 'msg os typing'; t.innerHTML = '<i></i><i></i><i></i>';
  setTimeout(function(){
    add(t);
    setTimeout(function(){
      t.remove();
      var it = findAnswer(q);
      if (!it) {
        bubble('os', 'Eso no lo tengo cargado todavía. Escribinos y te responde una persona del equipo:');
        contactLinks(); busy = false; return;
      }
      bubble('os', it.a);
      var extra = [];
      (it.p || []).forEach(function(k){ extra.push(function(){ productCard(PRODUCTS[k]); }); });
      if (it.port) extra.push(function(){ portCard(it.port); });
      if (it.l) extra.push(function(){ links(it.l); });
      if (it.contact) extra.push(contactLinks);
      if (!extra.length) { busy = false; return; }
      extra.forEach(function(f, j){ setTimeout(function(){ f(); if (j === extra.length - 1) busy = false; }, 300 + j * 300); });
    }, RM ? 0 : 900);
  }, RM ? 0 : 250);
}
(function(){
  var asks = document.getElementById('asks');
  STARTERS.forEach(function(s){ var b = document.createElement('button'); b.type = 'button'; b.textContent = s; b.onclick = function(){ reply(s); }; asks.appendChild(b); });
  document.getElementById('askForm').addEventListener('submit', function(e){
    e.preventDefault(); var i = document.getElementById('askInput'); var v = i.value; i.value = ''; reply(v);
  });
  bubble('os', 'Hola 👋 Soy el AI OS de COSMART. Contame qué necesitás o elegí una opción de abajo.');
})();
var chatStarted = false;
function startChat(){ if (chatStarted) return; chatStarted = true; setTimeout(function(){ reply(STARTERS[0]); }, 800); }
/* ---------- AI OS: comparación IA genérica / IA con tu sistema ---------- */
var demoTouched = false;
function setDemo(on){
  var d = document.querySelector('.demo'), txt = d.querySelector('.txt'), sw = d.querySelector('.switch');
  sw.classList.toggle('is-on', on); d.classList.toggle('is-on-demo', on);
  sw.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on', (b.dataset.mode === 'on') === on); b.setAttribute('aria-selected', (b.dataset.mode === 'on') === on); });
  txt.classList.add('swap');
  setTimeout(function(){
    txt.textContent = on ? txt.dataset.on : txt.dataset.off;
    d.querySelector('.verdict').textContent = on ? '✓ Suena a una marca de verdad.' : 'Podría ser de cualquier marca.';
    txt.classList.remove('swap');
  }, RM ? 0 : 300);
}
(function(){
  var d = document.querySelector('.demo'); if (!d) return;
  d.querySelectorAll('.switch button').forEach(function(b){ b.onclick = function(){ demoTouched = true; setDemo(b.dataset.mode === 'on'); }; });
  setDemo(false);
})();
function startDemo(){ setTimeout(function(){ if (!demoTouched) setDemo(true); }, 2600); }
function loadOS(w){ w.querySelectorAll('.mod').forEach(function(m, i){ setTimeout(function(){ m.classList.add('on'); }, 200 + i * 260); }); }

/* Comportamiento común de las propuestas D y E */
var REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Regla COSMART: todo enlace a otra página abre en pestaña nueva */
document.querySelectorAll('a[href]').forEach(function (a) {
  var h = a.getAttribute('href');
  if (h.charAt(0) === '#') return;
  a.target = '_blank';
  a.rel = 'noopener';
});

/* Arranque del sistema (solo la primera vez por sesión) */
(function () {
  var boot = document.getElementById('boot');
  if (!boot) return;
  if (REDUCE || sessionStorage.getItem('cos-boot')) { boot.remove(); return; }
  sessionStorage.setItem('cos-boot', '1');
  boot.querySelectorAll('.boot-line').forEach(function (l, i) { setTimeout(function () { l.classList.add('on'); }, 150 + i * 300); });
  setTimeout(function () { boot.querySelector('.boot-bar i').style.width = '100%'; }, 80);
  setTimeout(function () { boot.classList.add('off'); }, 1750);
})();

/* Palabra del título que se escribe y se borra */
(function () {
  var el = document.getElementById('type');
  if (!el || REDUCE) return;
  var words = ['propósito', 'estrategia', 'identidad'], w = 0, c = words[0].length, del = true;
  setTimeout(function tick() {
    if (del) { c--; if (c === 0) { del = false; w = (w + 1) % words.length; } }
    else { c++; if (c === words[w].length) { del = true; el.textContent = words[w]; return setTimeout(tick, 2300); } }
    el.textContent = words[w].slice(0, c);
    setTimeout(tick, del ? 45 : 90);
  }, 2600);
})();

/* Aparición al hacer scroll */
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    var t = e.target; t.classList.add('on'); io.unobserve(t);
    if (t.classList.contains('apps')) t.querySelectorAll('.app').forEach(function (a, i) { setTimeout(function () { a.classList.add('on'); }, i * 70); });
    if (t.dataset.onview && window[t.dataset.onview]) window[t.dataset.onview](t);
  });
}, { threshold: .15 });
document.querySelectorAll('.reveal,.apps,[data-onview]').forEach(function (el) { io.observe(el); });

/* Faro VIP: lista de espera por mail (igual que la home actual) */
function handleFaro(e) {
  e.preventDefault();
  var n = document.getElementById('faro-nombre').value, m = document.getElementById('faro-email').value, b = e.target.querySelector('button');
  b.textContent = '¡Anotado! Te avisamos'; b.disabled = true;
  location.href = 'mailto:info@cosmart.com.ar?subject=Lista%20de%20espera%20Faro%20VIP&body=Nombre:%20' + encodeURIComponent(n) + '%0AEmail:%20' + encodeURIComponent(m);
}
