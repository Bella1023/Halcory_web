/* ============================================================
   HALCORY — App móvil · interacciones
   ============================================================ */
const WA='573105438348';

/* datos servicios */
const SERVICES=[
  ['sparkles','Limpieza y desinfección','Áreas con mayor asepsia y productos certificados.'],
  ['home','Aseo para el hogar','Tu casa limpia, ordenada y desinfectada.'],
  ['building-2','Empresas y oficinas','Áreas comunes, cafetería y atención.'],
  ['coffee','Cafetería y restaurante','Bebidas, cafeteras y servicio de mesa.'],
  ['trees','Zonas verdes y jardinería','Poda, paisajismo y fertilización.'],
  ['wrench','Plomería','Fugas, humedades y destaques sin romper.'],
  ['layers','Mantenimiento de pisos','Pulido, sellado y cristalizado.'],
  ['building','Fachadas y alturas','Lavado con equipos certificados.'],
  ['concierge-bell','Conserjería','Cuidado y mantenimiento del lugar.'],
  ['waves','Piscinas y saunas','Mantenimiento preventivo de zonas húmedas.'],
];

/* render servicios (home scroll + lista) */
const homeSvc=document.getElementById('homeSvc');
homeSvc.innerHTML=SERVICES.slice(0,6).map(s=>`
  <button class="svc-card" data-quote data-svc="${s[1]}">
    <div class="ic"><i data-lucide="${s[0]}"></i></div>
    <b>${s[1]}</b><p>${s[2]}</p>
  </button>`).join('');
const svcList=document.getElementById('svcList');
svcList.innerHTML=SERVICES.map(s=>`
  <button class="svc-row" data-quote data-svc="${s[1]}">
    <span class="ic"><i data-lucide="${s[0]}"></i></span>
    <div><b>${s[1]}</b><p>${s[2]}</p></div>
    <span class="chev"><i data-lucide="chevron-right"></i></span>
  </button>`).join('');

function icons(){ if(window.lucide) lucide.createIcons(); }
icons();

/* ---------- navegación ---------- */
const screen=document.getElementById('screen');
const view=document.getElementById('view');
function go(name){
  document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('active', s.dataset.scr===name));
  document.querySelectorAll('.tab[data-go]').forEach(t=>t.classList.toggle('active', t.dataset.go===name));
  view.scrollTop=0;
  icons();
}
document.addEventListener('click', e=>{
  const g=e.target.closest('[data-go]');
  if(g){ go(g.dataset.go); }
});

/* ---------- reloj ---------- */
function tick(){ const d=new Date(); document.getElementById('clock').textContent=d.toLocaleTimeString('es-CO',{hour:'numeric',minute:'2-digit',hour12:false}); }
tick(); setInterval(tick,10000);

/* ---------- deep-link por hash (#agendar, #cuenta, #servicios, #pagar, #cotizar) ---------- */
function applyHash(){
  const h=location.hash.replace('#','');
  if(h==='pagar'){ go('cuenta'); setTimeout(paySheet,60); return; }
  if(h==='cotizar'){ setTimeout(()=>quoteSheet('Aseo para el hogar'),60); return; }
  if(h && document.querySelector(`.scr[data-scr="${h}"]`)) go(h);
}
applyHash(); window.addEventListener('hashchange', applyHash);

/* ---------- toast ---------- */
const toast=document.getElementById('toast'), toastMsg=document.getElementById('toastMsg');
let toastT;
function showToast(msg){ toastMsg.textContent=msg; toast.classList.add('show'); icons(); clearTimeout(toastT); toastT=setTimeout(()=>toast.classList.remove('show'),2600); }

/* ============================================================
   SHEET (cotizar / pagar)
   ============================================================ */
const scrim=document.getElementById('scrim'), sheet=document.getElementById('sheet'), sheetBody=document.getElementById('sheetBody');
let qData={};
function openSheet(html){ sheetBody.innerHTML=html; sheet.classList.add('open'); scrim.classList.add('open'); icons(); }
function closeSheet(){ sheet.classList.remove('open'); scrim.classList.remove('open'); }
scrim.addEventListener('click', closeSheet);

