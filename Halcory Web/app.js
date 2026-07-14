/* ============================================================
   HALCORY — Interacciones
   ============================================================ */

/* ---------- Servicios ---------- */
const SERVICES = [
  { ic:'sparkles',     sl:'limpieza-y-desinfeccion', t:'Limpieza y desinfección', d:'Áreas que exigen mayor asepsia: industria de alimentos y sector salud (aseo hospitalario) con productos certificados.' },
  { ic:'home',         sl:'limpieza-para-el-hogar', t:'Limpieza para el hogar', d:'Personal con experiencia para mantener su casa limpia, ordenada y libre de focos de infección, hongos y malos olores.' },
  { ic:'building-2',   sl:'empresas-y-oficinas', t:'Empresas y oficinas', d:'Aseo de áreas comunes, atención al cliente y manejo de cafetería para que su negocio luzca siempre impecable.' },
  { ic:'coffee',       sl:'cafeteria-y-restaurante', t:'Cafetería y restaurante', d:'Preparación y distribución de bebidas, dotación de cafeteras y servicio de restaurante con personal capacitado.' },
  { ic:'trees',        sl:'zonas-verdes-y-jardineria', t:'Zonas verdes y jardinería', d:'Empradización, poda, tala, fertilización, control de malezas, paisajismo y diseño de jardines.' },
  { ic:'wrench',       sl:'plomeria', t:'Plomería', d:'Destaqueamos sin romper, reparamos fugas y humedades, instalamos tuberías, lavamanos y duchas con alto estándar.' },
  { ic:'layers',       sl:'mantenimiento-de-pisos', t:'Mantenimiento de pisos', d:'Pulido, sellado, cristalizado, conservación y restauración de pisos, con mantenimiento preventivo y correctivo.' },
  { ic:'building',     sl:'fachadas-y-alturas', t:'Fachadas y trabajo en alturas', d:'Lavado de fachadas y mantenimiento de edificios con personal y equipos certificados para alturas.' },
  { ic:'concierge-bell', sl:'conserjeria', t:'Conserjería', d:'Cuidado y mantenimiento de su propiedad con jornadas largas, control de ingreso y atención al cliente.' },
  { ic:'waves',        sl:'piscinas-y-saunas', t:'Piscinas, saunas y jacuzzis', d:'Mantenimiento preventivo de piscinas, saunas, baños turcos y jacuzzis con personal debidamente capacitado.' },
];

/* ---------- Contacto de WhatsApp ---------- */
const WHATSAPP_NUMBER = '573207050238';
const LEGACY_WHATSAPP_NUMBER = '573105438348';

function updateWhatsAppLinks(root = document){
  root.querySelectorAll(`a[href*="wa.me/${LEGACY_WHATSAPP_NUMBER}"]`).forEach(link => {
    link.href = link.href.replace(LEGACY_WHATSAPP_NUMBER, WHATSAPP_NUMBER);
  });
}

updateWhatsAppLinks();
document.addEventListener('click', event => {
  const link = event.target.closest(`a[href*="wa.me/${LEGACY_WHATSAPP_NUMBER}"]`);
  if (link) link.href = link.href.replace(LEGACY_WHATSAPP_NUMBER, WHATSAPP_NUMBER);
}, true);

const grid = document.getElementById('servicesGrid');
if (grid) {
  grid.innerHTML = SERVICES.map(s => `
    <a class="svc" href="servicios/${s.sl}.html">
      <div class="svc-ic"><i data-lucide="${s.ic}"></i></div>
      <h3>${s.t}</h3>
      <p>${s.d}</p>
      <span class="more">Ver servicio <i data-lucide="arrow-right"></i></span>
    </a>`).join('');
}

/* ---------- Lucide ---------- */
function icons(){ if (window.lucide) lucide.createIcons(); }
icons();

/* ---------- Nav scroll ---------- */
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 12), { passive:true });

