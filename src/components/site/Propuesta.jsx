import React from 'react';
import { SerifLetter } from '../ds/SerifLetter.jsx';
import { Headline } from '../ds/Headline.jsx';
import { PropIso } from './PropIso.jsx';
import { PropFlow } from './PropFlow.jsx';
import { PropOrbit } from './PropOrbit.jsx';
import { PropParens } from './PropParens.jsx';
import { PropHub } from './PropHub.jsx';
const PROP_AG=[
  ['Bfloow','var(--mint)','#3EE6B5','Marketing para la industria de la salud','https://bfloow.com/','eco-bfloow.webp'],
  ['bbrand','var(--violet)','#8B5CF6','Estrategia y consultoría de marca','https://bbrand.cl/','eco-bbrand.webp'],
  ['Bigtoria','var(--pink)','#FF5FA2','Creatividad y campañas multicategoría','https://bigtoria.cl/','eco-bigtoria.webp'],
  ['Órbita Growth','var(--orbita)','#5CE1E6','Growth, performance y datos','https://orbitagrowth.cl/','eco-orbita-v2.webp'],
  ['aeroolab','var(--blue)','#3B6BFF','Experiencia, tecnología e IA','https://aeroolab.cl/','eco-aerolab.webp']];
const RAD=150;
function PropNet(){
  const N=PROP_AG.length,R=150,D=92,box=React.useRef(null),onR=React.useRef(-1);
  const [on,setOn]=React.useState(-1);onR.current=on;
  React.useEffect(()=>{
    const el=box.current,cs=getComputedStyle(el),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    PROP_AG.forEach((a,i)=>{const v=cs.getPropertyValue(a[1].slice(4,-1)).trim();if(v)a[2]=v;el.querySelectorAll('[data-s="'+i+'"]').forEach(st=>st.setAttribute('stop-color',a[2]));});
    const off=PROP_AG.map(()=>0);let raf,last=performance.now(),rot=0,t=0,mx=0,my=0,tx=0,ty=0;
    const mm=e=>{const r=el.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;};
    const ml=()=>{tx=0;ty=0;};
    el.addEventListener('pointermove',mm);el.addEventListener('pointerleave',ml);
    const tick=now=>{const dt=Math.min(.05,(now-last)/1000);last=now;const hi=onR.current;
      if(!reduce){t+=dt;if(hi<0)rot+=dt*.09;}
      mx+=(tx-mx)*.06;my+=(ty-my)*.06;
      PROP_AG.forEach((_,i)=>{off[i]+=((hi===i?26:hi>=0?-8:0)-off[i])*.08;
        const an=i*2*Math.PI/N-Math.PI/2+rot,dep=.6+.25*((i*3)%N)/N;
        const d=D+10*Math.sin(t*.8+i*1.3)+off[i],x=300+d*Math.cos(an)+mx*14*dep,y=300+d*Math.sin(an)+my*14*dep;
        const c=el.querySelector('[data-c="'+i+'"]'),o=el.querySelector('[data-o="'+i+'"]'),g=el.querySelector('#vn-g'+i),l=el.querySelector('[data-l="'+i+'"]');
        c.setAttribute('cx',x);c.setAttribute('cy',y);g.setAttribute('cx',x-40*Math.cos(an));g.setAttribute('cy',y-40*Math.sin(an));
        const th=t*(.35+i*.05)*(i%2?1:-1)+i;o.setAttribute('cx',x+R*Math.cos(th));o.setAttribute('cy',y+R*Math.sin(th));
        const ld=222+off[i]*.6;l.style.left=(300+ld*Math.cos(an)+mx*20*dep)/6+'%';l.style.top=(300+ld*Math.sin(an)+my*20*dep)/6+'%';});
      const core=el.querySelector('.vn-c');core.style.transform='translate(calc(-50% + '+(mx*-6)+'px),calc(-50% + '+(my*-6)+'px))';
      raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(raf);el.removeEventListener('pointermove',mm);el.removeEventListener('pointerleave',ml);};
  },[]);
  const ev=i=>({onMouseEnter:()=>setOn(i),onMouseLeave:()=>setOn(-1),onFocus:()=>setOn(i),onBlur:()=>setOn(-1)});
  return <div ref={box} className="vn" data-on={on>=0?1:0}>
    <svg viewBox="0 0 600 600" className="vn-svg" aria-hidden="true">
      <defs>{PROP_AG.map((g,i)=><radialGradient key={i} id={'vn-g'+i} gradientUnits="userSpaceOnUse" cx="300" cy="300" r={R*1.25}><stop offset="0" data-s={i} stopColor={g[2]} stopOpacity=".7"></stop><stop offset="1" data-s={i} stopColor={g[2]} stopOpacity=".04"></stop></radialGradient>)}</defs>
      <circle cx="300" cy="300" r="60" className="vn-rip"></circle><circle cx="300" cy="300" r="60" className="vn-rip vn-rip2"></circle>
      {PROP_AG.map((g,i)=><circle key={i} data-c={i} r={R} cx="300" cy="300" className={'vn-p'+(on===i?' is-on':'')} fill={'url(#vn-g'+i+')'} {...ev(i)}></circle>)}
      {PROP_AG.map((g,i)=><circle key={i} data-o={i} r="4.5" className="vn-o" style={{fill:on===i?g[2]:undefined}}></circle>)}
    </svg>
    <div className="vn-c">{PROP_AG.map((g,k)=>g[5]?<img loading="lazy" decoding="async" key={k} className={'vn-bg'+(on===k?' is-on':'')} src={'assets/photos/'+g[5]} alt="" aria-hidden="true"/>:null)}<img className="vn-logo" src="assets/logo/bgroop-logo-cream.svg" alt="bgroop"/></div>
    {PROP_AG.map((a,i)=>{const p={key:i,'data-l':i,className:'vn-l'+(on===i?' is-on':'')+(a[4]?'':' is-soon'),style:{'--c':a[1]},...ev(i)};
      const inner=<><b>{a[0]}{a[4]?<span aria-hidden="true"> ↗</span>:null}</b><em>{a[3]}</em></>;
      return a[4]?<a {...p} href={a[4]} target="_blank" rel="noopener">{inner}</a>:<span {...p} tabIndex={0}>{inner}</span>;})}
  </div>;
}
function Propuesta(){
  
  const go=e=>{e.preventDefault();const el=document.getElementById('ecosistema');el&&scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'smooth'});};
  return <section id="propuesta" className={'pp'+(/[?&]prop=solo/.test(location.search)?' pp--solo':'')}>
    <div className="pp-txt">
      <h2 className="pp-t" style={{fontSize:'clamp(2.4rem,4.8vw,5.6rem)'}}><span>Un <span style={{color:'#00A6E6'}}>ecosistema</span> integrado</span><span>de marketing para</span><span>mejorar tu <em>performance</em></span><span><em>de marca</em>.</span></h2>
      <p className="pp-d">En bgroop reunimos especialistas en salud y multicategoría, estrategias de marca, disrupción creativa, growth marketing, tecnología e IA, que trabajan conectados, para que avances <span style={{display:'block'}}>con una visión integrada de punta a punta.</span></p>
    </div>
    {/[?&]prop=venn/.test(location.search)?<PropNet/>:/[?&]prop=iso/.test(location.search)?<PropIso/>:/[?&]prop=flow/.test(location.search)?<PropFlow/>:/[?&]prop=solo/.test(location.search)?null:/[?&]prop=orbit/.test(location.search)?<PropOrbit/>:/[?&]prop=parens/.test(location.search)?<PropParens/>:<PropHub/>}
    <PropStats/>
  </section>;
}


