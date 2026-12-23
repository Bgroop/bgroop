import React from 'react';
const WHY_MIX=[
  ['Crecimiento basado en datos','Metodología de Growth Marketing para resultados escalables y probados.','DATA','var(--yellow)'],
  ['Solución 360°','Desde la identidad de marca hasta la ejecución digital.','360','var(--celeste)'],
  ['Liderazgo en búsquedas','Estrategias de SEO que garantizan visibilidad y tráfico orgánico de calidad.','SEO','var(--mint)'],
  ['Marketing de precisión','MKT Directo para comunicaciones altamente segmentadas y efectivas.','DIR','var(--violet)'],
  ['Contenido estratégico','Material que atrae, educa y convierte a la audiencia.','CONT','var(--pink)'],
  ['Marca inolvidable','Branding fuerte que genera reconocimiento y lealtad.','BRND','var(--orange)'],
  ['Presencia digital actualizada','Dominamos las tendencias de MKT Digital más efectivas.','DIGI','var(--blue)'],
  ['Inversión inteligente','Cada decisión y acción respaldada por métricas rigurosas.','ROI','var(--yellow)'],
  ['Optimización continua','Compromiso con la prueba y mejora constante del rendimiento.','OPT','var(--mint)'],
  ['Impacto unificado','Todos los servicios en sinergia para maximizar el retorno de la inversión.','MSTR','var(--cream)']
];
const WM_CSS=`
.wm{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:clamp(1.5rem,4vw,4rem);padding:var(--sec-y) var(--pad);min-height:100vh;align-items:stretch}
.wm-l{display:flex;flex-direction:column;justify-content:space-between;gap:2rem;min-width:0}
.wm-tag{font-family:var(--mono);font-size:.75rem;color:var(--muted-light);display:flex;gap:.8rem;align-items:center}
.wm-tag i{width:.55rem;height:.55rem;border-radius:50%;background:var(--pink);box-shadow:0 0 10px var(--pink);animation:wm-rec 1.4s steps(2) infinite}
@keyframes wm-rec{50%{opacity:.25}}
.wm-q{margin:1.2rem 0 0;font-weight:800;letter-spacing:-.05em;line-height:.88;font-size:clamp(2.6rem,6.4vw,7rem)}
.wm-q em{font-family:var(--serif);font-weight:400;letter-spacing:-.01em}
.wm-disp{border-top:1px solid var(--line-light);padding-top:1.4rem;min-height:13rem}
.wm-k{font-family:var(--mono);font-size:.72rem;color:var(--muted-light);display:flex;justify-content:space-between;gap:1rem}
.wm-t{margin:.8rem 0 .6rem;font-family:var(--serif);font-style:italic;font-size:clamp(2rem,3.6vw,3.6rem);line-height:1;color:var(--c);animation:wm-in .6s var(--ease-out) both;text-wrap:balance}
.wm-d{margin:0;font-size:var(--fs-lead);line-height:1.35;max-width:34ch;color:var(--cream);animation:wm-in .6s .08s var(--ease-out) both;text-wrap:pretty}
@keyframes wm-in{from{opacity:0;filter:blur(10px);transform:translateY(8px)}to{opacity:1;filter:none;transform:none}}
.wm-act{display:flex;gap:.6rem;flex-wrap:wrap}
.wm-btn{font-family:var(--mono);font-size:.78rem;border-radius:999px;padding:.75rem 1.25rem;cursor:pointer;border:1px solid var(--line-light);background:none;color:var(--cream);transition:background .3s,color .3s,border-color .3s;white-space:nowrap}
.wm-btn:hover{border-color:var(--cream)}
.wm-btn.pri{background:var(--yellow);border-color:var(--yellow);color:var(--ink)}
.wm-btn.pri:hover{background:var(--cream);border-color:var(--cream)}
.wm-desk{background:#151514;border:1px solid var(--line-light);border-radius:var(--r-panel);padding:clamp(1rem,2vw,1.6rem);display:flex;flex-direction:column;gap:1rem;min-width:0}
.wm-meter{display:flex;justify-content:space-between;align-items:center;font-family:var(--mono);font-size:.72rem;color:var(--muted-light);gap:1rem}
.wm-meter b{color:var(--cream);font-weight:400;font-size:1.1rem}
.wm-sum{flex:1;max-width:16rem;height:.4rem;border-radius:999px;background:var(--line-light);overflow:hidden}
.wm-sum span{display:block;height:100%;background:linear-gradient(90deg,var(--mint),var(--yellow),var(--pink));transform-origin:0 50%;transition:transform .5s var(--ease-out)}
.wm-chs{flex:1;display:grid;grid-template-columns:repeat(10,minmax(1.6rem,1fr));gap:clamp(.3rem,.8vw,.7rem);min-height:min(56vh,480px);overflow-x:auto}
.wm-ch{display:flex;flex-direction:column;align-items:center;gap:.6rem;min-width:0;border-radius:12px;padding:.6rem 0;transition:background .3s}
.wm-ch.on{background:rgba(239,238,233,.06)}
.wm-n{font-family:var(--mono);font-size:.68rem;color:var(--muted-light)}
.wm-ch.on .wm-n{color:var(--cream)}
.wm-trk{position:relative;flex:1;width:100%;margin:.9rem 0 .7rem;cursor:ns-resize;touch-action:none;outline:none}
.wm-trk::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;transform:translateX(-50%);background:repeating-linear-gradient(to top,var(--line-light) 0 1px,transparent 1px 10%)}
.wm-fill{position:absolute;left:50%;bottom:0;width:clamp(.5rem,1vw,.8rem);transform:translateX(-50%);border-radius:999px;background:var(--c);transition:height .45s var(--ease-out);box-shadow:0 0 18px -4px var(--c)}
.wm-cap{position:absolute;left:50%;width:min(2.4rem,100%);height:1.3rem;transform:translate(-50%,50%);border-radius:6px;background:var(--cream);transition:bottom .45s var(--ease-out);box-shadow:0 4px 10px rgba(0,0,0,.5);display:grid;place-items:center}
.wm-cap::after{content:"";width:60%;height:2px;background:var(--ink)}
.wm-trk:focus-visible .wm-cap{outline:2px solid var(--yellow);outline-offset:2px}
.wm-drag .wm-fill,.wm-drag .wm-cap{transition:none}
.wm-lbl{font-family:var(--mono);font-size:.66rem;letter-spacing:.04em;color:var(--muted-light);writing-mode:vertical-rl;transform:rotate(180deg);height:3.2rem;text-align:right}
.wm-ch.on .wm-lbl{color:var(--c)}
.wm-hint{font-family:var(--mono);font-size:.7rem;color:var(--muted-light)}
@media (max-width:1100px){.wm{grid-template-columns:1fr;min-height:0}.wm-chs{min-height:340px}}
@media (prefers-reduced-motion:reduce){.wm-t,.wm-d,.wm-tag i{animation:none}.wm-fill,.wm-cap{transition:none}}
`;
function WhyMixer(){
  const N=WHY_MIX.length;
  const [lv,setLv]=React.useState(()=>WHY_MIX.map((_,k)=>[.18,.32,.12,.26,.2,.1,.3,.16,.24,.14][k]));
  const [cur,setCur]=React.useState(-1);
  const [drag,setDrag]=React.useState(-1);
  const timers=React.useRef([]);
  const clear=()=>{timers.current.forEach(clearTimeout);timers.current=[];};
  React.useEffect(()=>clear,[]);
  const set=(k,v)=>{v=Math.max(0,Math.min(1,v));setLv(a=>a.map((x,j)=>j===k?v:x));setCur(k);};
  const fromEv=(k,e)=>{const r=e.currentTarget.getBoundingClientRect();set(k,1-(e.clientY-r.top)/r.height);};
  const down=k=>e=>{clear();e.currentTarget.setPointerCapture(e.pointerId);setDrag(k);fromEv(k,e);};
  const move=k=>e=>{if(drag===k)fromEv(k,e);};
  const up=()=>setDrag(-1);
  const key=k=>e=>{const s={ArrowUp:.1,ArrowRight:.1,ArrowDown:-.1,ArrowLeft:-.1,Home:-1,End:1}[e.key];if(s!==undefined){e.preventDefault();clear();set(k,lv[k]+s);}};
  const all=()=>{clear();WHY_MIX.forEach((_,k)=>timers.current.push(setTimeout(()=>set(k,1),k*260)));};
  const reset=()=>{clear();setLv(WHY_MIX.map(()=>.12));setCur(-1);};
  const total=Math.round(lv.reduce((a,b)=>a+b,0)/N*100);
  const maxed=lv.every(v=>v>.95);
  const show=maxed?N-1:cur;
  const r=show>=0?WHY_MIX[show]:null;
  return <div className="wm">
    <style>{WM_CSS}</style>
    <div className="wm-l">
      <div>
        <div className="wm-tag"><i></i>Por qué elegir bgroop</div>
        <h2 className="wm-q">Diez razones, <em>una sola</em> mezcla.</h2>
      </div>
      <div className="wm-disp" aria-live="polite">
        <div className="wm-k"><span>{r?'CANAL '+String(show+1).padStart(2,'0')+' / '+N:'CANALES 10'}</span><span>{r?r[2]:'—'}</span></div>
        {r?<React.Fragment key={show}>
          <p className="wm-t" style={{'--c':r[3]}}>{r[0]}</p>
          <p className="wm-d">{r[1]}</p>
        </React.Fragment>:<p className="wm-t" style={{'--c':'var(--muted-light)'}}>Sube un canal.</p>}
      </div>
      <div className="wm-act">
        <button type="button" className="wm-btn pri" onClick={all}>Subir todo ↑</button>
        <button type="button" className="wm-btn" onClick={reset}>Reiniciar</button>
      </div>
    </div>
    <div className={'wm-desk'+(drag>=0?' wm-drag':'')}>
      <div className="wm-meter"><span>NIVEL DE MEZCLA</span><div className="wm-sum"><span style={{transform:`scaleX(${total/100})`}}></span></div><b>{total}%</b></div>
      <div className="wm-chs" role="group" aria-label="Razones para elegir bgroop">
        {WHY_MIX.map((w,k)=><div key={k} className={'wm-ch'+(k===show?' on':'')} style={{'--c':w[3]}}>
          <span className="wm-n">{String(k+1).padStart(2,'0')}</span>
          <div className="wm-trk" role="slider" tabIndex="0" aria-label={w[0]} aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(lv[k]*100)}
            onPointerDown={down(k)} onPointerMove={move(k)} onPointerUp={up} onPointerCancel={up} onKeyDown={key(k)} onFocus={()=>setCur(k)}>
            <span className="wm-fill" style={{height:(lv[k]*100)+'%'}}></span>
            <span className="wm-cap" style={{bottom:(lv[k]*100)+'%'}}></span>
          </div>
          <span className="wm-lbl">{w[2]}</span>
        </div>)}
      </div>
      <div className="wm-hint">Arrastra un fader o usa ↑ ↓ con el teclado.</div>
    </div>
  </div>;
}

export { WhyMixer, WHY_MIX };
