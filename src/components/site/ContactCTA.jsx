import React from 'react';
const CT_WORDS=['crecer','vender','destacar','conectar'];
const CT_NEEDS=['Crecer en ventas','Lanzar o renovar una marca','Contenido y redes','SEO y tráfico','Marketing de salud','Aún no lo sé'];
const CT_CSS=`
.ct{background:var(--yellow);color:var(--ink);border-radius:var(--r-panel);padding:clamp(2rem,5vw,4.5rem) clamp(1.2rem,4vw,3.6rem);display:flex;flex-direction:column;align-items:center;text-align:center;gap:clamp(2rem,4vw,3rem);position:relative;overflow:hidden}
.ct::before{content:"";position:absolute;left:50%;top:-40%;width:70%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.55),transparent 65%);pointer-events:none}
.ct-l{display:flex;flex-direction:column;align-items:center;gap:1.4rem;position:relative}
.ct-k{font-family:var(--mono);font-size:.75rem;display:flex;align-items:center;justify-content:center;gap:.6rem}
.ct-k i{width:.55rem;height:.55rem;border-radius:50%;background:var(--ink);animation:ct-p 1.6s ease-in-out infinite}
@keyframes ct-p{50%{transform:scale(1.6);opacity:.4}}
.ct-h{margin:1rem 0 0;font-weight:600;letter-spacing:-.055em;line-height:.9;font-size:clamp(2.8rem,6.6vw,7.2rem)}
.ct-w{display:inline-grid;vertical-align:bottom;overflow:hidden;height:1.02em;padding-right:.08em}
.ct-w em{grid-area:1/1;font-family:var(--serif);font-weight:400;letter-spacing:-.02em;line-height:1;transform:translateY(105%);transition:transform .7s var(--ease-io)}
.ct-w em.on{transform:none}.ct-w em.out{transform:translateY(-105%)}
.ct-p{margin:0;font-size:var(--fs-lead);line-height:1.3;max-width:26ch;letter-spacing:-.015em}
.ct-f{width:100%;max-width:760px;text-align:left;display:flex;flex-direction:column;gap:1.2rem;position:relative;background:var(--ink);color:var(--cream);border-radius:var(--r-panel);padding:clamp(1.2rem,2.4vw,2rem)}
.ct-lbl{font-family:var(--mono);font-size:.72rem;color:var(--muted-light)}
.ct-chips{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.6rem}
.ct-chip{white-space:nowrap;font-family:var(--serif);font-style:italic;font-size:1.12rem;line-height:1;padding:.45em .95em .55em;border-radius:999px;border:1px solid rgba(239,238,233,.35);background:none;color:var(--cream);cursor:pointer;transition:background .3s,color .3s,border-color .3s}
.ct-chip:hover{border-color:var(--cream)}
.ct-chip.on{background:var(--yellow);border-color:var(--yellow);color:var(--ink)}
.ct-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:.8rem}
.ct-in{display:flex;flex-direction:column;gap:.35rem}
.ct-in input,.ct-in textarea{font:inherit;font-size:1.05rem;color:var(--cream);background:none;border:0;border-bottom:1px solid rgba(239,238,233,.3);padding:.5rem 0;outline:none;transition:border-color .3s;resize:none}
.ct-in input:focus,.ct-in textarea:focus{border-color:var(--yellow)}
.ct-in input::placeholder,.ct-in textarea::placeholder{color:rgba(239,238,233,.38)}
.ct-go{align-self:center;display:inline-flex;align-items:center;gap:.8rem;padding:1rem 1.8rem;border-radius:999px;border:0;background:var(--yellow);color:var(--ink);font:800 clamp(1.1rem,1.5vw,1.35rem) var(--sans);letter-spacing:-.02em;cursor:pointer;transition:transform .4s var(--ease),background .3s}
.ct-go span{display:inline-block;transition:transform .4s var(--ease)}
.ct-go:hover{background:var(--cream)}.ct-go:hover span{transform:translate(3px,-3px) rotate(0deg)}
.ct-go:disabled{opacity:.45;cursor:default}
.ct-ok{display:flex;flex-direction:column;justify-content:center;gap:1rem;min-height:100%;animation:ct-in .7s var(--ease-out) both}
.ct-ok h3{margin:0;font-weight:600;letter-spacing:-.05em;line-height:.95;font-size:clamp(2rem,3.4vw,3.2rem)}
.ct-ok h3 em{font-family:var(--serif);font-weight:400;color:var(--yellow)}
.ct-ok p{margin:0;color:var(--muted-light)}
@keyframes ct-in{from{opacity:0;filter:blur(10px)}to{opacity:1;filter:none}}
@media (max-width:640px){.ct-row{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.ct-w em,.ct-k i{transition:none;animation:none}}
`;
function ContactCTA(){
  const [w,setW]=React.useState(0);
  const [needs,setNeeds]=React.useState([]);
  const [f,setF]=React.useState({name:'',company:'',email:'',msg:''});
  const [sent,setSent]=React.useState(false);
  const [sending,setSending]=React.useState(false);
  const [err,setErr]=React.useState(false);
  const submit=async e=>{
    e.preventDefault();if(!ok||sending)return;
    setSending(true);setErr(false);
    const body=new URLSearchParams({'form-name':'contacto','bot-field':e.currentTarget.elements['bot-field'].value,nombre:f.name,empresa:f.company,email:f.email,necesidades:needs.join(', '),mensaje:f.msg});
    try{
      const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body.toString()});
      if(!r.ok)throw new Error(r.status);
      setSent(true);
    }catch{setErr(true);}
    finally{setSending(false);}
  };
  React.useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setInterval(()=>setW(x=>(x+1)%CT_WORDS.length),2300);return()=>clearInterval(t);},[]);
  const tog=n=>setNeeds(a=>a.includes(n)?a.filter(x=>x!==n):[...a,n]);
  const ok=f.name.trim()&&/\S+@\S+\.\S+/.test(f.email);
  const set=k=>e=>setF(s=>({...s,[k]:e.target.value}));
  return <div className="ct">
    <style>{CT_CSS}</style>
    <div className="ct-l">
      <div>
        <h2 className="ct-h">Hagamos <span className="ct-w" aria-live="polite">{CT_WORDS.map((x,k)=><em key={x} className={k===w?'on':k===(w-1+CT_WORDS.length)%CT_WORDS.length?'out':''} aria-hidden={k!==w}>{x}</em>)}</span><br/>tu marca.</h2>
      </div>
      <p className="ct-p">¿Tienes una marca saludable que quieras impulsar? Conversemos.</p>
    </div>
    <form className="ct-f" name="contacto" onSubmit={submit}>
      <p hidden><label>No completar: <input name="bot-field" tabIndex={-1} autoComplete="off"/></label></p>
      {sent?<div className="ct-ok" aria-live="polite">
        <h3>Gracias, <em>{f.name.trim().split(' ')[0]}</em>.</h3>
        <p>Recibimos tu mensaje. Te escribiremos a {f.email}.</p>
        <button type="button" className="ct-chip" style={{alignSelf:'flex-start'}} onClick={()=>{setSent(false);setErr(false);setNeeds([]);setF({name:'',company:'',email:'',msg:''});}}>Enviar otro</button>
      </div>:<>
        <div><span className="ct-lbl">¿Qué necesitas?</span>
          <div className="ct-chips">{CT_NEEDS.map(n=><button key={n} type="button" className={'ct-chip'+(needs.includes(n)?' on':'')} aria-pressed={needs.includes(n)} onClick={()=>tog(n)}>{n}</button>)}</div>
        </div>
        <div className="ct-row">
          <label className="ct-in"><span className="ct-lbl">Nombre</span><input name="nombre" required value={f.name} onChange={set('name')} placeholder="Tu nombre" autoComplete="name"/></label>
          <label className="ct-in"><span className="ct-lbl">Empresa</span><input name="empresa" value={f.company} onChange={set('company')} placeholder="Tu marca o empresa" autoComplete="organization"/></label>
        </div>
        <label className="ct-in"><span className="ct-lbl">Correo</span><input type="email" name="email" required value={f.email} onChange={set('email')} placeholder="nombre@empresa.cl" autoComplete="email"/></label>
        <label className="ct-in"><span className="ct-lbl">Cuéntanos más (opcional)</span><textarea name="mensaje" rows="2" value={f.msg} onChange={set('msg')} placeholder="Qué quieres lograr"></textarea></label>
        {err&&<p role="alert" style={{margin:0,fontSize:'.9rem'}}>No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.</p>}
        <button type="submit" className="ct-go" disabled={!ok||sending}>{sending?'Enviando…':<>Hablemos <span>↗</span></>}</button>
      </>}
    </form>
  </div>;
}

export { ContactCTA };