const PS_CSS=`
.ps{position:relative}
.ps li{cursor:default;transition:transform .5s var(--ease-out)}
.ps b{display:flex;align-items:flex-end;overflow:hidden;padding-bottom:.04em}
.ps b .ps-n,#propuesta .ps b .ps-n{font-size:inherit;max-width:none;color:inherit;line-height:inherit}
.ps .ps-n{display:inline-block;font-variant-numeric:tabular-nums;transform:translateY(105%);transition:transform 1s var(--ease-out)}
.ps.in .ps-n{transform:none}
.ps li:nth-child(2) .ps-n{transition-delay:.35s}.ps li:nth-child(3) .ps-n{transition-delay:.7s}
.ps b i{display:inline-block;transition:transform .7s var(--ease-out)}
.ps li:hover b i{transform:rotate(180deg) scale(1.15)}
.ps-m{display:flex;gap:.3rem;align-items:center;height:.9rem}
.ps-m i{flex:none;width:.6rem;height:.6rem;border-radius:50%;background:var(--ink);transform:scale(0);transition:transform .5s var(--ease-out)}
.ps-m.yrs i{width:.32rem;height:.9rem;border-radius:2px;transform:scaleY(0);transform-origin:bottom}
.ps.in .ps-m i{transform:none}
.ps li:hover .ps-m i{animation:ps-hop .6s var(--ease-out)}
@keyframes ps-hop{40%{transform:translateY(-.45rem)}}
.ps li:hover .ps-m.yrs i{animation:ps-bar .6s var(--ease-out)}
@keyframes ps-bar{40%{transform:scaleY(1.6)}}
.ps-m.one i{width:.9rem;height:.9rem;background:#00A6E6}
.ps.done .ps-m.one i{animation:ps-pulse 2s var(--ease-io) infinite}
@keyframes ps-pulse{0%{box-shadow:0 0 0 0 rgba(0,166,230,.55)}70%,100%{box-shadow:0 0 0 .9rem rgba(0,166,230,0)}}
.ps li:hover b{color:#00A6E6}
.ps b{transition:color .4s}
.ps-line{position:absolute;left:0;bottom:-1px;height:3px;width:100%;background:#00A6E6;transform:scaleX(0);transform-origin:left;transition:transform 1.8s .2s var(--ease-io)}
.ps.in .ps-line{transform:none}
@media (prefers-reduced-motion:reduce){.ps .ps-n,.ps-m i,.ps-line{transition:none;transform:none}.ps.done .ps-m.one i{animation:none}}
`;
function PropStats(){
  const ref=React.useRef(null);const [st,setSt]=React.useState(0);const [n,setN]=React.useState([0,0,0]);
  React.useEffect(()=>{const el=ref.current;const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();setSt(1);
    const T=[10,5,1],t0=performance.now();let raf;
    const tick=now=>{const v=T.map((t,i)=>{const k=Math.min(1,Math.max(0,(now-t0-i*350)/1300));return Math.round(t*(1-Math.pow(1-k,3)));});setN(v);if(v.some((x,i)=>x!==T[i]))raf=requestAnimationFrame(tick);else setSt(2);};
    raf=requestAnimationFrame(tick);},{threshold:.4});io.observe(el);return()=>io.disconnect();},[]);
  const d=(k,i)=>({transitionDelay:(.2+i*.07+k*.35)+'s'});
  return <ul ref={ref} className={'pp-b ps'+(st?' in':'')+(st===2?' done':'')}>
    <style>{PS_CSS}</style>
    <li><b><i>+</i><span className="ps-n">{n[0]}</span></b><span>años impulsando marcas saludables</span></li>
    <li><b><span className="ps-n">{n[1]}</span></b><span>agencias especialistas</span></li>
    <li><b><span className="ps-n">{n[2]}</span></b><span>estrategia que conecta todo</span></li>
  </ul>;
}

export { Propuesta, PROP_AG, PropStats };
