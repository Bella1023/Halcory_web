/* ============================================================
   HALCORY — Librería de escenas para los videos
   Usa el motor animations.jsx (Stage, Sprite, useSprite, etc.)
   Exporta escenas a window para reutilizarlas en cada video.
   ============================================================ */
const T = {
  orange:'#EC7A2C', orangeD:'#D9651A', gold:'#F6B53C',
  amber:'linear-gradient(118deg,#F7B73E 0%,#EF8B30 48%,#E56A1C 100%)',
  bg:'#FAF7F1', surface:'#FFFFFF', ink:'#20190F', espresso:'#271D12', espresso2:'#1B130A',
  muted:'#6E6354', muted2:'#978B79', line:'#EAE1D2', amberTint:'#FBF3E6',
  fDisp:"'Sora', system-ui, sans-serif", fBody:"'Hanken Grotesk', system-ui, sans-serif",
};
const E = window.Easing, interp = window.interpolate, anim = window.animate, clamp = window.clamp;

/* ---- helpers ---- */
function inOut(p, inT=0.12, outT=0.9){
  // opacidad entra/sale dentro de un sprite (progress 0..1)
  const i = clamp(p/inT,0,1);
  const o = p>outT ? 1-clamp((p-outT)/(1-outT),0,1) : 1;
  return Math.min(i,o);
}
const SVG = ({d, s=26, c='#fff', sw=2, fill='none'}) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const ICON = {
  home:(p)=><path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" {...p}/>,
  sparkle:(p)=><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" {...p}/>,
  building:(p)=><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M8 8h3M8 12h3M8 16h3" {...p}/>,
  tree:(p)=><path d="M12 3l5 7h-3l4 6H6l4-6H7z M12 16v5" {...p}/>,
  wrench:(p)=><path d="M14 7a4 4 0 0 1-5 5l-5 5 2 2 5-5a4 4 0 0 0 5-5z" {...p}/>,
  water:(p)=><path d="M12 3s6 6 6 11a6 6 0 0 1-12 0c0-5 6-11 6-11z" {...p}/>,
  check:(p)=><path d="M4 12l5 5L20 6" {...p}/>,
  cal:(p)=><path d="M4 6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 9h16M8 3v4M16 3v4" {...p}/>,
  card:(p)=><path d="M3 7a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM3 10h18" {...p}/>,
  shield:(p)=><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4" {...p}/>,
};

/* fondo de escena */
function Bg({dark, children}){
  return <div style={{position:'absolute',inset:0,background:dark?T.espresso:T.bg,overflow:'hidden'}}>{children}</div>;
}
function Glow({x,y,c=T.gold,a=0.3,size=600}){
  return <div style={{position:'absolute',left:x,top:y,width:size,height:size,borderRadius:'50%',pointerEvents:'none',
    background:`radial-gradient(circle, ${c}${Math.round(a*255).toString(16).padStart(2,'0')}, transparent 65%)`}}/>;
}

/* lower-third caption */
function Caption({eyebrow, title, dark, x=80, y=560}){
  const {progress:p}=window.useSprite();
  const op=inOut(p,0.08,0.9);
  const ty=(1-clamp(p/0.12,0,1))*22;
  return (
    <div style={{position:'absolute',left:x,top:y,opacity:op,transform:`translateY(${ty}px)`}}>
      <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:10}}>
        <div style={{width:40,height:3,background:T.amber,borderRadius:3}}/>
        <span style={{fontFamily:T.fDisp,fontWeight:600,letterSpacing:'.16em',textTransform:'uppercase',fontSize:18,color:T.orangeD}}>{eyebrow}</span>
      </div>
      <div style={{fontFamily:T.fDisp,fontWeight:700,letterSpacing:'-.02em',fontSize:46,lineHeight:1.05,color:dark?'#fff':T.ink,maxWidth:760}}>{title}</div>
    </div>
  );
}

