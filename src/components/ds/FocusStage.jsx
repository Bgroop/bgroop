import React from 'react';

function FocusStage({src,tint='var(--blue)',label='Foco',hint='Mueve el cursor para enfocar',touchHint='En medio del ruido, damos foco',children,style}){
  const ref=React.useRef(null),sharp=React.useRef(null),frame=React.useRef(null),vA=React.useRef(null),vB=React.useRef(null);
  const isVid=/\.(mp4|webm|mov)(\?|$)/i.test(src||'');
  React.useEffect(()=>{if(!isVid)return;const a=vA.current,b=vB.current;if(!a||!b)return;const sync=()=>{if(Math.abs(a.currentTime-b.currentTime)>.08)b.currentTime=a.currentTime;};const id=setInterval(sync,500);a.addEventListener('seeked',sync);a.addEventListener('play',()=>b.play().catch(()=>{}));return()=>clearInterval(id);},[isVid,src]);
  const [fine]=React.useState(()=>matchMedia('(hover:hover) and (pointer:fine)').matches);
  React.useEffect(()=>{
    const stage=ref.current;if(!stage)return;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let fx=0,fy=0,gx=0,gy=0,inside=false,moving=false,raf=null;
    const home=()=>{gx=stage.clientWidth*.5;gy=stage.clientHeight*.34;};
    const paint=()=>{const W=stage.clientWidth,H=stage.clientHeight,f=frame.current,w=f.offsetWidth,h=f.offsetHeight;
      f.style.transform='translate('+(fx-w/2).toFixed(1)+'px,'+(fy-h/2).toFixed(1)+'px)';
      sharp.current.style.clipPath='inset('+(fy-h/2).toFixed(1)+'px '+(W-fx-w/2).toFixed(1)+'px '+(H-fy-h/2).toFixed(1)+'px '+(fx-w/2).toFixed(1)+'px)';};
    const loop=()=>{fx+=(gx-fx)*.14;fy+=(gy-fy)*.14;paint();
      if(Math.abs(gx-fx)>.2||Math.abs(gy-fy)>.2)raf=requestAnimationFrame(loop);else moving=false;};
    const go=()=>{if(reduce){fx=gx;fy=gy;paint();return;}if(!moving){moving=true;raf=requestAnimationFrame(loop);}};
    home();fx=gx;fy=gy;paint();
    const rs=()=>{if(!inside)home();fx=gx;fy=gy;paint();};addEventListener('resize',rs);
    const offs=[()=>removeEventListener('resize',rs),()=>cancelAnimationFrame(raf)];
    if(fine){
      const mv=e=>{if(reduce)return;const r=stage.getBoundingClientRect();gx=e.clientX-r.left;gy=e.clientY-r.top;inside=true;go();};
      const lv=()=>{inside=false;home();go();};
      stage.addEventListener('pointermove',mv);stage.addEventListener('pointerleave',lv);
      offs.push(()=>{stage.removeEventListener('pointermove',mv);stage.removeEventListener('pointerleave',lv);});
    }else if(!reduce){
      let t0=0,dr=null;
      const drift=t=>{if(!t0)t0=t;const k=(t-t0)/1000;gx=stage.clientWidth*(.5+.26*Math.sin(k*.55));gy=stage.clientHeight*(.42+.16*Math.sin(k*.8));fx=gx;fy=gy;paint();dr=requestAnimationFrame(drift);};
      const io=new IntersectionObserver(es=>{cancelAnimationFrame(dr);if(es[0].isIntersecting)dr=requestAnimationFrame(drift);});
      io.observe(stage);offs.push(()=>{io.disconnect();cancelAnimationFrame(dr);});
    }
    return()=>offs.forEach(f=>f());
  },[fine]);
  return <div ref={ref} className="bg-fs" style={{cursor:fine?'none':undefined,...style}}>
    {isVid?<video ref={vA} className="bg-fs-blur" src={src} autoPlay muted loop playsInline aria-hidden="true"></video>:<img loading="lazy" decoding="async" className="bg-fs-blur" src={src} alt="" aria-hidden="true"/>}
    <div className="bg-fs-tint" aria-hidden="true" style={{background:tint}}></div>
    <div className="bg-fs-dots" aria-hidden="true"></div>
    <div className="bg-fs-sharp" ref={sharp} aria-hidden="true">{isVid?<video ref={vB} src={src} autoPlay muted loop playsInline></video>:<img loading="lazy" decoding="async" src={src} alt=""/>}</div>
    <div className="bg-fs-frame" ref={frame} aria-hidden="true"><i></i><i></i><i></i><i></i><span className="bg-fs-cross"></span><span className="bg-fs-tag">{label}</span></div>
    <div className="bg-fs-content">{children}</div>
    <p className="bg-fs-hint" aria-hidden="true">{fine?hint:touchHint}</p>
  </div>;
}

export { FocusStage };
