import React from 'react';
const WHY_DECK=[
  {t:'Crecimiento basado en datos',d:'Metodología de Growth Marketing para resultados escalables y probados.',k:'datos'},
  {t:'Solución 360°',d:'Desde la identidad de marca hasta la ejecución digital.',k:'alcance'},
  {t:'Liderazgo en búsquedas',d:'Estrategias de SEO que garantizan visibilidad y tráfico orgánico de calidad.',k:'visibilidad'},
  {t:'Marketing de precisión',d:'MKT Directo para comunicaciones altamente segmentadas y efectivas.',k:'visibilidad'},
  {t:'Contenido estratégico',d:'Material que atrae, educa y convierte a la audiencia.',k:'marca'},
  {t:'Marca inolvidable',d:'Branding fuerte que genera reconocimiento y lealtad.',k:'marca'},
  {t:'Presencia digital actualizada',d:'Dominamos las tendencias de MKT Digital más efectivas.',k:'alcance'},
  {t:'Inversión inteligente',d:'Cada decisión y acción respaldada por métricas rigurosas.',k:'datos'},
  {t:'Optimización continua',d:'Compromiso con la prueba y mejora constante del rendimiento.',k:'datos'},
  {t:'Impacto unificado',d:'Todos los servicios en sinergia para maximizar el retorno de la inversión.',k:'alcance'}
];
function WhyDeck(){
  const N=WHY_DECK.length;
  const [top,setTop]=React.useState(0);
  const [fly,setFly]=React.useState(null);
  const [drag,setDrag]=React.useState(0);
  const D=React.useRef({on:false,x0:0,moved:false});
  const reduce=React.useMemo(()=>matchMedia('(prefers-reduced-motion: reduce)').matches,[]);
  const go=(dir=1)=>{if(fly)return;if(reduce){setTop(t=>(t+dir+N)%N);return;}
    if(dir<0){setTop(t=>(t-1+N)%N);return;}
    setFly({i:top,dx:drag||-1});setDrag(0);setTimeout(()=>{setTop(t=>(t+1)%N);setFly(null);},420);};
  const jump=i=>{if(!fly)setTop(i);};
  const down=e=>{D.current={on:true,x0:e.clientX,moved:false};e.currentTarget.setPointerCapture(e.pointerId);};
  const move=e=>{if(!D.current.on)return;const dx=e.clientX-D.current.x0;if(Math.abs(dx)>4)D.current.moved=true;setDrag(dx);};
  const up=()=>{if(!D.current.on)return;D.current.on=false;if(Math.abs(drag)>110||!D.current.moved)go(1);else setDrag(0);};
  React.useEffect(()=>{const k=e=>{if(!document.activeElement||!document.activeElement.closest('.wd'))return;if(e.key==='ArrowRight'){e.preventDefault();go(1);}if(e.key==='ArrowLeft'){e.preventDefault();go(-1);}};addEventListener('keydown',k);return()=>removeEventListener('keydown',k);});
  const cur=WHY_DECK[top];
  return <div className="wd">
    <div className="wd-side">
      <ol className="wd-index">
        {WHY_DECK.map((r,i)=><li key={r.t}><button type="button" className={i===top?'on':''} onClick={()=>jump(i)}><span>{String(i+1).padStart(2,'0')}</span>{r.t}</button></li>)}
      </ol>
    </div>
    <div className="wd-stage">
      <div className="wd-stack" tabIndex="0" aria-roledescription="mazo" aria-label={`Razón ${top+1} de ${N}: ${cur.t}. ${cur.d}`}>
        {[3,2,1,0].map(depth=>{const i=(top+depth)%N;const r=WHY_DECK[i];const isTop=depth===0;const flying=fly&&fly.i===i;
          const rot=[-1.5,2.2,-3.4,4.2][depth];
          let tf=`translate(${depth*10}px, ${depth*-14}px) rotate(${rot}deg) scale(${1-depth*.035})`;
          if(isTop&&!flying&&drag)tf=`translate(${drag}px, ${-Math.abs(drag)*.05}px) rotate(${rot+drag*.04}deg)`;
          if(flying)tf=`translate(${(fly.dx>0?1:-1)*130}%, -6%) rotate(${(fly.dx>0?1:-1)*18}deg)`;
          return <article key={i} className={'wd-card'+(isTop?' top':'')+(flying?' fly':'')} style={{transform:tf,zIndex:10-depth,transition:D.current.on&&isTop?'none':undefined}}
            onPointerDown={isTop?down:undefined} onPointerMove={isTop?move:undefined} onPointerUp={isTop?up:undefined} onPointerCancel={isTop?up:undefined} aria-hidden={!isTop}>
            <span className="wd-bigk" aria-hidden="true">{r.k}</span>
            <header className="wd-head"><span className="wd-n">{String(i+1).padStart(2,'0')}<small> / {N}</small></span><span className="wd-k">{r.k}</span></header>
            <div className="wd-body">
              <h3 className="wd-t">{r.t}</h3>
              <p className="wd-d">{r.d}</p>
            </div>
          </article>;})}
      </div>
      <div className="wd-ctrl">
        <button type="button" className="wd-btn" onClick={()=>go(-1)} aria-label="Razón anterior">←</button>
        <div className="wd-prog"><i style={{width:((top+1)/N*100)+'%'}}></i></div>
        <button type="button" className="wd-btn wd-btn--main" onClick={()=>go(1)}>Siguiente razón →</button>
      </div>
      <p className="wd-hint">Arrastra la tarjeta o haz clic para ver la siguiente</p>
    </div>
  </div>;
}

export { WhyDeck, WHY_DECK };
