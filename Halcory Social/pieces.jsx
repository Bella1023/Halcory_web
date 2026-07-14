/* ============================================================
   HALCORY — Piezas de redes sociales (contenido)
   Cada pieza es un DCArtboard a tamaño real de exportación.
   ============================================================ */
const { useEffect } = React;

const SERVICIOS = [
  ['sparkles','Limpieza y desinfección'],
  ['home','Limpieza para el hogar'],
  ['building-2','Empresas y oficinas'],
  ['coffee','Cafetería y restaurante'],
  ['trees','Zonas verdes y jardinería'],
  ['wrench','Plomería'],
  ['layers','Mantenimiento de pisos'],
  ['building','Fachadas y alturas'],
  ['concierge-bell','Conserjería'],
  ['waves','Piscinas y saunas'],
];

const I = ({ n, ...p }) => <i data-lucide={n} {...p}></i>;
const Logo = ({ cls = '' }) => <img className={`pc-logo ${cls}`} src="assets/logo.png" alt="Halcory" />;

const Foot = ({ dark, items }) => (
  <div className="pc-foot">
    {items.map((it, i) => (
      <span className="ft-i" key={i}><I n={it[0]} /> {it[1]}</span>
    ))}
  </div>
);

/* ---------------- POST 1 · Marca ---------------- */
const Post1 = () => (
  <div className="pc p1 pc-pad" style={{ width:'100%', height:'100%' }}>
    <div className="pc-glow glowA"></div>
    <Logo />
    <div>
      <span className="pc-eyebrow">Aseo · Desinfección · Mantenimiento</span>
      <h1 style={{ marginTop:30 }}>Espacios<br/>impecables,<br/><span className="amber-text">manos en las<br/>que confiar.</span></h1>
      <p className="sub">Cuidamos tu hogar y tu empresa con personal capacitado y todo al día con la ley.</p>
    </div>
    <Foot items={[['message-circle','310 543 8348'],['globe','www.halcory.com']]} />
  </div>
);

/* ---------------- POST 2 · Hogar 7.5h ---------------- */
const Post2 = () => (
  <div className="pc p2" style={{ width:'100%', height:'100%' }}>
    <div className="left">
      <Logo cls="sm" />
      <div style={{ marginTop:'auto' }}>
        <span className="pc-eyebrow">Plan más solicitado</span>
        <h1 style={{ marginTop:24, color:'var(--ink)' }}>Aseo para<br/>el hogar</h1>
        <div className="pc-chips" style={{ marginTop:34 }}>
          <span className="pc-chip"><I n="clock" /> Jornada de 7.5 horas</span>
        </div>
      </div>
      <Foot items={[['message-circle','310 543 8348'],['globe','www.halcory.com']]} />
    </div>
    <div className="right">
      <span className="pc-eyebrow on-dark">Incluye</span>
      <ul className="pc-checks" style={{ marginTop:34 }}>
        <li><span className="pc-check"><I n="check" /></span> Cocina, loza y desengrase de estufa</li>
        <li><span className="pc-check"><I n="check" /></span> Baños: ducha, sanitario y lavamanos</li>
        <li><span className="pc-check"><I n="check" /></span> Habitaciones y zonas comunes</li>
        <li><span className="pc-check"><I n="check" /></span> Lavado y extendido de ropa</li>
        <li><span className="pc-check"><I n="check" /></span> Patio o balcón</li>
      </ul>
      <div className="price">Cotiza tu zona <small>· múltiples medios de pago</small></div>
    </div>
  </div>
);

