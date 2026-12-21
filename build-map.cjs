const fs=require('fs');
const raw=JSON.parse(fs.readFileSync('dali-map-raw.json','utf8'));
function project(lat,lng){const size=256*2**14,s=Math.sin(lat*Math.PI/180);return [(lng+180)/360*size,(.5-Math.log((1+s)/(1-s))/(4*Math.PI))*size]}
const origin=project(24.13,120.66);
function simplify(points,tol){
 if(points.length<3)return points;
 let max=0,idx=0;const a=points[0],b=points[points.length-1],dx=b[0]-a[0],dy=b[1]-a[1],len=dx*dx+dy*dy;
 for(let i=1;i<points.length-1;i++){let t=len?Math.max(0,Math.min(1,((points[i][0]-a[0])*dx+(points[i][1]-a[1])*dy)/len)):0;let d=(points[i][0]-a[0]-t*dx)**2+(points[i][1]-a[1]-t*dy)**2;if(d>max){max=d;idx=i}}
 if(max<=tol*tol)return [a,b];return [...simplify(points.slice(0,idx+1),tol).slice(0,-1),...simplify(points.slice(idx),tol)];
}
const features=[];
for(const el of raw.elements){
 if(!el.geometry||el.geometry.length<2)continue;
 const t=el.tags||{},h=t.highway;
 let type=t.natural==='water'?'water':t.leisure==='park'?'park':t.waterway?'stream':h?(['motorway','trunk','primary','motorway_link','trunk_link','primary_link'].includes(h)?'major':['secondary','tertiary','secondary_link','tertiary_link'].includes(h)?'secondary':['footway','path','cycleway','steps','pedestrian','track'].includes(h)?'path':'street'):null;
 if(!type)continue;
 const pts=simplify(el.geometry.filter(Boolean).map(p=>{const q=project(p.lat,p.lon);return [q[0]-origin[0],q[1]-origin[1]]}),.16);
 if(pts.length<2)continue;
 const round=n=>Math.round(n*10)/10;
 const d=pts.map((p,i)=>(i?'L':'M')+round(p[0])+' '+round(p[1])).join(' ')+(type==='water'||type==='park'?' Z':'');
 const mid=pts[Math.floor(pts.length/2)];
 features.push({t:type,d,...(t.name&&['major','secondary','street'].includes(type)?{n:t.name,x:round(mid[0]),y:round(mid[1])}:{})});
}
const obj={origin:origin.map(n=>n/2**14),features};
fs.writeFileSync('dali-map-data.js','// OpenStreetMap contributors · ODbL 1.0 · 道路與水域資料經簡化。\nconst daliMapData='+JSON.stringify(obj)+';\n');
console.log(features.length,fs.statSync('dali-map-data.js').size);

