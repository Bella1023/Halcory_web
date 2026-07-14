/* ============================================================
   HALCORY — Escenas interactivas (calendario, pago, redes)
   Requiere scenes.jsx (usa window.HT, SVG, ICON, inOut, Glow, Bg)
   ============================================================ */
const T2 = window.HT, E2 = window.Easing, ip2 = window.interpolate, cl2 = window.clamp;
const _SVG = window.SVG, _ICON = window.ICON, _Bg = window.Bg, _Glow = window.Glow, _inOut = window.inOut;

/* cursor tipo puntero */
function Cursor({x,y,press=false}){
  return (
    <div style={{position:'absolute',left:x,top:y,transform:`translate(-3px,-3px) scale(${press?0.85:1})`,transition:'transform .1s',zIndex:50,filter:'drop-shadow(0 3px 5px rgba(0,0,0,.35))'}}>
      <svg width="30" height="30" viewBox="0 0 24 24"><path d="M5 3l15 9-6 1.5L11 20z" fill="#fff" stroke="#20190F" strokeWidth="1.4" strokeLinejoin="round"/></svg>
    </div>
  );
}

/* ============================================================
   CALENDARIO — reservar (animado)
   ============================================================ */
function CalendarScene({start, end}){
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=_inOut(p,0.08,0.93);
        const cardA=cl2(p/0.12,0,1);
        // días 1..30, fila lunes-domingo; deshabilita domingos (cada 7º a partir de idx 6)
        const days=Array.from({length:30},(_,i)=>i+1);
        const daySel=12; // día destacado
        const dayShowT=(d)=>0.16+d*0.012;
        // fase cursor
        const cur = (()=>{
          const dayX=1016, dayY=256;   // día 12 (col 4, fila 1) en la tarjeta compacta
          const slotX=775, slotY=500;
          if(p<0.42) return {x:ip2([0.30,0.42],[1050,dayX],E2.easeInOutCubic)(p), y:ip2([0.30,0.42],[640,dayY],E2.easeInOutCubic)(p), press:false};
          if(p<0.46) return {x:dayX,y:dayY,press:true};
          if(p<0.66) return {x:dayX,y:dayY,press:false};
          if(p<0.74) return {x:ip2([0.66,0.74],[dayX,slotX],E2.easeInOutCubic)(p), y:ip2([0.66,0.74],[dayY,slotY],E2.easeInOutCubic)(p), press:false};
          if(p<0.78) return {x:slotX,y:slotY,press:true};
          return {x:slotX,y:slotY,press:false};
        })();
        const daySelectedA = cl2((p-0.44)/0.06,0,1);
        const slotsA = cl2((p-0.5)/0.14,0,1);
        const slotSelA = cl2((p-0.76)/0.06,0,1);
        const confirmA = cl2((p-0.82)/0.12,0,1);
        const slots=['7:30 a.m.','9:00 a.m.','11:00 a.m.','1:30 p.m.'];
        return (
          <_Bg>
            <_Glow x={-160} y={-150} c={T2.gold} a={0.16} size={480}/>
            <div style={{position:'absolute',inset:0,padding:'56px 80px',opacity:op}}>
              <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:8}}>
                <div style={{width:40,height:3,background:T2.amber,borderRadius:3}}/>
                <span style={{fontFamily:T2.fDisp,fontWeight:600,letterSpacing:'.16em',textTransform:'uppercase',fontSize:18,color:T2.orangeD}}>Reserva en línea</span>
              </div>
              <div style={{fontFamily:T2.fDisp,fontWeight:700,fontSize:44,letterSpacing:'-.02em',color:T2.ink}}>Elige tu día y horario</div>
            </div>
            {/* tarjeta calendario */}
            <div style={{position:'absolute',left:690,top:104,width:520,opacity:cardA,transform:`translateY(${(1-cardA)*20}px)`,
              background:T2.surface,border:'1px solid '+T2.line,borderRadius:20,padding:'22px 28px',boxShadow:'0 24px 60px rgba(50,33,12,.16)'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
                <b style={{fontFamily:T2.fDisp,fontSize:21}}>Junio 2026</b>
                <div style={{display:'flex',gap:8}}>
                  <span style={{width:34,height:34,borderRadius:9,border:'1px solid '+T2.line,display:'grid',placeItems:'center'}}><_SVG d={<path d="M15 6l-6 6 6 6"/>} c={T2.ink} s={16}/></span>
                  <span style={{width:34,height:34,borderRadius:9,border:'1px solid '+T2.line,display:'grid',placeItems:'center'}}><_SVG d={<path d="M9 6l6 6-6 6"/>} c={T2.ink} s={16}/></span>
                </div>
              </div>
              <div style={{display:'grid',gridTemplateColumns:'repeat(7,1fr)',gap:8}}>
                {['L','M','M','J','V','S','D'].map((d,i)=><div key={i} style={{textAlign:'center',fontFamily:T2.fDisp,fontWeight:600,fontSize:13,color:T2.muted2,paddingBottom:4}}>{d}</div>)}
                {days.map((d)=>{
                  const idx=d-1; const isSun=(idx%7)===6;
                  const a=cl2((p-dayShowT(d))/0.04,0,1);
                  const sel=d===daySel;
                  const selVis=sel?daySelectedA:0;
                  return (
                    <div key={d} style={{height:42,borderRadius:11,display:'grid',placeItems:'center',
                      fontFamily:T2.fBody,fontWeight:600,fontSize:16,
                      color:isSun?T2.muted2:(selVis>0.5?'#fff':T2.ink),
                      background:selVis>0.5?T2.amber:'transparent',
                      boxShadow:selVis>0.5?'0 8px 18px rgba(229,106,28,.3)':'none',
                      textDecoration:isSun?'line-through':'none',opacity:isSun?a*0.45:a}}>{d}</div>
                  );
                })}
              </div>
              {/* slots */}
              <div style={{marginTop:14,opacity:slotsA,transform:`translateY(${(1-slotsA)*10}px)`}}>
                <div style={{fontFamily:T2.fDisp,fontWeight:600,fontSize:14,marginBottom:9}}>Horario de inicio</div>
                <div style={{display:'flex',flexWrap:'wrap',gap:9}}>
                  {slots.map((s,i)=>{
                    const isSel=i===0; const selV=isSel?slotSelA:0;
                    return <span key={i} style={{padding:'10px 16px',borderRadius:100,fontFamily:T2.fBody,fontWeight:600,fontSize:14,
                      border:'1.5px solid '+(selV>0.5?T2.orange:T2.line),background:selV>0.5?T2.amberTint:'#fff',color:selV>0.5?T2.orangeD:T2.ink}}>{s}</span>;
                  })}
                </div>
              </div>
              {/* confirmar */}
              <div style={{marginTop:14,opacity:confirmA,transform:`translateY(${(1-confirmA)*10}px)`}}>
                <div style={{background:T2.amberTint,border:'1px solid #FCEBD3',borderRadius:12,padding:'11px 16px',fontFamily:T2.fDisp,fontWeight:600,color:T2.orangeD,marginBottom:10}}>12 de junio · 7:30 a.m.</div>
                <div style={{background:'#25D366',color:'#fff',borderRadius:100,padding:'14px',textAlign:'center',fontFamily:T2.fDisp,fontWeight:600,fontSize:17}}>Confirmar por WhatsApp</div>
              </div>
            </div>
            {/* texto izq */}
            <div style={{position:'absolute',left:80,top:230,width:520,opacity:cardA}}>
              <div style={{fontFamily:T2.fBody,fontSize:24,color:T2.muted,lineHeight:1.5}}>Selecciona la fecha que prefieras, escoge una hora y confirma en segundos. Atendemos de lunes a sábado.</div>
              <div style={{display:'flex',gap:12,marginTop:26,flexWrap:'wrap'}}>
                {['Jornada 7.5 h','Personal verificado','Reprogramación fácil'].map((c,i)=>(
                  <span key={i} style={{display:'inline-flex',alignItems:'center',gap:9,padding:'12px 18px',borderRadius:100,background:'#fff',border:'1px solid '+T2.line,fontFamily:T2.fDisp,fontWeight:600,fontSize:16,color:T2.ink}}>
                    <_SVG d={_ICON.check({fill:'none'})} c={T2.orange} s={18}/> {c}</span>
                ))}
              </div>
            </div>
            <Cursor x={cur.x} y={cur.y} press={cur.press}/>
          </_Bg>
        );
      }}
    </window.Sprite>
  );
}