/* ---------- Menú móvil ---------- */
const mm = document.getElementById('mobileMenu');
const scrim = document.getElementById('scrim');
const openMM = () => { mm.classList.add('open'); scrim.classList.add('open'); document.body.style.overflow='hidden'; };
const closeMM = () => { mm.classList.remove('open'); scrim.classList.remove('open'); document.body.style.overflow=''; };
document.getElementById('navToggle').onclick = openMM;
document.getElementById('mmClose').onclick = closeMM;
scrim.onclick = closeMM;
mm.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMM));

/* ---------- Tabs paquete hogar ---------- */
document.querySelectorAll('.incl-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.incl-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const yes = tab.dataset.tab === 'yes';
    document.getElementById('inclYes').hidden = !yes;
    document.getElementById('inclNo').hidden = yes;
  });
});

/* ============================================================
   MODAL COTIZAR (multi-paso) + EMPLEO
   ============================================================ */
const qModal = document.getElementById('quoteModal');
const qForm  = document.getElementById('quoteForm');
const qDots  = qModal.querySelector('.steps-dots');
const qTitle = document.getElementById('qmTitle');
const qSub   = document.getElementById('qmSub');
let mode = 'quote', step = 0, data = {};

const STEPS = [
  // Paso 1 — servicio
  () => `
    <div class="field">
      <label>¿Qué servicio necesitas?</label>
      <div class="opt-grid">
        ${['Aseo para el hogar','Empresa / oficina','Conjunto residencial','Otro servicio'].map(o => `
          <div class="opt ${data.servicio===o?'sel':''}" data-val="${o}"><span class="dot"></span>${o}</div>`).join('')}
      </div>
    </div>
    <div class="field">
      <label>¿Con qué frecuencia?</label>
      <div class="opt-grid">
        ${['Una vez','3 veces por semana','Semanal','Quincenal','Mensual / contrato'].map(o => `
          <div class="opt opt-freq ${data.frecuencia===o?'sel':''}" data-val="${o}"><span class="dot"></span>${o}</div>`).join('')}
      </div>
    </div>`,
  // Paso 2 — detalle
  () => `
    <div class="field">
      <label>Ciudad / zona</label>
      <input type="text" id="f_zona" placeholder="Ej. Medellín, Laureles" value="${data.zona||''}" required>
    </div>
    <div class="field">
      <label>Cuéntanos un poco más</label>
      <textarea id="f_detalle" rows="3" placeholder="Tamaño del lugar, tareas específicas, día preferido..." required>${data.detalle||''}</textarea>
    </div>`,
  // Paso 3 — contacto
  () => `
    <div class="field">
      <label>Nombre completo</label>
      <input type="text" id="f_nombre" placeholder="Tu nombre" value="${data.nombre||''}" required>
    </div>
    <div class="field">
      <label>Teléfono / WhatsApp</label>
      <input type="tel" id="f_tel" placeholder="300 000 0000" value="${data.tel||''}" required>
    </div>
    <div class="field">
      <label>Correo</label>
      <input type="email" id="f_mail" placeholder="tucorreo@email.com" value="${data.mail||''}" required>
    </div>`,
];

const JOB_STEPS = [
  () => `
    <div class="field"><label>Nombre completo</label><input type="text" id="f_nombre" placeholder="Tu nombre" value="${data.nombre||''}" required></div>
    <div class="field"><label>Teléfono / WhatsApp</label><input type="tel" id="f_tel" placeholder="300 000 0000" value="${data.tel||''}" required></div>
    <div class="field">
      <label>¿En qué te desempeñas?</label>
      <div class="opt-grid">
        ${['Servicios generales','Mantenimiento','Jardinería','Supervisión'].map(o => `
          <div class="opt ${data.cargo===o?'sel':''}" data-val="${o}" data-key="cargo"><span class="dot"></span>${o}</div>`).join('')}
      </div>
    </div>`,
  () => `
    <div class="field"><label>Correo</label><input type="email" id="f_mail" placeholder="tucorreo@email.com" value="${data.mail||''}" required></div>
    <div class="field"><label>Cuéntanos tu experiencia</label><textarea id="f_detalle" rows="4" placeholder="Años de experiencia, certificaciones (alturas, manipulación de alimentos)..." required>${data.detalle||''}</textarea></div>`,
];

