import React from 'react';

function Button({variant='solid',tone='light',size='md',arrow=true,href,children,disabled,onClick,style}){
  const Tag=href?'a':'button';
  const sizes={sm:{p:'.5rem 1rem',fs:'.95rem'},md:{p:'.75rem 1.6rem',fs:'1.15rem'},lg:{p:'1.05rem 2.2rem',fs:'clamp(1.3rem,2vw,1.9rem)'}};
  const s=sizes[size]||sizes.md;
  const base={display:'inline-flex',alignItems:'center',gap:'.7rem',borderRadius:'var(--r-pill)',textDecoration:'none',cursor:'pointer',fontFamily:'var(--sans)',lineHeight:1.1};
  let v;
  if(variant==='solid') v={background:tone==='dark'?'var(--cream)':'var(--ink)',color:tone==='dark'?'var(--ink)':'var(--cream)',border:'none',padding:s.p,fontWeight:800,fontSize:s.fs,letterSpacing:'-.03em'};
  else if(variant==='outline') v={background:'none',color:tone==='dark'?'var(--cream)':'var(--ink)',border:'1px solid currentColor',padding:'.38rem 1rem',fontWeight:500,fontSize:'.98rem'};
  else v={background:'none',color:tone==='dark'?'var(--cream)':'var(--ink)',border:'1px solid '+(tone==='dark'?'var(--line-light)':'var(--line-dark)'),padding:'.5rem 1rem',fontFamily:'var(--mono)',fontSize:'.75rem',fontWeight:400};
  const cls='bg-btn bg-btn--'+variant+' on-'+tone;
  return <Tag className={cls} href={href} onClick={onClick} disabled={disabled} style={{...base,...v,...style}}>{children}{arrow&&variant!=='mono'?<span className="bg-arr" aria-hidden="true" style={{fontWeight:400}}>↗</span>:null}</Tag>;
}

export { Button };