/* ============================================================
   PAGO — checkout (animado) + éxito
   ============================================================ */
function CheckoutScene({start, end}){
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=_inOut(p,0.08,0.94);
        const cardA=cl2(p/0.12,0,1);
        const success = p>0.78;
        const successA = cl2((p-0.78)/0.1,0,1);
        // cursor: va a método tarjeta (~0.3), luego a botón pagar (~0.55)
        const methodSel = p>0.34; // tarjeta seleccionada
        const payHover = p>0.58 && p<0.74;
        const processing = p>=0.66 && p<0.78;
        const cur=(()=>{
          const cardX=470,cardY=330, payX=995,payY=505;
          if(p<0.34) return {x:ip2([0.16,0.34],[1050,cardX],E2.easeInOutCubic)(p),y:ip2([0.16,0.34],[640,cardY],E2.easeInOutCubic)(p),press:p>0.30&&p<0.34};
          if(p<0.58) return {x:ip2([0.46,0.58],[cardX,payX],E2.easeInOutCubic)(p),y:ip2([0.46,0.58],[cardY,payY],E2.easeInOutCubic)(p),press:false};
          if(p<0.68) return {x:payX,y:payY,press:p>0.64};
          return {x:payX,y:payY,press:false};
        })();
        const methods=[['PSE · Débito bancario','Paga desde tu cuenta','building',false],['Tarjeta de crédito o débito','Visa, Mastercard, Amex','card',true],['Nequi','Notificación en tu app','water',false]];
        return (
          <_Bg>
            <_Glow x={800} y={-180} c={T2.gold} a={0.16} size={460}/>
            {!success && <div style={{position:'absolute',inset:0,padding:'56px 80px',opacity:op*cardA}}>
              <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:8}}>
                <div style={{width:40,height:3,background:T2.amber,borderRadius:3}}/>
                <span style={{fontFamily:T2.fDisp,fontWeight:600,letterSpacing:'.16em',textTransform:'uppercase',fontSize:18,color:T2.orangeD}}>Pago seguro</span>
              </div>
              <div style={{fontFamily:T2.fDisp,fontWeight:700,fontSize:44,letterSpacing:'-.02em',color:T2.ink}}>Finaliza tu pago</div>
            </div>}
            {/* métodos */}
            {!success && <div style={{position:'absolute',left:80,top:210,width:620,opacity:cardA}}>
              {methods.map((m,i)=>{
                const sel = m[3]?methodSel:(!methodSel&&i===0);
                return (
                  <div key={i} style={{border:'1.5px solid '+(sel?T2.orange:T2.line),background:sel?T2.amberTint:'#fff',borderRadius:14,padding:'18px 20px',marginBottom:12,display:'flex',alignItems:'center',gap:14}}>
                    <span style={{width:20,height:20,borderRadius:'50%',border:'2px solid '+(sel?T2.orange:T2.line),background:sel?T2.orange:'#fff',boxShadow:sel?'inset 0 0 0 3px #fff':'none'}}/>
                    <span style={{width:42,height:42,borderRadius:10,background:T2.amberTint,display:'grid',placeItems:'center'}}><_SVG d={_ICON[m[2]]({fill:'none'})} c={T2.orangeD} s={22}/></span>
                    <div><div style={{fontFamily:T2.fDisp,fontWeight:600,fontSize:19,color:T2.ink}}>{m[0]}</div><div style={{fontFamily:T2.fBody,fontSize:15,color:T2.muted}}>{m[1]}</div></div>
                  </div>
                );
              })}
            </div>}
            {/* resumen */}
            {!success && <div style={{position:'absolute',left:740,top:210,width:460,opacity:cardA,background:'#fff',border:'1px solid '+T2.line,borderRadius:18,padding:30,boxShadow:'0 16px 40px rgba(60,40,15,.08)'}}>
              <div style={{fontFamily:T2.fDisp,fontWeight:700,fontSize:22,marginBottom:16}}>Resumen</div>
              {[['Aseo para el hogar · 7.5 h','$150.000'],['Fecha','Vie 5 jun, 7:30'],['IVA','Incluido']].map((r,i)=>(
                <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',fontFamily:T2.fBody,fontSize:17,color:T2.muted}}><span>{r[0]}</span><span>{r[1]}</span></div>
              ))}
              <div style={{display:'flex',justifyContent:'space-between',borderTop:'1px solid '+T2.line,marginTop:8,paddingTop:16,fontFamily:T2.fDisp,fontWeight:700,fontSize:26}}><span>Total</span><span style={{color:T2.orangeD}}>$150.000</span></div>
              <div style={{marginTop:18,borderRadius:100,padding:'17px',textAlign:'center',fontFamily:T2.fDisp,fontWeight:600,fontSize:18,color:'#fff',
                background:T2.amber,transform:`scale(${payHover?1.03:1})`,boxShadow:'0 14px 30px rgba(229,106,28,.35)',transition:'transform .12s'}}>
                {processing?'Procesando…':'Pagar $150.000'}</div>
              <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,marginTop:14,fontFamily:T2.fBody,fontSize:14,color:T2.muted}}>
                <_SVG d={_ICON.shield({fill:'none'})} c="#1F8A5B" s={16}/> Pago cifrado y protegido</div>
            </div>}
            {/* éxito */}
            {success && <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',opacity:successA,textAlign:'center'}}>
              <div style={{width:120,height:120,borderRadius:'50%',background:T2.amber,display:'grid',placeItems:'center',marginBottom:28,
                transform:`scale(${E2.easeOutBack(successA)})`,boxShadow:'0 18px 40px rgba(229,106,28,.35)'}}><_SVG d={_ICON.check({fill:'none'})} c="#fff" s={62} sw={2.5}/></div>
              <div style={{fontFamily:T2.fDisp,fontWeight:700,fontSize:50,letterSpacing:'-.02em',color:T2.ink}}>¡Pago confirmado!</div>
              <div style={{fontFamily:T2.fBody,fontSize:24,color:T2.muted,marginTop:14,maxWidth:560}}>Recibimos tu pago de <b style={{color:T2.ink}}>$150.000</b>. Te enviamos el comprobante y confirmamos tu servicio.</div>
            </div>}
            {!success && <Cursor x={cur.x} y={cur.y} press={cur.press}/>}
          </_Bg>
        );
      }}
    </window.Sprite>
  );
}

