// 景點、路線與籤語集中維護；狀態日期依訪客裝置的本地星期判斷（示範用）。
const places=[
{id:'fiber',name:'臺中市纖維工藝博物館',stay:'1.5 小時',bus:'纖維工藝博物館站',walk:'2 分鐘',bike:'周邊可借還',tags:['#當代工藝特展','#有冷氣好發呆'],tip:'免費參觀，館內有洗手間與飲水機',days:[0,2,3,4,5,6],story:'從一縷纖維，看見大里的手感日常。常設與特展把傳統織品工藝帶進當代生活，適合留一段不趕時間的室內散步。',transit:'抵達「纖維工藝博物館站」後步行約 2 分鐘。搭公車前先查詢當日班次。',mark:'織'},
{id:'culture',name:'大里杙文化館',stay:'40 分鐘',bus:'大里站',walk:'5 分鐘',bike:'大里區公所站',tags:['#清代河港歷史','#老照片故事'],tip:'建議先逛文化館再走老街，更有畫面感',days:[0,2,3,4,5,6],story:'循著老照片與地方記憶，認識曾經河船往來的大里杙。展覽空間不大，留心看一看街庄的舊地名，散步時會多一些熟悉感。',transit:'公車至大里站，步行約 5 分鐘；YouBike 可查大里區公所站。',mark:'史'},
{id:'oldstreet',name:'大里杙老街',stay:'40 分鐘',bus:'大里站',walk:'5 分鐘',bike:'大里區公所站',tags:['#安靜日常感','#老屋光影'],tip:'非喧鬧商業老街，適合慢慢拍轉角光影',days:[0,1,2,3,4,5,6],story:'老屋、廟埕與日常店家仍在街角各自生活。這裡不需要趕著打卡，走慢一點，看看門楣、窗花和午後光影就很好。',transit:'由大里站步行約 5 分鐘，文化館也可順路串連；街道請留意行人與住戶。',mark:'街'},
{id:'bakery',name:'在地老餅舖',stay:'20 分鐘',bus:'老街周邊步行可達',walk:'—',bike:'周邊可停靠',tags:['#單顆可買','#散步點心'],tip:'買一兩個漢餅或小點心，留著下午配河岸風景',days:[0,1,2,3,4,5,6],story:'老街散步途中，找一間在地餅舖帶份點心上路。店家營業時間各有不同，建議出發前確認；少量選購，也能把滋味留到河岸。',transit:'從老街步行可達；周邊停車或租借請依現場標示。',mark:'餅'},
{id:'river',name:'康橋水岸公園',stay:'1 小時',bus:'大里國光路沿線站牌',walk:'建議轉騎 YouBike',bike:'水岸周邊站點',tags:['#傍晚吹風','#適合寫筆記'],tip:'建議下午 4 點後前往，夕陽光影最舒服',days:[0,1,2,3,4,5,6],story:'把一天的步調交給水岸。樹影、風聲和寬闊的河岸空間，很適合坐下來寫幾行筆記，或只是放空一會兒。',transit:'大里國光路沿線站牌下車後，建議轉騎 YouBike 前往；返程先確認車站與班次。',mark:'水'}
];
const routes={half:[['09:30','抵達大里・先看一眼舊時光','大里杙文化館','公車至大里站，步行約 5 分鐘','用 40 分鐘認識河港聚落的故事。請先確認當日開館資訊。'],['10:20','轉進老街巷弄','大里杙老街','步行約 5 分鐘','放慢腳步看老屋光影，預留 40 分鐘，不必追著景點跑。'],['11:10','找一份散步點心','在地老餅舖','老街周邊步行可達','挑一兩個小點心，下午到水岸再慢慢享用。先確認店家營業時間。'],['12:00','在地歇腳・留白時間','周邊店家／街區','步行，依喜好選擇','安排午餐與休息，下午也可加訪纖維工藝博物館。']],full:[['09:30','從一縷纖維開始','臺中市纖維工藝博物館','公車至纖維工藝博物館站，步行約 2 分鐘','免費參觀，留 1.5 小時看展與休息；出發前確認開館時間。'],['11:15','走進河港聚落的記憶','大里杙文化館','依即時公車班次前往大里站，步行約 5 分鐘','搭車前確認班次，也可視天氣與路況規劃 YouBike 接駁。'],['12:00','老街散步與午間歇腳','大里杙老街','步行約 5 分鐘','看街屋門面與日常風景，留時間吃午餐、喝水。'],['13:30','把點心帶上路','在地老餅舖','老街周邊步行可達','買一兩個小點心。店家營業時間可能不同，出發前可先確認。'],['16:00','把午後留給水岸','康橋水岸公園','建議 YouBike 銜接，先看站點與即時車況','傍晚風景適合散步寫筆記；預留返程交通時間。']]};
const fortunes=['「大里杙」的「杙」，是以前用來繫住船隻的木樁喔。','下午四點的康橋水岸，風最涼，也最適合翻開筆記本。','今天選一條沒走過的小巷，讓轉角替你決定方向。','走累了就找個地方坐下來；旅行不需要每一分鐘都有安排。','抬頭看看老屋的屋脊，時間常常藏在細節裡。','買一顆小點心，留到河岸邊配風景一起享用。'];
const storageKey='dali-slow-walk-stamps-v1';let collected=new Set();try{collected=new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))}catch{collected=new Set()}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify([...collected]))}catch{const hint=document.querySelector('.stamp-instruction');if(hint)hint.textContent='目前無法儲存進度，重新整理後可能遺失。'}renderStamps()}function openToday(p){return p.days.includes(new Date().getDay())}
function renderPlaces(){const root=document.querySelector('#places-grid');root.innerHTML=places.map((p,i)=>`<article class="place-card" tabindex="0" role="button" data-place="${p.id}" aria-label="查看${p.name}詳細資訊"><div class="place-art" data-mark="${p.mark}"></div><div class="place-body"><div class="place-kicker"><span>0${i+1} / WALKING STOP</span><span class="status ${openToday(p)?'':'closed'}">● ${openToday(p)?'今日開放':'今日公休'}</span></div><h3>${p.name}</h3><div class="place-facts"><span class="badge red">◷ ${p.stay}</span><span class="badge blue">♧ ${p.tags[0]}</span><span class="badge">${p.tags[1]}</span></div><p class="place-transit">公車 ${p.bus}・步行 ${p.walk}<br>🚲 ${p.bike}</p><p class="place-reminder">✳ ${p.tip}</p><span class="place-open">點我看故事 ↗</span></div></article>`).join('');root.querySelectorAll('.place-card').forEach(card=>{const show=()=>showPlace(card.dataset.place);card.addEventListener('click',show);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}})})}
function showPlace(id){const p=places.find(x=>x.id===id);document.querySelector('#modal-content').innerHTML=`<p class="eyebrow">WALKING STOP · ${String(places.indexOf(p)+1).padStart(2,'0')}</p><h2>${p.name}</h2><p class="modal-subtitle"><span class="status ${openToday(p)?'':'closed'}">● ${openToday(p)?'今日開放':'今日公休'}</span>　建議停留 ${p.stay}</p><div class="modal-facts">${p.tags.map(t=>`<span class="badge red">${t}</span>`).join('')}<span class="badge blue">🚲 ${p.bike}</span></div><p class="modal-story">${p.story}</p><p class="modal-tip"><strong>無車交通提醒</strong><br>${p.transit}</p><p class="modal-tip"><strong>散步前記得</strong><br>${p.tip}</p><p class="eyebrow" style="margin:15px 0 0">可至收集印章區手動蓋章</p>`;document.querySelector('#place-modal').showModal()}
function renderRoute(key){document.querySelector('#route-content').innerHTML=routes[key].map(x=>`<article class="timeline-item"><span class="timeline-time">${x[0]} <span class="timeline-dot"></span></span><h3>${x[1]}</h3><p><strong>${x[2]}</strong><br>${x[4]}</p><span class="timeline-move">↗ ${x[3]}</span></article>`).join('')}
function renderStamps(){
  const list=document.querySelector('#stamp-list');if(!list)return;
  list.innerHTML=places.map(p=>`<div class="stamp-slot"><button type="button" class="stamp ${collected.has(p.id)?'collected':''}" data-stamp="${p.id}" aria-label="蓋下${p.name}印章" aria-pressed="${collected.has(p.id)}" title="${p.name}">${p.mark}<small>${collected.has(p.id)?'已收集':'未收集'}</small></button><span>${p.name}</span></div>`).join('');
  const n=collected.size;document.querySelector('#stamp-progress-label').textContent=`已收集 ${n} / 5 枚`;
  document.querySelector('#stamp-progress-percent').textContent=`${Math.round(n/5*100)}%`;
  document.querySelector('#stamp-progress-bar').style.width=`${n/5*100}%`;
}
// 使用事件委派，重新繪製印章後仍可點選。
document.querySelector('#stamp-list').addEventListener('click',e=>{
  const button=e.target.closest('button[data-stamp]');
  if(!button)return;
  const id=button.dataset.stamp, place=places.find(p=>p.id===id);
  if(!place)return;
  collected.add(id);
  persist();
  const hint=document.querySelector('.stamp-instruction');
  if(hint && hint.textContent!=='目前無法儲存進度，重新整理後可能遺失。')hint.textContent='已蓋下「'+place.name+'」印章';
  document.querySelector('[data-stamp="'+id+'"]').focus({preventScroll:true});
});
function phrase(){const s=document.querySelector('#phrase-select');return s.value==='custom'?(document.querySelector('#custom-phrase').value||'今天不趕路，剛剛好。'):s.value}