function quoteSheet(preset){
  qData={ servicio:preset||'' };
  openSheet(`
    <h3>Pedir cotización</h3>
    <p>Cuéntanos qué necesitas. Te respondemos en menos de 24 h.</p>
    <div class="field"><label>Servicio</label></div>
    <div class="opt-grid" id="optSvc">
      ${['Aseo para el hogar','Empresa / oficina','Conjunto','Otro'].map(o=>`<div class="opt ${preset&&preset.includes(o.split(' ')[0])?'sel':''}" data-v="${o}"><span class="dot"></span>${o}</div>`).join('')}
    </div>
    <div class="field"><label>Nombre</label><input id="qn" placeholder="Tu nombre"></div>
    <div class="field"><label>WhatsApp</label><input id="qt" type="tel" placeholder="300 000 0000"></div>
    <button class="btn btn-primary btn-block btn-lg" id="qSend"><i data-lucide="send"></i> Enviar solicitud</button>
  `);
  if(preset) qData.servicio=preset;
  document.getElementById('optSvc').addEventListener('click', e=>{
    const o=e.target.closest('.opt'); if(!o)return;
    document.querySelectorAll('#optSvc .opt').forEach(x=>x.classList.remove('sel'));
    o.classList.add('sel'); qData.servicio=o.dataset.v;
  });
  document.getElementById('qSend').onclick=()=>{
    const n=document.getElementById('qn').value.trim(), t=document.getElementById('qt').value.trim();
    const msg=encodeURIComponent(`Hola Halcory, quiero cotizar. Servicio: ${qData.servicio||'—'}. Nombre: ${n}. Tel: ${t}.`);
    closeSheet(); showToast('¡Solicitud enviada!');
    setTimeout(()=>window.open(`https://wa.me/${WA}?text=${msg}`,'_blank'),700);
  };
}

function paySheet(){
  let method='pse';
  openSheet(`
    <h3>Pagar servicio</h3>
    <p>Aseo para el hogar · 5 jun · <b style="color:var(--ink)">$150.000</b></p>
    <div class="field"><label>Medio de pago</label></div>
    <div id="payOpts" style="display:grid;gap:9px;margin-bottom:16px">
      ${[['pse','PSE · Débito bancario','building-2'],['card','Tarjeta de crédito/débito','credit-card'],['nequi','Nequi','smartphone']].map((m,i)=>`
        <div class="opt ${i===0?'sel':''}" data-m="${m[0]}" style="justify-content:flex-start"><span class="dot"></span><i data-lucide="${m[2]}" style="width:18px;height:18px;color:var(--orange-d)"></i> ${m[1]}</div>`).join('')}
    </div>
    <button class="btn btn-primary btn-block btn-lg" id="payNow"><i data-lucide="lock"></i> Pagar $150.000</button>
    <div style="display:flex;align-items:center;justify-content:center;gap:7px;margin-top:12px;font-size:12px;color:var(--muted)"><i data-lucide="shield-check" style="width:15px;height:15px;color:#1F8A5B"></i> Pago cifrado y protegido</div>
  `);
  document.getElementById('payOpts').addEventListener('click',e=>{
    const o=e.target.closest('.opt'); if(!o)return;
    document.querySelectorAll('#payOpts .opt').forEach(x=>x.classList.remove('sel'));
    o.classList.add('sel'); method=o.dataset.m;
  });
  document.getElementById('payNow').onclick=function(){
    this.innerHTML='<i data-lucide="loader"></i> Procesando…'; icons(); this.disabled=true;
    setTimeout(()=>{
      sheetBody.innerHTML=`<div style="text-align:center;padding:14px 0 6px">
        <div style="width:84px;height:84px;border-radius:50%;background:var(--amber-grad);display:grid;place-items:center;margin:0 auto 18px;box-shadow:var(--sh-amber)"><i data-lucide="check" style="width:42px;height:42px;color:#fff"></i></div>
        <h3 style="text-align:center">¡Pago confirmado!</h3>
        <p style="text-align:center;margin-top:8px">Recibimos tu pago de $150.000. Te enviamos el comprobante por correo.</p>
        <button class="btn btn-primary btn-block btn-lg" id="payDone" style="margin-top:8px">Listo</button>
      </div>`;
      icons();
      document.getElementById('payDone').onclick=()=>{ closeSheet(); showToast('Servicio confirmado ✓'); };
    },1300);
  };
}