/* marco navegador con captura (Ken Burns) */
function ShotFrame({src, start, end, kb=true, url='www.halcory.com'}){
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=inOut(p,0.1,0.92);
        const sc=interp([0,1],[1.0,kb?1.06:1.0],E.easeInOutSine)(p);
        const ty=interp([0,1],[18,0],E.easeOutCubic)(clamp(p/0.15,0,1));
        return (
          <div style={{position:'absolute',inset:0,display:'grid',placeItems:'center',opacity:op}}>
            <div style={{width:1040,transform:`translateY(${ty}px) scale(${sc})`,borderRadius:14,overflow:'hidden',
              boxShadow:'0 40px 90px rgba(40,25,10,.35)',border:'1px solid '+T.line,background:'#fff'}}>
              <div style={{height:40,background:'#211a12',display:'flex',alignItems:'center',gap:8,padding:'0 16px'}}>
                <span style={{width:11,height:11,borderRadius:'50%',background:'#ff5f57'}}/>
                <span style={{width:11,height:11,borderRadius:'50%',background:'#febc2e'}}/>
                <span style={{width:11,height:11,borderRadius:'50%',background:'#28c840'}}/>
                <div style={{flex:1,display:'flex',justifyContent:'center'}}>
                  <div style={{background:'rgba(255,255,255,.1)',color:'#cbbfa8',fontFamily:T.fDisp,fontSize:13,padding:'5px 18px',borderRadius:100}}>{url}</div>
                </div>
              </div>
              <img src={src} alt="" style={{width:'100%',display:'block'}}/>
            </div>
          </div>
        );
      }}
    </window.Sprite>
  );
}

/* ============================================================
   INTRO de marca
   ============================================================ */
function BrandIntro({start, end}){
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=inOut(p,0.12,0.82);
        const logoSc=interp([0,1],[0.8,1],E.easeOutBack)(clamp(p/0.3,0,1));
        const lineW=interp([0,1],[0,300],E.easeOutCubic)(clamp((p-0.25)/0.3,0,1));
        const tagOp=clamp((p-0.4)/0.25,0,1);
        return (
          <Bg dark>
            <Glow x={760} y={-220} c={T.gold} a={0.34} size={620}/>
            <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',opacity:op}}>
              <img src="assets/logo.png" alt="Halcory" style={{height:110,filter:'brightness(0) invert(1)',transform:`scale(${logoSc})`}}/>
              <div style={{width:lineW,height:3,background:T.amber,borderRadius:3,margin:'30px 0 26px'}}/>
              <div style={{fontFamily:T.fDisp,fontWeight:600,letterSpacing:'.2em',textTransform:'uppercase',fontSize:20,color:T.gold,opacity:tagOp}}>Servicios Especializados</div>
              <div style={{fontFamily:T.fBody,fontSize:24,color:'#C8BBA4',marginTop:14,opacity:tagOp}}>Aseo · Desinfección · Mantenimiento</div>
            </div>
          </Bg>
        );
      }}
    </window.Sprite>
  );
}

/* ============================================================
   OUTRO / contacto
   ============================================================ */
function Outro({start, end}){
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=inOut(p,0.12,0.9);
        const sc=interp([0,1],[0.9,1],E.easeOutBack)(clamp(p/0.3,0,1));
        return (
          <Bg dark>
            <Glow x={-200} y={380} c={T.orange} a={0.22} size={620}/>
            <Glow x={780} y={-200} c={T.gold} a={0.28} size={560}/>
            <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',opacity:op,textAlign:'center'}}>
              <img src="assets/logo.png" alt="Halcory" style={{height:64,filter:'brightness(0) invert(1)',transform:`scale(${sc})`,marginBottom:30}}/>
              <div style={{fontFamily:T.fDisp,fontWeight:700,fontSize:52,letterSpacing:'-.02em',color:'#fff',lineHeight:1.05}}>Hagamos de tu espacio<br/>un lugar impecable</div>
              <div style={{display:'flex',gap:34,marginTop:38,fontFamily:T.fDisp,fontWeight:600,fontSize:24,color:'#EFE5D3'}}>
                <span style={{display:'flex',alignItems:'center',gap:10}}><SVG d={<path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" fill={T.gold} stroke="none"/>} c={T.gold}/> 310 543 8348</span>
                <span style={{display:'flex',alignItems:'center',gap:10}}><SVG d={ICON.water({fill:'none'})} c={T.gold} s={22}/> www.halcory.com</span>
              </div>
            </div>
          </Bg>
        );
      }}
    </window.Sprite>
  );
}

/* ============================================================
   SERVICIOS (recreado): tarjetas con ícono que entran
   ============================================================ */
