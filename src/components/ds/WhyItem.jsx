import React from 'react';

function WhyItem({title,children}){
  return <li className="bg-why" style={{display:'block',padding:'1.5rem 0 1.7rem',borderTop:'1px solid var(--line-light)',listStyle:'none'}}>
    <h3 style={{margin:'0 0 .35rem',fontSize:'var(--fs-h4)',fontWeight:700,letterSpacing:'-.025em',lineHeight:1.1}}>{title}</h3>
    <p style={{margin:0,color:'var(--muted-light)',maxWidth:'44ch',fontSize:'1rem'}}>{children}</p>
  </li>;
}

export { WhyItem };
