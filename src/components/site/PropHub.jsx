import React from 'react';
import { PROP_AG } from './Propuesta.jsx';
function PropHub(){
  const AG=PROP_AG,N=AG.length,box=React.useRef(null),onR=React.useRef(-1);
  const [on,setOn]=React.useState(-1);onR.current=on;
  const SPEC=['Salud','Marca','Creatividad','Growth','Tecnología'];
  const C=300,RN=228;
  React.useEffect(()=>{
    const el=box.current,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const q=s=>el.querySelector(s);
    let raf,t0=performance.now(),seen=reduce?1:0,ts=reduce?-99:null,mx=0,my=0,tx=0,ty=0;
    const cl=v=>Math.max(0,Math.min(1,v)),oc=v=>1-Math.pow(1-v,3),ob=v=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(v-1,3)+c1*Math.pow(v-1,2);};
    const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){seen=1;io.disconnect();}},{threshold:.35});if(reduce)el.classList.add('ph-go');io.observe(el);
    const mm=e=>{const r=el.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;};
    const ml=()=>{tx=0;ty=0;};
    el.addEventListener('pointermove',mm);el.addEventListener('pointerleave',ml);
    const hold=AG.map(()=>0),landed=AG.map(()=>0);
    const tick=now=>{const t=reduce?0:(now-t0)/1000,hi=onR.current;
      if(seen&&ts===null){ts=now;el.classList.add('ph-go');}
      const tI=ts===null?-1:(now-ts)/1000;
      const eh=reduce?1:cl(tI/.9),e=reduce?1:ob(eh);
      mx+=(tx-mx)*.035;my+=(ty-my)*.035;
      const hb=q('.ph-hub');hb.style.transform='translate(-50%,-50%) scale('+(reduce?1:(.15+.85*e))+') rotate('+(reduce?0:(1-oc(eh))*-28)+'deg)';hb.style.opacity=reduce?1:cl(tI/.35);
      AG.forEach((_,i)=>{hold[i]+=((hi===i?1:0)-hold[i])*.07;
        const sw=reduce?0:(1-oc(cl((tI-.7-i*.16)/1.15)))*-2.4;
        const a=(i*360/N-90)*Math.PI/180+sw+Math.sin(t*.25+i)*.05*(1-hold[i]);
        const ki=reduce?1:cl((tI-.7-i*.16)/1.15),ei=reduce?1:ob(ki);
        if(ki>=1&&!landed[i]){landed[i]=1;const nn=q('[data-n="'+i+'"]');nn.classList.add('ph-pop');}
        const r=(RN+Math.sin(t*.9+i*1.7)*9*(1-hold[i]))*ei;
        const x=C+r*Math.cos(a)+mx*8*(1-hold[i]),y=C+r*Math.sin(a)+my*8*(1-hold[i]);
        const n=q('[data-n="'+i+'"]');n.style.left=x/6+'%';n.style.top=y/6+'%';n.style.opacity=reduce?1:cl(ki*2.2);n.style.filter=ki<1&&!reduce?'blur('+((1-oc(ki))*8).toFixed(1)+'px)':'';
        const hx=C,hy=C,ux=Math.cos(a),uy=Math.sin(a);
        const x1=hx+72*ux,y1=hy+72*uy,x2=x-12*ux,y2=y-12*uy;
        q('[data-l="'+i+'"]').setAttribute('d',ei<.12?'M'+x1+' '+y1:'M'+x2+' '+y2+' L'+x1+' '+y1);
        q('[data-f="'+i+'"]').setAttribute('d',ei<.12?'M'+x1+' '+y1:'M'+x2+' '+y2+' L'+x1+' '+y1);
        const tg=q('[data-t="'+i+'"]');tg.style.left=(x1*.58+x2*.42)/6+'%';tg.style.top=(y1*.58+y2*.42)/6+'%';tg.style.opacity=reduce?1:cl((ki-.6)*2.5);});
      raf=requestAnimationFrame(tick);};
    raf=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(raf);io.disconnect();el.removeEventListener('pointermove',mm);el.removeEventListener('pointerleave',ml);};
  },[]);
  const ev=i=>({onMouseEnter:()=>setOn(i),onMouseLeave:()=>setOn(-1),onFocus:()=>setOn(i),onBlur:()=>setOn(-1)});
  return <div ref={box} className="ph" data-on={on>=0?1:0}>
    