/* ---------------- POST 3 · Confianza ---------------- */
const Post3 = () => (
  <div className="pc p3 pc-dark pc-pad" style={{ width:'100%', height:'100%', justifyContent:'space-between' }}>
    <div>
      <Logo cls="sm" />
      <h1 style={{ marginTop:40, fontSize:70, lineHeight:.98 }}>Dejar entrar a<br/>nuestro equipo<br/><span className="amber-text">es seguro</span></h1>
    </div>
    <div className="seals">
      <div className="seal"><div className="ic"><I n="user-check" /></div><div><b>Personal verificado</b><span>Antecedentes y referencias consultadas</span></div></div>
      <div className="seal"><div className="ic"><I n="scale" /></div><div><b>Prestaciones de ley al día</b><span>Afiliado a ARL, EPS, caja y pensión</span></div></div>
      <div className="seal"><div className="ic"><I n="clipboard-check" /></div><div><b>Control de calidad</b><span>Supervisión en cada servicio</span></div></div>
    </div>
    <Foot dark items={[['message-circle','310 543 8348'],['globe','www.halcory.com']]} />
  </div>
);

/* ---------------- POST 4 · Servicios ---------------- */
const Post4 = () => (
  <div className="pc p4 pc-dark pc-pad" style={{ width:'100%', height:'100%', justifyContent:'space-between' }}>
    <div>
      <Logo cls="sm" />
      <span className="pc-eyebrow on-dark" style={{ marginTop:40, display:'inline-flex' }}>Todo en un solo lugar</span>
      <h1 style={{ marginTop:18, fontSize:64 }}>Nuestros servicios</h1>
    </div>
    <div className="grid">
      {SERVICIOS.map(([ic, t]) => (
        <div className="sv" key={t}><span className="ic"><I n={ic} /></span> {t}</div>
      ))}
    </div>
    <Foot dark items={[['message-circle','310 543 8348'],['globe','www.halcory.com']]} />
  </div>
);

/* ---------------- POST 5 · Promo CTA ---------------- */
const Post5 = () => (
  <div className="pc p5 pc-amber pc-pad" style={{ width:'100%', height:'100%' }}>
    <div className="stripes2"></div>
    <Logo cls="lg" style={{ position:'relative' }} />
    <h1 style={{ marginTop:50 }}>Cotiza hoy,<br/>sin compromiso</h1>
    <p className="sub">Cuéntanos qué necesitas y te preparamos una propuesta a la medida.</p>
    <div className="pc-btn light" style={{ marginTop:54 }}><I n="message-circle" /> Escríbenos al 310 543 8348</div>
  </div>
);

/* ---------------- POST 6 · Empleo ---------------- */
const Post6 = () => (
  <div className="pc p6" style={{ width:'100%', height:'100%' }}>
    <div className="ph pc-ph" data-label="FOTO · Equipo Halcory sonriente"></div>
    <div className="body">
      <Logo cls="sm" />
      <span className="pc-eyebrow" style={{ marginTop:34, display:'inline-flex' }}>Trabaja con nosotros</span>
      <h1 style={{ marginTop:18 }}>Únete a un<br/>equipo que sí<br/>cuida a su gente</h1>
      <div className="pc-chips" style={{ marginTop:0 }}>
        <span className="pc-chip"><I n="check" /> Salario de ley</span>
        <span className="pc-chip"><I n="check" /> Capacitación</span>
        <span className="pc-chip"><I n="check" /> Beneficios</span>
      </div>
      <Foot items={[['send','Envía tu hoja de vida'],['message-circle','310 543 8348']]} />
    </div>
  </div>
);

/* ---------------- STORY 1 · Promo ---------------- */
const Story1 = () => (
  <div className="pc st st-dark pc-dark" style={{ width:'100%', height:'100%' }}>
    <div className="pc-glow glow"></div>
    <Logo />
    <div>
      <span className="pc-eyebrow on-dark">Aseo profesional</span>
      <h1 style={{ marginTop:34 }}>Tu casa<br/>impecable,<br/><span className="amber-text">sin mover<br/>un dedo</span></h1>
      <p className="sub">Personal capacitado y verificado. Horarios flexibles. Cotiza en minutos.</p>
      <ul className="pc-checks" style={{ marginTop:46 }}>
        <li><span className="pc-check"><I n="check" /></span> Hogares y empresas</li>
        <li><span className="pc-check"><I n="check" /></span> Prestaciones de ley al día</li>
        <li><span className="pc-check"><I n="check" /></span> Control de calidad</li>
      </ul>
    </div>
    <div>
      <div className="pc-btn wa"><I n="message-circle" /> WhatsApp 310 543 8348</div>
      <div className="pc-foot" style={{ marginTop:32 }}><span className="ft-i"><I n="globe" /> www.halcory.com</span></div>
    </div>
  </div>
);

