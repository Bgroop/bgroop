import React from 'react';
import { TreatedPhoto } from '../ds/TreatedPhoto.jsx';
import { LogoCover } from '../ds/LogoCover.jsx';
import { ChipTrail } from '../ds/ChipTrail.jsx';
import { FocusStage } from '../ds/FocusStage.jsx';
import { Button } from '../ds/Button.jsx';
import { SerifLetter } from '../ds/SerifLetter.jsx';
import { Headline } from '../ds/Headline.jsx';
import { SectionTag } from '../ds/SectionTag.jsx';
import { Chip, Dot } from '../ds/Chip.jsx';
import { AgencyRow } from '../ds/AgencyRow.jsx';
import { PostCard } from '../ds/PostCard.jsx';
import { PersonCard } from '../ds/PersonCard.jsx';
import { WhyItem } from '../ds/WhyItem.jsx';
import { Marquee } from '../ds/Marquee.jsx';
import { SocialPost } from '../ds/SocialPost.jsx';
import { AgencySheet } from './AgencySheet.jsx';
import { EqMix } from './EqMix.jsx';
import { HeroMix } from './HeroMix.jsx';
import { WhyDeck } from './WhyDeck.jsx';
import { WhyLogo } from './WhyLogo.jsx';
import { WhyMixer } from './WhyMixer.jsx';
import { WhyPosters } from './WhyPosters.jsx';
import { ContactCTA } from './ContactCTA.jsx';
import { WhyParens } from './WhyParens.jsx';
import { EcoSentence } from './EcoSentence.jsx';
import { ECO_AGENCIES } from './EcoBow.jsx';

const AG=[
 {name:'Bfloow',color:'var(--mint)',url:'https://bfloow.com/',description:'Agencia de marketing experta en salud. Integra analítica, estrategia y creatividad con foco en los resultados.'},
 {name:'bbrand',color:'var(--violet)',url:'https://bbrand.cl/',description:'Consultora de estrategia de marca. Proyectos que conectan, programas que educan y marcas con carácter y propósito.'},
 {name:'Bigtoria',color:'var(--pink)',url:'https://bigtoria.cl/',description:'Agencia de marketing multicategoría. Construye casos de éxito a través de la creatividad y la estrategia.'},
 {name:'Órbita Growth',color:'var(--orbita)',url:'https://orbitagrowth.cl/',description:'Agencia de growth marketing. Impulsa el crecimiento de negocios con estrategia, datos, experimentación y tecnología.'},
 {name:'aeroolab',color:'var(--blue)',url:'https://aeroolab.cl/',description:'Consultora de experiencia y tecnología. Une experiencia, tecnología e inteligencia artificial con foco en las personas.'}];
