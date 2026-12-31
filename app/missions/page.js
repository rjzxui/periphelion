const log=[
 ['1977','Voyager 1','Passed Jupiter and Saturn, then carried on into interstellar space.'],
 ['1997','Cassini','Spent 13 years orbiting Saturn and delivered the Huygens probe to Titan.'],
 ['2006','New Horizons','Made the first close flyby of Pluto in 2015.'],
 ['2020','Perseverance','Gathers rock cores from an ancient river delta on Mars.'],
 ['2021','James Webb','Studies the early universe in infrared light.'],
 ['2024','Europa Clipper','Is on its way to study an ocean moon of Jupiter.'],
];
export default function Missions(){return <main className="missions"><h1>Sent ahead</h1>
 {log.map(([y,n,t])=><article key={n}><time>{y}</time><div><h3>{n}</h3><p>{t}</p></div></article>)}</main>;}
