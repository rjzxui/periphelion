'use client';
import {Canvas,useFrame} from '@react-three/fiber';
import {useMemo,useRef} from 'react';
import * as THREE from 'three';
import {planets} from '../lib/planets';
import {S} from '../lib/store';

const V=(...a)=>new THREE.Vector3(...a);
export const world=planets.map((p,i)=>({...p,i,side:i%2?-1:1,R:2+p.size*3,pos:V(i%2?-10:10,Math.sin(i)*3,-70*(i+1))}));
const noise=`float h(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.545);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*n(p);p*=2.07;a*=.5;}return v;}`;
const vert=`varying vec3 p,N,W;void main(){p=normalize(position);N=normalize(mat3(modelMatrix)*normal);W=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(W,1.);}`;
const surf=noise+`uniform vec3 a,b,L;uniform float kind,bands,t;varying vec3 p,N,W;
void main(){vec3 E=normalize(cameraPosition-W);float r=fbm(p*3.+kind);
float g=fbm(vec3(p.y*9.+fbm(p*4.+t*.02)*1.6,kind,0.));
vec3 c=mix(a,b,smoothstep(.25,.75,mix(r,g,bands)));
if(kind<.5||kind==3.){c*=.65+.7*fbm(p*14.);c*=1.-.35*smoothstep(.62,.75,n(p*9.));}
if(kind==2.){float land=smoothstep(.5,.53,r);c=mix(a*(.8+.4*n(p*8.)),mix(vec3(.08,.2,.07),vec3(.45,.34,.18),fbm(p*9.)),land);
c=mix(c,vec3(.95),max(smoothstep(.82,.9,abs(p.y)),smoothstep(.5,.75,fbm(p*5.+vec3(t*.03,0.,0.)))));}
if(kind==3.)c=mix(c,vec3(.93),smoothstep(.88,.92,abs(p.y)));
if(kind==4.){float s=length((p-normalize(vec3(.3,-.35,.9)))*vec3(1.,2.,1.));c=mix(vec3(.62,.2,.1),c,smoothstep(.2,.36,s));}
float l=smoothstep(-.12,.85,dot(N,L));
vec3 night=kind==2.?vec3(1.,.7,.3)*step(.72,n(p*40.))*smoothstep(.5,.55,r)*(1.-l):vec3(0.);
float spec=kind==2.?pow(max(dot(reflect(-L,N),E),0.),30.)*(1.-smoothstep(.49,.52,r)):0.;
float rim=pow(1.-max(dot(N,E),0.),2.5);
gl_FragColor=vec4(c*(.015+1.2*l)+b*rim*l*.8+spec+night*.7,1.);}`;
const glow=`uniform vec3 b,L;uniform float k;varying vec3 p,N,W;void main(){vec3 E=normalize(cameraPosition-W);
float f=pow(max(.0,-dot(N,E))*2.2,3.);gl_FragColor=vec4(b,min(f,1.)*k*smoothstep(-.5,.7,dot(N,L)));}`;
const ring=noise+`uniform vec3 b;varying vec3 p;varying float d;void main(){
float x=smoothstep(.55,1.,d);float a=fbm(vec3(d*28.,0.,0.))*step(.57,d)*(1.-step(.99,d))*(1.-.9*step(.78,d)*(1.-step(.81,d)));
gl_FragColor=vec4(b*(.6+x*.5),a*1.4);}`;
const ringV=`uniform float R;varying vec3 p;varying float d;void main(){p=position;d=length(position.xy)/(R*2.3);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
const sky=noise+`uniform vec3 tint;uniform float t;varying vec3 p;void main(){float w=fbm(p*2.5+t*.004);float m=fbm(p*3.+w*2.);
gl_FragColor=vec4(.004+tint*pow(smoothstep(.35,.85,m),2.)*.5+vec3(.02,.03,.08)*w*w,1.);}`;
const dustV=`uniform float v;void main(){vec3 q=position;q.z=mod(q.z-cameraPosition.z,120.)-110.+cameraPosition.z;
vec4 m=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp((60.+v*500.)/-m.z,1.,9.);}`;

function Planet({w}){
 const g=useRef(),m=useRef(),hot=useRef(false);
 const u=useMemo(()=>({a:{value:new THREE.Color(w.c1)},b:{value:new THREE.Color(w.c2)},L:{value:V(-w.side*.75,.35,.55).normalize()},
  kind:{value:w.i},bands:{value:w.bands},t:{value:0},k:{value:.8},R:{value:w.R}}),[w]);
 useFrame((_,d)=>{u.t.value+=d;m.current.rotation.y=u.t.value*.04+S.p*1.4;
  u.k.value=THREE.MathUtils.damp(u.k.value,hot.current?1.7:.8,5,d);
  g.current.scale.setScalar(THREE.MathUtils.damp(g.current.scale.x,hot.current&&S.dive<0?1.04:1,5,d));});
 const hover=on=>{hot.current=on;document.body.classList.toggle('hot',on);};
 return <group position={w.pos}><group ref={g}>
  <mesh ref={m} onPointerOver={()=>hover(true)} onPointerOut={()=>hover(false)}
   onClick={e=>{if(!e.nativeEvent.target.closest('button'))S.go?.(w.i);}}>
   <sphereGeometry args={[w.R,128,128]}/><shaderMaterial vertexShader={vert} fragmentShader={surf} uniforms={u}/></mesh>
  <mesh scale={1.12} raycast={()=>{}}><sphereGeometry args={[w.R,64,64]}/>
   <shaderMaterial vertexShader={vert} fragmentShader={glow} uniforms={u} side={THREE.BackSide} transparent blending={THREE.AdditiveBlending} depthWrite={false}/></mesh>
  {w.i===5&&<mesh rotation={[-1.25,.25,0]} raycast={()=>{}}><ringGeometry args={[w.R*1.25,w.R*2.3,160]}/>
   <shaderMaterial vertexShader={ringV} fragmentShader={ring} uniforms={u} transparent side={THREE.DoubleSide} depthWrite={false}/></mesh>}
 </group></group>;
}

function Belt(){
 const ref=useRef();
 const rocks=useMemo(()=>Array.from({length:700},()=>{const a=Math.random()*6.283,r=9+Math.random()**2*40,o=new THREE.Object3D();
  o.position.set(Math.cos(a)*r,Math.sin(a)*r*.45,-315+(Math.random()-.5)*35);o.rotation.set(a,r,a*2);o.scale.setScalar(.1+Math.random()**4*1.4);o.updateMatrix();return o.matrix;}),[]);
 return <instancedMesh ref={m=>{if(m){rocks.forEach((x,i)=>m.setMatrixAt(i,x));m.instanceMatrix.needsUpdate=true;}ref.current=m;}} args={[null,null,700]}>
  <dodecahedronGeometry/><meshStandardMaterial color="#8a7a6b" flatShading/></instancedMesh>;
}

function shot(i,wide,pos,tgt){
 if(i===0){pos.set(0,0,30);tgt.set(0,0,0);return;}
 if(i===9){pos.set(0,34,-700);tgt.set(0,0,-300);return;}
 const w=world[i-1],{x,y,z}=w.pos,dx=wide?w.side*w.R*1.3:0;
 pos.set(x-dx,y+w.R*.3,z+w.R*(wide?3.6:6));tgt.set(x-dx,y-(wide?0:w.R*1.4),z);
}

function Journey(){
 const sun=useRef(),bg=useRef();
 const v=useMemo(()=>({a:V(),b:V(),c:V(),d:V(),look:V(),tint:new THREE.Color()}),[]);
 const su=useMemo(()=>({t:{value:0},v:{value:0},tint:{value:new THREE.Color('#7a2b10')}}),[]);
 const dust=useMemo(()=>Float32Array.from({length:7500},(_,i)=>(Math.random()-.5)*(i%3===2?120:90)),[]);
 const stars=useMemo(()=>{const a=new Float32Array(12000);for(let i=0;i<12000;i+=3)V().randomDirection().multiplyScalar(250+Math.random()*100).toArray(a,i);return a;},[]);
 useFrame(({camera,pointer,size},d)=>{
  const wide=size.width>760,i=Math.min(Math.floor(S.p),8),f=THREE.MathUtils.smootherstep(S.p-i,0,1);
  su.t.value+=d;su.v.value=Math.min(Math.abs(S.v)/80,1);
  shot(i,wide,v.a,v.b);shot(i+1,wide,v.c,v.d);v.a.lerp(v.c,f);v.b.lerp(v.d,f);v.a.y+=Math.sin(f*Math.PI)*5;
  if(S.dive>=0){const w=world[S.dive];v.a.set(w.pos.x,w.pos.y+w.R*.82,w.pos.z+w.R*.95);v.b.set(w.pos.x,w.pos.y+w.R*.72,w.pos.z-w.R);}
  v.a.x+=pointer.x*.8;v.a.y+=pointer.y*.5+Math.sin(su.t.value*.3)*.2;
  const k=1-Math.exp(-(S.dive>=0?2:4)*d);
  camera.position.lerp(v.a,k);v.look.lerp(v.b,k);camera.lookAt(v.look);
  camera.fov=THREE.MathUtils.damp(camera.fov,45+su.v.value*22,4,d);camera.updateProjectionMatrix();
  const near=world[Math.max(0,Math.min(7,Math.round(S.p)-1))];
  su.tint.value.lerp(v.tint.set(S.p<.5?'#7a2b10':near.c2).multiplyScalar(S.p<.5?1:.45),d);
  bg.current.position.copy(camera.position);sun.current.rotation.y+=d*.05;
 });
 return <>
  <ambientLight intensity={.15}/><directionalLight position={[-3,2,3]} intensity={2.5}/>
  <group ref={bg}><mesh raycast={()=>{}}><sphereGeometry args={[400,32,32]}/><shaderMaterial vertexShader={vert} fragmentShader={sky} uniforms={su} side={THREE.BackSide} depthWrite={false}/></mesh>
   <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[stars,3]}/></bufferGeometry><pointsMaterial size={.8} color="#cdd8ff"/></points></group>
  <points frustumCulled={false}><bufferGeometry><bufferAttribute attach="attributes-position" args={[dust,3]}/></bufferGeometry>
   <shaderMaterial vertexShader={dustV} fragmentShader="void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.7,.8,1.,smoothstep(.5,0.,d)*.6);}" uniforms={su} transparent depthWrite={false}/></points>
  <group ref={sun} position={[0,-17,-25]}>
   <mesh><sphereGeometry args={[13,96,96]}/><shaderMaterial vertexShader={vert} uniforms={su} fragmentShader={noise+`uniform float t;varying vec3 p,N,W;void main(){float f=fbm(p*7.+fbm(p*4.+t*.1));float r=pow(1.-max(dot(N,normalize(cameraPosition-W)),0.),2.);gl_FragColor=vec4(mix(vec3(.8,.15,.01),vec3(1.,.85,.45),smoothstep(.3,.7,f))+r*vec3(1.,.5,.1),1.);}`}/></mesh>
   {[1.02,1.04,1.06,1.085,1.11,1.14,1.18].map(s=><mesh key={s} scale={s}><sphereGeometry args={[13,48,48]}/><meshBasicMaterial color="#ff6a14" transparent opacity={.035} blending={THREE.AdditiveBlending} depthWrite={false}/></mesh>)}
  </group>
  {world.map(w=><Planet key={w.id} w={w}/>)}<Belt/>
 </>;
}
export default function Scene({onReady}){
 return <Canvas onCreated={onReady} fallback={<p>This journey needs WebGL.</p>} style={{position:'fixed',inset:0}} dpr={[1,1.5]} camera={{fov:45,far:1400,position:[0,0,60]}} eventSource={document.body} eventPrefix="client"><Journey/></Canvas>;
}