const LOGO='assets/logo/bgroop-logo-cream.svg';
const HDR_CSS=`
.hdr{position:fixed;inset:0 0 auto;z-index:50;padding:22px var(--pad) 0;color:var(--cream);transition:color .35s}
.hdr.on-light{color:var(--ink)}
.hdr::before{content:'';position:absolute;inset:0 0 -34px;z-index:-1;pointer-events:none;opacity:0;transition:opacity .4s,background .4s;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);-webkit-mask-image:linear-gradient(#000 62%,transparent);mask-image:linear-gradient(#000 62%,transparent)}
.hdr.is-scrolled::before{opacity:1;background:rgba(11,11,11,.72)}
.hdr.is-scrolled.on-light::before{background:rgba(239,238,233,.9)}
.hdr-panel{position:fixed;inset:0;z-index:60;background:var(--ink);color:var(--cream);display:flex;flex-direction:column;padding:22px var(--pad) 40px;opacity:0;pointer-events:none;transition:opacity .35s}
.hdr-panel.open{opacity:1;pointer-events:auto}
.hdr-panel-top{display:flex;align-items:center;justify-content:space-between;height:54px}
.hdr-panel ul{list-style:none;margin:auto 0;padding:0;display:flex;flex-direction:column;gap:.2em}
.hdr-panel ul a{font-weight:800;text-transform:uppercase;letter-spacing:-.045em;font-size:clamp(2.6rem,11vw,5rem);line-height:.95;color:var(--cream);text-decoration:none}
.hdr-panel ul a:hover{color:#00BBFF}
.hdr-panel-x{height:48px;padding:0 1.2rem;border-radius:999px;border:1.5px solid rgba(239,238,233,.55);background:none;color:var(--cream);font:600 1rem var(--sans);cursor:pointer}
.hdr-bar{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:24px;height:54px}
.hdr-logo-a{justify-self:start;display:block}
.hdr-logo{display:block;height:40px;width:auto;transition:transform .6s var(--ease-out)}
.hdr-logo-a:hover .hdr-logo{transform:rotate(-5deg) scale(1.06)}
.hdr-nav{display:flex;align-items:center;gap:clamp(.4rem,1.6vw,1.6rem);list-style:none;margin:0;padding:0}
.hdr-it{position:relative;display:inline-flex;align-items:center;height:44px;padding:0 .9em;font-weight:500;font-size:clamp(1rem,1.25vw,1.22rem);letter-spacing:-.02em;white-space:nowrap;color:inherit;text-decoration:none}
.hdr-it i{position:absolute;top:50%;font-family:var(--serif);font-style:italic;font-size:1.35em;line-height:1;color:#00BBFF;opacity:0;transition:opacity .3s,transform .45s var(--ease-out)}
.hdr-it i:first-child{left:0;transform:translate(.5em,-54%)}
.hdr-it i:last-child{right:0;transform:translate(-.5em,-54%)}
.hdr-it:hover i,.hdr-it:focus-visible i,.hdr-it.active i{opacity:1;transform:translate(0,-54%)}
.hdr-it:focus-visible{outline:none}
.hdr-end{justify-self:end;display:flex;align-items:center;gap:12px}
.hdr-client{display:inline-flex;align-items:center;gap:.55rem;height:48px;box-sizing:border-box;padding:0 1.25rem;border-radius:999px;border:1.5px solid currentColor;border-color:rgba(239,238,233,.55);font-weight:500;font-size:clamp(.98rem,1.15vw,1.12rem);letter-spacing:-.02em;white-space:nowrap;color:inherit;text-decoration:none;transition:background .3s,color .3s,border-color .3s}
.hdr.on-light .hdr-client{border-color:rgba(11,11,11,.4)}
.hdr-client svg{width:18px;height:18px;flex:none}
.hdr-client:hover,.hdr-client:focus-visible{background:var(--cream);color:var(--ink);border-color:var(--cream);outline:none}
.hdr.on-light .hdr-client:hover{background:var(--ink);color:var(--cream);border-color:var(--ink)}
.hdr-cta{display:inline-flex;align-items:center;gap:.5rem;height:48px;box-sizing:border-box;padding:0 1.35rem;border-radius:999px;font-weight:700;font-size:clamp(.98rem,1.15vw,1.12rem);letter-spacing:-.02em;white-space:nowrap;text-decoration:none;color:var(--ink);background:#00BBFF;transition:box-shadow .3s,transform .3s var(--ease-out)}
.hdr-cta span{display:inline-block;transition:transform .45s var(--ease-out)}
.hdr-cta:hover,.hdr-cta:focus-visible{box-shadow:0 10px 26px rgba(0,187,255,.4);transform:translateY(-1px);outline:none}
.hdr-cta:hover span{transform:rotate(45deg)}
.hdr-client:active,.hdr-cta:active{transform:scale(.96)}
.hdr-menu-btn{display:none;height:48px;padding:0 1.2rem;border-radius:999px;border:1.5px solid currentColor;background:none;color:inherit;font:600 1rem var(--sans);cursor:pointer}
@media (max-width:1340px){.hdr-nav{display:none}.hdr-menu-btn{display:block}.hdr-bar{grid-template-columns:auto minmax(0,1fr)}}
@media (max-width:640px){.hdr-client span,.hdr-cta{display:none}.hdr-client{padding:0 .9rem}}
@media (prefers-reduced-motion:reduce){.hdr-it i,.hdr-cta,.hdr-cta span,.hdr-logo{transition:none}}
`;
function SiteHeader(){
  const [light,setLight]=React.useState(false);const [active,setAct]=React.useState('');const [sc,setSc]=React.useState(false);const [open,setOpen]=React.useState(false);const ref=React.useRef(null);
  React.useEffect(()=>{
    const lum=c=>{const m=c.match(/[\d.]+/g);if(!m)return null;const [r,g,b,al]=m.map(Number);if(al!==undefined&&al<.5)return null;return (.299*r+.587*g+.114*b)/255;};
    const f=()=>{const h=ref.current;if(!h)return;const els=document.elementsFromPoint(innerWidth/2,50);let L=null;
      for(const el of els){if(h.contains(el))continue;const v=lum(getComputedStyle(el).backgroundColor);if(v!==null){L=v;break;}
        if(el.tagName==='VIDEO'||el.tagName==='IMG'){L=.2;break;}}
      setLight(L===null?true:L>.55);setSc(scrollY>40);
      let A='';['propuesta','servicios','equipo','bitacora','postula'].forEach(id=>{const el=document.getElementById(id);if(!el)return;const rc=el.getBoundingClientRect();if(rc.top<innerHeight*.4&&rc.bottom>innerHeight*.4)A=id;});setAct(A);};
    f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);const t=setTimeout(f,600);
    return()=>{removeEventListener('scroll',f);removeEventListener('resize',f);clearTimeout(t);};},[]);
  return <header ref={ref} className={'hdr'+(light?' on-light':'')+(sc?' is-scrolled':'')}>
    <style>{HDR_CSS}</style>
    <nav className="hdr-bar" aria-label="Principal">
      <a className="hdr-logo-a" href="#top" aria-label="bgroop, inicio"><img className="hdr-logo" src={light?'assets/logo/bgroop-logo.svg':'assets/logo/bgroop-logo-cream.svg'} alt="bgroop"/></a>
      <ul className="hdr-nav">
        {[['propuesta','Ecosistema'],['servicios','Servicios'],['equipo','Equipo'],['bitacora','Bitácora'],['postula','Postula']].map(([id,l])=><li key={id}><a href={'#'+id} className={'hdr-it'+(active===id?' active':'')}><i aria-hidden="true">(</i>{l}<i aria-hidden="true">)</i></a></li>)}
      </ul>
      <div className="hdr-end">
        <button className="hdr-menu-btn" onClick={()=>setOpen(true)} aria-expanded={open}>Menú</button>
        <a className="hdr-client" href="https://app.bgroop.cl/login" target="_blank" rel="noopener" aria-label="Área de clientes (se abre en una pestaña nueva)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"></rect><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"></path></svg><span>Área de clientes</span></a>
        <a className="hdr-cta" href="#contacto">Hablemos <span aria-hidden="true">↗</span></a>
      </div>
    </nav>
    <div className={'hdr-panel'+(open?' open':'')} role="dialog" aria-modal="true" aria-label="Menú" aria-hidden={!open}>
      <div className="hdr-panel-top"><img src="assets/logo/bgroop-logo-cream.svg" alt="bgroop" style={{height:40,display:'block'}}/><button className="hdr-panel-x" onClick={()=>setOpen(false)} tabIndex={open?0:-1}>Cerrar ✕</button></div>
      <ul>{[['propuesta','Ecosistema'],['servicios','Servicios'],['equipo','Equipo'],['bitacora','Bitácora'],['postula','Postula'],['contacto','Hablemos']].map(([id,l])=><li key={id}><a href={'#'+id} onClick={()=>setOpen(false)} tabIndex={open?0:-1}>{l}</a></li>)}</ul>
      <a href="https://app.bgroop.cl/login" target="_blank" rel="noopener" tabIndex={open?0:-1} style={{alignSelf:'flex-start',display:'inline-flex',alignItems:'center',gap:'.5rem',height:48,padding:'0 1.25rem',borderRadius:999,border:'1.5px solid rgba(239,238,233,.55)',color:'var(--cream)',textDecoration:'none',fontWeight:500}}>Área de clientes ↗</a>
    </div>
  </header>;
}
const CUR_CSS=`
html.cur-on,html.cur-on *{cursor:none!important}
html.cur-on input,html.cur-on textarea,html.cur-on select{cursor:text!important}
.cur-dot,.cur-ring{position:fixed;left:0;top:0;pointer-events:none;z-index:9999;border-radius:50%;will-change:transform}
.cur-dot{width:8px;height:8px;margin:-4px 0 0 -4px;background:#00BBFF}
.cur-ring{width:38px;height:38px;margin:-19px 0 0 -19px;border:1.5px solid #00BBFF;transition:width .35s var(--ease-out),height .35s var(--ease-out),margin .35s var(--ease-out),background .35s,border-color .35s,opacity .3s}
.cur-ring.is-link{width:54px;height:54px;margin:-27px 0 0 -27px;background:transparent;border-color:rgba(0,187,255,.55)}
.hdr .cur-ring,.cur-ring.in-hdr{opacity:0}
.cur-ring.is-down{width:26px;height:26px;margin:-13px 0 0 -13px;background:rgba(0,187,255,.35)}
.cur-off .cur-dot,.cur-off .cur-ring{opacity:0}
`;
function BrandCursor(){
  const d=React.useRef(null),r=React.useRef(null);
  React.useEffect(()=>{
    if(!matchMedia('(pointer:fine)').matches)return;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.add('cur-on');
    let x=-100,y=-100,rx=-100,ry=-100,raf;
    const mv=e=>{x=e.clientX;y=e.clientY;d.current.style.transform='translate('+x+'px,'+y+'px)';
      const l=e.target.closest&&e.target.closest('a,button,[role=button],[tabindex],.ep-p,.eq-card,.svc');r.current.classList.toggle('is-link',!!l);r.current.classList.toggle('in-hdr',!!(e.target.closest&&e.target.closest('.hdr,.hdr-logo-wrap')));
      document.documentElement.classList.remove('cur-off');};
    const dn=()=>r.current.classList.add('is-down'),up=()=>r.current.classList.remove('is-down');
    const lv=()=>document.documentElement.classList.add('cur-off');
    const tick=()=>{const k=reduce?1:.18;rx+=(x-rx)*k;ry+=(y-ry)*k;r.current.style.transform='translate('+rx+'px,'+ry+'px)';raf=requestAnimationFrame(tick);};
    addEventListener('pointermove',mv,{passive:true});addEventListener('pointerdown',dn);addEventListener('pointerup',up);document.addEventListener('pointerleave',lv);
    raf=requestAnimationFrame(tick);
    return()=>{cancelAnimationFrame(raf);document.documentElement.classList.remove('cur-on');removeEventListener('pointermove',mv);removeEventListener('pointerdown',dn);removeEventListener('pointerup',up);document.removeEventListener('pointerleave',lv);};
  },[]);
  return <><style>{CUR_CSS}</style><span className="cur-dot" ref={d} aria-hidden="true"></span><span className="cur-ring" ref={r} aria-hidden="true"></span></>;
}
const BAR_WORDS=[['Marketing en salud','Bfloow'],['Estrategia de marca','bbrand'],['Campañas creativas','Bigtoria'],['Growth marketing','Órbita Growth'],['Desarrollo digital','aeroolab'],['Comunicación médica','Bfloow'],['Consultoría de marca','bbrand'],['Contenido multicategoría','Bigtoria'],['Performance y datos','Órbita Growth'],['Tecnología','aeroolab']];
const agColor=n=>((ECO_AGENCIES||[]).find(a=>a.name===n)||{}).color;
function HeroBar({onPick}){
  const win=React.useRef(null),track=React.useRef(null);
  React.useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const w=win.current,t=track.current;let anim=null,rate=1,hoverF=1,boost=0,iv=null,sy=scrollY;
    const start=()=>{const half=t.scrollWidth/2;if(!half)return;const p=anim?anim.currentTime:0;anim&&anim.cancel();
      anim=t.animate([{transform:'translate3d(0,0,0)'},{transform:'translate3d(-'+half+'px,0,0)'}],{duration:half/40*1000,iterations:Infinity});
      if(p)anim.currentTime=p;anim.playbackRate=rate;};
    start();document.fonts&&document.fonts.ready.then(start);
    const apply=()=>{rate=hoverF*(1+boost);anim&&anim.updatePlaybackRate?anim.updatePlaybackRate(rate):anim&&(anim.playbackRate=rate);};
    const settle=()=>{clearInterval(iv);iv=setInterval(()=>{boost*=.8;if(boost<.02){boost=0;clearInterval(iv);}apply();},60);};
    const sc=()=>{const dy=Math.abs(scrollY-sy);sy=scrollY;boost=Math.min(6,Math.max(boost,dy/30));apply();settle();};
    const en=()=>{hoverF=.55;apply();},lv=()=>{hoverF=1;apply();};
    w.addEventListener('pointerenter',en);w.addEventListener('pointerleave',lv);addEventListener('scroll',sc,{passive:true});addEventListener('resize',start);
    return()=>{anim&&anim.cancel();clearInterval(iv);w.removeEventListener('pointerenter',en);w.removeEventListener('pointerleave',lv);removeEventListener('scroll',sc);removeEventListener('resize',start);};
  },[]);

  const group=k=><div className="hb-g" key={k}>{BAR_WORDS.map(([wd,ag])=><React.Fragment key={wd}><span className="hb-w" style={{'--c':agColor(ag),cursor:'default'}}><span className="hb-s">{wd}</span><span className="hb-i">{wd.toLowerCase()}</span></span><span className="hb-sep">( )</span></React.Fragment>)}</div>;
  const next=e=>{e.preventDefault();const el=document.getElementById('grupo');el&&scrollTo({top:el.getBoundingClientRect().top+scrollY,behavior:'smooth'});};
  return <div className="hero-bar">
    <div className="hb-win" ref={win}><div className="hb-track" ref={track}>{group(0)}{group(1)}</div></div>
  </div>;
}