// Canvas 使用匿名跨來源載入，讓 PNG 匯出維持可用。
let cardCoverImage = null;
function loadCardImage(url, crossOrigin = false) {
  return new Promise(resolve => {
    const img = new Image();
    if (crossOrigin) img.crossOrigin = 'anonymous';
    const timer = setTimeout(() => { img.onload = img.onerror = null; resolve(null); }, 12000);
    img.onload = () => { clearTimeout(timer); resolve(img); };
    img.onerror = () => { clearTimeout(timer); resolve(null); };
    img.src = url;
  });
}
const cardCoverReady = (async () => {
  const cover = await loadCardImage('https://i0.wp.com/journey.tw/wp-content/uploads/2021-01-10-153706-49.jpg?fit=2000%2C1335&quality=99&ssl=1', true);
  cardCoverImage = cover || await loadCardImage('street-view.jpg');
  const status = document.querySelector('#card-photo-status');
  if (status) status.textContent = cover ? '封面攝影：旅行圖中・許傑' : cardCoverImage ? '封面暫無法載入，已使用備用街景。' : '封面載入失敗，請重新整理後再試。';
  document.querySelector('#download-card').disabled = !cardCoverImage;
  if (document.querySelector('#memory-modal').open) drawCard();
  return !!cardCoverImage;
})();
function drawCard() {
  const c=document.querySelector('#memory-canvas'), x=c.getContext('2d'), w=c.width, h=c.height;
  x.fillStyle='#F7F3EB'; x.fillRect(0,0,w,h);
  x.strokeStyle='#D9D1C3'; x.lineWidth=3; x.strokeRect(28,28,w-56,h-56);
  x.fillStyle='#A64B3E'; x.font='22px sans-serif'; x.fillText('DALI · WALKING JOURNAL',62,82);
  x.fillStyle='#2C302E'; x.font='bold 48px serif'; x.fillText('把今天，留在大里杙。',62,165);
  const bx=60, by=220, bw=680, bh=490;
  x.fillStyle='#d9d1c3'; x.fillRect(bx,by,bw,bh);
  if (cardCoverImage) {
    const iw=cardCoverImage.naturalWidth, ih=cardCoverImage.naturalHeight;
    const scale=Math.max(bw/iw,bh/ih), dw=iw*scale, dh=ih*scale;
    x.save(); x.beginPath(); x.rect(bx,by,bw,bh); x.clip();
    x.drawImage(cardCoverImage,bx+(bw-dw)/2,by+(bh-dh)/2,dw,dh);
    const shade=x.createLinearGradient(0,by+bh*.5,0,by+bh);
    shade.addColorStop(0,'transparent'); shade.addColorStop(1,'rgba(35,29,22,.65)');
    x.fillStyle=shade; x.fillRect(bx,by,bw,bh); x.restore();
  }
  x.fillStyle='#fff'; x.font='bold 49px serif'; x.fillText('慢慢走，',100,590); x.fillText('就會遇見。',100,650);
  x.fillStyle='#A64B3E'; x.font='24px sans-serif'; x.fillText('我的散步印記',62,775);
  places.forEach((p,i)=>{const cx=105+i*145; x.beginPath(); x.arc(cx,855,37,0,Math.PI*2); x.lineWidth=3; x.strokeStyle=collected.has(p.id)?'#A64B3E':'#c7beb0'; x.stroke(); x.fillStyle=collected.has(p.id)?'#A64B3E':'#aaa'; x.font='bold 28px serif'; x.textAlign='center'; x.fillText(collected.has(p.id)?p.mark:'·',cx,865); x.font='13px sans-serif'; x.fillText(p.name.slice(0,5),cx,915)});
  x.textAlign='left'; x.fillStyle='#2C302E'; x.font='25px serif'; x.fillText(phrase().slice(0,24),62,1000);
  x.fillStyle='#646863'; x.font='17px sans-serif'; x.fillText(new Intl.DateTimeFormat('zh-TW',{year:'numeric',month:'long',day:'numeric'}).format(new Date()),62,1045); x.fillText('已收集 '+collected.size+' / 5 枚印章',510,1045);
  x.font='12px sans-serif'; x.fillText('封面來源：'+(cardCoverImage && cardCoverImage.src.includes('wp.com')?'旅行圖中・許傑':'臺中市政府觀光旅遊局'),62,1070);
}

