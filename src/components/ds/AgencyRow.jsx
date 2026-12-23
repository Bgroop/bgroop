import React from 'react';

function AgencyRow({name,description,color,url,soon,lit,onHover}){
  const Tag=url?'a':'div';
  const label=url?url.replace(/^https?:\/\//,'').replace(/\/$/,''):null;
  return <Tag className={'bg-agency'+(lit?' lit':'')} href={url} target={url?'_blank':undefined} rel="noopener" onMouseEnter={onHover} tabIndex={url?undefined:0}
    style={{position:'relative',isolation:'isolate',overflow:'hidden',display:'grid',gridTemplateColumns:'1rem minmax(0,1.25fr) minmax(0,1fr) 10.5rem',gap:'1.5rem',alignItems:'center',padding:'clamp(1.1rem,2.2vw,1.9rem) var(--pad)',borderTop:'1px solid var(--line-light)',color:'var(--cream)',textDecoration:'none',cursor:'pointer','--c':color}}>
    <span className="bg-ag-dot" style={{width:'.6rem',height:'.6rem',borderRadius:'50%',background:color}}></span>
    <span style={{fontWeight:800,fontSize:'var(--fs-agency)',letterSpacing:'-.05em',lineHeight:.95}}>{name}</span>
    {description?<span style={{color:'var(--muted-light)',fontSize:'.98rem',lineHeight:1.42,maxWidth:'38ch'}}>{description}</span>
      :<span style={{fontFamily:'var(--mono)',fontSize:'.78rem',border:'1px dashed currentColor',borderRadius:8,padding:'.5rem .7rem',justifySelf:'start',color:'var(--muted-light)'}}>[Descripción por completar]</span>}
    <span className="bg-ag-go" style={{justifySelf:'end',fontFamily:'var(--mono)',fontSize:'.75rem',display:'flex',alignItems:'center',gap:'.5rem',whiteSpace:'nowrap'}}>
      {soon?<span style={{border:'1px solid currentColor',borderRadius:999,padding:'.35rem .75rem'}}>Sitio próximamente</span>
      :<><span>{label}</span><span className="bg-arr" style={{display:'inline-grid',placeItems:'center',width:'2.6rem',height:'2.6rem',borderRadius:'50%',border:'1px solid currentColor',fontFamily:'var(--sans)',fontSize:'1.1rem'}}>↗</span></>}
    </span>
  </Tag>;
}

export { AgencyRow };
