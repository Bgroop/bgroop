import React from 'react';
function HeroMix({style}){
  return <video src="assets/photos/hero-loop.mp4" poster="assets/photos/hero-people.jpg" autoPlay muted loop playsInline preload="auto" style={style}></video>;
}

export { HeroMix };
