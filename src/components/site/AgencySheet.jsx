import React from 'react';
import ReactDOM from 'react-dom';
import { ECO_AGENCIES, NEEDS } from './EcoBow.jsx';
const SHEET_PHOTOS={Bfloow:'bfloow-equipo.webp',bbrand:'post-blearning',Bigtoria:'bigtoria-equipo.webp','Órbita Growth':'hero-people',aeroolab:'hero-people'};
const SHEET_ZOOM={Bigtoria:{'--z':1.75,transformOrigin:'48% 42%'}};
function AgencySheet({agency,via,onClose,onNav}){
  const open=!!agency;
  const [shown,setShown]=React.useState(agency);
  React.useEffect(()=>{if(agency)setShown(agency);},[agency]);
  React.useEffect(()=>{
    if(!open)return;
    const k=e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowRight')onNav(1);if(e.key==='ArrowLeft')onNav(-1);};
    addEventListener('keydown',k);document.documentElement.style.overflow='hidden';
    return()=>{removeEventListener('keydown',k);document.documentElement.style.overflow='';};
  },[open,onClose,onNav]);
  const list=ECO_AGENCIES||[];
  const a=list.find(x=>x.name===shown);
  const i=list.findIndex(x=>x.name===shown);
  const needs=(NEEDS||[]).filter(n=>n.agency===shown).map(n=>n.need);
  const m=a?(()=>{let k=Math.floor(a.name.length/2);while(k<a.name.length&&!/[aeiouáéíóú]/i.test(a.name[k]))k++;return k>=a.name.length?Math.floor(a.name.length/2):k;})():0;
  const prev=list[(i-1+list.length)%list.length],next=list[(i+1)%list.length];
  const hook=via||needs[0];
  return ReactDOM.createPortal(<div className={'as'+(open?' open':'')} role="dialog" aria-modal="true" aria-hidden={!open} aria-label={a?'Agencia '+a.name:''} style={{'--c':a?a.color:'#EFEEE9'}} onClick={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div className="as-card">{a?<div className="as-in" key={a.name}>
      <header className="as-top">
        <span></span>
        <button type="button" className="as-close" onClick={onClose} aria-label="Cerrar">✕</button>
      </header>
      <p className="as-hook">Esto es para ti.</p>
      <h2 className={"as-name"+(a.name.length>8?" long":"")}>{a.name.slice(0,m).toUpperCase()}<span className="as-i">{a.name[m].toLowerCase()}</span>{a.name.slice(m+1).toUpperCase()}</h2>
      <p className="as-desc">{a.desc||'[Descripción por completar]'}</p>
      {needs.length?<div className="as-needs">{needs.map(n=><b key={n}>{n}</b>)}</div>:null}
      {a.soon?<span className="as-soon">Sitio próximamente</span>:<a className="as-go" href={a.url} target="_blank" rel="noopener">Descubre {a.label} <span>↗</span></a>}
      <nav className="as-nav">
        <button type="button" onClick={()=>onNav(-1)}>← {prev&&prev.name}</button>
        <span className="as-dots">{list.map(x=><i key={x.name} style={{background:x.name===shown?'var(--ink)':'transparent'}}></i>)}</span>
        <button type="button" onClick={()=>onNav(1)}>{next&&next.name} →</button>
      </nav>
    </div>:null}</div>
  </div>,document.body);
}

export { AgencySheet };