const STORY=['Somos','un grupo','apasionado','por impulsar','marcas','saludables'];
const STORY_CSS=`.hs{position:relative;padding:0 var(--pad) clamp(.6rem,1.6vh,1.2rem);height:calc(clamp(2rem,4.2vw,4rem) * 1.15 + clamp(.6rem,1.6vh,1.2rem));pointer-events:none}
.hs-w{display:inline-block;font-family:var(--serif);font-style:italic;font-weight:400;font-size:clamp(2rem,4.2vw,4rem);line-height:1.1;letter-spacing:-.01em;color:var(--cream);animation:hs-in .9s var(--ease-out) both}
.hs-w.hs-full{animation:none}
@keyframes hs-in{0%{opacity:0;filter:blur(10px);transform:translateY(.25em)}100%{opacity:1;filter:none;transform:none}}
@media (prefers-reduced-motion: reduce){.hs-w{animation:none}}`;
function HeroStory(){
  const reduce=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [k,setK]=React.useState(0);
  React.useEffect(()=>{if(reduce)return;const n=STORY.length*2;let t;
    const step=i=>{setK(i);t=setTimeout(()=>step((i+1)%(n+1)),i===n?3200:1150);};
    step(0);return()=>clearTimeout(t);},[]);
  const full=reduce||k===STORY.length*2;
  return <div className="hs" aria-label={STORY.join(' ')}><style>{STORY_CSS}</style>
    {full?<span className="hs-w hs-full" key="full" aria-hidden="true">{STORY.join(' ')}.</span>
      :<span className="hs-w" key={k} aria-hidden="true">{STORY[k%STORY.length]}</span>}
  </div>;
}
function Hero(){
  const [inside,setInside]=React.useState(false);const [open,setOpen]=React.useState(false);
  const [sheet,setSheet]=React.useState(null);const [via,setVia]=React.useState(null);
  const nav=React.useCallback(d=>{const L=ECO_AGENCIES;setVia(null);setSheet(cur=>{const i=L.findIndex(a=>a.name===cur);return L[(i+d+L.length)%L.length].name;});},[]);
  const close=React.useCallback(()=>setSheet(null),[]);
  const focus=inside||open;
  return <section onMouseEnter={()=>setInside(true)} onMouseLeave={()=>setInside(false)} style={{position:'relative',minHeight:'72vh',background:'var(--ink)',color:'var(--cream)',overflow:'hidden',isolation:'isolate',borderRadius:'0 0 var(--r) var(--r)',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
    <HeroMix style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:'50% 30%',zIndex:-3,filter:focus?'blur(0) grayscale(1) brightness(.62) contrast(1.12)':'blur(16px) grayscale(1) brightness(.42) contrast(1.1)',transform:focus?'scale(1)':'scale(1.08)',transition:'filter 1.2s var(--ease-out),transform 1.8s var(--ease-out)'}}></HeroMix>
    <div style={{position:'absolute',inset:0,zIndex:-2,pointerEvents:'none',background:'radial-gradient(ellipse 70% 45% at 50% 62%, rgba(11,11,11,.62), rgba(11,11,11,0) 75%)'}}></div>
    <div style={{position:'absolute',inset:0,zIndex:-1,background:'linear-gradient(180deg, rgba(11,11,11,.55) 0%, rgba(11,11,11,0) 35%, rgba(11,11,11,0) 60%, rgba(11,11,11,.6) 100%)'}}></div>
    <div style={{flex:1,display:'flex',alignItems:'center',padding:'calc(96px + clamp(1rem,4vh,3rem)) var(--pad) clamp(2rem,6vh,4rem)'}}>
      <h1 style={{margin:0,width:'100%'}}><span style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0 0 0 0)',whiteSpace:'nowrap',border:0}}>bgroop, grupo de marketing para marcas saludables: </span><LogoCover phrase="ecosistema de marketing" onOpenChange={setOpen} style={{'--bmark':'#00BBFF'}}/></h1>
    </div>
    <HeroBar onPick={(ag,w)=>{setVia(w);setSheet(ag);}}/>
    <AgencySheet agency={sheet} via={via} onClose={close} onNav={nav}/>
  </section>;
}
function Grupo(){
  return <section id="grupo" style={{padding:'var(--sec-y) var(--pad) clamp(2rem,4vw,3.5rem)',position:'relative',overflow:'hidden',isolation:'isolate'}}>
    <ChipTrail/>
    <div style={{position:'relative',zIndex:1}}><Headline size="mega" lines={[{text:<>Somos un gr<SerifLetter>u</SerifLetter>po</>},{text:<>apas<SerifLetter>i</SerifLetter>onado</>,indent:1},{text:'por impulsar',indent:3,outline:true},{text:'marcas',indent:2},{text:<>salud<SerifLetter>a</SerifLetter>bles</>,right:true}]}/>
</div>
</section>;
}
function Ecosistema(){
  return <section id="ecosistema" style={{padding:'clamp(2.5rem,5vw,4.5rem) var(--pad) var(--sec-y)',color:'var(--ink)'}}>
    <EcoSentence/>
  </section>;
}
function Servicios(){
  return <section id="servicios" style={{padding:'var(--sec-y) var(--pad) clamp(1rem,2vw,2rem)'}}>
    <FocusStage src="assets/photos/foco-video.mp4" tint="var(--blue)" touchHint="En medio del ruido, damos foco y diferenciación" style={{marginBottom:'clamp(1.5rem,3vw,2.5rem)'}}>
      <Headline size="stage" tone="dark" style={{width:'100%'}} lines={[{text:'En medio del'},{text:<>ru<SerifLetter>i</SerifLetter>do, damos</>,indent:1},{text:'foco y',right:true,color:'var(--yellow)'},{text:'diferenciación.',right:true,color:'var(--yellow)'}]}/>
    </FocusStage>
    <div className="svc-hint"><span className="desk">Pasa el cursor por un servicio</span><span className="touch">Toca un servicio</span></div>
    <div className="svc-list" role="list" aria-label="Servicios">
      {SVCS.map((name,i)=>{const g=<div className="svc-g">{[0,1,2].map(k=><React.Fragment key={k}><span className="t">{name}</span><span className="st"><span>(</span><span>)</span></span></React.Fragment>)}</div>;
        const rate=(e,r)=>e.currentTarget.querySelectorAll('.svc-track').forEach(t=>t.getAnimations().forEach(a=>a.playbackRate=r));
        return <div key={name} className={'svc'+(i%2?' ol':'')} role="listitem" tabIndex="0" aria-label={name} style={{'--c':SVC_C[i%SVC_C.length]}}
          onMouseEnter={e=>rate(e,.35)} onMouseLeave={e=>rate(e,1)} onFocus={e=>rate(e,.35)} onBlur={e=>rate(e,1)}>
          <div className="svc-track" aria-hidden="true" style={{animationDuration:(34+name.length*1.2)+'s',animationDirection:i%2?'normal':'reverse'}}>{g}{g}</div>
        </div>;})}
    </div>
  </section>;
}
const SVCS=['Growth Marketing','Storytelling y estrategia de contenido','Estrategia de diferenciación','Identidad estratégica','SEO y marketing directo'];
const SVC_C=['#6BE3C9','#A66FE0','#E84393','#FF7A3D','#4D86FF'];
const WHY=[['Crecimiento basado en datos','Metodología de Growth Marketing para resultados escalables y probados.'],['Solución 360°','Desde la identidad de marca hasta la ejecución digital.'],['Liderazgo en búsquedas','Estrategias de SEO que garantizan visibilidad y tráfico orgánico de calidad.'],['Marketing de precisión','MKT Directo para comunicaciones altamente segmentadas y efectivas.'],['Contenido estratégico','Material que atrae, educa y convierte a la audiencia.'],['Marca inolvidable','Branding fuerte que genera reconocimiento y lealtad.'],['Presencia digital actualizada','Dominamos las tendencias de MKT Digital más efectivas.'],['Inversión inteligente','Cada decisión y acción respaldada por métricas rigurosas.'],['Optimización continua','Compromiso con la prueba y mejora constante del rendimiento.'],['Impacto unificado','Todos los servicios en sinergia para maximizar el retorno de la inversión.']];
function PorQue(){
  return <section id="por-que" style={{background:'var(--ink)',color:'var(--cream)',borderRadius:'var(--r)',margin:'0 calc(var(--pad) * .5)'}}>
    {/[?&]why=logo/.test(location.search)?<WhyLogo/>:/[?&]why=deck/.test(location.search)?<WhyDeck/>:/[?&]why=mixer/.test(location.search)?<WhyMixer/>:/[?&]why=cards/.test(location.search)?<WhyPosters/>:<WhyParens/>}
  </section>;
}
const TEAM=[
 {name:'Francisco Negrete Kenchington',first:'Francisco',last:'Negrete Kenchington',role:'CEO & Founder bgroop',color:'var(--violet)',initials:'FN',photo:'assets/photos/equipo-francisco-violeta.webp',pos:'50% 0%',zoom:1.09,eye:'34%',tags:['Liderazgo','Master en Marketing','Estrategia de marca'],bio:'Ingeniero y master en Marketing con más de 20 años liderando estrategias de marca y marketing en empresas como Clínica Las Condes, Grupo Bupa, Falp, Grupo Saesa, entre otros.'},
 {name:'Natalia Arriagada Sade',first:'Natalia',last:'Arriagada Sade',role:'Directora General Bfloow',color:'var(--mint)',initials:'NA',photo:'assets/photos/equipo-natalia-menta.webp',pos:'50% 40%',tags:['Periodismo','Salud','Marketing Digital','Ecommerce'],bio:'Periodista con 19 años de experiencia en salud, con estudios en Marketing Digital y Ecommerce.'},
 {name:'Gustavo Rojas Pavez',first:'Gustavo',last:'Rojas Pavez',role:'Director General aeroolab',color:'var(--blue)',initials:'GR',photo:'assets/photos/equipo-gustavo-azul.webp',pos:'50% 0%',zoom:1.34,eye:'100%',tags:['Ingeniería Comercial','Máster en CEM','Estrategia digital','OBS Business School'],bio:'Ingeniero Comercial, Máster en CEM, con extensa trayectoria en estrategia digital, innovación y transformación. Académico internacional y director de Máster en OBS Business School (España).'},
 {name:'Sergio Chauriye Cassis',first:'Sergio',last:'Chauriye Cassis',role:'Director General Bigtoria',color:'var(--pink)',initials:'SC',photo:'assets/photos/equipo-sergio-rosa.webp',pos:'50% 0%',zoom:1.22,eye:'34%',tags:['Publicidad','Cannes','FIAP','Effie'],bio:'Publicista con sólida trayectoria en agencias nacionales e internacionales, reconocida en Cannes, FIAP, Nueva York y Effie.'},
 {name:'Víctor Sanhueza Hernández',first:'Víctor',last:'Sanhueza Hernández',role:'Director General Órbita Growth',color:'var(--orbita)',initials:'VS',photo:'assets/photos/equipo-victor-orbita.webp',pos:'50% 0%',zoom:1.26,eye:'32%',tags:['Publicidad','Growth Marketing','Marketing Digital','Multicategoría'],bio:'Publicista especialista en Growth Marketing y Marketing Digital. Amplia experiencia liderando estrategias para marcas líderes de múltiples rubros.'}];
