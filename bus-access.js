const railPoints = [
  {name:'臺中車站',lat:24.1368,lng:120.6850,route:'158・50',query:'臺中車站 臺中市'},
  {name:'高鐵臺中站',lat:24.1126,lng:120.6159,route:'158',query:'高鐵臺中站'},
  {name:'大里・纖維博物館',lat:24.09992,lng:120.68596,route:'158',query:'纖維博物館 中興路 公車站'},
  {name:'大里運動公園',lat:24.1015,lng:120.689,route:'50',query:'大里運動公園 公車站'}
];
const railRoot=document.querySelector('#rail-overview');
if(railRoot){
 const points=railPoints.map(p=>({...p,x:45+(p.lng-120.61)/.085*510,y:34+(24.14-p.lat)/.045*222}));
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg');
 svg.setAttribute('viewBox','0 0 600 290');svg.setAttribute('class','rail-map');
 svg.setAttribute('role','img');svg.setAttribute('aria-label','臺中車站、高鐵臺中站與大里公車接駁位置示意圖');
 const add=(tag,attrs,parent=svg)=>{const el=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));parent.append(el);return el;};
 for(let x=30;x<600;x+=30)add('path',{d:'M'+x+' 0 V290',stroke:'#d9d1c3','stroke-width':1});
 for(let y=20;y<290;y+=30)add('path',{d:'M0 '+y+' H600',stroke:'#d9d1c3','stroke-width':1});
 for(const [a,b] of [[1,0],[0,2],[2,3]]){
  add('line',{x1:points[a].x,y1:points[a].y,x2:points[b].x,y2:points[b].y,stroke:'#4a6372','stroke-width':2,'stroke-dasharray':'5 5'});
 }
 points.forEach((p,i)=>{
  add('circle',{cx:p.x,cy:p.y,r:7,fill:i<2?'#4a6372':'#a64b3e',stroke:'#fff','stroke-width':2});
  const t=add('text',{x:i>1?p.x-12:p.x+12,y:p.y+(i===2?18:-9),'text-anchor':i>1?'end':'start',class:'rail-label'});t.textContent=p.name;
 });
 railRoot.append(svg);
 const list=document.createElement('div');list.className='rail-point-list';
 points.forEach(p=>{
  const a=document.createElement('a');a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.query);a.target='_blank';a.rel='noopener';
  a.textContent=p.name+' ↗';list.append(a);
 });
 railRoot.append(list);
 const note=document.createElement('p');note.className='source-note';note.textContent='位置與接駁關係示意，虛線不代表實際行車路徑。點選下方站名查看地圖。';railRoot.append(note);
}