/* ---------------- STORY 2 · Servicio destacado ---------------- */
const Story2 = () => (
  <div className="pc st" style={{ width:'100%', height:'100%' }}>
    <div className="pc-glow glow" style={{ background:'radial-gradient(circle, rgba(246,181,60,.4), transparent 66%)' }}></div>
    <Logo />
    <div>
      <span className="pc-eyebrow">Plan hogar · 7.5 horas</span>
      <h1 style={{ marginTop:34, color:'var(--ink)' }}>Una jornada,<br/><span className="amber-text">toda tu casa<br/>al día</span></h1>
      <ul className="pc-checks" style={{ marginTop:46 }}>
        <li><span className="pc-check"><I n="check" /></span> Cocina, baños y habitaciones</li>
        <li><span className="pc-check"><I n="check" /></span> Sala, comedor y zonas comunes</li>
        <li><span className="pc-check"><I n="check" /></span> Lavado y extendido de ropa</li>
        <li><span className="pc-check"><I n="check" /></span> Patio o balcón</li>
      </ul>
    </div>
    <div>
      <div className="pc-btn"><I n="calculator" /> Cotiza tu hogar hoy</div>
      <div className="pc-foot" style={{ marginTop:32 }}><span className="ft-i"><I n="message-circle" /> 310 543 8348</span><span className="ft-i"><I n="globe" /> www.halcory.com</span></div>
    </div>
  </div>
);

