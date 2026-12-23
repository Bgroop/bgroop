import React from 'react';
import { Propuesta } from './site/Propuesta.jsx';
import { BrandCursor, PageChrome, SiteHeader, Hero, Grupo, Ecosistema, Servicios, Equipo, PorQue, Bitacora, Trabaja, SiteFooter } from './site/Sections.jsx';

export default function App() {
  return <><BrandCursor/><PageChrome/><SiteHeader/><main><Hero/><Propuesta/><Grupo/><Ecosistema/><Servicios/><Equipo/><PorQue/><Bitacora/><Trabaja/></main><SiteFooter/></>;
}
