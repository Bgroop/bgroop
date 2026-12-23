import React from 'react';
const ECO_AGENCIES=[
  {name:'Bfloow',color:'#6BE3C9',url:'https://bfloow.com/',label:'bfloow.com',desc:'Agencia de marketing experta en salud. Integra analítica, estrategia y creatividad con foco en los resultados.'},
  {name:'bbrand',color:'#A66FE0',url:'https://bbrand.cl/',label:'bbrand.cl',desc:'Consultora de estrategia de marca. Proyectos que conectan, programas que educan y marcas con carácter y propósito.'},
  {name:'Bigtoria',color:'#E84393',url:'https://bigtoria.cl/',label:'bigtoria.cl',desc:'Agencia de marketing multicategoría. Construye casos de éxito a través de la creatividad y la estrategia.'},
  {name:'Órbita Growth',color:'#5CE1E6',url:'https://orbitagrowth.cl/',label:'orbitagrowth.cl',desc:'Agencia de growth marketing. Impulsa el crecimiento de negocios con estrategia, datos, experimentación y tecnología.'},
  {name:'aeroolab',color:'#4D86FF',url:'https://aeroolab.cl/',label:'aeroolab.cl',desc:'Consultora de experiencia y tecnología. Une experiencia, tecnología e inteligencia artificial con foco en las personas.'}
];
const NEEDS=[
  {need:'contenido',agency:'Bigtoria'},
  {need:'growth',agency:'Órbita Growth'},
  {need:'marketing de salud',agency:'Bfloow',provisional:true},
  {need:'estrategia de marca',agency:'bbrand',provisional:true}
];
const ECO_LAYOUTS={
  wide:{W:1600,H:900,fs:104,R:150,names:[[80,190,'start',1],[1520,190,'end',1],[80,800,'start',0],[1520,800,'end',0],[1520,500,'end',1]]},
  narrow:{W:900,H:1400,fs:92,R:130,names:[[50,180,'start',1],[850,360,'end',1],[50,1110,'start',0],[850,1300,'end',0],[850,520,'end',1]]}
};
const eClamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ED=Math.PI/180;
const eWrap=a=>((a+540)%360)-180;
const eVowel=n=>{let m=Math.floor(n.length/2);while(m<n.length&&!/[aeiouáéíóú]/i.test(n[m]))m++;return m>=n.length?Math.floor(n.length/2):m;};
const needsOf=name=>NEEDS.filter(n=>n.agency===name).map(n=>n.need);

