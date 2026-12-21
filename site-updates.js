// 地點座標與站點資料集中維護。餅舖標記為中興路一段 26 巷入口位置。
const mapPlaces = [
  {id:'fiber', lat:24.0999227, lng:120.6859648, address:'勝利二路 1 號', closed:'週一休館', hours:'週二至週日 09:00–17:00', source:'https://mofia.taichung.gov.tw/BusinessHours', bike:0},
  {id:'culture', lat:24.09812, lng:120.67725, address:'新興路 2 號', closed:'週一休館，假日異動請先確認', hours:'週二至週日 09:00–12:00、14:00–17:00', source:'https://travel.taichung.gov.tw/zh-cn/attractions/intro/527', bike:1},
  {id:'oldstreet', lat:24.095754, lng:120.677404, address:'大里街，福興宮周邊', closed:'街區全天可散步', hours:'沿街店家各自營業', source:'https://journey.tw/dali-street/', bike:2},
  {id:'bakery', lat:24.0822343, lng:120.7000841, address:'中興路一段 26 巷 27 號（地圖標示巷口）', closed:'週六、週日及國定假日公休', hours:'平日 08:30–17:30，營業須先電話確認', source:'https://ysfa.com.tw/', bike:3},
  {id:'river', lat:24.1165642, lng:120.6738139, address:'環河路與爽文路交叉口周邊', closed:'戶外水岸無固定公休日', hours:'留意現場封閉與天候公告', source:null, bike:4}
];
// YouBike 官方站點基本資料，座標為站點位置，距離為直線估計。
const mapBikes = [
  {name:'臺中市纖維工藝博物館', address:'勝利二路口／德芳南一街（西南側）', lat:24.10036, lng:120.68707},
  {name:'臺中市立圖書館大里大新分館', address:'大新街 36-1 號', lat:24.09953, lng:120.67845},
  {name:'大里高中', address:'國中路 356 號對側人行道', lat:24.09461, lng:120.67818},
  {name:'瑞城公園', address:'中興路一段 26 巷／美村路口（東北側）', lat:24.08315, lng:120.70425},
  {name:'環河爽文路口', address:'環河路／爽文路口（西北側）', lat:24.116395, lng:120.674155}
];
const bikeSource = 'https://www.youbike.com.tw/region/i/';
places.forEach(p => {
  const info = mapPlaces.find(x => x.id === p.id);
  p.name = p.id === 'bakery' ? '顏新發餅舖' : p.name;
  info.name = p.name;
  p.bike = mapBikes[info.bike].name;
  p.transit = `附近 YouBike 站為${p.bike}，站位請參考下方集章地圖。`;
  if (p.id === 'culture') p.story = '大里杙文化館原為日治時期的保正集會所，建於 1929 年。1999 年配合老街風貌再造整建為文化館，展出大里史料與文物，並不定期規劃特展。';
  if (p.id === 'oldstreet') p.story = '大里杙曾因河運形成商業聚落。走進亭仔腳街屋，還能看見慶源堂等老宅，以及通往福興宮的街巷。河道變遷後，街區逐漸回到居民的日常。';
  if (p.id === 'bakery') {
    p.bus = '中興路一段沿線站牌'; p.walk = '依下車站點';
    p.tip = '不一定營業，出發前請先打 04-2492-8611 確認';
    p.story = '顏新發餅舖延續百年糕餅製作歷史。店面位於中興路一段巷內，前往前請先電話確認是否營業及是否可零售。';
    p.transit = '可先查詢中興路一段沿線公車，或由瑞城公園 YouBike 站接駁。餅舖與大里杙老街有一段距離，請預留移動時間。';
    p.tags = ['#百年糕餅','#散步點心'];
  }
});
Object.values(routes).forEach(route => route.forEach(row => {
  if (row[2] === '在地老餅舖') {
    row[2] = '顏新發餅舖'; row[3] = '轉乘公車或 YouBike，預留接駁時間';
    row[4] = '餅舖位於中興路一段，與老街有一段距離。營業不一定，請先致電 04-2492-8611 確認。';
  }
}));
// 基礎頁面已先完成初次繪製，資料更新後同步重繪。
routes.half[2] = ['11:10','找一份散步點心','老街周邊店家','步行，依現場店家選擇','沿街挑一份點心，店家營業時間請以現場為準。'];
renderRoute('half');
renderStamps();
renderPlaces = function() {
  const root = document.querySelector('#places-grid');
  root.innerHTML = places.map((p,i) => {
    const info = mapPlaces[i];
    return `<article class="place-card" tabindex="0" role="button" data-place="${p.id}" aria-label="查看${p.name}詳細資訊"><div class="place-art" data-mark="${p.mark}"></div><div class="place-body"><div class="place-kicker"><span>0${i+1} / WALKING STOP</span>${['fiber','culture','bakery'].includes(p.id)?`<span class="status ${openToday(p)?'':'closed'}">● ${p.id==='bakery'?'營業請先致電':openToday(p)?'今日開放':'今日公休'}</span>`:''}</div><h3>${p.name}</h3><div class="place-facts"><span class="badge red">◷ ${p.stay}</span>${p.tags.map(t=>`<span class="badge blue">${t}</span>`).join('')}</div><p class="place-hours">● ${info.closed}</p><p class="place-transit">公車 ${p.bus}・步行 ${p.walk}<br>🚲 ${p.bike}</p><p class="place-reminder">✳ ${p.tip}</p><span class="place-open">點我看故事 ↗</span></div></article>`;
  }).join('');
  root.querySelectorAll('.place-card').forEach(card => {
    const show = () => showPlace(card.dataset.place);
    card.addEventListener('click',show);
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}});
  });
};
showPlace = function(id) {
  const p = places.find(x=>x.id===id), info = mapPlaces.find(x=>x.id===id);
  if (!p || !info) return;
  const sourceLabel = p.id==='oldstreet'?'閱讀老街介紹 ↗':'查看官方資訊 ↗';
  document.querySelector('#modal-content').innerHTML = `<p class="eyebrow">WALKING STOP · ${String(places.indexOf(p)+1).padStart(2,'0')}</p><h2>${p.name}</h2><p class="modal-subtitle">建議停留 ${p.stay}</p><div class="modal-facts">${p.tags.map(t=>`<span class="badge red">${t}</span>`).join('')}</div><p class="modal-story">${p.story}</p><p class="modal-tip"><strong>開放時間</strong><br>${info.closed}<br>${info.hours}<br>${info.source?`<a href="${info.source}" target="_blank" rel="noopener">${sourceLabel}</a> · `:''}<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name+' 台中大里')}" target="_blank" rel="noopener">Google 地圖 ↗</a></p><p class="modal-tip"><strong>地址與交通</strong><br>臺中市大里區${info.address}<br>${p.transit}</p><p class="modal-tip">${p.tip}</p><p class="eyebrow">可至收集印章區手動蓋章</p>`;
  document.querySelector('#place-modal').showModal();
};
renderPlaces();