/* ============================================================
   REDES — montaje de piezas Instagram
   ============================================================ */
function SocialScene({start, end}){
  const imgs=['assets/ig1.png','assets/ig2.png','assets/ig3.png','assets/ig4.png','assets/ig5.png','assets/ig6.png'];
  return (
    <window.Sprite start={start} end={end}>
      {({progress:p})=>{
        const op=_inOut(p,0.08,0.93);
        return (
          <_Bg dark>
            <_Glow x={780} y={-180} c={T2.gold} a={0.26} size={560}/>
            <div style={{position:'absolute',left:80,top:90,opacity:op}}>
              <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:8}}>
                <div style={{width:40,height:3,background:T2.gold,borderRadius:3}}/>
                <span style={{fontFamily:T2.fDisp,fontWeight:600,letterSpacing:'.16em',textTransform:'uppercase',fontSize:18,color:T2.gold}}>Marca y redes</span>
              </div>
              <div style={{fontFamily:T2.fDisp,fontWeight:700,fontSize:46,letterSpacing:'-.02em',color:'#fff',maxWidth:560,lineHeight:1.05}}>Listos para Instagram, Facebook y WhatsApp</div>
              <div style={{fontFamily:T2.fBody,fontSize:22,color:'#C8BBA4',marginTop:16,maxWidth:440}}>Un kit completo de piezas con la misma identidad: posts, historias, portada y volante.</div>
            </div>
            <div style={{position:'absolute',right:70,top:70,width:560,display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,opacity:op}}>
              {imgs.map((src,i)=>{
                const t0=0.16+i*0.09; const a=cl2((p-t0)/0.2,0,1); const ec=E2.easeOutBack(a);
                return <div key={i} style={{aspectRatio:'1/1',borderRadius:16,overflow:'hidden',boxShadow:'0 16px 34px rgba(0,0,0,.32)',
                  opacity:a,transform:`scale(${0.8+0.2*ec}) translateY(${(1-ec)*20}px)`}}>
                  <img src={src} alt="" style={{width:'100%',height:'100%',objectFit:'cover',display:'block'}}/></div>;
              })}
            </div>
          </_Bg>
        );
      }}
    </window.Sprite>
  );
}

Object.assign(window, { Cursor, CalendarScene, CheckoutScene, SocialScene });
