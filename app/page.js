'use client';
import dynamic from 'next/dynamic';
import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {planets} from '../lib/planets';
import {S} from '../lib/store';
const Scene=dynamic(()=>import('../components/Scene'),{ssr:false});

export default function Home(){
 const root=useRef(),cur=useRef(),audio=useRef(),api=useRef({});
 const [dive,setDive]=useState(-1),[sound,setSound]=useState(false),[ready,setReady]=useState(false);

 function tone(f,dur=1.2){const a=audio.current;if(!a||a.ctx.state!=='running')return;
  const o=a.ctx.createOscillator(),g=a.ctx.createGain(),t=a.ctx.currentTime;
  o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f/3,t+dur);
  g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.ctx.destination);o.start();o.stop(t+dur);}
 function toggle(){
  if(!audio.current){const ctx=new AudioContext(),f=ctx.createBiquadFilter(),g=ctx.createGain();f.frequency.value=220;g.gain.value=.05;f.connect(g).connect(ctx.destination);
   const os=[55,82.6].map(hz=>{const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=hz;o.connect(f);o.start();return o;});audio.current={ctx,os};}
  else audio.current.ctx[sound?'suspend':'resume']();
  setSound(!sound);
 }

 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);
  history.scrollRestoration='manual';scrollTo(0,0);S.p=0;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis=new Lenis({lerp:calm?1:.075});
  const raf=t=>lenis.raf(t*1000);gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0);
  lenis.on('scroll',e=>{S.v=calm?0:e.velocity;ScrollTrigger.update();});
  let st,last=0;
  const ctx=gsap.context(()=>{
   const caps=gsap.utils.toArray('.cap');
   const tl=gsap.timeline({defaults:{ease:'power2.out'},scrollTrigger:{trigger:'.track',start:'top top',end:'bottom bottom',scrub:true,
    onUpdate:s=>{S.p=s.progress*9;const n=Math.round(S.p);
     if(n!==last){last=n;tone(440-n*30,.9);audio.current?.os.forEach((o,k)=>o.frequency.setTargetAtTime((k?82.6:55)*(1-n*.035),audio.current.ctx.currentTime,.8));}
     gsap.set('.line i',{scaleX:s.progress});}}});
   caps.forEach((c,i)=>{const h=c.querySelector('h2'),rest=c.querySelectorAll('p,button');
    if(i)tl.fromTo(c,{autoAlpha:0},{autoAlpha:1,duration:.2},i-.4)
     .fromTo(h,{yPercent:60,letterSpacing:'.2em',filter:'blur(20px)'},{yPercent:0,letterSpacing:'-.03em',filter:'blur(0px)',duration:.35},i-.4)
     .fromTo(rest,{y:30,opacity:0},{y:0,opacity:1,stagger:.04,duration:.2},i-.3);
    if(i<9)tl.to(c,{autoAlpha:0,scale:1.15,filter:'blur(16px)',duration:.25,ease:'power2.in'},i+.15);});
   tl.set({},{},9);st=tl.scrollTrigger;
  },root);
  api.current={enter:i=>{if(S.dive>=0)return;lenis.scrollTo(st.start+(st.end-st.start)*(i+1)/9,{immediate:true,force:true});lenis.stop();S.dive=i;setDive(i);tone(900,2);},
   leave:()=>{S.dive=-1;setDive(-1);lenis.start();tone(300,1);},restart:()=>lenis.scrollTo(0,{duration:6})};
  S.go=api.current.enter;
  const move=e=>{gsap.to(cur.current,{x:e.clientX,y:e.clientY,duration:.35,overwrite:true});
   root.current.querySelectorAll('button').forEach(b=>{const r=b.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,near=Math.hypot(x,y)<r.width*.8;
    gsap.to(b,{translate:near?`${x*.3}px ${y*.3}px`:'0px 0px',duration:.5});});};
  const key=e=>e.key==='Escape'&&S.dive>=0&&api.current.leave();
  addEventListener('pointermove',move);addEventListener('keydown',key);
  return()=>{ctx.revert();lenis.destroy();gsap.killTweensOf(cur.current);gsap.ticker.lagSmoothing(500,33);document.body.classList.remove('hot');S.dive=-1;S.go=null;gsap.ticker.remove(raf);removeEventListener('pointermove',move);removeEventListener('keydown',key);audio.current?.ctx.close();audio.current=null;};
 },[]);

 const w=planets[dive];
 return <div ref={root}>
  <Scene onReady={()=>setReady(true)}/>
  <div className={ready?'loader done':'loader'} aria-hidden="true">Perihelion</div>
  <div className="track"/>
  <div className={dive>=0?'stage gone':'stage'}>
   <div className="cap mid"><h2>Perihelion</h2><p>Scroll to leave the Sun behind.</p></div>
   {planets.map((p,i)=><div key={p.id} className={'cap '+(i%2?'right':'left')}>
    <h2>{p.name}</h2><p>{p.line}</p><button onClick={()=>api.current.enter(i)}>Enter atmosphere</button></div>)}
   <div className="cap mid"><h2>Look back.</h2><p>Everything you passed circles that one point of light.</p><button onClick={()=>api.current.restart()}>Fly home</button></div>
  </div>
  {w&&<div className="surface" key={w.id} style={{'--c':w.c2}}>
   <h2>{w.found}</h2>
   <p>{w.name}. A day lasts {w.day}, a year {w.year}. Temperature {w.temp}.</p>
   <button onClick={()=>api.current.leave()}>Return to orbit</button></div>}
  <button className="sound" aria-pressed={sound} onClick={toggle}>{sound?'Sound on':'Sound off'}</button>
  <div className="line"><i/></div><div ref={cur} className="cursor"><i/></div>
 </div>;
}
