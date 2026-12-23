import React from 'react';
import { TreatedPhoto } from './TreatedPhoto.jsx';


function PostCard({image,ratio='3/2',category,title,body,quote,cite,href='#',cta='Ver en LinkedIn ↗',titleSize='lg'}){
  return <article className="bg-post"><a href={href} style={{display:'block',textDecoration:'none',color:'inherit'}}>
    <TreatedPhoto src={image} ratio={ratio} hoverReveal={false}/>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:'1rem',margin:'1.2rem 0 .6rem',paddingBottom:'.6rem',borderBottom:'1px solid var(--line-dark)'}}>
      <span style={{fontFamily:'var(--serif)',fontStyle:'italic',fontSize:'1.3rem',lineHeight:1}}>{category}</span>
      <span className="bg-post-go" style={{fontFamily:'var(--mono)',fontSize:'.75rem'}}>{cta}</span>
    </div>
    <h3 style={{margin:'0 0 .7rem',fontWeight:700,letterSpacing:'-.035em',lineHeight:1.02,fontSize:titleSize==='lg'?'var(--fs-h3)':'clamp(1.4rem,2vw,2rem)',maxWidth:'20ch'}}>{title}</h3>
    <p style={{margin:0,color:'var(--muted-dark)',maxWidth:'52ch'}}>{body}</p>
    {quote?<blockquote style={{margin:'1.6rem 0 0',paddingTop:'1.2rem',borderTop:'1px solid var(--line-dark)',fontFamily:'var(--serif)',fontSize:'clamp(1.6rem,2.4vw,2.3rem)',lineHeight:1.08,letterSpacing:'-.01em'}}>{quote}<cite style={{display:'block',marginTop:'.7rem',fontFamily:'var(--mono)',fontStyle:'normal',fontSize:'.72rem',color:'var(--muted-dark)'}}>{cite}</cite></blockquote>:null}
  </a></article>;
}

export { PostCard };
