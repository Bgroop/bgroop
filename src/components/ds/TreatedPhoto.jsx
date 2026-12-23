import React from 'react';

function TreatedPhoto({src,alt='',ratio='3/2',tint='var(--yellow)',intensity=.9,hoverReveal=true,label,radius='var(--r)',children,style}){
  return <div className={'bg-photo'+(hoverReveal?' bg-hover':'')} style={{position:'relative',overflow:'hidden',borderRadius:radius,aspectRatio:ratio,background:src?'#D9D7CF':'repeating-linear-gradient(45deg, rgba(11,11,11,.07) 0 2px, transparent 2px 11px), #D9D7CF','--c':tint,'--o':intensity,...style}}>
    {src?<img loading="lazy" decoding="async" src={src} alt={alt} style={{width:'100%',height:'100%',objectFit:'cover',display:'block',filter:'grayscale(1) contrast(1.12)'}}/>:null}
    {children}
    {label&&!src?<span style={{position:'absolute',left:'.9rem',right:'.9rem',bottom:'.8rem',fontFamily:'var(--mono)',fontSize:'.7rem',lineHeight:1.3,color:'rgba(11,11,11,.7)',zIndex:2}}>{label}</span>:null}
  </div>;
}

export { TreatedPhoto };