function renderStep(){
  const flow = mode === 'job' ? JOB_STEPS : STEPS;
  // dots
  qDots.innerHTML = flow.map((_,i)=>`<span class="${i<=step?'on':''}"></span>`).join('') + `<span class="${step>=flow.length?'on':''}"></span>`;
  qForm.innerHTML = flow[step]();
  // botones
  const last = step === flow.length - 1;
  const foot = document.createElement('div');
  foot.className = 'modal-foot';
  foot.innerHTML = `
    ${step>0 ? `<button type="button" class="btn btn-ghost" id="qBack"><i data-lucide="arrow-left"></i> Atrás</button>` : ''}
    <button type="button" class="btn btn-primary btn-block" id="qNext">${last ? (mode==='job'?'Enviar hoja de vida':'Enviar solicitud') : 'Continuar'} <i data-lucide="arrow-right"></i></button>`;
  qForm.appendChild(foot);
  icons();
  bindStep();
}

function bindStep(){
  // opciones seleccionables
  qForm.querySelectorAll('.opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const key = opt.dataset.key || (opt.classList.contains('opt-freq') ? 'frecuencia' : (mode==='job'?'cargo':'servicio'));
      qForm.querySelectorAll(`.opt[data-key="${opt.dataset.key||''}"], .opt`).forEach(o=>{});
      // limpiar grupo (mismo contenedor)
      opt.closest('.opt-grid').querySelectorAll('.opt').forEach(o => o.classList.remove('sel'));
      opt.classList.add('sel');
      data[key] = opt.dataset.val;
    });
  });
  const next = document.getElementById('qNext');
  const back = document.getElementById('qBack');
  if (back) back.onclick = () => { saveStep(); step--; renderStep(); };
  if (next) next.onclick = () => {
    saveStep();
    if (!validateStep()) return;
    const flow = mode === 'job' ? JOB_STEPS : STEPS;
    if (step < flow.length - 1){ step++; renderStep(); }
    else submitQuote();
  };
}

function showFieldError(field, message){
  field.classList.add('invalid');
  const error = document.createElement('p');
  error.className = 'field-error';
  error.textContent = message;
  field.appendChild(error);
}

function validateStep(){
  qForm.querySelectorAll('.field-error').forEach(error => error.remove());
  qForm.querySelectorAll('.invalid').forEach(field => field.classList.remove('invalid'));
  qForm.querySelectorAll('[aria-invalid="true"]').forEach(input => input.removeAttribute('aria-invalid'));
  let firstInvalid = null;

  qForm.querySelectorAll('input[required], textarea[required]').forEach(input => {
    const empty = !input.value.trim();
    const badEmail = input.type === 'email' && !empty && !input.validity.valid;
    if (!empty && !badEmail) return;
    const field = input.closest('.field');
    showFieldError(field, badEmail ? 'Ingresa un correo electrónico válido.' : 'Este campo es obligatorio.');
    input.setAttribute('aria-invalid', 'true');
    if (!firstInvalid) firstInvalid = input;
  });

  const requiredChoices = mode === 'job'
    ? (step === 0 ? [{ key:'cargo', field:2 }] : [])
    : (step === 0 ? [{ key:'servicio', field:0 }, { key:'frecuencia', field:1 }] : []);
  const fields = qForm.querySelectorAll('.field');
  requiredChoices.forEach(choice => {
    if (data[choice.key]) return;
    const field = fields[choice.field];
    showFieldError(field, 'Selecciona una opción para continuar.');
    if (!firstInvalid) firstInvalid = field.querySelector('.opt');
  });

  if (firstInvalid){
    firstInvalid.focus({ preventScroll:true });
    firstInvalid.scrollIntoView({ behavior:'smooth', block:'center' });
    return false;
  }
  return true;
}

