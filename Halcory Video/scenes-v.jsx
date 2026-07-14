/* ============================================================
   HALCORY — Escenas verticales 9:16 (reels)
   Reutiliza tokens de scenes.jsx (window.HT) + BrandIntro/Outro.
   ============================================================ */
const TV = window.HT, EV = window.Easing, ipv = window.interpolate, clv = window.clamp, inOutV = window.inOut;

/* caption superior para vertical */
function CaptionV({eyebrow, title, dark=true}){
  const {progress:p}=window.useSprite();
  const op=inOutV(p,0.1,0.9);
  const ty=(1-clv(p/0.14,0,1))*24;
  return (
    <div style={{position:'absolute',left:0,right:0,top:120,textAlign:'center',opacity:op,transform:`translateY(${ty}px)`,padding:'0 90px'}}>
      <div style={{display:'inline-flex',alignItems:'center',gap:14,marginBottom:16}}>
        <div style={{width:44,height:4,background:TV.amber,borderRadius:4}}/>
        <span style={{fontFamily:TV.fDisp,fontWeight:600,letterSpacing:'.18em',textTransform:'uppercase',fontSize:24,color:TV.gold}}>{eyebrow}</span>
        <div style={{width:44,height:4,background:TV.amber,borderRadius:4}}/>
      </div>
      <div style={{fontFamily:TV.fDisp,fontWeight:700,letterSpacing:'-.02em',fontSize:60,lineHeight:1.06,color:dark?'#fff':TV.ink}}>{title}</div>
    </div>
  );
}

/* teléfono con la app EN VIVO (iframe) */
function PhoneShowcase({src, start, end, eyebrow, title}){
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=inOutV(p,0.12,0.9);
        const yIn=ipv([0,1],[60,0],EV.easeOutCubic)(clv(p/0.18,0,1));
        const float=Math.sin(p*Math.PI*2)*8;
        const scale=1.62;
        return (
          <div style={{position:'absolute',inset:0,background:TV.espresso,overflow:'hidden'}}>
            <div style={{position:'absolute',top:-260,left:'50%',transform:'translateX(-50%)',width:900,height:900,borderRadius:'50%',
              background:'radial-gradient(circle, rgba(246,181,60,.22), transparent 65%)',pointerEvents:'none'}}/>
            <window.Sprite start={start} end={end}><CaptionV eyebrow={eyebrow} title={title}/></window.Sprite>
            <div style={{position:'absolute',left:'50%',top:560,transform:`translateX(-50%) translateY(${yIn+float}px)`,opacity:op}}>
              <div style={{width:412,height:844,background:'#000',borderRadius:'56px',padding:11,
                boxShadow:'0 50px 110px rgba(0,0,0,.6)',transform:`scale(${scale})`,transformOrigin:'top center'}}>
                <div style={{width:390,height:822,borderRadius:'46px',overflow:'hidden',background:TV.bg}}>
                  <iframe src={src} title="Halcory app" width="390" height="822" style={{border:'none',display:'block'}} scrolling="no"></iframe>
                </div>
              </div>
            </div>
          </div>
        );
      }}
    </window.Sprite>
  );
}

/* promo vertical (precio + CTA) */
function PromoV({start, end}){
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=inOutV(p,0.1,0.9);
        const sc=ipv([0,1],[0.85,1],EV.easeOutBack)(clv(p/0.28,0,1));
        const chipsA=clv((p-0.4)/0.3,0,1);
        return (
          <div style={{position:'absolute',inset:0,background:TV.amber,overflow:'hidden',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',opacity:op}}>
            <div style={{position:'absolute',inset:0,background:'repeating-linear-gradient(135deg,rgba(255,255,255,.07) 0 28px,transparent 28px 56px)'}}/>
            <img src="assets/logo.png" alt="Halcory" style={{height:80,filter:'brightness(0) invert(1)',position:'relative',marginBottom:40}}/>
            <div style={{fontFamily:TV.fDisp,fontWeight:600,fontSize:40,color:'#fff',position:'relative',transform:`scale(${sc})`}}>Aseo para el hogar · 7.5 h</div>
            <div style={{fontFamily:TV.fDisp,fontWeight:700,fontSize:200,lineHeight:.9,color:'#fff',letterSpacing:'-.03em',position:'relative',marginTop:14,transform:`scale(${sc})`}}>$133<span style={{fontSize:96}}>.000</span></div>
            <div style={{fontFamily:TV.fDisp,fontWeight:500,fontSize:34,color:'rgba(255,255,255,.92)',position:'relative',marginTop:8}}>por jornada · IVA incluido</div>
            <div style={{display:'flex',gap:16,marginTop:46,position:'relative',opacity:chipsA,flexWrap:'wrap',justifyContent:'center',padding:'0 80px'}}>
              {['Personal verificado','Horarios flexibles','Control de calidad'].map((c,i)=>(
                <span key={i} style={{background:'rgba(255,255,255,.18)',color:'#fff',fontFamily:TV.fDisp,fontWeight:600,fontSize:26,padding:'14px 26px',borderRadius:100,backdropFilter:'blur(4px)'}}>{c}</span>
              ))}
            </div>
            <div style={{marginTop:54,position:'relative',background:'#fff',color:TV.ink,fontFamily:TV.fDisp,fontWeight:600,fontSize:32,padding:'24px 46px',borderRadius:100,boxShadow:'0 20px 44px rgba(0,0,0,.2)'}}>Reserva: 310 543 8348</div>
          </div>
        );
      }}
    </window.Sprite>
  );
}

Object.assign(window, { CaptionV, PhoneShowcase, PromoV });
