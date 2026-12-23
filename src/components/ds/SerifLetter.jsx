import React from 'react';

function SerifLetter({children,color,style}){
  return <span style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:400,letterSpacing:0,fontSize:'1.06em',lineHeight:0,textTransform:'none',color,WebkitTextStroke:color?0:undefined,...style}}>{children}</span>;
}

export { SerifLetter };