<style>{`.ph:not(.ph-go) .ph-ring,.ph:not(.ph-go) .ph-ring-flow,.ph:not(.ph-go) .ph-rip{opacity:0}
.ph .ph-ring,.ph .ph-ring-flow{transform-box:view-box;transform-origin:300px 300px}
.ph.ph-go .ph-ring{animation:phRingIn 1.4s .35s cubic-bezier(.16,1,.3,1) both}
.ph.ph-go .ph-ring-flow{animation:phRingIn 1.4s .6s cubic-bezier(.16,1,.3,1) both,phSpin 9s 2s linear infinite}
.ph.ph-go .ph-ring-flow2{animation:phRingIn 1.4s .75s cubic-bezier(.16,1,.3,1) both,phSpin 15s 2s linear infinite reverse}
.ph:not(.ph-go) .ph-hub{opacity:0}
@keyframes phRingIn{from{opacity:0;transform:scale(.35) rotate(-90deg)}to{opacity:1;transform:none}}
.ph:not(.ph-go) .ph-par{opacity:0}
.ph.ph-go .ph-pl{animation:phParInL .9s 1s cubic-bezier(.34,1.56,.64,1) both,phParL 2.6s 2.2s var(--ease-io) infinite}
.ph.ph-go .ph-pr{animation:phParInR .9s 1s cubic-bezier(.34,1.56,.64,1) both,phParR 2.6s 2.2s var(--ease-io) infinite}
@keyframes phParInL{from{opacity:0;transform:translateX(120%) scale(.6)}to{opacity:1;transform:none}}
@keyframes phParInR{from{opacity:0;transform:translateX(-120%) scale(.6)}to{opacity:1;transform:none}}
.ph-n.ph-pop .ph-dot{animation:phPop .7s cubic-bezier(.34,1.56,.64,1)}
.ph-n.ph-pop .ph-name{animation:phName .7s .05s cubic-bezier(.34,1.56,.64,1) both}
.ph-n .ph-dot::before{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid var(--c);opacity:0;pointer-events:none}
.ph-n.ph-pop .ph-dot::before{animation:phBurst .9s cubic-bezier(.16,1,.3,1)}
@keyframes phPop{0%{transform:translate(-50%,-50%) scale(.4)}60%{transform:translate(-50%,-50%) scale(1.5)}100%{transform:translate(-50%,-50%) scale(1)}}
@keyframes phName{0%{transform:translateX(-50%) translateY(10px) scale(.7);opacity:0}100%{transform:translateX(-50%);opacity:1}}
@keyframes phBurst{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(4.2)}}
.ph:not(.ph-go) .ph-name{opacity:0}
@media (prefers-reduced-motion:reduce){.ph.ph-go .ph-ring,.ph.ph-go .ph-ring-flow,.ph.ph-go .ph-par,.ph-n.ph-pop .ph-dot,.ph-n.ph-pop .ph-name,.ph-n.ph-pop .ph-dot::before{animation:none}}`}</style>
    <svg viewBox="0 0 600 600" className="ph-svg" aria-hidden="true">
      <circle cx={C} cy={C} r="66" className="ph-rip"></circle><circle cx={C} cy={C} r="66" className="ph-rip ph-rip2"></circle><circle cx={C} cy={C} r="66" className="ph-rip ph-rip3"></circle>
      <circle cx={C} cy={C} r={RN} className="ph-ring"></circle>
      <circle cx={C} cy={C} r={RN} className="ph-ring-flow"></circle>
      <circle cx={C} cy={C} r={RN} className="ph-ring-flow ph-ring-flow2"></circle>
      {AG.map((g,i)=><g key={i} className={'ph-sp'+(on===i?' is-on':'')} style={{'--c':g[2]}}>
        <path data-l={i} className="ph-line"></path>
        <path data-f={i} className="ph-flow" style={{animationDelay:(-i*.37)+'s'}}></path></g>)}
    </svg>
    <div className="ph-hub"><span className="ph-par ph-pl">(</span><img src="assets/logo/bgroop-logo-cream-b.svg" alt="bgroop" draggable="false"/><span className="ph-par ph-pr">)</span></div>
    {AG.map((a,i)=><span key={'s'+i} data-t={i} className={'ph-tag'+(on===i?' is-on':'')} style={{'--c':a[2]}}>{SPEC[i]}</span>)}
    {AG.map((a,i)=>{const p={key:i,'data-n':i,className:'ph-n'+(on===i?' is-on':'')+(a[4]?'':' is-soon'),style:{'--c':a[2],'--i':i},...ev(i),'aria-label':a[0]+': '+a[3]};
      const inner=<><span className="ph-dot"></span><span className="ph-name"><i className="ph-pp">(</i><b>{a[0]}</b><i className="ph-pp">)</i></span><em>{a[4]?'visitar ↗':'pronto'}</em></>;
      return a[4]?<a {...p} href={a[4]} target="_blank" rel="noopener">{inner}</a>:<span {...p} tabIndex={0}>{inner}</span>;})}
  </div>;
}

export { PropHub };
