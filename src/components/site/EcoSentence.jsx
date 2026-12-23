import React from 'react';
import { ECO_AGENCIES } from './EcoBow.jsx';
import { PANEL_INFO, PANEL_NEEDS } from './EcoPanels.jsx';
const AG_LOGO={Bfloow:{src:'assets/logo/ag-bfloow.svg',h:.62},bbrand:{src:'assets/logo/ag-bbrand.svg',h:.66},Bigtoria:{src:'assets/logo/ag-bigtoria.svg',h:.86},aeroolab:{src:'assets/logo/ag-aerolab.svg',h:.64},'Órbita Growth':{src:'assets/logo/ag-orbita.svg',h:.9}};
function EcoSentence(){
  const AGS=ECO_AGENCIES||[];
  const NEEDS=PANEL_NEEDS||[];
  const INFO=PANEL_INFO||{};
  const [i,setI]=React.useState(0);
  const [auto,setAuto]=React.useState(true);
  const [w,setW]=React.useState(innerWidth);
  React.useEffect(()=>{const f=()=>setW(innerWidth);addEventListener('resize',f);return()=>removeEventListener('resize',f)},[]);
  const rowRef=React.useRef(null);const [lit,setLit]=React.useState(0);
  React.useEffect(()=>{const f=()=>{const el=rowRef.current;if(!el)return;const r=el.getBoundingClientRect(),vh=innerHeight;const p=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85)));setLit(Math.round(p*AGS.length));};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f);},[AGS.length]);
  const go=k=>{setAuto(false);setI(k);};
  const a=AGS[i]||{};
  const need=(NEEDS.find(([,ag])=>ag===a.name)||[''])[0];
  const fm=n=>{let k=Math.floor(n.length/2);while(k<n.length&&!/[aeiouáéíóú]/i.test(n[k]))k++;return k>=n.length?Math.floor(n.length/2):k;};
  const mobile=w<820;
  return <div className="es" style={{'--c':a.color}}>
    <div className="es-top">
      <span>¿Qué necesita tu marca?</span>
      <p>Cuéntanos tu desafío y te mostramos qué agencia lo resuelve. Si son varias, trabajan integradas para lograr los resultados que esperas, y esto, desde el día uno.</p>
    </div>
    <h2 className="es-sent" aria-live="polite">
      <span className="es-l1">Quiero <em key={'n'+i} className="es-need">{need.toLowerCase()}</em></span>
      <span className="es-l2"><a href="#contacto" className="es-unsure">¿No estás seguro? Conversemos ↗</a><span className="es-arrow">→</span> <b key={'a'+i} className="es-ag">{AG_LOGO[a.name]?<img src={AG_LOGO[a.name].src} alt={a.name} style={{display:'inline-block',height:(AG_LOGO[a.name].h*.95)+'em',width:'auto',verticalAlign:'baseline',margin:'.1em .05em 0',filter:'brightness(0)'}}/>:a.name}</b></span>
    </h2>
    <div className="ep-row es-row" ref={rowRef} onPointerEnter={()=>setAuto(false)}>
      {AGS.map((g,k)=>{const info=INFO[g.name]||{};const on=i===k;const m=fm(g.name);
        return <article key={g.name} className={'ep-p'+(on?' on':'')+(k<lit?' lit':'')+(g.soon?' soon':'')} style={{'--c':g.color}}
          onPointerEnter={mobile?undefined:()=>go(k)} onClick={()=>go(k)} tabIndex="0" onFocus={()=>go(k)} aria-expanded={on}>
          <div className="ep-photo" aria-hidden="true"><img loading="lazy" decoding="async" src={'assets/photos/'+info.photo+(String(info.photo).includes('.')?'':'.jpg')} alt=""/><i></i></div>
          <div className="ep-shut" aria-hidden={on}><span></span><span className="ep-vname">{g.name}</span><span className="ep-dot"></span></div>
          <div className="ep-open" aria-hidden={!on}>
            <div className="ep-top"><span className="ep-spec">{info.spec}</span></div>
            <div className="ep-bottom">
              <h4 className="ep-name">{AG_LOGO[g.name]?<img src={AG_LOGO[g.name].src} alt={g.name} style={{display:'block',height:AG_LOGO[g.name].h+'em',width:'auto',maxWidth:'100%',filter:'brightness(0) invert(1)'}}/>:<>{g.name.slice(0,m)}<span className="ep-i">{g.name[m]}</span>{g.name.slice(m+1)}</>}</h4>
              <p className="ep-desc">{g.desc||'Sitio próximamente.'}</p>
              {g.soon?<span className="ep-soon">Sitio próximamente</span>:<a className="ep-go" href={g.url} target="_blank" rel="noopener" tabIndex={on?0:-1} onClick={e=>e.stopPropagation()}>Visitar {g.label||g.name} <span>↗</span></a>}
            </div>
          </div>
        </article>;})}
    </div>
  </div>;
}

export { EcoSentence };
