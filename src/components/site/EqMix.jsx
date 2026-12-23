import React from 'react';
const EQM_PAIRS=[['periodistas','ingenieros'],['diseñadores','analistas de datos'],['publicistas','especialistas en SEO'],['estrategas','desarrolladores'],['creativos','expertos en salud']];
const EQM_C=['#3EE6B5','#8B5CF6','#FF5FA2','#5CE1E6','#3B6BFF'];
const EQM_CSS=`
.eqm{margin-top:clamp(2.5rem,5vw,4.5rem);padding-top:clamp(2rem,4vw,3rem);border-top:1px solid var(--ink);display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(1.5rem,3vw,2.5rem);overflow:hidden}
.eqm-h{margin:0;font-weight:700;letter-spacing:-.055em;line-height:.92;font-size:clamp(2.2rem,6.4vw,7.6rem)}.eqm-h>span.eqm-l{display:block}
.eqm-w{isolation:isolate;display:inline-block;white-space:nowrap;position:relative;isolation:isolate;font-family:var(--serif);font-style:italic;font-weight:400;letter-spacing:-.02em;padding:0 .12em;cursor:pointer}
.eqm-w b{font-weight:400;display:inline-block;animation:eqm-in .6s var(--ease-out) both}
.eqm-w::after{content:'';position:absolute;left:0;right:0;bottom:.06em;height:.16em;background:var(--c);z-index:-1;transform-origin:left;animation:eqm-u .7s .15s var(--ease-out) both}
@keyframes eqm-in{from{opacity:0;transform:translateY(.4em) rotate(-4deg);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes eqm-u{from{transform:scaleX(0)}to{transform:none}}
.eqm-x{display:inline-grid;place-items:center;width:.9em;height:.9em;vertical-align:.05em;margin:0 .1em;border-radius:50%;background:var(--ink);color:var(--cream);font-size:.55em;font-weight:400;transition:transform .6s var(--ease-out)}
.eqm-h:hover .eqm-x{transform:rotate(180deg)}
.eqm-r{display:flex;justify-content:flex-end}
.eqm-r p{margin:0;font-size:clamp(.95rem,1.15vw,1.1rem);line-height:1.45;color:var(--ink);max-width:46ch;text-wrap:pretty}
.eqm-b{display:flex;gap:.6rem;flex-wrap:wrap}
.eqm-mix{white-space:nowrap;display:inline-flex;align-items:center;gap:.4rem;font-family:var(--mono);font-size:.75rem;background:none;border:1px solid var(--ink);border-radius:999px;padding:.8rem 1.1rem;cursor:pointer;color:var(--ink);transition:background .3s,color .3s}
.eqm-mix:hover{background:var(--ink);color:var(--cream)}
.eqm-mix span{display:inline-block;transition:transform .6s var(--ease-out)}.eqm-mix:hover span{transform:rotate(-180deg)}
.eqm-go{white-space:nowrap;display:inline-flex;align-items:center;gap:.6rem;background:var(--ink);color:var(--cream);text-decoration:none;font-weight:700;border-radius:999px;padding:.8rem 1.4rem;transition:transform .4s var(--ease)}
.eqm-go:hover{transform:translateY(-3px);color:var(--cream)}
@media (max-width:1000px){.eqm{grid-template-columns:minmax(0,1fr)}}
@media (prefers-reduced-motion:reduce){.eqm-w b,.eqm-w::after{animation:none}}
`;
function EqMix(){
  const [k,setK]=React.useState(0);const [pause,setPause]=React.useState(false);
  React.useEffect(()=>{if(pause)return;const t=setInterval(()=>setK(x=>x+1),1500);return()=>clearInterval(t);},[pause]);
  const p=EQM_PAIRS[k%EQM_PAIRS.length],c1=EQM_C[k%5],c2=EQM_C[(k+2)%5];
  const next=()=>setK(x=>x+1);
  return <div className="eqm" onMouseEnter={()=>setPause(true)} onMouseLeave={()=>setPause(false)}>
    <style>{EQM_CSS}</style>
    <h3 className="eqm-h" aria-live="polite"><span className="eqm-l">Un ecosistema de talentos</span><span className="eqm-l">donde se cruzan</span><span className="eqm-l"><span className="eqm-w" style={{'--c':c1}} key={'a'+k} onClick={next}><b>{p[0]}</b></span><span className="eqm-x" aria-hidden="true">+</span><span className="eqm-w" style={{'--c':c2}} key={'b'+k} onClick={next}><b>{p[1]}</b></span>.</span></h3>
  </div>;
}

export { EqMix };