document.addEventListener('click', e=>{
  if(e.target.closest('[data-quote]')){ const b=e.target.closest('[data-quote]'); quoteSheet(b.dataset.svc); }
  if(e.target.closest('[data-pay]')){ paySheet(); }
});

/* ============================================================
   CALENDARIO (Agendar)
   ============================================================ */
(function(){
  const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const today=new Date(); today.setHours(0,0,0,0);
  let view=new Date(today.getFullYear(),today.getMonth(),1);
  let selDay=null, selSlot=null;
  const grid=document.getElementById('calGrid'), label=document.getElementById('calLabel');
  const slotsWrap=document.getElementById('slots'), confirmWrap=document.getElementById('calConfirm'), bookBtn=document.getElementById('bookBtn');
  function monthHasAvail(v){ const y=v.getFullYear(),m=v.getMonth(),d=new Date(y,m+1,0).getDate(); for(let i=1;i<=d;i++){const dt=new Date(y,m,i); if(dt>=today&&dt.getDay()!==0)return true;} return false; }
  function render(){
    const y=view.getFullYear(), m=view.getMonth();
    label.textContent=MES[m].charAt(0).toUpperCase()+MES[m].slice(1)+' '+y;
    let html=['L','M','M','J','V','S','D'].map(d=>`<div class="dow">${d}</div>`).join('');
    let first=new Date(y,m,1).getDay(); first=first===0?6:first-1;
    const days=new Date(y,m+1,0).getDate();
    for(let i=0;i<first;i++) html+='<div></div>';
    for(let d=1;d<=days;d++){ const dt=new Date(y,m,d); const off=dt<today||dt.getDay()===0;
      html+=`<div class="cday ${off?'off':'avail'}" ${off?'':`data-d="${d}"`}>${d}</div>`; }
    grid.innerHTML=html;
    grid.querySelectorAll('.cday.avail').forEach(el=>el.onclick=()=>{
      grid.querySelectorAll('.cday').forEach(x=>x.classList.remove('sel')); el.classList.add('sel');
      selDay=new Date(y,m,+el.dataset.d); selSlot=null; renderSlots();
    });
  }
  function renderSlots(){
    const times=['7:30 a.m.','9:00 a.m.','11:00 a.m.','1:30 p.m.'];
    slotsWrap.innerHTML=times.map(t=>`<button class="slot" data-t="${t}">${t}</button>`).join('');
    slotsWrap.querySelectorAll('.slot').forEach(s=>s.onclick=()=>{
      slotsWrap.querySelectorAll('.slot').forEach(x=>x.classList.remove('sel')); s.classList.add('sel');
      selSlot=s.dataset.t; renderConfirm();
    });
    confirmWrap.innerHTML=''; bookBtn.disabled=true; bookBtn.innerHTML='<i data-lucide="clock"></i> Elige un horario'; icons();
  }
  function renderConfirm(){
    if(!selDay||!selSlot)return;
    const f=selDay.getDate()+' de '+MES[selDay.getMonth()];
    confirmWrap.innerHTML=`<div class="confirm-box"><i data-lucide="calendar-check"></i> ${f} · ${selSlot}</div>`;
    bookBtn.disabled=false; bookBtn.innerHTML='<i data-lucide="message-circle"></i> Confirmar por WhatsApp';
    bookBtn.onclick=()=>{ const msg=encodeURIComponent(`Hola Halcory, quiero agendar para el ${f} a las ${selSlot}.`); showToast('¡Reserva enviada!'); setTimeout(()=>window.open(`https://wa.me/${WA}?text=${msg}`,'_blank'),700); };
    icons();
  }
  document.getElementById('calPrev').onclick=()=>{ const n=new Date(view); n.setMonth(n.getMonth()-1); if(monthHasAvail(n)){view=n;render();} };
  document.getElementById('calNext').onclick=()=>{ view.setMonth(view.getMonth()+1); render(); };
  let g=0; while(!monthHasAvail(view)&&g<12){ view.setMonth(view.getMonth()+1); g++; }
  render();
})();
