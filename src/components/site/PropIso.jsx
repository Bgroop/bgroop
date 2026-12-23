import React from 'react';
import { PROP_AG } from './Propuesta.jsx';
const ISO_NODES=[[300,30,null,[300,300],'l'],[70,130,[255,130],[255,300],'l'],[30,345,null,[300,345],'l'],[150,570,[300,570],[300,300],'r'],[560,470,[560,300],[300,300],'r']];
function PropIso(){
  const AG=PROP_AG,box=React.useRef(null),plane=React.useRef(null);
  const [on,setOn]=React.useState(-1);
  const pipe=i=>{const [x,y,e,t]=ISO_NODES[i];if(!e)return 'M'+x+' '+y+' L'+t[0]+' '+t[1];
    const r=30,d=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/l,(b[1]-a[1])/l];},u=d([x,y],e),v=d(e,t);
    return 'M'+x+' '+y+' L'+(e[0]-u[0]*r)+' '+(e[1]-u[1]*r)+' Q'+e[0]+' '+e[1]+' '+(e[0]+v[0]*r)+' '+(e[1]+v[1]*r)+' L'+t[0]+' '+t[1];};
  React.useEffect(()=>{
    const el=box.current,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fit=()=>el.style.setProperty('--s',el.clientWidth/900);fit();
    const ro=new ResizeObserver(fit);ro.observe(el);
    let tx=0,ty=0,mx=0,my=0,raf;
    const mm=e=>{const r=el.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;};
    const ml=()=>{tx=0;ty=0;};
    el.addEventListener('pointermove',mm);el.addEventListener('pointerleave',ml);
    const tick=()=>{mx+=(tx-mx)*.06;my+=(ty-my)*.06;
      if(!reduce){el.style.setProperty('--rx',(58-my*8)+'deg');el.style.setProperty('--rz',(-45+mx*10)+'deg');}
      raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(raf);ro.disconnect();el.removeEventListener('pointermove',mm);el.removeEventListener('pointerleave',ml);};
  },[]);
  const ev=i=>({onMouseEnter:()=>setOn(i),onMouseLeave:()=>setOn(-1),onFocus:()=>setOn(i),onBlur:()=>setOn(-1)});
  return <div ref={box} className="iso" data-on={on>=0?1:0}>
    <div className="iso-plane" ref={plane}>
      <svg viewBox="0 0 600 600" className="iso-svg" aria-hidden="true">
        <defs><filter id="iso-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"></feGaussianBlur></filter></defs>
        <path d="M640 -200 L640 820" className="iso-deco"></path><path d="M-200 650 L820 650" className="iso-deco iso-deco2"></path>
        <path d="M640 -200 L640 820" className="iso-flow iso-flow-d" style={{stroke:'#00BBFF'}}></path><path d="M-200 650 L820 650" className="iso-flow iso-flow-d" style={{stroke:'#8B5CF6',animationDelay:'-3s'}}></path>
        {AG.map((g,i)=><g key={i} className={'iso-pipe'+(on===i?' is-on':'')}>
          <path d={pipe(i)} className="iso-tube"></path>
          <path d={pipe(i)} className="iso-core" style={{stroke:g[2]}}></path>
          <path d={pipe(i)} className="iso-core iso-blur" style={{stroke:g[2]}} filter="url(#iso-glow)"></path>
          <path d={pipe(i)} className="iso-flow" style={{animationDelay:(-i*.7)+'s'}}></path>
        </g>)}
      </svg>
      <div className="iso-hub"><div className="iso-top"><img src="assets/logo/bgroop-logo-cream.svg" alt="bgroop"/></div></div>
      {AG.map((a,i)=>{const [x,y,,,side]=ISO_NODES[i];
        const p={key:i,className:'iso-n iso-'+side+(on===i?' is-on':'')+(a[4]?'':' is-soon'),style:{'--c':a[2],left:x/6+'%',top:y/6+'%'},...ev(i)};
        const inner=<><span className="iso-box"><i></i></span><span className="iso-lb"><b>{a[0]}{a[4]?<span aria-hidden="true"> ↗</span>:null}</b><em>{a[3]}</em></span></>;
        return a[4]?<a {...p} href={a[4]} target="_blank" rel="noopener">{inner}</a>:<span {...p} tabIndex={0}>{inner}</span>;})}
    </div>
  </div>;
}

export { PropIso };