function saveStep(){
  const g = id => { const el = document.getElementById(id); return el ? el.value.trim() : undefined; };
  ['f_zona:zona','f_detalle:detalle','f_nombre:nombre','f_tel:tel','f_mail:mail'].forEach(p => {
    const [id,k] = p.split(':'); const v = g(id); if (v !== undefined) data[k] = v;
  });
}

function submitQuote(){
  qDots.innerHTML = qDots.innerHTML.replace(/class="[^"]*"/g,'class="on"');
  const isJob = mode === 'job';
  qTitle.textContent = isJob ? '¡Hoja de vida enviada!' : '¡Solicitud enviada!';
  qSub.textContent = '';
  // mensaje WhatsApp prellenado
  const msg = encodeURIComponent(
    isJob
      ? `Hola Halcory, quiero postularme. Nombre: ${data.nombre||''}. Tel: ${data.tel||''}. Correo: ${data.mail||''}. Área: ${data.cargo||''}. Experiencia: ${data.detalle||''}.`
      : `Hola Halcory, quiero una cotización. Servicio: ${data.servicio||''}. Frecuencia: ${data.frecuencia||''}. Zona: ${data.zona||''}. Detalles: ${data.detalle||''}. Nombre: ${data.nombre||''}. Tel: ${data.tel||''}. Correo: ${data.mail||''}.`
  );
  qForm.innerHTML = `
    <div class="success">
      <div class="check"><i data-lucide="check"></i></div>
      <h3 style="font-size:1.35rem; margin-bottom:8px">${isJob?'¡Gracias por postularte!':'¡Gracias!'}</h3>
      <p style="color:var(--muted); max-width:38ch; margin:0 auto 24px">${isJob?'Revisaremos tu información y te contactaremos. Si quieres agilizar, escríbenos por WhatsApp.':'Recibimos tu solicitud. Te contactaremos en menos de 24 horas con tu cotización a la medida.'}</p>
      <a class="btn btn-wa btn-block" href="https://wa.me/${WHATSAPP_NUMBER}?text=${msg}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i> Confirmar por WhatsApp</a>
      <button type="button" class="btn btn-ghost btn-block" data-close-quote style="margin-top:10px">Cerrar</button>
    </div>`;
  icons();
  bindClose();
}

/* ---------- Abrir / cerrar modal ---------- */
function openModal(m, preset){
  mode = m; step = 0; data = {};
  if (preset) data.servicio = preset;
  qTitle.textContent = m === 'job' ? 'Trabaja con nosotros' : 'Pedir cotización';
  qSub.textContent = m === 'job' ? 'Déjanos tus datos y nos pondremos en contacto.' : 'Cuéntanos qué necesitas. Te respondemos en menos de 24 horas.';
  renderStep();
  qModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(){ qModal.classList.remove('open'); document.body.style.overflow=''; }
function bindClose(){ qForm.querySelectorAll('[data-close-quote]').forEach(b => b.onclick = closeModal); }

document.addEventListener('click', e => {
  const q = e.target.closest('[data-open-quote]');
  const j = e.target.closest('[data-open-job]');
  const c = e.target.closest('[data-close-quote]');
  if (q){ e.preventDefault(); closeMM(); openModal('quote', q.dataset.svc); }
  if (j){ e.preventDefault(); closeMM(); openModal('job'); }
  if (c){ closeModal(); }
});
qModal.addEventListener('click', e => { if (e.target === qModal) closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape'){ closeModal(); closeMM(); } });

/* ---------- Reveal al hacer scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold:0.12, rootMargin:'0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el,i) => {
  el.style.transitionDelay = (i % 4 * 0.06) + 's';
  io.observe(el);
});

/* ---------- FAQ acordeón ---------- */
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => { i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight = null; });
    if (!open){ item.classList.add('open'); const a = item.querySelector('.faq-a'); a.style.maxHeight = a.scrollHeight + 'px'; }
  });
});

/* ---------- Contadores animados ---------- */
const counters = document.querySelectorAll('.num[data-count]');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    const dur = 1400, t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    cio.unobserve(el);
  });
}, { threshold:0.5 });
counters.forEach(c => cio.observe(c));