function Equipo(){
  const [sel,setSel]=React.useState(-1);const gref=React.useRef(null);const [inV,setInV]=React.useState(false);
  const wref=React.useRef(null);const [pin,setPin]=React.useState(false);const [auto,setAuto]=React.useState(-1);
  React.useEffect(()=>{const mq=matchMedia('(min-width:1201px) and (min-height:760px) and (prefers-reduced-motion:no-preference)');const f=()=>setPin(mq.matches);f();mq.addEventListener('change',f);return()=>mq.removeEventListener('change',f);},[]);
  React.useEffect(()=>{if(!pin){setAuto(-1);return;}const N=TEAM.length;let last=-2;
    const on=()=>{const el=wref.current;if(!el)return;const r=el.getBoundingClientRect(),tot=r.height-innerHeight;const p=-r.top/tot;const i=p<-.02?-1:p>=1?N-1:Math.max(0,Math.min(N-1,Math.floor(p*N)));if(i!==last){last=i;setAuto(i);setSel(-1);}};
    on();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);return()=>{removeEventListener('scroll',on);removeEventListener('resize',on);};},[pin]);
  React.useEffect(()=>{if(!pin)return;const w=wref.current,p=w&&w.firstChild;if(!p)return;const ro=new ResizeObserver(()=>w.style.setProperty('--ph',p.offsetHeight+'px'));ro.observe(p);return()=>ro.disconnect();},[pin]);
  const act=sel>=0?sel:auto;
  React.useEffect(()=>{const el=gref.current;if(!el)return;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setInV(true);io.disconnect();}},{threshold:.25});io.observe(el);return()=>io.disconnect();},[]);
  return <section id="equipo" style={{padding:'var(--sec-y) var(--pad)'}}><div ref={wref} className={pin?'eq-wrap pin':'eq-wrap'} style={pin?{height:'calc(var(--ph,100vh) + '+TEAM.length*22+'vh)'}:undefined}><div className="eq-pin">
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',textAlign:'center',gap:'1rem',marginBottom:'clamp(2rem,4vw,3.5rem)'}}>
      <h2 style={{margin:0,fontWeight:600,letterSpacing:'-.055em',lineHeight:.9,fontSize:'clamp(2.8rem,7.5vw,8rem)'}}>Equipo <em style={{fontFamily:'var(--serif)',fontWeight:400,letterSpacing:'-.02em'}}>directivo</em></h2>
      <p style={{margin:0,fontSize:'var(--fs-lead)',color:'var(--muted-dark)'}}>Cinco directores al frente del grupo</p>
    </div>
    <div ref={gref} className={'eq-grid js'+(inV?' in':'')}>
      {TEAM.map((p,k)=><article key={p.name} className={'eq-card'+(act===k?' sel':'')} style={{'--c':p.color,'--i':k,'--r':[-14,9,-6,12,-10][k%5],'--x':[-60,30,0,-30,60][k%5],'--y':[120,200,90,180,140][k%5]}} tabIndex="0" aria-expanded={sel===k} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));e.currentTarget.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3));}} onPointerLeave={e=>{e.currentTarget.style.setProperty('--mx',0);e.currentTarget.style.setProperty('--my',0);}} onClick={()=>setSel(sel===k?-1:k)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSel(sel===k?-1:k);}}}>
        <div className={'eq-ph'+(p.photo?' has-ph':'')}>{p.photo?<><img loading="lazy" decoding="async" src={p.photo} alt={p.name} style={p.pos?{objectPosition:p.pos,transform:p.zoom?'scale('+p.zoom+')':undefined,transformOrigin:'50% '+(p.eye||'50%')}:undefined}/><b className="eq-par" aria-hidden="true"><span>(</span><span>)</span></b><div className="eq-tags" aria-hidden="true">{(p.tags||[]).map((t,j)=><em key={t} style={{'--j':j}}>{t}</em>)}</div></>:<><span>{p.initials}</span><i></i><small>retrato · {p.first}</small></>}</div>
        <div className="eq-tx">
          <div className="eq-meta"><span>{p.role}</span></div>
          <h3>{p.first}<br/><em>{p.last}</em></h3>
          <div className="eq-bio"><p>{p.bio}</p></div>
          <span className="eq-more">{sel===k?'Cerrar −':'Ver perfil +'}</span>
        </div>
      </article>)}
    </div></div></div><EqMix/></section>;
}
const BITA=[
 {img:'post-america-digital-hq.webp',pos:'50% 40%',url:'https://www.linkedin.com/posts/bgroop_bgroop-bfloow-bigtoria-activity-7503838808027717632-Yf1P',cat:'Encuentro',c:'var(--yellow)',title:'bgroop en América Digital 2026',body:'Francisco Negrete, Natalia Arriagada y Sergio Chauriye representaron al grupo en el 11° Congreso Latinoamericano de IA, Tecnología y Negocios.',quote:'Conexiones que nos inspiran a seguir aprendiendo y evolucionando.',cite:'bgroop'},
 {img:'post-blearning.jpg',url:'https://www.linkedin.com/posts/bgroop_branding-agencia-consultora-activity-7508267541379788801-jBBC',cat:'Capacitación',c:'var(--mint)',title:'Terminamos el primer curso de la Academia Blearning',body:'Una iniciativa del grupo para que la experiencia de cada líder se transforme en cursos para todos sus integrantes.',quote:'“Cuando uno enseña, también aprende.”',cite:'Francisco Negrete Kenchington, CEO del grupo'},
 {img:'post-encuentro.jpg',url:'https://www.linkedin.com/posts/bgroop_bgroop-cultura-equipo-activity-7511443072694530048-prWm',cat:'Cultura',c:'var(--pink)',title:'A veces, para avanzar, hay que detenerse',body:'Cada cuatro meses el grupo se reúne para revisar dónde está, ajustar la estrategia y conversar sobre lo que viene. Y también para algo que en el día a día se olvida: estar juntos.',quote:'Una buena estrategia marca el camino. Son las personas las que lo recorren.',cite:'bgroop'},
 {img:'post-bfloow-seo.webp',pos:'50% 40%',url:'https://lnkd.in/p/d7PEWcuy',cat:'Capacitación',c:'var(--mint)',title:'¡Esta vez nos tocó a nosotros! SEO, AEO y GEO en Bfloow',body:'De la mano de su directora general, Natalia Arriagada Sade, el equipo de Bfloow vivió la tercera jornada de aprendizaje del grupo: tres disciplinas para comprender cómo está cambiando el posicionamiento digital de las marcas.',quote:'Ya no basta con aparecer en los buscadores.',cite:'Bfloow'},
 {img:'post-amdday-2026.webp',pos:'50% 30%',zoom:1.18,url:'https://www.linkedin.com/posts/bgroop_amdday2026-bgroop-bfloow-activity-7470220647777107970-aPlx',cat:'Encuentro',c:'var(--violet)',title:'¡Estuvimos en el #AMDDay2026!',body:'Por segundo año consecutivo, participamos de este congreso de la AMDD, enfocado en IA, Marketing Digital y Protección de Datos.',quote:'Seguimos aprendiendo, conectando y evolucionando para transformar nuestro conocimiento en mejores resultados.',cite:'bgroop'}];
