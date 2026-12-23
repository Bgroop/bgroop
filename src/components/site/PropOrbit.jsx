import React from 'react';
import { PROP_AG } from './Propuesta.jsx';
function PropOrbit(){
  const AG=PROP_AG,N=AG.length,box=React.useRef(null),onR=React.useRef(-1);
  const [on,setOn]=React.useState(-1);onR.current=on;
  const CX=400,CY=240,TILT=-14*Math.PI/180,RX=[165,215,265,315,365],K=.36;
  React.useEffect(()=>{
    const el=box.current,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf,last=performance.now(),sp=1;const th=AG.map((_,i)=>i*2.4+.6);
    const tick=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;
      sp+=((onR.current>=0?0:1)-sp)*.08;
      AG.forEach((_,i)=>{if(!reduce)th[i]+=dt*sp*(.32-i*.04);
        const ex=RX[i]*Math.cos(th[i]),ey=RX[i]*K*Math.sin(th[i]);
        const x=CX+ex*Math.cos(TILT)-ey*Math.sin(TILT),y=CY+ex*Math.sin(TILT)+ey*Math.cos(TILT);
        const z=Math.sin(th[i]),n=el.querySelector('[data-n="'+i+'"]');
        n.style.left=x/8+'%';n.style.top=y/4.8+'%';n.style.setProperty('--z',(.82+.22*(z+1)/2).toFixed(3));n.style.zIndex=z>0?3:1;});
      raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf);
  },[]);
  const ev=i=>({onMouseEnter:()=>setOn(i),onMouseLeave:()=>setOn(-1),onFocus:()=>setOn(i),onBlur:()=>setOn(-1)});
  const cur=on>=0?AG[on]:null;
  return <div className="po-wrap">
    <div ref={box} className="po" data-on={on>=0?1:0}>
      <svg viewBox="0 0 800 480" className="po-svg" aria-hidden="true">
        {RX.map((r,i)=><ellipse key={i} cx={CX} cy={CY} rx={r} ry={r*K} transform={'rotate(-14 '+CX+' '+CY+')'} className={'po-orb'+(on===i?' is-on':'')} style={{'--c':AG[i][2]}}></ellipse>)}
      </svg>
      <div className="po-hub"><img src="assets/logo/bgroop-logo-cream.svg" alt="bgroop"/></div>
      {AG.map((a,i)=>{const p={key:i,'data-n':i,className:'po-n'+(on===i?' is-on':'')+(a[4]?'':' is-soon'),style:{'--c':a[2]},...ev(i)};
        const inner=<><i className="po-ball"></i><b>{a[0]}</b></>;
        return a[4]?<a {...p} href={a[4]} target="_blank" rel="noopener" aria-label={a[0]+': '+a[3]}>{inner}</a>:<span {...p} tabIndex={0} aria-label={a[0]+': '+a[3]}>{inner}</span>;})}
    </div>
    <p className="po-cap" aria-live="polite">{cur?<><b style={{'--c':cur[2]}}>{cur[0]}</b><span>{cur[3]}</span>{cur[4]?<em>Visitar sitio ↗</em>:<em>Próximamente</em>}</>:<span>Pasa el cursor por una agencia</span>}</p>
  </div>;
}

export { PropOrbit };