document.querySelector('#full-route-link').addEventListener('click', () => {
  document.querySelector('.route-tab[data-route="full"]').click();
});

// 本機向量底圖使用簡化後的 OpenStreetMap 道路資料。
const svgNS='http://www.w3.org/2000/svg';
let baseGroup, labelGroup;
function prepareOfflineMap(){
  const svg=document.querySelector('#map-base');
  const styles={
    park:{fill:'#c9d9bd',stroke:'none'},
    water:{fill:'#b7d6e1',stroke:'none'},
    stream:{fill:'none',stroke:'#a4c9d8','stroke-width':3},
    street:{fill:'none',stroke:'#faf7ef','stroke-width':2.5},
    path:{fill:'none',stroke:'#b9ad98','stroke-width':1,'stroke-dasharray':'3 3'},
    secondary:{fill:'none',stroke:'#f4dba0','stroke-width':4},
    major:{fill:'none',stroke:'#edbb83','stroke-width':5.5}
  };
  baseGroup=document.createElementNS(svgNS,'g');
  for(const [type,style] of Object.entries(styles)){
    const path=document.createElementNS(svgNS,'path');
    path.setAttribute('d',daliMapData.features.filter(f=>f.t===type).map(f=>f.d).join(' '));
    path.setAttribute('vector-effect','non-scaling-stroke');
    path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');
    Object.entries(style).forEach(([k,v])=>path.setAttribute(k,v));
    baseGroup.append(path);
  }
  labelGroup=document.createElementNS(svgNS,'g');
  svg.append(baseGroup,labelGroup);
}
function drawOfflineMap(left,top,w,h){
  const scale=2**(mapZoom-14), ox=daliMapData.origin[0]*2**mapZoom-left, oy=daliMapData.origin[1]*2**mapZoom-top;
  baseGroup.setAttribute('transform',`translate(${ox} ${oy}) scale(${scale})`);
  labelGroup.replaceChildren();
  const used=[], names=new Set();
  const candidates=daliMapData.features.filter(f=>f.n&&(f.t==='major'||(mapZoom>13.5&&f.t==='secondary')||(mapZoom>15.5&&f.t==='street'))).sort((a,b)=>({major:0,secondary:1,street:2}[a.t]-{major:0,secondary:1,street:2}[b.t]));
  for(const f of candidates){
    const x=ox+f.x*scale,y=oy+f.y*scale,half=f.n.length*5.5+5;
    if(x<half||x>w-half||y<14||y>h-14||names.has(f.n)||used.some(r=>Math.abs(x-r.x)<half+r.half&&Math.abs(y-r.y)<19))continue;
    const text=document.createElementNS(svgNS,'text');text.setAttribute('x',x);text.setAttribute('y',y);
    text.setAttribute('text-anchor','middle');text.setAttribute('class','map-road-label');text.textContent=f.n;
    labelGroup.append(text);used.push({x,y,half});names.add(f.n);
  }
}
let mapZoom, mapCenter, selectedMap = null;
// 底圖載入失敗時保留各景點的外部地圖入口。
try {
prepareOfflineMap();

// 以 Web Mercator 投影放置底圖與標記，縮放時保持地理位置一致。
const mapView = document.querySelector('#stamp-map-view');
// 地圖底圖已隨網站一起部署。
const markerLayer = document.querySelector('#map-markers');
const busStops = [{name:"纖維博物館（中興路）",lat:24.09992,lng:120.68596,route:"158"},{name:"大里運動公園",lat:24.1015,lng:120.689,route:"50"}];
const allMapPoints = [...mapPlaces.map((p,i)=>({...p,label:String(i+1),kind:'place'})), ...mapBikes.map((p,i)=>({...p,label:String.fromCharCode(65+i),kind:'bike'})), ...busStops.map((p,i)=>({...p,label:'B'+(i+1),kind:'bus'}))];
function projectPoint(lat,lng,z) {
  const size = 256 * 2**z, sin = Math.sin(lat*Math.PI/180);
  return [(lng+180)/360*size,(0.5-Math.log((1+sin)/(1-sin))/(4*Math.PI))*size];
}
function fitMap() {
  const w=mapView.clientWidth,h=mapView.clientHeight;
  if(!w||!h)return;
  const pts=allMapPoints.map(p=>projectPoint(p.lat,p.lng,0));
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
  mapZoom=Math.max(11,Math.min(16,Math.log2(Math.min((w-64)/(maxX-minX),(h-64)/(maxY-minY)))));
  mapCenter=[(minX+maxX)/2,(minY+maxY)/2]; selectedMap=null; drawMap();
}
function drawMap() {
  const w=mapView.clientWidth,h=mapView.clientHeight,z=Math.floor(mapZoom),scale=2**(mapZoom-z),size=256*scale;
  const cx=mapCenter[0]*2**mapZoom,cy=mapCenter[1]*2**mapZoom,left=cx-w/2,top=cy-h/2;
  const x0=Math.floor(left/size),x1=Math.floor((left+w)/size),y0=Math.floor(top/size),y1=Math.floor((top+h)/size);
  drawOfflineMap(left,top,w,h);
  markerLayer.innerHTML='';
  const leaders=document.createElementNS(svgNS,'svg');
  leaders.setAttribute('class','map-leaders');
  const placed=[];
  markerLayer.append(leaders);
  allMapPoints.forEach(p=>{
    const pos=projectPoint(p.lat,p.lng,mapZoom),btn=document.createElement('button');
    const x=pos[0]-left,y=pos[1]-top;
    if(x < -16 || x > w+16 || y < -16 || y > h+16)return;
    let px=x,py=y;
    // 鄰近標記稍微錯開，細線仍指向實際座標。
    for(let i=0;i<25;i++){
      const angle=i*Math.PI/4, radius=i===0?0:24+Math.floor((i-1)/8)*18;
      const tx=Math.max(16,Math.min(w-16,x+Math.cos(angle)*radius));
      const ty=Math.max(16,Math.min(h-16,y+Math.sin(angle)*radius));
      if(placed.every(q=>Math.hypot(q.x-tx,q.y-ty)>=32)){px=tx;py=ty;break;}
    }
    placed.push({x:px,y:py});
    if(Math.hypot(px-x,py-y)>2){
      const line=document.createElementNS(svgNS,'line');
      Object.entries({x1:x,y1:y,x2:px,y2:py}).forEach(([k,v])=>line.setAttribute(k,v));
      leaders.append(line);
    }
    btn.className=`map-pin ${p.kind}`;btn.textContent=p.label;btn.title=p.name;
    btn.setAttribute('aria-label',`${p.kind==='place'?'景點':p.kind==='bus'?'公車站':'YouBike 站'} ${p.name}`);
    Object.assign(btn.style,{left:`${px}px`,top:`${py}px`});
    btn.addEventListener('click',()=>selectMap(p));markerLayer.append(btn);
  });
}
function selectMap(p) {
  mapZoom=16;mapCenter=projectPoint(p.lat,p.lng,0);selectedMap=p;drawMap();
  document.querySelector('#map-selection').textContent=`${p.kind==='place'?'景點':p.kind==='bus'?'公車站':'YouBike 站'} ${p.label} · ${p.name}`;
}
document.querySelector('#map-fit').addEventListener('click',()=>{fitMap();document.querySelector('#map-selection').textContent='選擇地圖標記或下方清單查看位置';});
document.querySelectorAll('[data-map-zoom]').forEach(b=>b.addEventListener('click',()=>{mapZoom=Math.max(11,Math.min(18,mapZoom+Number(b.dataset.mapZoom)));drawMap();}));
document.querySelector('#map-legend').innerHTML=mapPlaces.map((p,i)=>`<li><button type="button" data-map-place="${i}"><b>${i+1}</b><span>${places[i].name}<small>${p.address}</small></span></button><button type="button" data-map-bike="${i}"><b>${String.fromCharCode(65+i)}</b><span>YouBike ${mapBikes[i].name}<small>${mapBikes[i].address}</small></span></button></li>`).join('')+busStops.map((p,i)=>`<li><button type="button" data-map-bus="${i}"><b>B${i+1}</b><span>${p.name}<small>${p.route} 路・位置為景點附近示意</small></span></button></li>`).join('');
document.querySelectorAll('[data-map-place]').forEach(b=>b.addEventListener('click',()=>selectMap(allMapPoints[Number(b.dataset.mapPlace)])));
document.querySelectorAll('[data-map-bike]').forEach(b=>b.addEventListener('click',()=>selectMap(allMapPoints[5+Number(b.dataset.mapBike)])));
document.querySelectorAll('[data-map-bus]').forEach(b=>b.addEventListener('click',()=>selectMap(allMapPoints[10+Number(b.dataset.mapBus)])));
if('ResizeObserver' in window)new ResizeObserver(fitMap).observe(mapView);else window.addEventListener('resize',fitMap);fitMap();
let dragStart = null;
mapView.addEventListener('pointerdown', e => {
  if(e.target.closest('button') || e.button !== 0) return;
  dragStart={x:e.clientX,y:e.clientY,center:[...mapCenter]};
  mapView.setPointerCapture(e.pointerId);mapView.classList.add('dragging');
});
mapView.addEventListener('pointermove', e => {
  if(!dragStart)return;
  const scale=2**mapZoom;
  mapCenter=[dragStart.center[0]-(e.clientX-dragStart.x)/scale,dragStart.center[1]-(e.clientY-dragStart.y)/scale];
  drawMap();
});
function endMapDrag(){dragStart=null;mapView.classList.remove('dragging');}
mapView.addEventListener('pointerup',endMapDrag);
mapView.addEventListener('pointercancel',endMapDrag);

} catch(error) {
  console.error('交通地圖初始化失敗',error);
  document.querySelector('#map-fallback').hidden=false;
  document.querySelector('#stamp-map-view').hidden=true;
  document.querySelectorAll('.map-controls').forEach(el=>el.hidden=true);
  document.querySelector('#map-legend').innerHTML=mapPlaces.map((p,i)=>
    '<li><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(p.lat+','+p.lng)+'">'+places[i].name+' ↗</a> · <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(mapBikes[i].lat+','+mapBikes[i].lng)+'">YouBike '+mapBikes[i].name+' ↗</a></li>'
  ).join('');
}
// 古今照片使用固定畫面裁切，滑桿只調整可見範圍。
const photoRange=document.querySelector('.compare-range'),pastPhoto=document.querySelector('.past-photo');
photoRange.addEventListener('input',()=>{pastPhoto.style.width='100%';pastPhoto.style.clipPath=`inset(0 ${100-Number(photoRange.value)}% 0 0)`;});