function BtCard({p,feat}){
  return <a href={p.url||'#'} target={p.url?'_blank':undefined} rel={p.url?'noopener':undefined} className={'bt-card'+(feat?' bt-feat':'')} style={{'--c':p.c}}>
    <div className="bt-ph"><img loading="lazy" decoding="async" src={'assets/photos/'+p.img} alt="" style={p.pos||p.zoom?{objectPosition:p.pos,'--z':p.zoom,transformOrigin:p.pos}:undefined}/><i></i></div>
    <div className="bt-tx">
      <div className="bt-meta"><em>{p.cat}</em><span>Ver en LinkedIn ↗</span></div>
      <h3>{p.title}</h3>
      <p>{p.body}</p>
      {p.quote?<blockquote>{p.quote.replace(/^“|”$/g,'')}<cite>{p.cite}</cite></blockquote>:null}
    </div>
  </a>;
}
function Bitacora(){
  const ref=React.useRef(null);const [ed,setEd]=React.useState([true,false]);
  const upd=()=>{const el=ref.current;if(el)setEd([el.scrollLeft<4,el.scrollLeft+el.clientWidth>=el.scrollWidth-4]);};
  React.useEffect(()=>{upd();window.addEventListener('resize',upd);return()=>window.removeEventListener('resize',upd);},[]);
  const go=d=>{const el=ref.current;const c=el.firstChild;el.scrollBy({left:d*(c.offsetWidth+parseFloat(getComputedStyle(el).columnGap||0)),behavior:'smooth'});};
  const rest=[BITA[2],BITA[1],...BITA.slice(3)];
  return <section id="bitacora" style={{padding:'var(--sec-y) var(--pad)'}}>
    <div className="bt-head">
      <h2>Bitácora del <em>grupo</em></h2>
      <a href="#" className="bt-follow">Seguir a bgroop en LinkedIn ↗</a>
    </div>
    <BtCard p={BITA[0]} feat/>
    <div className="bt-rail-head"><span>Más del grupo</span><div className="bt-arrows"><button type="button" aria-label="Anterior" disabled={ed[0]} onClick={()=>go(-1)}>←</button><button type="button" aria-label="Siguiente" disabled={ed[1]} onClick={()=>go(1)}>→</button></div></div>
    <div className="bt-rail" ref={ref} onScroll={upd}>
      {rest.map(p=><BtCard key={p.title} p={p}/>)}
    </div></section>;
}
const POSTS=[
 {before:'en medio del ruido, damos',accent:'foco',image:'hero-people',meta:['idea 1 de 5','bgroop']},
 {before:'cuando uno enseña, también',accent:'aprende',image:'post-blearning',meta:['idea 2 de 5','academia blearning']},
 {before:'impulsamos marcas',accent:'saludables',image:'post-encuentro',meta:['idea 3 de 5','bgroop']},
 {before:'son las',accent:'personas',after:'las que recorren el camino',image:'post-america-digital',meta:['idea 4 de 5','cultura']},
 {before:'estrategia, creatividad y',accent:'analítica',image:'hero-people',meta:['idea 5 de 5','ecosistema']}];
