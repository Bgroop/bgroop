import React from 'react';
import { ECO_AGENCIES } from './EcoBow.jsx';
const PANEL_INFO={
  Bfloow:{spec:'Marketing de salud',photo:'eco-bfloow.webp'},
  bbrand:{spec:'Estrategia de marca',photo:'eco-bbrand.webp'},
  Bigtoria:{spec:'Marketing multicategoría',photo:'eco-bigtoria.webp'},
  'Órbita Growth':{spec:'Growth marketing',photo:'eco-orbita-v2.webp'},
  aeroolab:{spec:'Experiencia y tecnología',photo:'eco-aerolab.webp'}
};
const PANEL_NEEDS=[['Marketing en salud','Bfloow'],['Construir marca','bbrand'],['Campañas más creativas','Bigtoria'],['Vender más','Órbita Growth'],['Desarrollo digital','aeroolab']];
function EcoPanels(){
  const AGS=ECO_AGENCIES||[];
  const [act,setAct]=React.useState(0);
  const [need,setNeed]=React.useState(null);
  const [auto,setAuto]=React.useState(true);
  const [w,setW]=React.useState(innerWidth);
  React.useEffect(()=>{const f=()=>setW(innerWidth);addEventListener('resize',f);return()=>removeEventListener('resize',f)},[]);
  React.useEffect(()=>{
    if(!auto||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const t=setInterval(()=>setAct(a=>(a+1)%4),4200);return()=>clearInterval(t);
  },[auto]);
  const rowRef=React.useRef(null);const [lit,setLit]=React.useState(0);
  React.useEffect(()=>{const f=()=>{const el=rowRef.current;if(!el)return;const r=el.getBoundingClientRect(),vh=innerHeight;const p=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85)));setLit(Math.round(p*AGS.length));};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f);},[AGS.length]);
  const stop=()=>setAuto(false);
  const go=i=>{stop();setAct(i);};
  const pickNeed=(n,ag)=>{stop();setNeed(n);setAct(AGS.findIndex(a=>a.name===ag));};
  const fm=n=>{let k=Math.floor(n.length/2);while(k<n.length&&!/[aeiouáéíóú]/i.test(n[k]))k++;return k>=n.length?Math.floor(n.length/2):k;};
  const mobile=w<820;
  return <div className="ep">
    <div className="ep-ask">
      <span className="ep-q">Quiero…</span>
      {PANEL_NEEDS.map(([n,ag])=><button key={n} type="button" className={'ep-chip'+(need===n?' on':'')} onClick={()=>pickNeed(n,ag)}>{n}</button>)}
      <a className="ep-chip ep-chip--x" href="#contacto">no estoy seguro ↗</a>
    </div>
    <div className="ep-row" ref={rowRef} onPointerEnter={stop}>
      {AGS.map((a,i)=>{const info=PANEL_INFO[a.name]||{};const on=act===i;const m=fm(a.name);
        return <article key={a.name} className={'ep-p'+(on?' on':'')+(i<lit?' lit':'')+(a.soon?' soon':'')} style={{'--c':a.color}}
          onPointerEnter={mobile?undefined:()=>go(i)} onClick={()=>go(i)} tabIndex="0" onFocus={()=>go(i)} aria-expanded={on}>
          <div className="ep-photo" aria-hidden="true"><img loading="lazy" decoding="async" src={'assets/photos/'+info.photo+(info.photo.includes('.')?'':'.jpg')} alt="" style={info.pos?{objectPosition:info.pos}:undefined}/><i></i></div>
          <div className="ep-shut" aria-hidden={on}>
            <span></span>
            <span className="ep-vname">{a.name}</span>
            <span className="ep-dot"></span>
          </div>
          <div className="ep-open" aria-hidden={!on}>
            <div className="ep-top"><span className="ep-spec">{info.spec}</span></div>
            <div className="ep-bottom">
              {need&&on&&PANEL_NEEDS.some(([n,ag])=>n===need&&ag===a.name)?<span className="ep-match">Para «{need}» →</span>:null}
              <h4 className="ep-name">{a.name.slice(0,m)}<span className="ep-i">{a.name[m]}</span>{a.name.slice(m+1)}</h4>
              <p className="ep-desc">{a.desc||'Sitio próximamente.'}</p>
              {a.soon?<span className="ep-soon">Sitio próximamente</span>:<a className="ep-go" href={a.url} target="_blank" rel="noopener" onClick={e=>e.stopPropagation()}>Visitar {a.label} <span>↗</span></a>}
            </div>
          </div>
          {on&&auto?<span className="ep-timer" aria-hidden="true"></span>:null}
        </article>;})}
    </div>
  </div>;
}

export { EcoPanels, PANEL_INFO, PANEL_NEEDS };