renderPlaces();renderRoute('half');renderStamps();
document.querySelectorAll('.route-tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.route-tab').forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-selected',t===b?'true':'false')});renderRoute(b.dataset.route)}));
document.querySelector('#reset-stamps').addEventListener('click',()=>{collected.clear();persist()});
const pm=document.querySelector('#place-modal'),mm=document.querySelector('#memory-modal');document.querySelectorAll('.modal-close').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));[pm,mm].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));document.querySelector('#make-card').addEventListener('click',()=>{drawCard();mm.showModal()});document.querySelector('#phrase-select').addEventListener('change',e=>{document.querySelector('#custom-phrase').hidden=e.target.value!=='custom';drawCard()});document.querySelector('#custom-phrase').addEventListener('input',drawCard);document.querySelector('#download-card').addEventListener('click',async()=>{if(!await cardCoverReady)return;drawCard();const a=document.createElement('a');a.download='大里杙-我的慢旅紀念卡.png';a.href=document.querySelector('#memory-canvas').toDataURL('image/png');a.click()});
const fc=document.querySelector('#fortune-card');function drawFortune(){document.querySelector('#fortune-text').textContent=fortunes[Math.floor(Math.random()*fortunes.length)]}document.querySelector('#fortune-open').addEventListener('click',()=>{drawFortune();fc.classList.add('open');fc.setAttribute('aria-hidden','false')});document.querySelector('#fortune-again').addEventListener('click',drawFortune);document.querySelector('#fortune-close').addEventListener('click',()=>{fc.classList.remove('open');fc.setAttribute('aria-hidden','true')});
const range=document.querySelector('.compare-range'),past=document.querySelector('.past-photo'),divider=document.querySelector('.compare-divider'),handle=document.querySelector('.compare-handle');range.addEventListener('input',()=>{past.style.width=`${range.value}%`;divider.style.left=`${range.value}%`;handle.setAttribute('aria-valuenow',range.value)});
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o?'true':'false');menu.setAttribute('aria-label',o?'關閉導覽選單':'開啟導覽選單')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