function Publicaciones(){
  const ref=React.useRef(null);
  const go=d=>ref.current.scrollBy({left:d*ref.current.clientWidth*.6,behavior:'smooth'});
  return <section id="publicaciones" style={{padding:'var(--sec-y) 0',background:'var(--ink)',color:'var(--cream)',borderRadius:'var(--r)',margin:'0 calc(var(--pad) * .5)',overflow:'hidden'}}>
    <div style={{padding:'0 var(--pad)'}}><SectionTag>publicaciones</SectionTag>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',gap:'2rem',flexWrap:'wrap',marginBottom:'clamp(2.5rem,5vw,4rem)'}}>
      <Headline tone="dark" lines={[{text:<>Ide<SerifLetter color="var(--cream)">a</SerifLetter>s</>},{text:'en serie',indent:1,outline:true}]}/>
      <div style={{display:'flex',gap:'.5rem'}}><Button variant="mono" tone="dark" onClick={()=>go(-1)}>← Anterior</Button><Button variant="mono" tone="dark" onClick={()=>go(1)}>Siguiente →</Button></div>
    </div></div>
    <div ref={ref} style={{display:'flex',gap:'clamp(1rem,2vw,1.6rem)',overflowX:'auto',scrollSnapType:'x mandatory',padding:'0 var(--pad) 1rem',scrollbarWidth:'none'}}>
      {POSTS.map((p,i)=><div key={i} style={{flex:'none',width:'clamp(260px,30vw,420px)',scrollSnapAlign:'start'}}><SocialPost {...p} image={'assets/photos/'+p.image+'.jpg'}/></div>)}
    </div>
    <p style={{margin:'1.2rem var(--pad) 0',fontFamily:'var(--mono)',fontSize:'.72rem',color:'var(--muted-light)'}}>Pasa el cursor por una publicación para enfocarla</p>
  </section>;
}
const SECS=[['propuesta','Ecosistema'],['grupo','Grupo'],['servicios','Servicios'],['por-que','Por qué'],['equipo','Equipo'],['bitacora','Bitácora'],['contacto','Contacto']];
function PageChrome(){
  const [p,setP]=React.useState(0);const [act,setAct]=React.useState('');
  React.useEffect(()=>{const f=()=>{const h=document.documentElement;setP(h.scrollTop/(h.scrollHeight-h.clientHeight||1));let a='';SECS.forEach(([id])=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.5)a=id});setAct(a)};addEventListener('scroll',f,{passive:true});f();return()=>removeEventListener('scroll',f)},[]);
  const [inWhy,setInWhy]=React.useState(false);
  React.useEffect(()=>{const f=()=>{const el=document.getElementById('por-que');if(!el)return;const r=el.getBoundingClientRect();setInWhy(r.top<innerHeight*.6&&r.bottom>innerHeight*.4);};addEventListener('scroll',f,{passive:true});f();return()=>removeEventListener('scroll',f);},[]);
  const show=p>0.04&&!inWhy;
  return <>
    <div style={{position:'fixed',top:0,left:0,right:0,height:3,zIndex:70,pointerEvents:'none'}}><span style={{display:'block',height:'100%',background:'var(--yellow)',transformOrigin:'0 50%',transform:'scaleX('+p+')'}}></span></div>
    <nav style={{position:'fixed',right:'calc(var(--pad) * .55)',top:'50%',transform:'translateY(-50%)',zIndex:45,display:'flex',flexDirection:'column',alignItems:'flex-end',gap:'.85rem',color:'#fff',mixBlendMode:'difference',opacity:show?1:0,pointerEvents:show?'auto':'none',transition:'opacity .5s var(--ease)'}}>
      {SECS.map(([id,l])=><a key={id} href={'#'+id} style={{display:'flex',alignItems:'center',gap:'.65rem',textDecoration:'none',fontFamily:'var(--mono)',fontSize:'.7rem',color:'inherit'}}><span style={{opacity:act===id?1:0,transition:'opacity .35s'}}>{l}</span><span style={{display:'block',width:act===id?26:7,height:7,borderRadius:999,background:'currentColor',opacity:act===id?1:.45,transition:'width .45s var(--ease-out)'}}></span></a>)}
    </nav>
    <a href="#top" aria-label="Volver arriba" style={{position:'fixed',right:'var(--pad)',bottom:'var(--pad)',zIndex:46,width:54,height:54,borderRadius:'50%',display:'grid',placeItems:'center',background:'var(--yellow)',color:'var(--ink)',textDecoration:'none',fontSize:'1.35rem',fontWeight:600,boxShadow:'var(--shadow-float)',opacity:show?1:0,transform:show?'none':'translateY(14px) scale(.9)',pointerEvents:show?'auto':'none',transition:'opacity .4s var(--ease),transform .5s var(--ease-out)'}}>↑</a>
  </>;
}
const TJ_MAIL='talento@bgroop.cl';
function Trabaja(){
  const [open,setOpen]=React.useState(false);
  React.useEffect(()=>{const f=()=>setOpen(location.hash==='#postula');f();addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f);},[]);
  React.useEffect(()=>{if(!open)return;const k=e=>{if(e.key==='Escape')close();};addEventListener('keydown',k);document.body.style.overflow='hidden';return()=>{removeEventListener('keydown',k);document.body.style.overflow='';};},[open]);
  const close=()=>{history.replaceState(null,'',location.pathname+location.search);setOpen(false);};
  const [f,setF]=React.useState({name:'',area:'',why:''});
  const [copied,setCopied]=React.useState(false);
  const set=k=>e=>setF(x=>({...x,[k]:e.target.value}));
  const body='Hola bgroop, soy '+(f.name||'___')+' y me gustaría sumarme al grupo en '+(f.area||'___')+'. Lo que más me mueve es '+(f.why||'___')+'.\n\nAdjunto mi CV.';
  const mail='mailto:'+TJ_MAIL+'?subject='+encodeURIComponent('Quiero sumarme a bgroop — '+(f.name||''))+'&body='+encodeURIComponent(body);
  const copy=()=>{navigator.clipboard&&navigator.clipboard.writeText(TJ_MAIL);setCopied(true);setTimeout(()=>setCopied(false),1800);};
  return <div className={'tj'+(open?' open':'')} role="dialog" aria-modal="true" aria-label="Trabaja con nosotros" aria-hidden={!open} onClick={e=>{if(e.target===e.currentTarget)close();}}>
    <div className="tj-panel">
      <button type="button" className="tj-x" onClick={close} aria-label="Cerrar">×</button>
      <h2>Trabaja con <em>nosotros</em></h2>
      <p>Detrás de cada agencia hay profesionales con distintas trayectorias y perspectivas. Si quieres sumarte al grupo, cuéntanos quién eres.</p>
      <div className="tj-lib">Hola bgroop, soy <input value={f.name} onChange={set('name')} placeholder="tu nombre" size="10" aria-label="Tu nombre"/> y me gustaría sumarme en <span style={{whiteSpace:'nowrap'}}><select value={f.area} onChange={set('area')} aria-label="Área"><option value="">elige un área</option>{['estrategia','creatividad','contenido','diseño','datos y analítica','growth','SEO','cuentas'].map(o=><option key={o}>{o}</option>)}</select>.</span> Lo que más me mueve es <input value={f.why} onChange={set('why')} placeholder="crear, aprender, medir…" size="16" aria-label="Lo que te mueve"/>.</div>
      <div className="tj-act">
        <a className="tj-go" href={mail}>Enviar por correo <span>↗</span></a>
        <button type="button" className="tj-copy" onClick={copy}>{copied?'¡Copiado!':TJ_MAIL}</button>
      </div>
      <small className="tj-note">Se abre tu correo con el mensaje listo. Solo adjunta tu CV.</small>
    </div>
  </div>;
}
function SiteFooter(){
  const col=(h,items)=><div><h4 style={{margin:'0 0 .9rem',fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:400,fontSize:'1.3rem'}}>{h}</h4><ul style={{listStyle:'none',margin:0,padding:0}}>{items.map(i=><li key={i} style={{margin:'.3rem 0',color:'var(--muted-light)'}}>{i}</li>)}</ul></div>;
  return <footer id="contacto" style={{background:'var(--ink)',color:'var(--cream)',borderRadius:'var(--r) var(--r) 0 0',margin:'0 calc(var(--pad) * .5)',padding:'clamp(.8rem,2vw,1.4rem) clamp(.8rem,2vw,1.4rem) 1.5rem'}}>
    <ContactCTA/>
    <div style={{padding:'0 calc(var(--pad) - clamp(.8rem,2vw,1.4rem))'}}><div style={{display:'grid',gridTemplateColumns:'minmax(0,1.4fr) repeat(3,minmax(0,1fr))',gap:'2rem',marginTop:'clamp(3rem,6vw,5rem)',paddingTop:'1.5rem',borderTop:'1px solid var(--line-light)'}}>
      <div><img src={LOGO} style={{height:'clamp(34px,4vw,52px)',marginBottom:'1.4rem',display:'block'}} alt="bgroop"/></div>
      {col('Ecosistema',['Bfloow ↗','bbrand ↗','Bigtoria ↗','Órbita Growth ↗','aeroolab · próximamente'])}
      {col('Contacto',['[Correo por confirmar]','[Teléfono por confirmar]','[Dirección por confirmar]'])}
      {col('Redes',['LinkedIn ↗'])}
    </div>
    <div style={{display:'flex',justifyContent:'space-between',marginTop:'2.2rem',fontFamily:'var(--mono)',fontSize:'.72rem',color:'var(--muted-light)'}}><span>© bgroop · Santiago, Chile</span><a href="#top" style={{color:'inherit',textDecoration:'none'}}>Volver arriba ↑</a></div></div>
  </footer>;
}

export { HeroBar, HeroStory, BrandCursor, Publicaciones, PageChrome, SiteHeader, Hero, Grupo, Ecosistema, Servicios, PorQue, Equipo, Bitacora, Trabaja, SiteFooter };
