import React from 'react';
import { LogoCover } from '../ds/LogoCover.jsx';
const WHY_LIST=[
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
function WhyLogo(){
  
  const wrap=React.useRef(null);
  const [i,setI]=React.useState(-1);
  const N=WHY_LIST.length;
  React.useEffect(()=>{
    const f=()=>{const el=wrap.current;if(!el)return;const r=el.getBoundingClientRect();const total=el.offsetHeight-innerHeight;
      const p=(-r.top)/total;const k=p<.04?-1:Math.min(N-1,Math.floor((p-.04)/.96*N));setI(k);};
    addEventListener('scroll',f,{passive:true});f();return()=>removeEventListener('scroll',f);
  },[]);
  const jump=k=>{const el=wrap.current;const total=el.offsetHeight-innerHeight;const top=el.getBoundingClientRect().top+scrollY;scrollTo({top:top+total*(.04+(k+.5)/N*.96),behavior:'smooth'});};
  const cur=i>=0?WHY_LIST[i]:null;
  return <div ref={wrap} className="wl" style={{height:(N*30+100)+'vh'}}>
    <div className="wl-pin">
      <div className="wl-head">
        <h2 className="wl-q">¿Por qué elegir</h2>
      </div>
      <div className="wl-logo"><LogoCover open={!!cur} phrase={cur?cur[0]:'diez razones'} hint={null} heightVh={.36}/></div>
      <div className="wl-foot">
        <p className="wl-desc" key={i} aria-live="polite">{cur?cur[1]:'Baja para abrir el logo: dentro están las razones.'}</p>
        <div className="wl-dots" role="tablist" aria-label="Razones">
          {WHY_LIST.map((w,k)=><button key={k} type="button" role="tab" aria-selected={k===i} aria-label={w[0]} className={k===i?'on':k<i?'past':''} onClick={()=>jump(k)}></button>)}
        </div>
      </div>
    </div>
  </div>;
}

export { WhyLogo, WHY_LIST };