function EcoBow({onHit}){
  const svgRef=React.useRef(null),txt=React.useRef([]);
  const [narrow,setNarrow]=React.useState(()=>innerWidth<760);
  const L=narrow?ECO_LAYOUTS.narrow:ECO_LAYOUTS.wide;
  const C=[L.W/2,L.H/2];
  const reduce=React.useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  const [need,setNeed]=React.useState(null);
  const [phase,setPhase]=React.useState('idle');
  const [found,setFound]=React.useState([]);
  const [hitIdx,setHitIdx]=React.useState(-1);
  const [aimIdx,setAimIdx]=React.useState(-1);
  const [,tick]=React.useState(0);
  const S=React.useRef({ang:-28,angT:-28,pull:0,drawing:false,flight:null,stuck:[],parts:[],boxes:[],t0:performance.now(),aim:-1});

  React.useEffect(()=>{const f=()=>setNarrow(innerWidth<760);addEventListener('resize',f);return()=>removeEventListener('resize',f)},[]);
  React.useLayoutEffect(()=>{
    const m=()=>{S.current.boxes=txt.current.map(el=>{if(!el)return null;const b=el.getBBox();return{x:b.x+b.width/2,y:b.y+b.height/2,w:b.width,h:b.height};});};
    m();document.fonts&&document.fonts.ready.then(m);const t=setTimeout(m,600);return()=>clearTimeout(t);
  },[narrow]);
  React.useEffect(()=>{let raf;const loop=()=>{step();tick(n=>(n+1)%1e6);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf)},[narrow,need,phase]);

  const now=()=>(performance.now()-S.current.t0)/1000;
  const tipAt=(ang,pull)=>[C[0]+Math.cos(ang*ED)*(L.R-pull),C[1]+Math.sin(ang*ED)*(L.R-pull)];
  function aimedAt(ang){
    const st=S.current;let best=-1,bd=1e9;
    st.boxes.forEach((b,i)=>{if(!b)return;const a=Math.atan2(b.y-C[1],b.x-C[0])/ED;const half=Math.atan2(b.w/2,Math.hypot(b.x-C[0],b.y-C[1]))/ED;const d=Math.abs(eWrap(a-ang));if(d<half+8&&d<bd){bd=d;best=i;}});
    return best;
  }
  function step(){
    const st=S.current,t=now();
    st.ang+=eWrap(st.angT-st.ang)*(reduce?1:.2);
    st.pull+=((st.drawing?46:0)-st.pull)*.18;
    st.parts=st.parts.filter(p=>t-p.b<.8);
    if(!st.flight){const a=aimedAt(st.ang);if(a!==st.aim){st.aim=a;setAimIdx(a);}return;}
    const f=st.flight,s=eClamp((t-f.start)/f.T,0,1),u=1-s;
    const straight=[f.p0[0]+f.dir[0]*f.len*s,f.p0[1]+f.dir[1]*f.len*s+90*s*s];
    const bez=[u*u*f.p0[0]+2*u*s*f.c[0]+s*s*f.tg[0],u*u*f.p0[1]+2*u*s*f.c[1]+s*s*f.tg[1]];
    const w=f.idx<0?0:Math.pow(s,2.2);
    const p=[straight[0]*(1-w)+bez[0]*w,straight[1]*(1-w)+bez[1]*w];
    if(f.prev){const dx=p[0]-f.prev[0],dy=p[1]-f.prev[1];if(Math.hypot(dx,dy)>.4)f.ang=Math.atan2(dy,dx)/ED;}
    f.prev=p;f.pos=p;f.s=s;
    if(s>=1){f.idx<0?miss():land(f.idx,f.ang,f.need);}
  }
  function land(idx,ang,nd){
    const st=S.current,t=now(),ag=ECO_AGENCIES[idx];
    st.flight=null;st.stuck=st.stuck.filter(k=>k.idx!==idx).concat([{idx,ang,need:nd,at:t}]);
    if(!reduce)for(let k=0;k<14;k++)st.parts.push({idx,a:Math.random()*Math.PI*2,sp:160+Math.random()*260,b:t,c:ag.color});
    setHitIdx(idx);setPhase('hit');
    setFound(fd=>fd.includes(ag.name)?fd:fd.concat(ag.name));
    onHit&&onHit(ag.name);
  }
  function miss(){S.current.flight=null;setPhase('miss');setTimeout(()=>setPhase(p=>p==='miss'?'idle':p),1400);}
  function fire(){
    const st=S.current;
    if(phase==='flying')return;
    if(phase==='hit'){reset();return;}
    const nd=need!=null?NEEDS[need]:null;
    const idx=nd?ECO_AGENCIES.findIndex(a=>a.name===nd.agency):(st.aim>=0&&!ECO_AGENCIES[st.aim].soon?st.aim:-1);
    if(!nd&&st.aim>=0&&ECO_AGENCIES[st.aim].soon){setPhase('soon');setTimeout(()=>setPhase(p=>p==='soon'?'idle':p),1400);return;}
    const label=nd?nd.need:(idx>=0?(needsOf(ECO_AGENCIES[idx].name)[0]||''):'');
    if(reduce&&idx>=0){land(idx,st.ang,label);return;}
    const p0=tipAt(st.ang,st.pull),dir=[Math.cos(st.ang*ED),Math.sin(st.ang*ED)];
    let tg,len;
    if(idx>=0){const b=st.boxes[idx];tg=[b.x,b.y];len=Math.hypot(tg[0]-p0[0],tg[1]-p0[1]);}
    else{len=Math.hypot(L.W,L.H)*.75;tg=[p0[0]+dir[0]*len,p0[1]+dir[1]*len];}
    st.flight={idx,need:label,start:now(),T:eClamp(len/1300,.7,1.1),p0,dir,len,tg,c:[p0[0]+dir[0]*len*.55,p0[1]+dir[1]*len*.55],ang:st.ang,pos:p0};
    setPhase('flying');
  }
  function reset(){setPhase('idle');setHitIdx(-1);}
  function pick(i){setNeed(i);if(phase!=='flying')reset();}
  function toLocal(e){const svg=svgRef.current;const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;return pt.matrixTransform(svg.getScreenCTM().inverse());}
  function move(e){if(!svgRef.current)return;const q=toLocal(e);S.current.angT=Math.atan2(q.y-C[1],q.x-C[0])/ED;}
  function down(e){if(e.target.closest('.eb-reveal'))return;move(e);if(e.pointerType!=='mouse'){S.current.ang=S.current.angT;S.current.aim=aimedAt(S.current.ang);}S.current.drawing=true;}
  function up(e){if(!S.current.drawing)return;S.current.drawing=false;fire();}
  function key(e){
    if(e.key==='Enter'||e.key===' '){e.preventDefault();fire();}
    if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();S.current.angT-=8;}
    if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();S.current.angT+=8;}
  }

  const st=S.current,t=now(),cream='#EFEEE9';
  const nd=need!=null?NEEDS[need]:null;
  const ag=hitIdx>=0?ECO_AGENCIES[hitIdx]:null;
  const discovered=ECO_AGENCIES.filter(a=>!a.soon).every(a=>found.includes(a.name));
  const aimAg=aimIdx>=0?ECO_AGENCIES[aimIdx]:null;
  const showAimLink=phase==='idle'&&!nd&&aimAg&&st.boxes[aimIdx];

  const arrowG=(x,y,ang,label,col,key,dim)=>{const c=col||cream;const flip=Math.cos(ang*ED)<0;return <g key={key} transform={`translate(${x} ${y}) rotate(${ang})`} opacity={dim?.25:1}>
    <line x1="-300" y1="0" x2="-6" y2="0" stroke={c} strokeWidth="2"/>
    <polygon points="4,0 -24,-9 -18,0 -24,9" fill={c}/>
    {[0,11,22].map(k=><path key={k} d={`M${-292+k} 0 l-16 -12 M${-292+k} 0 l-16 12`} stroke={c} strokeWidth="1.3" fill="none" strokeOpacity={1-k/40}/>)}
    {label?<text x="-150" y={flip?36:-18} textAnchor="middle" fill={c} transform={flip?'rotate(180 -150 0)':undefined} style={{fontFamily:'var(--serif)',fontStyle:'italic',fontSize:L.fs*.36}}>{label}</text>:null}
  </g>;};

  const flying=st.flight;
  const restLabel=nd?nd.need:'';
  return <div className="eb">
    <div className="eb-ask">
      <span className="eb-q">¿Qué necesita tu marca?</span>
      <div className="eb-needs" role="group" aria-label="Necesidades">
        {NEEDS.map((n,i)=><button key={n.need} type="button" className={'eb-need'+(need===i?' on':'')} aria-pressed={need===i} onClick={()=>pick(i)}>{n.need}</button>)}
        <button type="button" className={'eb-need eb-need--x'+(need==null?' on':'')} aria-pressed={need==null} onClick={()=>pick(null)}>aún no lo sé</button>
      </div>
    </div>
    <div className={'eb-stage'+(phase==='hit'?' is-hit':'')} tabIndex="0" role="application" aria-label="Escenario: mueve el cursor para apuntar, haz clic o presiona Enter para lanzar"
      onPointerMove={move} onPointerDown={down} onPointerUp={up} onPointerLeave={()=>{S.current.drawing=false;}} onKeyDown={key} style={{aspectRatio:L.W+'/'+L.H}}>
      <div className="eb-bg" aria-hidden="true"><img loading="lazy" decoding="async" src="assets/photos/hero-people.jpg" alt=""/><i style={{background:ag?ag.color:'transparent',opacity:ag?.6:0}}></i></div>
      <svg ref={svgRef} viewBox={`0 0 ${L.W} ${L.H}`} width="100%" height="100%" style={{display:'block',position:'relative'}}>
        <g opacity={phase==='hit'?0:1} style={{transition:'opacity .5s'}}>
          <circle cx={C[0]} cy={C[1]} r={L.R+40} fill="none" stroke={cream} strokeOpacity=".08"/>
          {Array.from({length:72}).map((_,i)=>{const a=i*5*ED,r1=L.R+40,r2=r1+(i%6===0?14:6);return <line key={i} x1={C[0]+Math.cos(a)*r1} y1={C[1]+Math.sin(a)*r1} x2={C[0]+Math.cos(a)*r2} y2={C[1]+Math.sin(a)*r2} stroke={cream} strokeOpacity={i%6===0?.3:.12}/>;})}
        </g>
        {ECO_AGENCIES.map((a,i)=>{
          const [x,y,anchor,below]=L.names[i];const fs=a.soon?L.fs*.58:L.fs;
          const isFound=found.includes(a.name),isHit=hitIdx===i,isAim=phase==='idle'&&aimIdx===i&&!nd;
          const dim=(phase==='hit'&&!isHit)||(isAim===false&&aimIdx>=0&&phase==='idle'&&!nd);
          const fill=isHit?a.color:isAim&&!a.soon?cream:'transparent';
          const stroke=isHit?a.color:isFound?a.color:cream;
          const m=eVowel(a.name);
          const ly=below?y+fs*.42:y-fs*.92;
          const sub=a.soon?'Próximamente':isAim?('resuelve: '+(needsOf(a.name).join(' · ')||'—')):a.label;
          return <g key={a.name} opacity={a.soon?.45:dim?(phase==='hit'?.35:.7):1} style={{transition:'opacity .4s'}}>
            <text ref={el=>txt.current[i]=el} x={x} y={y} textAnchor={anchor} fill={fill} stroke={stroke} strokeWidth={isHit?0:1.3} strokeOpacity={isFound||isAim?1:.75}
              style={{fontFamily:'var(--sans)',fontWeight:800,fontSize:fs,letterSpacing:'-.045em',textTransform:'uppercase',transition:'fill .35s, stroke .35s'}}>
              {a.name.slice(0,m).toUpperCase()}<tspan style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:400,letterSpacing:0}}>{a.name[m].toLowerCase()}</tspan>{a.name.slice(m+1).toUpperCase()}
            </text>
            <text x={x} y={ly} textAnchor={anchor} fill={isFound?a.color:cream} fillOpacity={isAim||isFound?1:.55}
              style={{fontFamily:isAim?'var(--serif)':'var(--mono)',fontStyle:isAim?'italic':'normal',fontSize:isAim?fs*.3:fs*.17,transition:'fill .3s'}}>{'0'+(i+1)+'  '+sub}</text>
          </g>;})}
        {showAimLink?(()=>{const b=st.boxes[aimIdx],p=tipAt(st.ang,st.pull);return <line x1={p[0]} y1={p[1]} x2={b.x} y2={b.y} stroke={cream} strokeOpacity=".4" strokeDasharray="2 12" strokeLinecap="round"/>;})():null}
        {phase==='idle'&&nd?Array.from({length:10}).map((_,i)=>{const p=tipAt(st.ang,st.pull),d=40+i*34;return <circle key={i} cx={p[0]+Math.cos(st.ang*ED)*d} cy={p[1]+Math.sin(st.ang*ED)*d} r={2.4-i*.15} fill={cream} fillOpacity={.6-i*.05}/>;}):null}
        {phase==='idle'||phase==='miss'||phase==='soon'?(()=>{const p=tipAt(st.ang,st.pull);return arrowG(p[0],p[1],st.ang,restLabel,null,'rest',phase==='miss');})():null}
        {flying?arrowG(flying.pos[0],flying.pos[1],flying.ang,flying.need,null,'fly',flying.idx<0&&flying.s>.6):null}
        {st.stuck.map(k=>{const b=st.boxes[k.idx];if(!b)return null;const age=t-k.at,vib=reduce?0:Math.sin(age*55)*7*Math.exp(-age*6);
          return arrowG(b.x-Math.cos(k.ang*ED)*10,b.y-Math.sin(k.ang*ED)*10,k.ang+vib,k.need,ECO_AGENCIES[k.idx].color,'s'+k.idx,phase==='hit'&&hitIdx!==k.idx);})}
        {st.parts.map((p,i)=>{const b=st.boxes[p.idx];if(!b)return null;const a=t-p.b,d=p.sp*a,o=1-a/.8;return <line key={i} x1={b.x+Math.cos(p.a)*(30+d)} y1={b.y+Math.sin(p.a)*(30+d)} x2={b.x+Math.cos(p.a)*(44+d*1.15)} y2={b.y+Math.sin(p.a)*(44+d*1.15)} stroke={p.c} strokeWidth="1.5" strokeOpacity={o}/>;})}
      </svg>
      {ag?<div className="eb-reveal" key={hitIdx+'-'+found.length} onPointerDown={e=>e.stopPropagation()} onPointerUp={e=>e.stopPropagation()}>
        <span className="eb-r-need">{st.stuck.find(k=>k.idx===hitIdx)?.need||'tu marca'}</span>
        <span className="eb-r-ag" style={{color:ag.color}}>→ {ag.name.slice(0,eVowel(ag.name)).toUpperCase()}<span style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:400,letterSpacing:0}}>{ag.name[eVowel(ag.name)].toLowerCase()}</span>{ag.name.slice(eVowel(ag.name)+1).toUpperCase()}</span>
        <p className="eb-r-desc">{ag.desc}</p>
        <div className="eb-r-act">
          <a className="eb-go" href={ag.url} target="_blank" rel="noopener">Ir a {ag.label} ↗</a>
          <button type="button" className="eb-again" onClick={reset}>Lanzar otra ↻</button>
        </div>
      </div>:null}
      <span className="eb-corner" aria-hidden="true">{phase==='hit'?'':phase==='miss'?'Sin blanco. Apunta a una agencia.':phase==='soon'?'aeroolab llega pronto.':nd?'Lanza hacia donde quieras: la flecha encuentra su agencia.':aimAg?'Clic para lanzar':'Mueve el cursor para apuntar'}</span>
    </div>
    <div className="eb-bar">
      <div className={'eb-prog'+(discovered?' done':'')}>
        <span>{discovered?'Ecosistema completo':'Agencias descubiertas'}</span>
        <span className="eb-dots">{ECO_AGENCIES.map(a=><i key={a.name} style={{background:found.includes(a.name)?a.color:'transparent',borderColor:found.includes(a.name)?a.color:'rgba(239,238,233,.35)','--c':a.color}}></i>)}</span>
      </div>
      <span className="eb-hint">{nd?'Tu flecha lleva «'+nd.need+'»':'Sin necesidad elegida: apunta a cada agencia para ver qué resuelve'}</span>
    </div>
    <p aria-live="polite" style={{position:'absolute',width:1,height:1,overflow:'hidden',clip:'rect(0 0 0 0)'}}>{ag?`${st.stuck.find(k=>k.idx===hitIdx)?.need||''}: ${ag.name}`:''}</p>
  </div>;
}

export { EcoBow, ECO_AGENCIES, NEEDS };
