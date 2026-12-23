import React from 'react';
import { PROP_AG } from './Propuesta.jsx';
function PropFlow(){
  const AG=PROP_AG,[on,setOn]=React.useState(-1);
  const Y=[60,165,270,375,480],X0=250,HX=500,HY=270;
  const path=i=>'M'+X0+' '+Y[i]+' C'+(X0+130)+' '+Y[i]+' '+(HX-150)+' '+HY+' '+(HX-62)+' '+HY;
  const ev=i=>({onMouseEnter:()=>setOn(i),onMouseLeave:()=>setOn(-1),onFocus:()=>setOn(i),onBlur:()=>setOn(-1)});
  return <div className="pf" data-on={on>=0?1:0}>
    <svg viewBox="0 0 600 540" className="pf-svg" aria-hidden="true">
      <circle cx={HX} cy={HY} r="62" className="pf-rip"></circle><circle cx={HX} cy={HY} r="62" className="pf-rip pf-rip2"></circle>
      {AG.map((g,i)=><g key={i} className={'pf-ln'+(on===i?' is-on':'')} style={{'--c':g[2]}}>
        <path d={path(i)} className="pf-path"></path>
        <circle r="4" className="pf-pulse"><animateMotion dur={(on===i?1.2:3.2)+'s'} begin={(-i*.6)+'s'} repeatCount="indefinite" path={path(i)}></animateMotion></circle>
        <circle cx={X0} cy={Y[i]} r="6" className="pf-start"></circle>
      </g>)}
    </svg>
    <div className="pf-hub"><img src="assets/logo/bgroop-logo-cream.svg" alt="bgroop"/></div>
    {AG.map((a,i)=>{const p={key:i,className:'pf-l'+(on===i?' is-on':'')+(a[4]?'':' is-soon'),style:{'--c':a[1],top:Y[i]/5.4+'%'},...ev(i)};
      const inner=<><b>{a[0]}{a[4]?<span aria-hidden="true"> ↗</span>:null}</b><em>{a[3]}</em></>;
      return a[4]?<a {...p} href={a[4]} target="_blank" rel="noopener">{inner}</a>:<span {...p} tabIndex={0}>{inner}</span>;})}
  </div>;
}

export { PropFlow };
