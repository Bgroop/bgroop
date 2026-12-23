import React from 'react';
import { PROP_AG } from './Propuesta.jsx';
function PropParens(){
  const AG=PROP_AG,[on,setOn]=React.useState(-1);
  const ev=i=>({onMouseEnter:()=>setOn(i),onMouseLeave:()=>setOn(-1),onFocus:()=>setOn(i),onBlur:()=>setOn(-1)});
  const cur=on>=0?AG[on]:null;
  return <div className="px" data-on={on>=0?1:0}>
    <div className="px-row">
      <span className="px-par px-l" aria-hidden="true">(</span>
      <div className="px-set">
        {AG.map((a,i)=>{const p={key:i,className:'px-b'+(on===i?' is-on':'')+(a[4]?'':' is-soon'),style:{'--c':a[2],'--i':i},...ev(i),'aria-label':a[0]+': '+a[3]};
          const inner=<span>{a[0]}</span>;
          return a[4]?<a {...p} href={a[4]} target="_blank" rel="noopener">{inner}</a>:<span {...p} tabIndex={0}>{inner}</span>;})}
      </div>
      <span className="px-par px-r" aria-hidden="true">)</span>
    </div>
    <p className="px-cap" aria-live="polite">{cur?<><b style={{'--c':cur[2]}}>{cur[0]}</b><span>{cur[3]}</span>{cur[4]?<em>Visitar sitio ↗</em>:<em>Próximamente</em>}</>:<><b className="px-brand">bgroop</b><span>cinco especialistas, una sola estrategia</span></>}</p>
  </div>;
}

export { PropParens };
