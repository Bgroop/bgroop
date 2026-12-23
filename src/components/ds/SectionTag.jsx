import React from 'react';

function SectionTag({children,number,style}){
  return <p style={{display:'flex',alignItems:'baseline',gap:'.55rem',margin:'0 0 clamp(1.5rem,4vw,3.5rem)',...style}}>
    {number?<span style={{fontFamily:'var(--mono)',fontSize:'.78rem',letterSpacing:'.02em'}}>{number}</span>:null}
    <span style={{fontFamily:'var(--serif)',fontStyle:'italic',fontSize:'1.3rem',lineHeight:1}}>{children}</span>
  </p>;
}

export { SectionTag };
