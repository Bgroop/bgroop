import React from 'react';

const LOGO_PATHS=`<path d="M300.48,292.43c-.11-.08-.23-.18-.34-.28-.05-.04-.1-.07-.13-.12.17.13.31.26.47.4Z"/><path d="M301.61,293.32s-.06-.05-.08-.07c.25.19.51.4.76.59-.23-.17-.46-.35-.67-.52h0Z"/><path d="M339.6,120.23c-2.84,0-5.66.1-8.45.29-.6.05-1.18.07-1.78.14-.94.07-1.87.14-2.8.26-.58.05-1.16.1-1.73.19-1.28.14-2.53.31-3.78.51-1.47.22-2.91.46-4.33.72h-.02c-1.4.26-2.79.55-4.16.87-.26.05-.51.1-.75.17-1.18.26-2.38.55-3.54.87-.17.05-.34.07-.48.12-1.4.36-2.77.77-4.15,1.18-1.28.39-2.55.79-3.8,1.23-.34.12-.67.22-.99.34-1.03.36-2.05.72-3.06,1.13-.31.1-.6.19-.87.31-1.25.48-2.48.99-3.71,1.52-.22.07-.41.17-.58.24-1.18.51-2.36,1.03-3.51,1.59-1.28.6-2.55,1.2-3.78,1.85-1.37.67-2.72,1.4-4.06,2.14-1.28.72-2.53,1.47-3.78,2.21-.02,0-.05.04-.1.06-1.23.75-2.43,1.52-3.61,2.29-1.25.82-2.48,1.66-3.71,2.53-.94.65-1.85,1.32-2.74,2-.65.48-1.3.99-1.95,1.52-.72.55-1.44,1.11-2.14,1.71-2.26,1.81-4.43,3.73-6.56,5.73-.65.6-1.28,1.2-1.9,1.83-.2.18-.4.37-.59.57,15.43,17.28,26.38,38.6,31.02,62.18.08-.2.18-.41.29-.6.2-.46.43-.91.65-1.37.02-.05.05-.1.07-.13.31-.61.64-1.22.96-1.82,1.06-1.95,2.23-3.83,3.5-5.64.35-.52.72-1.02,1.1-1.53.06-.1.12-.18.2-.28.41-.54.83-1.08,1.26-1.62.41-.52.84-1.03,1.28-1.54.08-.11.18-.22.28-.32.4-.46.79-.9,1.2-1.34.42-.48.87-.94,1.32-1.4.29-.3.58-.59.88-.88.31-.31.63-.61.95-.91,1.06-1,2.14-1.96,3.27-2.86.35-.3.71-.58,1.07-.85.32-.26.65-.52.97-.76.45-.34.9-.67,1.37-1,.61-.43,1.23-.85,1.85-1.26.59-.39,1.19-.77,1.81-1.14.02,0,.04-.02.05-.02.63-.37,1.25-.75,1.89-1.11.66-.37,1.34-.73,2.02-1.07.61-.32,1.25-.63,1.89-.93.58-.28,1.17-.54,1.76-.79.08-.04.18-.08.29-.12.61-.26,1.23-.52,1.85-.76.13-.06.28-.11.43-.16.51-.2,1.01-.39,1.53-.57.16-.06.32-.11.49-.17.63-.22,1.26-.42,1.9-.61.69-.2,1.37-.41,2.07-.59.07-.02.16-.04.24-.06.58-.16,1.18-.3,1.77-.43.12-.04.24-.06.37-.08.69-.16,1.38-.3,2.08-.43h.01c.71-.13,1.43-.25,2.17-.36.63-.1,1.25-.18,1.89-.25.28-.05.58-.07.87-.1.47-.06.93-.1,1.4-.13.29-.04.59-.05.89-.07,1.4-.1,2.8-.14,4.22-.14,34.18,0,61.98,27.8,61.98,61.97,0,7.99-1.49,15.76-4.44,23.1-9.49,23.62-32.08,38.89-57.54,38.89-11.77,0-23.01-3.2-32.79-9.3-1.31-.81-2.59-1.67-3.84-2.59l-.69-.51c-.2-.16-.42-.32-.63-.48l-.04-.04c-.3-.23-.59-.46-.89-.7-.08-.06-.17-.12-.25-.2-.12-.08-.23-.18-.34-.28-.24-.19-.48-.4-.72-.59t-.02-.02v-.02c-.85-.71-1.7-1.48-2.48-2.23-.24-.22-.48-.45-.7-.67l-.14-.14c-.76-.75-1.49-1.52-2.21-2.3-.36-.39-.72-.78-1.06-1.19-.36-.4-.7-.81-1.02-1.22-.35-.4-.67-.82-.99-1.23-.34-.42-.66-.84-.96-1.26-.32-.42-.63-.84-.93-1.28,0-.02-.04-.06-.07-.1-.59-.84-1.16-1.7-1.68-2.56-.28-.45-.55-.9-.83-1.36-.26-.43-.52-.88-.77-1.32-.52-.95-1.02-1.91-1.5-2.89-.19-.37-.37-.75-.55-1.13-.07-.18-.16-.36-.24-.53-.41-.9-.81-1.83-1.18-2.76l-.25-.61c-2.78-7.14-4.19-14.69-4.19-22.49v-.13c0-31.36-11.68-60.05-30.94-81.91-.02-.04-.06-.06-.08-.1-6.8,7.68-12.66,16.21-17.4,25.4-8.76,16.98-13.72,36.22-13.74,56.61v.13c0,16,3.01,31.56,8.92,46.27,3.57,8.89,8.15,17.26,13.57,24.99.01.02.04.05.05.07.02.02.02.04.04.05,2.6,3.71,5.39,7.28,8.39,10.69.19.22.37.43.58.64.35.4.71.78,1.06,1.18.07.07.13.14.2.22.65.71,1.31,1.41,1.99,2.11.65.67,1.3,1.35,1.96,2,.1.1.18.18.28.28.55.54,1.12,1.08,1.68,1.64h.01c1.34,1.26,2.7,2.5,4.09,3.71,1.4,1.2,2.82,2.38,4.26,3.54.36.29.72.57,1.08.84,1.83,1.42,3.71,2.79,5.63,4.12.95.65,1.9,1.29,2.86,1.91,4.81,3.12,9.8,5.87,14.93,8.28,1.01.47,2.03.93,3.06,1.37.04.02.08.04.13.06.75.32,1.49.64,2.25.94.88.37,1.76.72,2.66,1.06,14.01,5.34,29.01,8.1,44.46,8.1,50.95,0,96.15-30.55,115.15-77.82,5.9-14.69,8.88-30.24,8.88-46.23,0-68.39-55.64-124.01-124.03-124.01h-.01Z"/><path d="M463.75,244.25v93.08c0,68.45-55.69,124.15-124.15,124.15-35.26,0-68.98-15.08-92.51-41.36l-6.59-7.35c18.66-9.82,34.51-24.25,46.05-41.77l6.84,7.64c11.77,13.14,28.62,20.67,46.22,20.67,24.5,0,45.73-14.3,55.79-34.98,1.76-3.6,3.16-7.4,4.2-11.36-18.3,10.13-38.81,15.44-59.99,15.44-15.38,0-30.4-2.79-44.46-8.22,14.01,5.34,29.01,8.1,44.46,8.1,50.95,0,96.15-30.55,115.15-77.82,5.9-14.69,8.88-30.24,8.88-46.23,0-68.39-55.64-124.01-124.03-124.01-2.84,0-5.66.1-8.45.29-.6.05-1.18.07-1.78.14-.94.07-1.87.14-2.8.26-.58.05-1.16.1-1.73.19-1.28.14-2.53.31-3.78.51-1.47.22-2.91.46-4.33.72h-.02c-1.4.26-2.79.55-4.16.87-.26.05-.51.1-.75.17-1.18.26-2.38.55-3.54.87-.17.05-.34.07-.48.12-1.4.36-2.77.77-4.15,1.18-1.28.39-2.55.79-3.8,1.23-.34.12-.67.22-.99.34-1.03.36-2.05.72-3.06,1.13-.31.1-.6.19-.87.31-1.25.48-2.48.99-3.71,1.52-.22.07-.41.17-.58.24-1.18.51-2.36,1.03-3.51,1.59-1.28.6-2.55,1.2-3.78,1.85-1.37.67-2.72,1.4-4.06,2.14-1.28.72-2.53,1.47-3.78,2.21-.02,0-.05.04-.1.06-1.23.75-2.43,1.52-3.61,2.29-1.25.82-2.48,1.66-3.71,2.53-.94.65-1.85,1.32-2.74,2-.65.48-1.3.99-1.95,1.52-.72.55-1.44,1.11-2.14,1.71-2.26,1.81-4.43,3.73-6.56,5.73-.65.6-1.28,1.2-1.9,1.83-.2.18-.4.37-.59.57-.02-.02-.05-.06-.07-.08,22.45-22.33,53.38-36.14,87.47-36.14,68.46,0,124.15,55.69,124.15,124.14h0Z"/><path d="M1273.51,120.11c-68.46,0-124.15,55.69-124.15,124.14v219.74c9.89-2.54,20.26-3.89,30.95-3.89s21.24,1.37,31.21,3.96v-112.28c18.75,10.82,40.16,16.63,61.98,16.63,68.46,0,124.15-55.69,124.15-124.16s-55.69-124.14-124.15-124.14h0ZM1273.51,306.24c-34.18,0-61.98-27.81-61.98-62s27.81-61.97,61.98-61.97,61.98,27.8,61.98,61.97-27.8,62-61.98,62Z"/><path style="fill:var(--bmark,currentColor)" d="M246.59,162.11c-1.79-2.05-3.66-4.03-5.58-5.94-22.45-22.37-53.42-36.21-87.54-36.21-21.83,0-43.24,5.81-61.98,16.63V24.35c-9.9,2.55-20.29,3.9-30.99,3.9s-21.22-1.37-31.18-3.95v219.82c0,68.45,55.7,124.14,124.15,124.14,33.99,0,64.84-13.73,87.27-35.93-10.12-11.36-18.16-24.38-23.95-38.78l-.54-1.3c-2.82-7.23-4.97-14.67-6.45-22.27-9.81,21.31-31.37,36.12-56.33,36.12-34.18,0-61.98-27.8-61.98-61.97s27.81-62,61.98-62c25.02,0,46.62,14.9,56.4,36.28,3.59,7.83,5.58,16.55,5.58,25.72v.13c0,16,3.01,31.56,8.92,46.27,5.31,13.2,12.77,25.27,22.05,35.8,19.39-21.88,31.17-50.62,31.2-82.07v-.13c0-31.41-11.72-60.13-31.02-82.01h0Z"/><path d="M613.62,120.11v62.17h-10.59c-34.19,0-61.98,27.8-61.98,61.97v123.95c-9.9-2.54-20.28-3.89-30.97-3.89s-21.23,1.37-31.19,3.95v-124.01c0-68.45,55.69-124.14,124.15-124.14h10.59Z"/><path fill-rule="evenodd" d="M744.91,119.67c-68.77,0-124.51,55.75-124.51,124.51s55.74,124.51,124.51,124.51,124.5-55.75,124.5-124.51-55.74-124.51-124.5-124.51ZM744.91,307.3c-34.86,0-63.13-28.27-63.13-63.13s28.27-63.12,63.13-63.12,63.12,28.25,63.12,63.12-28.25,63.13-63.12,63.13Z"/><path fill-rule="evenodd" d="M1008.52,119.67c-68.77,0-124.51,55.75-124.51,124.51s55.74,124.51,124.51,124.51,124.5-55.75,124.5-124.51-55.74-124.51-124.5-124.51ZM1008.52,307.3c-34.86,0-63.13-28.27-63.13-63.13s28.27-63.12,63.13-63.12,63.12,28.25,63.12,63.12-28.25,63.13-63.12,63.13Z"/>`;
const VBH=488.36,RA=616.5/VBH,RO1=260/VBH,RO2=264/VBH,RC=286.47/VBH,OV=130/VBH,K=.34,P=.13,RT=RA+RO1+RO2+RC;
let uid=0;
function LogoCover({phrase='Ecosistema de marketing',hint='Pasa el cursor por el logo',onOpenChange,heightVh=.42,open:openProp,style}){
  const ref=React.useRef(null),api=React.useRef(null);
  const controlled=typeof openProp==='boolean';
  const [n]=React.useState(()=>'bgc'+(++uid));
  React.useEffect(()=>{
    const cover=ref.current;if(!cover)return;
    const q=s=>cover.querySelector(s);
    const A=q('.cv-a'),C=q('.cv-c'),M=q('.cv-mid'),FULL=q('.cv-full'),WORD=q('.cv-word'),MEAS=q('.cv-measure'),O1=q('.cv-o1'),O2=q('.cv-o2'),HINT=q('.cv-hint');
    let isOpen=false,ratio=0,settleT=null,enterT=null,leaveT=null,timer=null,pointerIn=false;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce)cover.classList.add('rm');
    cover.classList.add('settled');
    const row=q('.cv-row');
    function layout(){
      const W=row.parentElement.clientWidth;
      const Hmax=Math.min(W/RT,innerHeight*heightVh);
      let H=Hmax,mid=0,ov=0;
      if(isOpen){const WORD=q('.cv-word');const inner=ratio+2*P;H=Math.min(Hmax,W/(RT+inner-2*OV));mid=inner*H;ov=OV*H;WORD.style.fontSize=(K*H)+'px';}
      row.style.height=Hmax+'px';
      A.style.width=RA*H+'px';A.style.height=H+'px';
      O1.style.width=RO1*H+'px';O1.style.height=H+'px';
      O2.style.width=RO2*H+'px';O2.style.height=H+'px';
      C.style.width=RC*H+'px';C.style.height=H+'px';
      M.style.width=mid+'px';M.style.height=H+'px';M.style.margin='0 '+(-ov)+'px';
      FULL.style.height=Hmax+'px';FULL.style.width=RT*Hmax+'px';FULL.style.top=((H-Hmax)/2)+'px';
    }
    function open(){if(isOpen)return;ratio=MEAS.getBoundingClientRect().width/100*K;clearTimeout(settleT);cover.classList.remove('settled');isOpen=true;cover.classList.add('open');layout();onOpenChange&&onOpenChange(true);}
    function close(){if(!isOpen)return;isOpen=false;cover.classList.remove('open');layout();onOpenChange&&onOpenChange(false);settleT=setTimeout(()=>cover.classList.add('settled'),reduce?0:1000);}
    api.current={open,close,layout,remeasure:()=>{if(isOpen){ratio=MEAS.getBoundingClientRect().width/100*K;layout();}},isOpen:()=>isOpen};
    layout();addEventListener('resize',layout);
    document.fonts&&document.fonts.ready.then(layout);
    const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
    const zone=q('.cv-row');const cleanup=[];
    if(controlled){}
    else if(fine){
      const en=()=>{pointerIn=true;clearTimeout(leaveT);HINT.classList.add('gone');HINT.dataset.used=1;enterT=setTimeout(open,60);};
      const lv=()=>{pointerIn=false;clearTimeout(enterT);leaveT=setTimeout(close,180);};
      zone.addEventListener('pointerenter',en);zone.addEventListener('pointerleave',lv);
      const ht=setTimeout(()=>{if(!pointerIn&&!HINT.dataset.used)HINT.classList.remove('gone');},1800);
      cleanup.push(()=>{zone.removeEventListener('pointerenter',en);zone.removeEventListener('pointerleave',lv);clearTimeout(ht);});
    }else{
      const ck=()=>isOpen?close():open();zone.addEventListener('click',ck);
      const io=new IntersectionObserver(es=>{clearTimeout(timer);if(es[0].isIntersecting)timer=setTimeout(open,1600);else close();},{threshold:.35});
      io.observe(cover);cleanup.push(()=>{zone.removeEventListener('click',ck);io.disconnect();});
    }
    return()=>{removeEventListener('resize',layout);cleanup.forEach(f=>f());clearTimeout(settleT);clearTimeout(enterT);clearTimeout(leaveT);clearTimeout(timer);};
  },[]);
  React.useEffect(()=>{const a=api.current;if(!a)return;
    const w=ref.current&&ref.current.querySelector('.cv-word');if(w&&w.animate&&a.isOpen())w.animate([{opacity:0,filter:'blur(12px)',transform:'scale(1.04)'},{opacity:1,filter:'blur(0)',transform:'none'}],{duration:800,easing:'cubic-bezier(.16,1,.3,1)'});
    if(controlled){if(openProp){a.isOpen()?a.remeasure():a.open();}else a.close();}
    else a.remeasure();
  },[phrase,openProp]);
  const use=<use href={'#'+n+'-logo'} width="1426.97" height="488.36"/>;
  return <div ref={ref} className="bg-cover" style={style}>
    <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs><symbol id={n+'-logo'} viewBox="0 0 1426.97 488.36" dangerouslySetInnerHTML={{__html:LOGO_PATHS}}></symbol></defs></svg>
    <span className="cv-row" aria-label={'bgroop: '+phrase} role="img">
      <svg className="cv-full" viewBox="0 0 1426.97 488.36">{use}</svg>
      <svg className="cv-a" viewBox="0 0 616.5 488.36">{use}</svg>
      <svg className="cv-o cv-o1" viewBox="616.5 0 260 488.36"><mask id={n+'-m1'} maskUnits="userSpaceOnUse" x="616.5" y="0" width="260" height="488.36"><rect x="616.5" y="0" width="260" height="488.36" fill="#fff"/><g transform="translate(744.9 244.1)"><g className="cut cut-s"><circle cx="107.7" cy="126.0" r="140" fill="#000"/></g><g className="cut cut-e"><circle cx="107.7" cy="-126.0" r="140" fill="#000"/></g></g></mask><circle className="ring" cx="744.9" cy="244.1" r="93.8" mask={'url(#'+n+'-m1)'}/></svg>
      <span className="cv-mid"><span className="cv-word">{phrase}</span></span>
      <svg className="cv-o cv-o2" viewBox="876.5 0 264 488.36"><mask id={n+'-m2'} maskUnits="userSpaceOnUse" x="876.5" y="0" width="264" height="488.36"><rect x="876.5" y="0" width="264" height="488.36" fill="#fff"/><g transform="translate(1008.4 244.1)"><g className="cut cut-s"><circle cx="-107.7" cy="-126.0" r="140" fill="#000"/></g><g className="cut cut-e"><circle cx="-107.7" cy="126.0" r="140" fill="#000"/></g></g></mask><circle className="ring" cx="1008.4" cy="244.1" r="93.8" mask={'url(#'+n+'-m2)'}/></svg>
      <svg className="cv-c" viewBox="1140.5 0 286.47 488.36">{use}</svg>
    </span>
    <span className="cv-measure" aria-hidden="true">{phrase}</span>
    {hint?<span className="cv-hint gone" aria-hidden="true">{hint}</span>:null}
  </div>;
}

export { LogoCover };