function ServicesScene({start, end}){
  const items=[
    ['sparkle','Limpieza y\ndesinfección'],['home','Aseo para\nel hogar'],['building','Empresas y\noficinas'],
    ['tree','Zonas verdes\ny jardinería'],['wrench','Plomería y\nmantenimiento'],['water','Piscinas\ny saunas'],
  ];
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=inOut(p,0.08,0.92);
        return (
          <Bg>
            <Glow x={820} y={-200} c={T.gold} a={0.18} size={520}/>
            <div style={{position:'absolute',inset:0,padding:'70px 80px',opacity:op}}>
              <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:8}}>
                <div style={{width:40,height:3,background:T.amber,borderRadius:3}}/>
                <span style={{fontFamily:T.fDisp,fontWeight:600,letterSpacing:'.16em',textTransform:'uppercase',fontSize:18,color:T.orangeD}}>Portafolio</span>
              </div>
              <div style={{fontFamily:T.fDisp,fontWeight:700,fontSize:48,letterSpacing:'-.02em',color:T.ink,marginBottom:36}}>10 servicios, un solo aliado</div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20}}>
                {items.map((it,i)=>{
                  const t0=0.12+i*0.08;
                  const a=clamp((p-t0)/0.22,0,1);
                  const ec=E.easeOutBack(a);
                  return (
                    <div key={i} style={{background:T.surface,border:'1px solid '+T.line,borderRadius:22,padding:'30px 28px',
                      boxShadow:'0 12px 30px rgba(60,40,15,.06)',opacity:a,transform:`translateY(${(1-ec)*26}px) scale(${0.94+0.06*ec})`}}>
                      <div style={{width:62,height:62,borderRadius:16,background:T.amber,display:'grid',placeItems:'center',marginBottom:18}}>
                        <SVG d={ICON[it[0]]({fill:'none'})} c="#fff" s={28}/>
                      </div>
                      <div style={{fontFamily:T.fDisp,fontWeight:600,fontSize:22,color:T.ink,whiteSpace:'pre-line',lineHeight:1.15}}>{it[1]}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Bg>
        );
      }}
    </window.Sprite>
  );
}

/* ============================================================
   TARIFAS (recreado): filas que entran, Semanal resalta
   ============================================================ */
function PricingScene({start, end}){
  const rows=[['Esporádico','1 vez al mes','$168.000',false],['Quincenal','2 al mes','$159.000',false],
    ['Semanal','4 al mes · el más elegido','$150.000',true],['3 veces / semana','16 al mes · mejor precio','$133.000',false]];
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=inOut(p,0.08,0.92);
        return (
          <Bg dark>
            <Glow x={-180} y={-160} c={T.orange} a={0.2} size={520}/>
            <div style={{position:'absolute',inset:0,padding:'66px 90px',opacity:op}}>
              <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:8}}>
                <div style={{width:40,height:3,background:T.gold,borderRadius:3}}/>
                <span style={{fontFamily:T.fDisp,fontWeight:600,letterSpacing:'.16em',textTransform:'uppercase',fontSize:18,color:T.gold}}>Plan Hogar 7.5 h</span>
              </div>
              <div style={{fontFamily:T.fDisp,fontWeight:700,fontSize:46,letterSpacing:'-.02em',color:'#fff',marginBottom:8}}>Precios claros, desde <span style={{color:T.gold}}>$133.000</span></div>
              <div style={{fontFamily:T.fBody,fontSize:22,color:'#B6A78F',marginBottom:30}}>Entre más seguido, mejor precio · IVA incluido</div>
              <div style={{display:'grid',gap:13}}>
                {rows.map((r,i)=>{
                  const t0=0.18+i*0.1; const a=clamp((p-t0)/0.22,0,1); const ec=E.easeOutCubic(a);
                  return (
                    <div key={i} style={{display:'grid',gridTemplateColumns:'1fr auto',alignItems:'center',gap:20,
                      background:r[3]?T.amber:'rgba(255,255,255,.05)',border:'1px solid '+(r[3]?'transparent':'rgba(255,255,255,.1)'),
                      borderRadius:18,padding:'22px 30px',opacity:a,transform:`translateX(${(1-ec)*40}px)`,
                      boxShadow:r[3]?'0 16px 36px rgba(229,106,28,.3)':'none'}}>
                      <div>
                        <div style={{fontFamily:T.fDisp,fontWeight:600,fontSize:27,color:'#fff'}}>{r[0]}{r[3]&&' ★'}</div>
                        <div style={{fontFamily:T.fBody,fontSize:19,color:r[3]?'rgba(255,255,255,.9)':'#B6A78F'}}>{r[1]}</div>
                      </div>
                      <div style={{fontFamily:T.fDisp,fontWeight:700,fontSize:38,letterSpacing:'-.02em',color:r[3]?'#fff':T.gold}}>{r[2]}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Bg>
        );
      }}
    </window.Sprite>
  );
}

Object.assign(window, { HT:T, Bg, Glow, Caption, ShotFrame, BrandIntro, Outro, ServicesScene, PricingScene, SVG, ICON, inOut });
