'use client';
import {useState} from 'react';
import {planets} from '../../lib/planets';
const g=[.38,.91,1,.38,2.53,1.06,.89,1.14];
export default function Observatory(){
 const [i,set]=useState(3),[kg,setKg]=useState(70),p=planets[i];
 return <main className="obs"><h1>{Math.round(kg*g[i])}<small> kg</small></h1>
  <p>A {kg} kg body on Earth would read this on a scale calibrated for Earth, at {p.name}{i>3?'’s cloud tops':''}.</p>
  <label>Your weight on Earth<input type="range" min="20" max="150" value={kg} onChange={e=>setKg(+e.target.value)}/></label>
  <div className="orbs">{planets.map((q,j)=><button key={q.id} aria-pressed={i===j} onClick={()=>set(j)}>
   <i style={{background:`radial-gradient(circle at 30% 30%,${q.c2},${q.c1} 55%,#000 100%)`,width:14+q.size*26}}/>{q.name}</button>)}</div>
  <p>Sunlight reaches {p.name} in {(p.au*8.32).toFixed(1)} minutes.</p></main>;}
