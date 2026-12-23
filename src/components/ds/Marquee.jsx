import React from 'react';

function Marquee({items,variant='service',duration=30,reverse=false,colors}){
  const pal=colors||['var(--mint)','var(--violet)','var(--pink)','var(--orange)','var(--blue)'];
  if(variant==='ribbon'){
    const g=<div style={{display:'flex',alignItems:'center',flexShrink:0}}>{items.map((t,i)=><React.Fragment key={i}><span style={{padding:'0 .55em',fontWeight:800,textTransform:'uppercase',letterSpacing:'-.03em',fontSize:'clamp(1.15rem,2.3vw,2.1rem)',whiteSpace:'nowrap'}}>{t}</span><i style={{width:'.7em',height:'.7em',borderRadius:'50%',background:pal[i%pal.length],fontSize:'clamp(1.15rem,2.3vw,2.1rem)',flex:'none'}}></i></React.Fragment>)}</div>;
    return <div style={{overflow:'hidden',background:'var(--yellow)',color:'var(--ink)',padding:'.55rem 0 .6rem',transform:'rotate(-1.6deg)',boxShadow:'var(--shadow-ribbon)',margin:'0 -6%'}}><div style={{display:'flex',width:'max-content',animation:'bg-run '+duration+'s linear infinite'}}>{g}{g}</div></div>;
  }
  return <div>{items.map((t,i)=>{
    const ol=i%2===1;
    const chunk=<><span style={{fontWeight:800,textTransform:'uppercase',letterSpacing:'-.045em',lineHeight:.95,whiteSpace:'nowrap',fontSize:'clamp(2.4rem,8vw,8.6rem)',padding:'0 .25em',color:ol?'var(--cream)':'var(--ink)',WebkitTextStroke:ol?'4px var(--ink)':0,paintOrder:'stroke fill'}}>{t}</span><span style={{fontFamily:'var(--serif)',fontStyle:'italic',fontSize:'clamp(1.8rem,5vw,5.4rem)',padding:'0 .2em'}}>✺</span></>;
    const g=<div style={{display:'flex',alignItems:'center',flexShrink:0}}>{chunk}{chunk}{chunk}</div>;
    return <div key={i} style={{overflow:'hidden',borderTop:'1px solid var(--line-dark)'}}><div style={{display:'flex',width:'max-content',padding:'.12em 0 .06em',animation:'bg-run '+(duration+t.length*.9)+'s linear infinite '+((reverse||i%2)?'reverse':'normal')}}>{g}{g}</div></div>;
  })}</div>;
}

export { Marquee };
