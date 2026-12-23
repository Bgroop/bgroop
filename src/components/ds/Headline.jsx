import React from 'react';

const indents={0:0,1:'12vw',2:'4vw',3:'22vw'};
function Headline({lines,children,size='section',as='h2',align='left',tone='light',style}){
  const H=as;
  const fs=size==='mega'?'var(--fs-mega)':size==='section'?'var(--fs-section)':'clamp(2rem,6.4vw,7.4rem)';
  const base={margin:0,fontFamily:'var(--sans)',fontWeight:800,textTransform:'uppercase',fontSize:fs,lineHeight:.88,letterSpacing:'-.045em',textAlign:align,color:tone==='dark'?'var(--cream)':'var(--ink)'};
  if(!lines) return <H style={{...base,...style}}>{children}</H>;
  const bg=tone==='dark'?'var(--ink)':'var(--cream)';
  return <H style={{...base,...style}}>{lines.map((l,i)=>{
    const o=l.outline?{color:bg,WebkitTextStroke:'4px '+(tone==='dark'?'var(--cream)':'var(--ink)'),paintOrder:'stroke fill'}:{};
    if(l.outline&&tone==='dark') Object.assign(o,{color:'var(--ink)',WebkitTextStroke:'4px var(--cream)'});
    if(l.color) Object.assign(o,{color:l.color,WebkitTextStroke:0});
    return <span key={i} style={{display:'block',paddingLeft:indents[l.indent||0],textAlign:l.right?'right':undefined,padding:'.04em 0 .1em',paddingLeft:indents[l.indent||0],marginBottom:'-.1em'}}><span style={{display:'inline-block',...o}}>{l.text}</span></span>;
  })}</H>;
}

export { Headline };
