// id, name, orbit, size, speed, colors, bands, AU, day, year, temp, line, discovery
const raw = [
 ['mercury','Mercury',6,.38,.16,'#4d4742','#b7aca0',0,.39,'176 Earth days','88 days','−180 to 430 °C','A scarred iron heart in a thin rock shell.','Water ice survives in polar craters that never see sunlight.'],
 ['venus','Venus',8.6,.72,.12,'#a5642a','#f1d9a0',.4,.72,'243 days per spin','225 days','465 °C','It turns backwards under a crushing sky.','Radar from the Magellan orbiter mapped the surface through the clouds.'],
 ['earth','Earth',11.4,.78,.1,'#0d3b73','#7da56a',0,1,'24 hours','365 days','15 °C average','The one world we know that looks back.','Explorer 1 helped reveal belts of trapped radiation around us in 1958.'],
 ['mars','Mars',14.2,.52,.085,'#6e2a18','#d8804e',0,1.52,'24.6 hours','687 days','−65 °C average','Rust, silence and very old riverbeds.','Curiosity found that Gale Crater once held lakes.'],
 ['jupiter','Jupiter',19,2,.05,'#8a5f43','#ead9bd',1,5.2,'9.9 hours','11.9 years','−110 °C','A storm system the size of a small solar system.','Galileo saw four moons circling it in 1610.'],
 ['saturn','Saturn',25,1.65,.037,'#a9844f','#f0dfb2',.8,9.58,'10.7 hours','29 years','−140 °C','Wide rings, mostly ice, remarkably thin.','Cassini caught the moon Enceladus venting water into space.'],
 ['uranus','Uranus',30.5,1.15,.026,'#5aa7ad','#bfe6e4',.15,19.2,'17 hours','84 years','−195 °C','Tipped on its side, it rolls around the Sun.','Its faint rings were found in 1977 as it passed before a star.'],
 ['neptune','Neptune',35.5,1.1,.02,'#1b3a9a','#6f9fe8',.35,30.05,'16 hours','165 years','−200 °C','Found with mathematics before anyone saw it.','Voyager 2 saw geysers erupting on its moon Triton in 1989.'],
];
export const planets = raw.map(([id,name,orbit,size,speed,c1,c2,bands,au,day,year,temp,line,found],i)=>
 ({id,name,orbit,size,speed,c1,c2,bands,au,day,year,temp,line,found,phase:i*2.4}));