/* ---------------- POST 7 · Tarifas Hogar ---------------- */
const Post7 = () => (
  <div className="pc pc-dark pc-pad" style={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', justifyContent:'space-between' }}>
    <div className="pc-glow" style={{ width:680, height:680, top:-240, right:-200, background:'radial-gradient(circle, rgba(246,181,60,.3), transparent 65%)' }}></div>
    <div style={{ position:'relative' }}>
      <Logo cls="sm" />
      <span className="pc-eyebrow on-dark" style={{ marginTop:34, display:'inline-flex' }}>Plan Aseo para el Hogar · 7.5 h</span>
      <div className="pc-bigprice"><span className="from">Desde</span><span className="amt">$133.000</span></div>
      <span className="pc-bigprice"><span className="per" style={{ marginTop:6 }}>por jornada · IVA incluido</span></span>
    </div>
    <div className="pc-tiers" style={{ position:'relative' }}>
      <div className="pc-tier"><div><div className="tn">Esporádico</div><div className="ts">Una vez al mes</div></div><div className="tp">$168.000</div></div>
      <div className="pc-tier"><div><div className="tn">Quincenal</div><div className="ts">2 visitas al mes</div></div><div className="tp">$159.000</div></div>
      <div className="pc-tier hot"><div><div className="tn">Semanal ★</div><div className="ts">4 visitas al mes · el más elegido</div></div><div className="tp">$150.000</div></div>
      <div className="pc-tier"><div><div className="tn">3 veces / semana</div><div className="ts">16 visitas al mes · mejor precio</div></div><div className="tp">$133.000</div></div>
    </div>
    <Foot dark items={[['message-circle','310 543 8348'],['globe','www.halcory.com']]} />
  </div>
);

/* ---------------- POST 8 · Promo precio (ámbar) ---------------- */
const Post8 = () => (
  <div className="pc p5 pc-amber pc-pad" style={{ width:'100%', height:'100%', justifyContent:'center' }}>
    <div className="stripes2"></div>
    <Logo cls="lg" style={{ position:'relative' }} />
    <span className="pc-eyebrow on-amber" style={{ marginTop:40, display:'inline-flex', position:'relative' }}>Aseo para el hogar · 7.5 h</span>
    <div style={{ position:'relative', textAlign:'center' }}>
      <div style={{ fontFamily:'var(--f-display)', fontWeight:600, fontSize:38, color:'#fff', marginTop:18 }}>Tu casa al día desde</div>
      <div style={{ fontFamily:'var(--f-display)', fontWeight:700, fontSize:200, lineHeight:.86, color:'#fff', letterSpacing:'-.03em', marginTop:10 }}>$133<span style={{ fontSize:90 }}>.000</span></div>
      <div style={{ fontFamily:'var(--f-display)', fontWeight:500, fontSize:30, color:'rgba(255,255,255,.92)', marginTop:14 }}>por jornada · IVA incluido</div>
    </div>
    <div className="pc-btn light" style={{ marginTop:50, position:'relative' }}><I n="message-circle" /> Reserva: 310 543 8348</div>
  </div>
);

/* ---------------- STORY 3 · Tarifas ---------------- */
const Story3 = () => (
  <div className="pc st st-dark pc-dark" style={{ width:'100%', height:'100%' }}>
    <div className="pc-glow glow"></div>
    <Logo />
    <div>
      <span className="pc-eyebrow on-dark">Plan hogar · 7.5 horas</span>
      <h1 style={{ marginTop:30, fontSize:88 }}>Tu casa al día<br/><span className="amber-text">desde $133.000</span></h1>
      <p className="sub">Jornada de 7.5 horas con IVA incluido. Entre más seguido, mejor precio.</p>
      <div className="pc-tiers" style={{ marginTop:40 }}>
        <div className="pc-tier"><div><div className="tn">Esporádico</div><div className="ts">1 vez al mes</div></div><div className="tp">$168.000</div></div>
        <div className="pc-tier hot"><div><div className="tn">Semanal ★</div><div className="ts">4 al mes · el más elegido</div></div><div className="tp">$150.000</div></div>
        <div className="pc-tier"><div><div className="tn">3 veces / semana</div><div className="ts">16 al mes · mejor precio</div></div><div className="tp">$133.000</div></div>
      </div>
    </div>
    <div>
      <div className="pc-btn wa"><I n="message-circle" /> WhatsApp 310 543 8348</div>
      <div className="pc-foot" style={{ marginTop:32 }}><span className="ft-i"><I n="globe" /> www.halcory.com</span></div>
    </div>
  </div>
);

/* ---------------- FACEBOOK COVER ---------------- */
const FbCover = () => (
  <div className="pc fb pc-dark" style={{ width:'100%', height:'100%' }}>
    <div className="left">
      <div className="pc-glow glow"></div>
      <div style={{ position:'relative' }}>
        <Logo cls="sm" />
        <h1 style={{ marginTop:24 }}>Aseo, desinfección y<br/>mantenimiento integral</h1>
        <p className="sub">Para hogares, empresas, conjuntos y sector público en Medellín y el Valle de Aburrá.</p>
        <Foot dark items={[['message-circle','310 543 8348'],['globe','www.halcory.com']]} />
      </div>
    </div>
    <div className="right"><div className="pc-ph dark" data-label="FOTO · Equipo / espacio impecable"></div></div>
  </div>
);

/* ---------------- VOLANTE / FLYER ---------------- */
const Flyer = () => (
  <div className="pc fl" style={{ width:'100%', height:'100%' }}>
    <div className="top">
      <Logo />
      <span className="pc-eyebrow" style={{ marginTop:30, display:'inline-flex' }}>Servicios especializados</span>
      <h1>Espacios impecables,<br/><span className="amber-text">manos en las que confiar</span></h1>
      <p className="sub">Aseo y mantenimiento profesional para tu hogar y tu empresa. Personal capacitado, verificado y con prestaciones de ley al día.</p>
      <ul className="svc-list">
        {SERVICIOS.map(([ic, t]) => (
          <li key={t}><span className="dot"></span> {t}</li>
        ))}
      </ul>
    </div>
    <div className="band">
      <div>
        <h2>Pide tu<br/>cotización hoy</h2>
        <ul className="contact">
          <li><span className="ic"><I n="message-circle" /></span> 310 543 8348 · 315 721 5021</li>
          <li><span className="ic"><I n="globe" /></span> www.halcory.com</li>
          <li><span className="ic"><I n="map-pin" /></span> Medellín · Valle de Aburrá</li>
        </ul>
      </div>
      <div className="pc-ph dark" data-label="QR / FOTO" style={{ width:260, height:260, borderRadius:24, flex:'none' }}></div>
    </div>
  </div>
);

/* ============================================================
   CANVAS
   ============================================================ */
const App = () => (
  <DesignCanvas>
    <DCSection id="ig-posts" title="Instagram · Posts" subtitle="1080 × 1080 px — feed cuadrado">
      <DCArtboard id="p1" label="01 · Marca" width={1080} height={1080}><Post1 /></DCArtboard>
      <DCArtboard id="p2" label="02 · Hogar 7.5h" width={1080} height={1080}><Post2 /></DCArtboard>
      <DCArtboard id="p3" label="03 · Confianza" width={1080} height={1080}><Post3 /></DCArtboard>
      <DCArtboard id="p4" label="04 · Servicios" width={1080} height={1080}><Post4 /></DCArtboard>
      <DCArtboard id="p5" label="05 · Promo / CTA" width={1080} height={1080}><Post5 /></DCArtboard>
      <DCArtboard id="p6" label="06 · Empleo" width={1080} height={1080}><Post6 /></DCArtboard>
      <DCArtboard id="p7" label="07 · Tarifas Hogar" width={1080} height={1080}><Post7 /></DCArtboard>
      <DCArtboard id="p8" label="08 · Promo $133.000" width={1080} height={1080}><Post8 /></DCArtboard>
    </DCSection>

    <DCSection id="stories" title="Stories / Estados" subtitle="1080 × 1920 px — Instagram & WhatsApp">
      <DCArtboard id="s1" label="Story · Promo" width={1080} height={1920}><Story1 /></DCArtboard>
      <DCArtboard id="s2" label="Story · Hogar 7.5h" width={1080} height={1920}><Story2 /></DCArtboard>
      <DCArtboard id="s3" label="Story · Tarifas" width={1080} height={1920}><Story3 /></DCArtboard>
    </DCSection>

    <DCSection id="facebook" title="Facebook" subtitle="1640 × 624 px — portada de página">
      <DCArtboard id="fb" label="Portada Facebook" width={1640} height={624}><FbCover /></DCArtboard>
    </DCSection>

    <DCSection id="flyer" title="Volante imprimible" subtitle="1080 × 1528 px — media carta / A5">
      <DCArtboard id="fl" label="Volante de servicios" width={1080} height={1528}><Flyer /></DCArtboard>
    </DCSection>
  </DesignCanvas>
);

if (!window.HALCORY_EXPORT) {
  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
}

/* exponer piezas para la página de exportación */
window.HALCORY_PIECES = { p1:Post1, p2:Post2, p3:Post3, p4:Post4, p5:Post5, p6:Post6, p7:Post7, p8:Post8, s1:Story1, s2:Story2, s3:Story3, fb:FbCover, fl:Flyer };

/* ---- Íconos lucide robustos (canvas + focus) ---- */
function refreshIcons(){ if (window.lucide) window.lucide.createIcons(); }
let _t;
const mo = new MutationObserver(() => { clearTimeout(_t); _t = setTimeout(refreshIcons, 30); });
mo.observe(document.body, { childList:true, subtree:true });
setTimeout(refreshIcons, 60);
