import React from 'react';
import { LogoCover } from '../ds/LogoCover.jsx';
const WHY_PAR=[
  ['Crecimiento basado en datos','Metodología de Growth Marketing para resultados escalables y probados.'],
  ['Solución 360°','Desde la identidad de marca hasta la ejecución digital.'],
  ['Liderazgo en búsquedas','Estrategias de SEO que garantizan visibilidad y tráfico orgánico de calidad.'],
  ['Marketing de precisión','MKT Directo para comunicaciones altamente segmentadas y efectivas.'],
  ['Contenido estratégico','Material que atrae, educa y convierte a la audiencia.'],
  ['Marca inolvidable','Branding fuerte que genera reconocimiento y lealtad.'],
  ['Presencia digital actualizada','Dominamos las tendencias de MKT Digital más efectivas.'],
  ['Inversión inteligente','Cada decisión y acción respaldada por métricas rigurosas.'],
  ['Optimización continua','Compromiso con la prueba y mejora constante del rendimiento.'],
  ['Impacto unificado','Todos los servicios en sinergia para maximizar el retorno de la inversión.']
];
const WPR_C=['var(--yellow)','var(--celeste)','var(--mint)','var(--violet)','var(--pink)','var(--orange)','var(--blue)'];
const WPR_CSS=`
.wpr-wrap{position:relative}
.wpr{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:center;padding:0 var(--pad);overflow:hidden;text-align:center}
.wpr-head{position:relative}
.wpr-head .wpr-q{position:relative;z-index:1}
.wpr-num{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-family:var(--serif);font-style:italic;line-height:1;font-size:clamp(7rem,18vw,18rem);color:var(--c,var(--cream));opacity:.06;pointer-events:none;z-index:0!important}
.wpr-num span{display:block;animation:wpr-num .9s var(--ease-out) both}
@keyframes wpr-num{from{opacity:0;filter:blur(20px);transform:translateY(8%)}to{opacity:1;filter:none;transform:none}}
@media (max-width:760px){.wpr-d{white-space:normal;max-width:32ch}}
.wpr-logo{margin:clamp(1rem,3vh,2rem) 0 clamp(.6rem,1.5vh,1rem)}
.wpr .bg-cover .cv-word{color:var(--c,var(--cream))}
.wpr-n{margin-top:clamp(1.5rem,3vw,2.5rem);font-size:1rem;color:var(--muted-light);display:flex;align-items:center;justify-content:center;gap:1rem}
.wpr-n b{color:var(--cream);font-weight:500}
.wpr-bar{width:min(240px,40vw);height:2px;background:var(--line-light);position:relative;overflow:hidden}
.wpr-bar i{position:absolute;inset:0;background:var(--c,var(--cream));transform-origin:0 50%;transition:transform .5s var(--ease-out)}
.wpr>*:not(.wpr-trail){position:relative;z-index:1}
.wpr-q em{font-family:var(--serif);font-weight:400;letter-spacing:-.01em}
.wpr-q{margin:0;font-weight:600;letter-spacing:-.045em;line-height:1;font-size:clamp(1.6rem,3.4vw,3.4rem)}
.wpr-stage{position:relative;display:flex;align-items:center;justify-content:center;min-height:clamp(9rem,22vw,20rem);margin:.4rem 0 .6rem}
.wpr-p{font-family:var(--serif);font-style:italic;font-weight:400;line-height:.8;font-size:clamp(7rem,20vw,22rem);color:var(--c,var(--cream));opacity:0;transition:color .5s var(--ease),transform .9s var(--ease-out),opacity .25s var(--ease)}
.wpr.has .wpr-p{opacity:1}
.wpr-in{display:grid;place-items:center;min-width:0;padding:0 .1em}
.wpr-in>*{grid-area:1/1}
.wpr-brand{font-weight:800;letter-spacing:-.06em;line-height:.85;font-size:clamp(4.5rem,15vw,16rem);transition:opacity .5s var(--ease),filter .6s var(--ease),transform .7s var(--ease-out)}
.wpr-r{font-weight:600;letter-spacing:-.05em;line-height:.95;font-size:clamp(2rem,5.6vw,6rem);color:var(--c);max-width:12ch;text-wrap:balance;animation:wpr-in .6s var(--ease-out) both}
.wpr-brand span{display:inline-block;transition:opacity .35s var(--ease),filter .45s var(--ease),transform .6s var(--ease-out)}
.wpr.has .wpr-brand span{opacity:0;filter:blur(12px);transform:scale(.85)}
.wpr.has .wpr-brand .o{filter:none;transform:scaleY(1.6);color:var(--c);transition:opacity .5s .12s var(--ease),transform .5s var(--ease-out),color .2s}
@keyframes wpr-in{from{opacity:0;filter:blur(12px);transform:scale(1.08)}to{opacity:1;filter:none;transform:none}}
.wpr-d{margin:0 auto;min-height:1.4em;white-space:nowrap;font-size:var(--fs-lead);line-height:1.3;color:var(--cream);text-wrap:balance}
.wpr-d span{display:inline-block;animation:wpr-in .6s .08s var(--ease-out) both}
.wpr-list{list-style:none;margin:clamp(2rem,4vw,3rem) auto 0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem;max-width:1100px}
.wpr-chip{font:inherit;font-size:clamp(1rem,1.2vw,1.15rem);font-weight:500;letter-spacing:-.01em;color:var(--cream);background:none;border:1px solid rgba(239,238,233,.3);border-radius:999px;padding:.6em 1.1em;cursor:pointer;white-space:nowrap;transition:background .3s,color .3s,border-color .3s}
.wpr-chip:hover{border-color:var(--cream)}
.wpr-chip.on{background:var(--c);border-color:var(--c);color:var(--ink)}
.wpr-trail{position:absolute;inset:0;pointer-events:none;z-index:0}
.wpr-trail span{position:absolute;font-family:var(--serif);font-style:italic;line-height:1;transform:translate(-50%,-50%);animation:wpr-fade 1.3s var(--ease-out) forwards;white-space:nowrap}
@keyframes wpr-fade{0%{opacity:0;transform:translate(-50%,-50%) scale(.6)}15%{opacity:.9}100%{opacity:0;transform:translate(-50%,-80%) scale(1.25)}}
@media (prefers-reduced-motion:reduce){.wpr-trail{display:none}.wpr-r,.wpr-d span{animation:none}.wpr-p,.wpr-brand{transition:none}}
`;
function WhyParens(){
  
  const N=WHY_PAR.length;
  const [on,setOn]=React.useState(-1);
  const [mx,setMx]=React.useState(0);
  const [trail,setTrail]=React.useState([]);
  const L=React.useRef({x:-999,y:-999,n:0});
  const box=React.useRef(null);
  const wrap=React.useRef(null);
  React.useEffect(()=>{const f=()=>{const el=wrap.current;if(!el)return;const r=el.getBoundingClientRect();const total=el.offsetHeight-innerHeight;
    const p=(-r.top)/total;setOn(p<.06?-1:Math.min(N-1,Math.floor((p-.06)/.94*N)));};
    addEventListener('scroll',f,{passive:true});f();return()=>removeEventListener('scroll',f);},[]);
  const move=e=>{if(e.pointerType!=='mouse')return;const r=box.current.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;
    setMx((x/r.width-.5)*2);const l=L.current;if(Math.hypot(x-l.x,y-l.y)<70)return;l.x=x;l.y=y;const id=++l.n;
    setTrail(t=>[...t.slice(-18),{id,x,y,c:WPR_C[id%WPR_C.length],s:2+((id*7)%5)*.6}]);
    setTimeout(()=>setTrail(t=>t.filter(p=>p.id!==id)),1300);};
  const c=on>=0?WPR_C[on%WPR_C.length]:undefined;
  const spread=on>=0?.06:-.9;
  return <div className="wpr-wrap" ref={wrap} style={{height:(N*25+100)+'vh'}}><div className={'wpr'+(on>=0?' has':'')} ref={box} onPointerMove={move} style={c?{'--c':c}:undefined}>
    <style>{WPR_CSS}</style>
    <div className="wpr-trail" aria-hidden="true">{trail.map(p=><span key={p.id} style={{left:p.x,top:p.y,color:p.c,fontSize:p.s+'rem'}}>( )</span>)}</div>
    <div className="wpr-head">
    <div className="wpr-num" aria-hidden="true">{on>=0?<span key={on}>{String(on+1).padStart(2,'0')}</span>:null}</div>
    <h2 className="wpr-q">10 razones para <em>elegirnos</em></h2>
    </div>
    <div className="wpr-logo"><LogoCover open={on>=0} phrase={on>=0?WHY_PAR[on][0]:'diez razones'} hint={null} heightVh={.3}/></div>
    <p className="wpr-d" aria-live="polite">{on>=0?<span key={on}>{WHY_PAR[on][1]}</span>:<span>Baja para descubrir diez razones.</span>}</p>
  </div></div>;
}

export { WhyParens, WHY_PAR };
