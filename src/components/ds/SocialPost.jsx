import React from 'react';

const DEFAULT_TINT='linear-gradient(180deg, rgba(178,170,240,.85) 0%, rgba(166,111,224,.35) 38%, rgba(255,122,61,.55) 72%, rgba(232,67,147,.5) 100%)';
function SocialPost({before,accent,after,meta=[],image,tint=DEFAULT_TINT,ratio='3/4',width,blur=true,style}){
  const id='mb'+React.useId().replace(/:/g,'');
  return <article className="bg-social" style={{aspectRatio:ratio,width,display:'flex',flexDirection:'column',background:'#fff',color:'#0B0B0B',overflow:'hidden',containerType:'inline-size',...style}}>
    <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><filter id={id} x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="22 2"/></filter></svg>
    <header style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',gap:'3cqw',padding:'3.4cqw 3.6cqw 4.6cqw'}}>
      <h3 style={{margin:0,flex:1,minWidth:0,fontFamily:'var(--sans)',fontWeight:500,fontSize:'10.6cqw',lineHeight:.9,letterSpacing:'-.055em',textTransform:'lowercase'}}>{before}{accent?<> <span style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:400,letterSpacing:'-.03em'}}>{accent}</span></>:null}{after?<> {after}</>:null}</h3>
      {meta.length?<p style={{margin:'0 0 .8cqw',flex:'none',textAlign:'right',fontFamily:'var(--sans)',fontWeight:500,fontSize:'2cqw',lineHeight:1.2,letterSpacing:'-.01em',whiteSpace:'nowrap'}}>{meta.map((m,i)=><span key={i} style={{display:'block'}}>{m}</span>)}</p>:null}
    </header>
    <div style={{position:'relative',flex:1,overflow:'hidden',background:'#B9B4E0'}}>
      {image?<img loading="lazy" decoding="async" className="bg-social-img" src={image} alt="" style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',filter:blur?`url(#${id}) saturate(1.5) contrast(1.08) brightness(1.05)`:'saturate(1.2)',transform:'scale(1.12)'}}/>:null}
      {tint?<div className="bg-social-tint" style={{position:'absolute',inset:0,background:tint,mixBlendMode:'overlay',pointerEvents:'none'}}></div>:null}
      {tint?<div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 45% 35% at 52% 52%, rgba(255,214,170,.55), transparent 70%)',mixBlendMode:'screen',pointerEvents:'none'}}></div>:null}
    </div>
  </article>;
}

export { SocialPost };
