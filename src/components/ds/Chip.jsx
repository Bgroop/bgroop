import React from 'react';

function Chip({children,color='var(--yellow)',variant='fill',size='md',style}){
  const fs=size==='lg'?'clamp(1.3rem,2.3vw,2.3rem)':size==='sm'?'1rem':'1.3rem';
  const v=variant==='fill'?{background:color,color:'var(--ink)'}:{background:'none',border:'1px solid currentColor'};
  return <span style={{display:'inline-flex',alignItems:'center',padding:'.32em .9em .42em',borderRadius:'var(--r-pill)',fontFamily:'var(--serif)',fontStyle:'italic',fontSize:fs,lineHeight:1,whiteSpace:'nowrap',...v,...style}}>{children}</span>;
}
function Dot({color='var(--yellow)',size='.75rem',style}){
  return <i style={{display:'inline-block',width:size,height:size,borderRadius:'50%',background:color,flex:'none',...style}}></i>;
}

export { Chip, Dot };
