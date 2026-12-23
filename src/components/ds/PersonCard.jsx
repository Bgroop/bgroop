import React from 'react';
import { TreatedPhoto } from './TreatedPhoto.jsx';


function PersonCard({name,role,bio,color='var(--yellow)',photo,initials}){
  return <article className="bg-person">
    <TreatedPhoto src={photo} ratio="4/5" tint={color} hoverReveal={false} label={photo?null:'Retrato vertical 4:5 · foto por cargar'}>
      {!photo&&initials?<span className="bg-initials" style={{position:'absolute',inset:0,display:'grid',placeItems:'center',zIndex:1,fontFamily:'var(--serif)',fontStyle:'italic',fontSize:'clamp(4rem,9vw,9rem)',color:'rgba(11,11,11,.78)'}}>{initials}</span>:null}
    </TreatedPhoto>
    <h3 style={{margin:'1.2rem 0 .15rem',fontSize:'clamp(1.35rem,2vw,1.8rem)',fontWeight:800,letterSpacing:'-.035em',lineHeight:1.05}}>{name}</h3>
    <p style={{margin:'0 0 .8rem',fontFamily:'var(--serif)',fontStyle:'italic',fontSize:'1.3rem',lineHeight:1.2}}><span style={{display:'inline-block',width:'.55rem',height:'.55rem',borderRadius:'50%',background:color,marginRight:'.45rem',verticalAlign:'.12em'}}></span>{role}</p>
    {bio?<p style={{margin:0,color:'var(--muted-dark)',fontSize:'.98rem',maxWidth:'40ch'}}>{bio}</p>:null}
  </article>;
}

export { PersonCard };
