import React from 'react';
const WHY_POSTERS=[
  ['Crecimiento basado en','datos','Metodología de Growth Marketing para resultados escalables y probados.','var(--yellow)'],
  ['Solución','360°','Desde la identidad de marca hasta la ejecución digital.','var(--celeste)'],
  ['Liderazgo en','búsquedas','Estrategias de SEO que garantizan visibilidad y tráfico orgánico de calidad.','var(--mint)'],
  ['Marketing de','precisión','MKT Directo para comunicaciones altamente segmentadas y efectivas.','var(--violet)'],
  ['Contenido','estratégico','Material que atrae, educa y convierte a la audiencia.','var(--pink)'],
  ['Marca','inolvidable','Branding fuerte que genera reconocimiento y lealtad.','var(--orange)'],
  ['Presencia digital','actualizada','Dominamos las tendencias de MKT Digital más efectivas.','var(--blue)'],
  ['Inversión','inteligente','Cada decisión y acción respaldada por métricas rigurosas.','var(--yellow)'],
  ['Optimización','continua','Compromiso con la prueba y mejora constante del rendimiento.','var(--mint)'],
  ['Impacto','unificado','Todos los servicios en sinergia para maximizar el retorno de la inversión.','var(--pink)']
];
const WP_C2=['var(--pink)','var(--orange)','var(--violet)','var(--blue)','var(--celeste)','var(--mint)'];
const WP_CSS=`
.wp{padding:var(--sec-y) var(--pad)}
.wp-head{display:flex;justify-content:space-between;align-items:flex-end;gap:2rem;flex-wrap:wrap;margin-bottom:clamp(2rem,4vw,3.5rem)}
.wp-q{margin:0;font-weight:600;letter-spacing:-.055em;line-height:.9;font-size:clamp(2.8rem,7.5vw,8rem)}
.wp-q em{font-family:var(--serif);font-weight:400;letter-spacing:-.02em}
.wp-side{display:flex;flex-direction:column;align-items:flex-end;gap:1rem}
.wp-meta{font-size:.95rem;line-height:1.2;text-align:right;color:var(--muted-light)}
.wp-meta b{display:block;color:var(--cream);font-weight:500}
.wp-ctl{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;justify-content:flex-end}
.wp-cnt{font-family:var(--mono);font-size:.75rem;color:var(--muted-light);display:flex;align-items:center;gap:.6rem}
.wp-cnt b{color:var(--cream);font-weight:400}
.wp-dots{display:flex;gap:3px}.wp-dots i{width:6px;height:6px;border-radius:50%;background:var(--line-light);transition:background .4s}.wp-dots i.on{background:var(--c)}
.wp-btn{font-family:var(--mono);font-size:.78rem;border-radius:999px;padding:.75rem 1.25rem;cursor:pointer;border:1px solid var(--line-light);background:none;color:var(--cream);transition:background .3s,color .3s,border-color .3s;white-space:nowrap}
.wp-btn:hover{background:var(--cream);color:var(--ink);border-color:var(--cream)}
.wp-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(.6rem,1.2vw,1rem)}
.wp-card{position:relative;aspect-ratio:3/4;perspective:1200px;border:0;padding:0;background:none;cursor:pointer;color:inherit;font:inherit;text-align:left}
.wp-in{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .8s var(--ease-io)}
.wp-card.on .wp-in{transform:rotateY(180deg)}
.wp-card:not(.on):hover .wp-in{transform:rotateY(-8deg) translateY(-4px)}
.wp-f,.wp-b{position:absolute;inset:0;border-radius:var(--r-small);overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column}
.wp-f{background:var(--cream);color:var(--ink)}
.wp-b{background:var(--c);color:var(--ink);transform:rotateY(180deg);padding:clamp(.9rem,1.3vw,1.2rem);justify-content:space-between}
.wp-top{display:flex;justify-content:space-between;font-family:var(--mono);font-size:.68rem;padding:clamp(.8rem,1.2vw,1.1rem) clamp(.9rem,1.3vw,1.2rem) 0;position:relative;z-index:1}
.wp-ph{position:relative;flex:1;overflow:hidden}
.wp-au{position:absolute;inset:-20%;filter:blur(22px) saturate(1.2);transition:transform 1.2s var(--ease-out)}
.wp-au b{position:absolute;border-radius:50%;animation:wp-drift 9s ease-in-out infinite alternate}
.wp-au b:nth-child(1){width:55%;height:55%;left:18%;top:22%;background:var(--c)}
.wp-au b:nth-child(2){width:40%;height:42%;left:48%;top:38%;background:var(--c2);opacity:.85;animation-duration:11s;animation-delay:-3s}
@keyframes wp-drift{0%{transform:translate(0,0) scale(1)}50%{transform:translate(12%,-8%) scale(1.15)}100%{transform:translate(-10%,10%) scale(.9)}}
.wp-num{position:absolute;inset:0;display:grid;place-items:center;font-family:var(--serif);font-style:italic;font-size:clamp(4.5rem,8vw,8rem);line-height:1;color:var(--ink);transition:transform .8s var(--ease-out)}
.wp-card:hover .wp-au{transform:scale(1.2) rotate(10deg)}
.wp-card:hover .wp-num{transform:scale(1.08)}
.wp-t{margin:0;padding:0 clamp(.9rem,1.3vw,1.2rem) clamp(.9rem,1.3vw,1.2rem);font-weight:600;letter-spacing:-.04em;line-height:.98;font-size:clamp(1.05rem,1.5vw,1.5rem);min-height:calc(2 * .98em);display:flex;align-items:flex-end;text-wrap:balance}
.wp-t em,.wp-bt em{font-family:var(--serif);font-weight:400;letter-spacing:-.01em}
.wp-bt{margin:0;font-weight:600;letter-spacing:-.04em;line-height:.98;font-size:clamp(1.15rem,1.6vw,1.6rem);text-wrap:balance}
.wp-bd{margin:0;font-size:clamp(.9rem,1vw,1rem);line-height:1.32;text-wrap:pretty}
.wp-bk{display:flex;justify-content:space-between;font-family:var(--mono);font-size:.68rem}
.wp-card:focus-visible{outline:2px solid var(--yellow);outline-offset:4px;border-radius:var(--r-small)}
@media (max-width:1100px){.wp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:640px){.wp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.wp-au b{animation:none}.wp-in,.wp-au,.wp-num{transition:none}}
`;
function WhyPosters(){
  const N=WHY_POSTERS.length;
  const [open,setOpen]=React.useState([]);
  const T=React.useRef([]);
  React.useEffect(()=>()=>T.current.forEach(clearTimeout),[]);
  const tog=k=>setOpen(a=>a.includes(k)?a.filter(x=>x!==k):[...a,k]);
  const allOn=open.length===N;
  const all=()=>{T.current.forEach(clearTimeout);T.current=[];if(allOn){setOpen([]);return;}WHY_POSTERS.forEach((_,k)=>T.current.push(setTimeout(()=>setOpen(a=>a.includes(k)?a:[...a,k]),k*90)));};
  return <div className="wp">
    <style>{WP_CSS}</style>
    <div className="wp-head">
      <h2 className="wp-q">¿Por qué <em>elegir</em><br/>bgroop?</h2>
      <div className="wp-side">
        <div className="wp-meta"><b>diez razones</b>voltea cada carta para descubrirla</div>
        <div className="wp-ctl">
          <span className="wp-cnt" aria-live="polite"><span className="wp-dots">{WHY_POSTERS.map((r,k)=><i key={k} className={open.includes(k)?'on':''} style={{'--c':r[3]}}></i>)}</span><b>{open.length}</b>/ {N}</span>
          <button type="button" className="wp-btn" onClick={all}>{allOn?'Dar vuelta todas ↺':'Voltear todas'}</button>
        </div>
      </div>
    </div>
    <div className="wp-grid">
      {WHY_POSTERS.map((r,k)=>{const on=open.includes(k);const n=String(k+1).padStart(2,'0');
        return <button key={k} type="button" className={'wp-card'+(on?' on':'')} style={{'--c':r[3],'--c2':WP_C2[k%WP_C2.length]}} aria-pressed={on} aria-label={`Razón ${k+1}: ${r[0]} ${r[1]}`} onClick={()=>tog(k)}>
          <div className="wp-in">
            <div className="wp-f" aria-hidden={on}>
              <div className="wp-top"><span>razón {n}</span><span>bgroop</span></div>
              <div className="wp-ph"><div className="wp-au"><b></b><b></b></div><span className="wp-num">{n}</span></div>
              <p className="wp-t"><span>{r[0]} <em>{r[1]}</em></span></p>
            </div>
            <div className="wp-b" aria-hidden={!on}>
              <div className="wp-bk"><span>{n} / {N}</span><span>↺</span></div>
              <div style={{display:'flex',flexDirection:'column',gap:'.7rem'}}><p className="wp-bt">{r[0]} <em>{r[1]}</em></p><p className="wp-bd">{r[2]}</p></div>
            </div>
          </div>
        </button>;})}
    </div>
  </div>;
}

export { WhyPosters, WHY_POSTERS };
