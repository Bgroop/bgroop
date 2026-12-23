import React from 'react';

const WORDS=['Estrategia','Creatividad','Analítica','Marca','Growth','Contenido','Propósito','Carácter','Datos','Resultados','Salud','Identidad'];
const COLS=['var(--mint)','var(--violet)','var(--pink)','var(--orange)','var(--blue)','var(--yellow)'];
function ChipTrail({words=WORDS,colors=COLS,distance=140,max=16,interval=1300}){
  const ref=React.useRef(null);
  React.useEffect(()=>{
    const layer=ref.current,sec=layer&&layer.parentElement;if(!sec)return;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let wi=0,lx=-999,ly=-999,iv=null;
    const spawn=(x,y,vx=0,vy=-1)=>{
      const el=document.createElement('span');
      el.className='bg-chip';
      el.textContent=words[wi%words.length];
      el.style.setProperty('--c',colors[wi%colors.length]);
      el.style.left=x+'px';el.style.top=y+'px';wi++;
      layer.appendChild(el);
      while(layer.children.length>max)layer.firstChild.remove();
      const len=Math.hypot(vx,vy)||1,ux=vx/len,uy=vy/len;
      const rot=Math.random()*16-8,rot2=rot+(Math.random()*24-12);
      const dx=ux*90,dy=uy*90-50;
      const T=(tx,ty,r,s)=>`translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) rotate(${r}deg) scale(${s})`;
      const a=el.animate([
        {transform:T(0,0,rot-25,.3),opacity:0,filter:'blur(10px)'},
        {transform:T(ux*10,uy*10,rot+6,1.16),opacity:1,filter:'blur(0px)',offset:.16},
        {transform:T(ux*16,uy*16,rot-3,.94),opacity:1,filter:'blur(0px)',offset:.26},
        {transform:T(ux*20,uy*20,rot,1),opacity:1,filter:'blur(0px)',offset:.36},
        {transform:T(dx,dy,rot2,.86),opacity:0,filter:'blur(9px)'}
      ],{duration:2300,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
      a.onfinish=()=>el.remove();
    };
    const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
    if(fine){
      const mv=e=>{const r=sec.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
        if(Math.hypot(x-lx,y-ly)>distance){lx<-900?spawn(x,y):spawn(x,y,x-lx,y-ly);lx=x;ly=y;}};
      sec.addEventListener('pointermove',mv);return()=>sec.removeEventListener('pointermove',mv);
    }
    const io=new IntersectionObserver(es=>{clearInterval(iv);if(es[0].isIntersecting)iv=setInterval(()=>spawn(sec.clientWidth*(.12+Math.random()*.76),sec.clientHeight*(.15+Math.random()*.7),Math.random()*2-1,-1),interval);},{threshold:.3});
    io.observe(sec);return()=>{io.disconnect();clearInterval(iv);};
  },[]);
  return <div ref={ref} aria-hidden="true" style={{position:'absolute',inset:0,zIndex:0,pointerEvents:'none'}}></div>;
}

export { ChipTrail };
