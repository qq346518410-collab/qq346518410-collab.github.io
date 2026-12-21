(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
let en=false,items=[],index=0,frame=0,cover=0;
const tr=(zh,english)=>en?english:zh;
const media=id=>window.assets?.[id+'.webp']||'media/'+id+'.webp';
const thumb=id=>media(photos[id]||id.startsWith('art-')?id+'-s':id);
const personal=['导演 · 摄影 · 剪辑','Direction · Cinematography · Editing'];
const video='https://www.bilibili.com/video/';
const photos={
 p3:["东京 · 鱼波酒场","City Lights","入夜的东京街角，亮起的招牌下有行人经过","A glowing sign above passersby on a Tokyo street at dusk","https://500px.com.cn/photo/gqZPlnhLaj"],
 p2:["东京塔","Tokyo Blue","蓝调时刻亮起的东京塔","Tokyo Tower glowing against a blue skyline","https://500px.com.cn/photo/yYJlmfhZQ3"],
 moon:["海上红月","Red Moon","桥上的行人与远山上方的红月","A walker on a bridge below a red moon",""],
 light:["光迹","Light Trails","混凝土柱之间，白色光轨绕过一道人影","A ribbon of light winds around a figure between concrete columns",""],
 waves:["岸边","On the Rocks","一人站在海边礁石上，远处是连绵的山影","A lone figure standing on coastal rocks against distant hills",""],
 p20:["潮退之后","Low Tide","海面如镜，一位行人的倒影和山影在雾中相接","A lone walker and a distant peak reflected in still water","https://500px.com.cn/photo/6e4zRqynO8"],
 cove:["雾港","Hidden Cove","薄雾下的海湾停着几艘渔船","Fishing boats sheltered in a misty cove",""],
 p61:["孤岛灯塔","Island Light","蓝天下，红白相间的灯塔立在海边的草坡上","A red and white lighthouse on a grassy headland","https://500px.com.cn/photo/gqZQddAAaj"],
 p32:["吴田山日出","Wutian Dawn","晨雾从吴田山蜿蜒的山路旁升起","Morning mist rising over the winding roads of Wutian Mountain","https://500px.com.cn/photo/9QXY2VmUl6"],
 p106:["日落金山","Alpenglow","松林上方，落日照亮远处的雪山","The setting sun catches the summits above a pine forest","https://500px.com.cn/photo/gqZLNBrVaj"],
 p6:["隐世","In the Mist","海雾里若隐若现的小岛","An island emerging from a white bank of sea fog","https://500px.com.cn/photo/TVFalATVEp"],
 p52:["经典轿车","Classic","雾中停着一辆银色轿车，红色尾灯在雾里散开","A silver car in a bank of cyan fog, its tail lights glowing red","https://500px.com.cn/photo/zwy1vvIquy"],
 p4:["京都 · 八坂塔","Yasaka","夜色中的京都石板路与五重塔","Kyoto’s five-storey pagoda above a lantern-lit stone street","https://500px.com.cn/photo/TVFG1coeEp"],
 p47:["夏日回忆","Summer","从空中俯看白色海浪和沙滩上的人","White surf and a tiny figure on a sandy beach seen from above","https://500px.com.cn/photo/3o8QqebnPn"],
 p49:["落幕","Nightfall","深夜，车灯照亮路旁的人与树","A car’s headlights pick out a figure and a tree after dark","https://500px.com.cn/photo/KM6eRNbLyb"],
 p7:["退潮","Low Tide","霞光下，海水从沙滩上退去","The tide slipping back under pink and violet clouds","https://500px.com.cn/photo/8KRBsbeq1j"],
 p11:["跨海穿行","Crossing","一辆红色小车驶过蓝色海面上的桥","A red car crossing a bridge above blue water","https://500px.com.cn/photo/vScnO9ID8h"],
 p38:["吴田山 · 向阳","First Light","迎着日出的山脊上站着一个人","A figure on a ridge facing the rising sun","https://500px.com.cn/photo/gqZQBIYRaj"],
 p5:["海上廊桥","The Pier","海边的行人从断桥下经过","A person walking by the remains of a pier","https://500px.com.cn/photo/ZivADYfKF5"],
 p91:["巅峰之下","Beneath the Peak","雪山倒映在湖面上，岸边站着一个人","A figure on the shore of a lake beneath a snowy peak","https://500px.com.cn/photo/6e4BtoPVO8"],
 p15:["海边独行","At the Water’s Edge","黑白画面中，人影倒映在滩涂上","A lone figure reflected on the tidal flats in black and white","https://500px.com.cn/photo/zwyvnCOduy"],
 birds:["飞鸟与树","Flock","黑白画面里，飞鸟掠过树下的人","Birds above a tree and a solitary person in black and white",""],
 fall:["瀑边古寺","Temple Falls","瀑布从红色楼阁旁的岩壁落下","A waterfall beside a red temple on a cliff",""],
 alley:["夜巷","The Alley","一个人走过巷中被灯光照亮的石阶","A solitary figure on lamplit stone steps in a narrow lane",""],
 p27:["田中小屋","Fields","薄雾穿过一行行田垄和田间的小屋","An aerial view of a small farm building amid rows of green crops","https://500px.com.cn/photo/UtkHBREpJz"],
 p14:["鸟居之下","Torii","朱红色鸟居沿着石阶向山上延伸","Vermilion torii gates lining a flight of stone steps","https://500px.com.cn/photo/UtkyVgYMJz"],
 p26:["神明之火","Sacred Fire","夜里身着红蓝服饰的表演者举起火把","A performer in red and blue holding a flaming torch at night","https://500px.com.cn/photo/7GwugPfs19"],
 p19:["厦门气象塔","Signal","沿山路驶向厦门气象塔的车队","Red tail lights on the road to Xiamen’s weather tower","https://500px.com.cn/photo/58He0ryhAQ"],
 p16:["月落","Moonset","蓝色光环和塔身倒映在水面","A pagoda inside a ring of blue light reflected in the water","https://500px.com.cn/photo/SDjmogdMrn"],
 p10:["雾中塔","Mist","一群飞鸟掠过晨雾中的塔顶","Birds flying over a pagoda in mist","https://500px.com.cn/photo/41T2YZBwyh"],
 p63:["厦门黄昏","Dusk","车流沿着大道延伸至紫色的天际线","Trails of traffic leading towards the violet skyline of Xiamen","https://500px.com.cn/photo/1ZV58WIIwj"],
 p60:["厦门双子塔","Twin Towers","海边的双子塔下，一艘小船驶入雾中","A boat approaching the twin towers on the misty shore","https://500px.com.cn/photo/41T26IF5yh"],
 p42:["厦漳大桥","The Bridge","厦漳大桥的桥身从海面上划出一道弧线","The curve of the Xiamen–Zhangzhou Bridge over the sea","https://500px.com.cn/photo/TVFa3MpNEp"],
 p30:["海 · 脉络","Sea Lines","俯瞰木栈道两侧的船只","Aerial view of boats lining a narrow wooden jetty","https://500px.com.cn/photo/ohKSsiucKd"],
 p46:["夏日回忆 II","Wake","快艇在海面留下两道白色浪痕","A speedboat leaving a white wake across the sea","https://500px.com.cn/photo/SDjYjTBdrn"],
 p62:["湖面上的白鹭","Egret","一只白鹭站在平静的湖水里","An egret and its reflection on a still lake","https://500px.com.cn/photo/kElooH7M5W"],
 p74:["海边行人","The Walker","穿橙色衣服的人走过山脚下的沙滩","A walker in orange on a beach beneath a dark green mountain","https://500px.com.cn/photo/xLtS0gIZhi"],
 p79:["灯塔","Lighthouse","海边岩石上的红白灯塔","A red and white lighthouse on a rocky headland","https://500px.com.cn/photo/J9GnNHrsXS"],
 p35:["稻田守望者","Watcher","层层绿色稻田之间的一道身影","A solitary figure among layers of green rice terraces","https://500px.com.cn/photo/XxUbYC7u54"],
 p105:["草原中的木屋","Cabin","雾气笼罩绿色山坡上的木屋","A small cabin on a grassy slope in the mist","https://500px.com.cn/photo/MFeM8HCWIk"],
 p102:["别有洞天","Skylight","洞口的人影与水中倒映的蓝天","A figure framed by rock above a reflection of the sky","https://500px.com.cn/photo/ZivJdlH8F5"],
 p104:["雪峰之下","Pines","林间的小路通向阳光照亮的雪山","A forest path leading towards a sunlit mountain peak","https://500px.com.cn/photo/DrmqCd27TF"],
 p86:["然乌湖","Ranwu Lake","雪山与云朵倒映在然乌湖中","Mountains and clouds mirrored in Ranwu Lake","https://500px.com.cn/photo/xLtSrs3Ehi"]
};
const films={
 midautumn:{title:['你有多久没有看过月亮了','When Did You Last See the Moon?'],client:['厦门树洞 · 中秋特别企划','Xiamen Shudong · Mid-Autumn Festival'],year:2023,url:'https://www.xinpianchang.com/a13247174',time:'00:52'},
 island:{title:['福建台山岛','Taishan Island'],client:['福建 · 旅行短片','Fujian · Travel film'],url:video+'BV1j2421Z7F4/',time:'04:02'},
 qixi:{title:['谈恋爱为你带来了什么','What Has Love Brought You?'],client:['厦门树洞 · 七夕特别企划','Xiamen Shudong · Qixi Festival'],year:2023},
 reading:{title:['阅读，自有答案','Reading Is the Answer'],client:['厦门文旅 · 书香鹭岛','Xiamen Culture and Tourism · City of Readers']},
 wind:{title:['追风','Chase the Wind'],client:'NiSi SWIFT'},
 japan:{title:['日本一人行','Solo in Japan'],client:'NiSi SWIFT',url:video+'BV1Gj41147x3/',time:'02:57'},
 mavic:{title:['DJI Mavic 4 Pro','DJI Mavic 4 Pro'],client:'DJI',url:video+'BV1hvb9zFEXU/',time:'00:54'},
 athena:{title:['ATHENA 电影镜头','ATHENA Prime Lenses'],client:'NiSi'},
 harbin:{title:['哈尔滨','Harbin'],client:'DJI Osmo Pocket 3'},
 live:{title:['第一人称五月天现场','Mayday Live in POV'],client:'DJI Osmo Action 4',url:video+'BV1Cp4y1E7SN/',time:'00:38'}
};
const series={"landscape":["p3","p2","moon","light","waves","p20","cove","p61","p32","p106","p6","p52","p4","p47","p49","p7","p11","p38","p5","p91","p15"],"portrait":["birds","fall","alley","p27","p14","p26","p19","p16","p10","p63","p60","p42","p30","p46","p62","p74","p79","p35","p105","p102","p104","p86"]};
const artSize={"mavic":[2560,1440],"live":[3840,2400],"island":[3737,2160],"japan":[3456,2160],"midautumn":[1080,608],"qixi":[2300,1287],"harbin":[2032,1191],"athena":[2032,1191],"reading":[2301,1287],"wind":[2032,1191]};
const cinema=['island','mavic','japan','live','midautumn','qixi','harbin','athena','reading','wind'];
const viewer=$('#viewer'),social=$('#social'),full=$('#full'),stage=$('.stage');
const title=id=>(photos[id]||films[id].title)[+en];
const desc=id=>photos[id][en?3:2];
const commercial=id=>films[id]&&typeof films[id].client==='string';
const categoryName=id=>photos[id]?tr('摄影','Photography'):commercial(id)?tr('品牌合作','Commercial'):tr('影片','Film');
const client=id=>commercial(id)?films[id].client:films[id].client[+en];
function make(tag,cls,text){
 const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;
}
// Native lazy loading may fetch distant posters on a fast connection.
// Set the source close to the viewport, then let the browser decode it.
const near='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting)reveal(item.target);
},{rootMargin:'190px 260px'}):null;
function reveal(img,url){
 near?.unobserve(img);
 const src=url||img.dataset.pending;
 if(src){img.src=src;delete img.dataset.pending}
}
function release(root){
 root.querySelectorAll('img[data-pending]').forEach(i=>near?.unobserve(i));
}
function picture(src,alt,lazy=false){
 const img=new Image();img.alt=alt;img.decoding='async';
 if(lazy&&near&&!window.assets){
  img.fetchPriority='low';img.dataset.pending=src;near.observe(img);
 }else{
  if(lazy)img.loading='lazy';
  img.src=src;
 }
 return img;
}
const home=$('#home'),landscape=$('.landscape');
// The cover follows the viewport. A manual choice in Photography stays selected.
const verticalScreen=matchMedia('(orientation: portrait)');
const autoFormat=()=>verticalScreen.matches?'portrait':'landscape';
const sequences={
 landscape:['p52','p4','p61','p32','p3'],
 portrait:['p14','p16','p26','p42','p104']
};
const tones={
 p52:['#083a46','#1b161e'],p4:['#36291d','#171920'],p61:['#0d3551','#132a23'],
 p32:['#354452','#1c2021'],p3:['#332820','#151f36'],
 p14:['#512219','#20171c'],p16:['#0d3056','#10141d'],p26:['#442b1d','#251a1d'],
 p42:['#263a51','#161d27'],p104:['#443621','#15242a']
};
let format=autoFormat(),fixedFormat=false,gallery=series[format],covers=sequences[format];
let visible=covers[0],request=0,atlas=null;
const savedPosition={portrait:0,landscape:0};
function labelCover(id){
 const i=covers.indexOf(id),name=photos[id][1];
 home.style.setProperty('--a',tones[id][0]);home.style.setProperty('--b',tones[id][1]);
 home.dataset.photo=id;
 $('.counter').textContent=num(i+1);
 $('.zh').textContent=en?'PHOTOGRAPHY':photos[id][0];
 $('.folio h1').textContent=name;
 home.style.setProperty('--letters',Math.max(8,name.length));
 landscape.ariaLabel=tr('查看摄影作品 · ','View photograph · ')+title(id);
 all('.choices button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
function setupCovers(){
 $('.choices').replaceChildren(...covers.map((id,i)=>{
  const b=make('button');
  b.ariaLabel=tr('切换封面 · ','Change cover · ')+title(id);
  b.title=title(id);
  b.append(picture(media(id+'-icon'),''));
  b.onclick=()=>selectCover(i);
  return b;
 }));
 if(covers.includes(visible))labelCover(visible);
 const image=$('.landscape img');
 image.alt=desc(visible);
 if(!image.hasAttribute('src'))image.src=media(visible);
}
async function mountAtlas(){
 let image=$('.landscape img');
 try{
  if(image.closest('picture')){
   const hd=picture(media(visible),desc(visible));
   hd.draggable=false;
   await hd.decode();
   if(!image.isConnected){mountAtlas();return}
   image.closest('picture').replaceWith(hd);
   image=hd;
  }
  await image.decode();
  if(!image.isConnected){mountAtlas();return}
  atlas=window.startAtlas?.($('.landscape canvas'),image);
 }catch(err){console.warn('Using static gallery',err.message)}
}
async function selectCover(n,reset=false){
 const ticket=++request,dir=n>cover?1:-1;
 cover=mod(n,covers.length);
 const id=covers[cover];
 if(id===visible){labelCover(id);return}
 const next=picture(media(id),desc(id));
 next.draggable=false;
 next.fetchPriority='high';
 try { await next.decode() } catch {
  if(ticket===request)cover=Math.max(0,covers.indexOf(visible));
  return;
 }
 if(ticket!==request)return;
 next.alt=desc(id);
 const prev=$('.landscape img');
 (prev.closest('picture')||prev).replaceWith(next);
 if(atlas)atlas.select(next,dir,reset);
 visible=id;labelCover(id);
 if(!noMotion.matches&&!reset){
  const timing={duration:720,easing:'cubic-bezier(.16,.8,.15,1)'};
  $('.folio h1').animate([{transform:'translateY(56%)',opacity:0},{transform:'translateY(0)',opacity:1}],timing);
  $('.identity').animate([{opacity:0},{opacity:1}],timing);
  if(!atlas)next.animate([{opacity:.25,transform:'scale(.95)'},{opacity:1,transform:'scale(1)'}],timing);
 }
}
home.addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'&&!noMotion.matches)atlas?.point(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
});
home.addEventListener('pointerleave',()=>atlas?.point(0,0));

function swipe(el,action){
 let down=null,block=false;
 el.addEventListener('pointerdown',e=>{
  if(e.isPrimary){down=[e.clientX,e.clientY];block=false}
 });
 el.addEventListener('pointercancel',()=>down=null);
 el.addEventListener('pointerup',e=>{
  if(!down||!e.isPrimary)return;
  const dx=e.clientX-down[0],dy=e.clientY-down[1];down=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){
   action(dx<0?1:-1);block=true;
  }
 });
 el.addEventListener('click',e=>{if(block&&e.detail){e.stopImmediatePropagation();e.preventDefault();block=false}},true);
}
swipe(landscape,step=>selectCover(cover+step));
landscape.onclick=()=>openWork(visible,series[series.portrait.includes(visible)?"portrait":"landscape"]);
let travel=0,lastTravel=0,switched=-1000;
landscape.addEventListener('wheel',e=>{
 if(e.ctrlKey||!e.deltaX||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.4)return;
 e.preventDefault();
 const t=performance.now();
 if(t-lastTravel>175)travel=0;
 lastTravel=t;
 if(t-switched<740)return;
 travel+=e.deltaX;
 if(Math.abs(travel)>48){
  selectCover(cover+Math.sign(travel));
  switched=t;travel=0;
 }
},{passive:false});
$('#backCover').onclick=()=>selectCover(cover-1);
$('#nextCover').onclick=()=>selectCover(cover+1);
// Keep the original frame of each print as the rail folds into depth.
const dimensions={"p52":[2048,1365],"p3":[2048,1365],"p4":[2048,1365],"p2":[2048,1365],"p49":[2048,1365],"p6":[2048,1365],"p5":[2048,1365],"p15":[2048,1365],"p7":[2048,1365],"p47":[2048,1365],"p11":[2048,1365],"p32":[2048,1365],"p38":[2048,1365],"p91":[2048,1365],"p106":[2048,1364],"p14":[1365,2048],"p26":[1365,2048],"p19":[1365,2048],"p16":[1365,2048],"p10":[1366,2048],"p63":[1365,2048],"p60":[1365,2048],"p42":[1365,2048],"p30":[1365,2048],"p46":[1365,2048],"p62":[1365,2048],"p74":[1365,2048],"p79":[1365,2048],"p35":[1366,2048],"p105":[1365,2048],"p102":[1367,2048],"p104":[1366,2048],"p86":[1365,2048],"p20":[2048,1365],"p61":[2048,1364],"p27":[1365,2048],"waves":[1933,701],"cove":[1788,688],"light":[1283,695],"moon":[1247,700],"alley":[600,701],"birds":[628,695],"fall":[609,701]};
const rail=$('.rail'),wall=$('#wall-view'),ruler=$('.ruler'),noMotion=matchMedia('(prefers-reduced-motion:reduce)');
const mod=(n,m)=>(n%m+m)%m;
let photoIndex=0,overview=false,drag=null,skipClick=false,active='home';
const relativeIndex=i=>mod(i-photoIndex+gallery.length/2,gallery.length)-gallery.length/2;
function layOut(){
 if(overview||orbit)return;
 const w=rail.clientWidth,h=rail.clientHeight;
 if(!w||!h)return;
 const width=i=>{
  return Math.min(w*(w<700 ? .76 : .63),h*frameRatio(gallery[mod(i,gallery.length)]));
 };
 const gap=Math.max(12,w*.032),mainWidth=width(photoIndex);
 [...rail.children].forEach((b,i)=>{
  const distance=relativeIndex(i),depth=Math.abs(distance),sign=Math.sign(distance);
  const sx=width(i),sy=sx/frameRatio(gallery[i]);
  const offset=depth?sign*(mainWidth*.5+gap+sx*.5+(depth-1)*w*.39):0;
  b.style.width=sx+'px';b.style.height=sy+'px';
  b.style.transformOrigin=(sign<0?'100%':sign>0?'0':'50%')+' 50%';
  b.style.transform='translate(-50%,-50%) translateX('+offset+'px) rotateY('+sign*(depth?34:0)+'deg) scale('+(depth ? .83 : 1)+')';
  b.style.zIndex=String(9-depth);
  b.classList.toggle('center',distance===0);b.classList.toggle('flank',depth===1);
  b.inert=depth>1;b.tabIndex=distance===0?0:-1;
 });
}
function selectPhoto(i){
 photoIndex=mod(i,gallery.length);
 const id=gallery[photoIndex];
 $('.caption strong').textContent=title(id);
 $('.caption span').textContent=num(photoIndex+1)+' / '+gallery.length;
 const glow=picture(thumb(id),'');$('.ambient').replaceChildren(glow);
 [...ruler.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===photoIndex));
 [...rail.children].forEach((b,j)=>{
  const other=gallery[j];
  b.ariaLabel=(j===photoIndex?tr('放大 · ','Enlarge · '):tr('查看 · ','Select · '))+title(other);
  if(!orbit&&!overview&&Math.abs(relativeIndex(j))<=1){
   const img=b.firstElementChild;
   if(img.dataset.full!=='1'){reveal(img,media(other));img.dataset.full='1'}
  }
 });
 layOut()
}
function buildGallery(){
 rail.classList.remove('ready');
 release(rail);release(wall);rail.replaceChildren();wall.replaceChildren();ruler.replaceChildren();
 gallery.forEach((id,i)=>{
  const print=make('button','print'),tick=make('button'),tile=make('button','print-tile');
  const [x,y]=dimensions[id];
  print.dataset.work=tile.dataset.work=id;
  const img=picture(thumb(id),desc(id),true);
  img.draggable=false;print.append(img);
  print.onclick=()=>photoIndex===i?openWork(id,gallery):selectPhoto(i);
  rail.append(print);
  tick.title=title(id);tick.ariaLabel=title(id);tick.onclick=()=>selectPhoto(i);
  ruler.append(tick);
  const copy=picture(thumb(id),desc(id),true);
  copy.width=x;copy.height=y;tile.append(copy,make('span','',title(id)));
  tile.onclick=()=>{selectPhoto(i);openWork(id,gallery)};
  wall.append(tile);
 });
 selectPhoto(photoIndex);
 rail.getBoundingClientRect();
 rail.classList.add('ready');sizeWall();
}
// Justify each line by its photographs' original aspect ratios.
function sizeWall(){
 if(wall.hidden||!wall.childElementCount)return;
 const total=wall.getBoundingClientRect().width,small=innerWidth<=700,medium=innerWidth<=1100;
 if(!total)return;
 const gap=small?9:Math.min(23,Math.max(12,total*.014));
 const rows=format==='portrait'
  ?(small?Array(11).fill(2):medium?[2,2,3,3,3,3,3,3]:[5,5,6,6])
  :(small?[2,2,1,1,1,2,2,2,2,2,2,2]:[3,2,2,3,3,3,3,2]);
 let idx=0;
 wall.style.gap=gap+'px';
 for(const count of rows){
  const ids=gallery.slice(idx,idx+count);
  const sum=ids.reduce((v,k)=>v+frameRatio(k),0);
  const length=total-gap*(ids.length-1)-.15;
  for(const id of ids){
   const tile=wall.children[idx++];
   tile.style.flexBasis=length*frameRatio(id)/sum+'px';
   tile.style.height=length/sum+'px';
  }
 }
}
new ResizeObserver(sizeWall).observe(wall);

$('#previousPhoto').onclick=()=>selectPhoto(photoIndex-1);
$('#nextPhoto').onclick=()=>selectPhoto(photoIndex+1);
// Lay the photographs tangent to a curved screen. The virtual camera faces
// inwards. Width and angular pitch follow the aspect of each individual print.
const drum=$('.drum'),motion=$('#glide'),arc=$('#arc-view');
let orbit=true,playing=!noMotion.matches,inSight=false,angle=0,anim=0,startX=null,arcOffset=0,didMove=false,then=0;
// Put the first prints on the visible side of the screen. Each row closes
// independently, so neither odd counts nor panoramas need duplicate slides.
let pitch=1,stepAngle=.2,folded=[],shapeKey='';
function frameRatio(id){
 const [w,h]=dimensions[id];return w/h;
}
function fold(w,h){
 const vertical=format==='portrait';
 const count=vertical?(w/h>1.33?1:2):(w/h<1.19?3:2);
 const ratio=vertical?2/3:1.5;
 const height=Math.min(h/(count*1.19+.025),w*(vertical?.48:.62)/ratio);
 const gap=Math.max(7,Math.min(17,height*(vertical?.032:.059)));
 const radius=Math.max(w*.93,height*ratio*1.8);
 const delta=width=>2*Math.atan((width+gap)/(2*radius));
 stepAngle=delta((height-gap)*ratio);
 pitch=height*ratio;
 drum.style.perspective=radius+'px';
 folded=[];
 for(let row=0;row<count;row++){
  const line=[];
  let total=0;
  for(let i=row;i<gallery.length;i+=count){
   const el=drum.children[i],width=(height-gap)*frameRatio(gallery[i]);
   const span=delta(width);
   const unit={el,mid:total+span*.5,row:row-(count-1)/2,i};
   el.style.width=width+'px';el.style.height=(height-gap)+'px';
   el.onfocus=()=>{
    if(!el.matches(':focus-visible'))return;
    angle=-unit.mid/stepAngle;project();
   };
   line.push(unit);total+=span;
  }
  const first=vertical?(count===1?2:1):(count===3?0:1);
  const axis=line[first].mid;
  for(const p of line){p.mid-=axis;p.total=total;folded.push(p)}
 }
 return {radius,height};
}
let surface={};
function project(){
 if(!orbit||!drum.clientWidth||!drum.clientHeight||!drum.children.length)return;
 const w=drum.clientWidth,h=drum.clientHeight;
 const id=format+'/'+w+'/'+h;
 if(id!==shapeKey){shapeKey=id;surface=fold(w,h)}
 const {radius,height}=surface;
 for(const {el,mid,row,total} of folded){
  const theta=mod(mid+angle*stepAngle+total/2,total)-total/2;
  const visible=Math.abs(theta)<1.36;
  if(!visible){
   if(el.style.opacity!=='0'){el.style.opacity='0';el.style.pointerEvents='none'}
   continue;
  }
  const x=radius*Math.sin(theta),z=radius*(1-Math.cos(theta));
  const y=(row+Math.sin(theta)*.04)*height;
  if(el.style.opacity!=='1'){el.style.opacity='1';el.style.pointerEvents=''}
  el.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,'+z+'px) rotateY('+(-theta)+'rad)';
 }
}
function tick(t){
 anim=0;
 if(!playing||!inSight||!orbit||document.hidden||viewer.open||social.open||startX!==null||drum.querySelector(':focus-visible')){then=0;return}
 if(then)angle-=Math.min(t-then,60)*.000108;
 then=t;project();anim=requestAnimationFrame(tick)
}
function resetFrame(){
 cancelAnimationFrame(anim);then=0;
 if(playing&&orbit&&inSight)anim=requestAnimationFrame(tick);
}
function labelMotion(){
 motion.setAttribute('aria-pressed',playing);motion.querySelector('span').textContent=playing?tr('暂停转动','Pause'):tr('自动转动','Auto rotate');
}
function makeArc(){
 shapeKey='';
 release(drum);drum.replaceChildren(...gallery.map((id,i)=>{
  const b=make('button','arc-item');
  b.ariaLabel=title(id);
  const p=picture(thumb(id),desc(id),true);p.draggable=false;b.append(p);
  b.onclick=()=>{if(!didMove){selectPhoto(i);openWork(id,gallery)}};
  b.dataset.work=id;
  return b;
 }));
 labelMotion();project()
}
new ResizeObserver(project).observe(drum);
new IntersectionObserver(([v])=>{inSight=v.isIntersecting;resetFrame()}).observe(drum);
motion.onclick=()=>{playing=!playing;labelMotion();resetFrame()};
document.addEventListener('visibilitychange',resetFrame);
[viewer,social].forEach(d=>d.addEventListener('close',resetFrame));
drum.addEventListener('focusout',resetFrame);
drum.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 startX=e.clientX;arcOffset=angle;didMove=false;resetFrame()
});
drum.addEventListener('pointermove',e=>{
 if(startX===null||!e.isPrimary)return;
 const delta=e.clientX-startX;
 if(Math.abs(delta)>6&&!didMove){didMove=true;drum.setPointerCapture(e.pointerId)}
 if(didMove){angle=arcOffset+delta/Math.max(90,pitch);project()}
});
function letGo(){
 if(startX===null)return;
 startX=null;resetFrame();setTimeout(()=>didMove=false,100)
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])drum.addEventListener(type,letGo);
drum.addEventListener('wheel',e=>{
 if(!e.deltaX||Math.abs(e.deltaX)<Math.abs(e.deltaY))return;
 e.preventDefault();angle-=e.deltaX/Math.max(90,pitch);project()
},{passive:false});
$('#arc').onclick=()=>layoutMode('arc');

function layoutMode(mode){
 overview=mode===true;orbit=mode==='arc';$('#room-view').hidden=!!mode;wall.hidden=!overview;arc.hidden=!orbit;
 $('.ambient').hidden=mode;
 $('#room').setAttribute('aria-pressed',!mode);$('#wall').setAttribute('aria-pressed',overview);
 $('#arc').setAttribute('aria-pressed',orbit);project();resetFrame();
 if(!mode)selectPhoto(photoIndex);
 if(overview)sizeWall();
 layOut();
 updateHeader();
}
$('#room').onclick=()=>layoutMode(false);$('#wall').onclick=()=>layoutMode(true);
new ResizeObserver(layOut).observe(rail);
rail.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0)return;
 drag={x:e.clientX,y:e.clientY};skipClick=false;
});
rail.addEventListener('pointermove',e=>{
 if(!drag||!e.isPrimary)return;
 const dx=e.clientX-drag.x;
 if(!drag.slide&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(drag.y-e.clientY)){
  drag.slide=true;rail.setPointerCapture(e.pointerId);rail.classList.add('dragging')
 }
 if(drag.slide)rail.style.setProperty('--shift',Math.max(-150,Math.min(150,dx*.48))+'px')
});
function finishDrag(e){
 if(!drag)return;
 const dx=e.clientX-drag.x;
 if(drag.slide){skipClick=true;rail.classList.remove('dragging');rail.style.removeProperty('--shift');
  if(Math.abs(dx)>34&&e.type==='pointerup')selectPhoto(photoIndex+(dx<0?1:-1))
 }
 drag=null;
}
['pointerup','pointercancel','lostpointercapture'].forEach(type=>rail.addEventListener(type,finishDrag));
rail.addEventListener('click',e=>{if(skipClick&&e.detail){e.stopImmediatePropagation();skipClick=false}},true);
let accumulated=0,lastSlide=0,lastWheel=0;
rail.addEventListener('wheel',e=>{
 if(Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.5||!e.deltaX)return;
 e.preventDefault();
 const now=performance.now();
 if(now-lastWheel>180)accumulated=0;
 lastWheel=now;
 if(now-lastSlide<520)return;
 accumulated+=e.deltaX;
 if(Math.abs(accumulated)>50){selectPhoto(photoIndex+Math.sign(accumulated));lastSlide=now;accumulated=0}
},{passive:false});

function labelFormat(){
 $('#photos').dataset.format=format;
 $('.formats').ariaLabel=tr('画幅方向','Photo orientation');
 all('[data-series]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.series===format));
}
function changeFormat(nextFormat,explicit){
 if(explicit)fixedFormat=true;
 if(format===nextFormat)return;
 const anchor=active==='about'||active==='films'?$('#'+active):null;
 const y=anchor?.getBoundingClientRect().top;
 savedPosition[format]=photoIndex;
 format=nextFormat;gallery=series[format];photoIndex=savedPosition[format];
 angle=0;then=0;startX=null;didMove=false;
 labelFormat();
 buildGallery();makeArc();resetFrame();
 if(anchor)scrollBy({top:anchor.getBoundingClientRect().top-y,behavior:'instant'});
 if(explicit&&!noMotion.matches){
  const scene=orbit?arc:overview?wall:rail;
  scene.animate([{opacity:.18,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:400,easing:'ease-out'});
 }
}
all('[data-series]').forEach(b=>b.onclick=()=>changeFormat(b.dataset.series,true));
verticalScreen.addEventListener('change',()=>{
 covers=sequences[autoFormat()];
 setupCovers();
 selectCover(cover,true);
 if(!fixedFormat)changeFormat(autoFormat(),false);
});

// Stills open in a film-only sequence. Only verified films get a direct play link.
let group='films',filmList=[];
function screening(id) {
 const f=films[id],name=title(id);
 const entry=make('article','film');
 entry.dataset.film=id;
 const poster=make('button','poster');
 const openStills=()=>openWork(id,filmList);
 poster.ariaLabel=tr('查看影片封面与剧照 · ','View cover and stills · ')+name;
 poster.onclick=openStills;
 const img=picture(thumb('art-'+id),name+tr(' · 影片封面',' · Film cover'),true);
 const [w,h]=artSize[id];img.width=w;img.height=h;img.style.aspectRatio=w+'/'+h;
 poster.append(img);
 const label=make('div','byline');
 const text=make('div');
 const heading=make('h3');
 const details=make('button','film-title',name);
 details.onclick=openStills;
 heading.append(details);
 text.append(heading,make('p','',client(id)+(f.year?'　/　'+f.year:'')));
 label.append(text);
 if(f.url){
  const platform=f.url.includes('bilibili')?tr('哔哩哔哩','Bilibili'):tr('新片场','Xinpianchang');
  const watch=make('a','play');
  watch.href=f.url;watch.target='_blank';watch.rel='noopener noreferrer';
  watch.title=tr('在','Watch on ')+platform+tr('观看','');
  watch.ariaLabel=watch.title+' · '+name+' · '+f.time;
  watch.append(make('i'),make('span','',f.time));
  label.append(watch);
 }else{
  const stills=make('button','stills',tr('剧照','Stills'));
  stills.append(make('i'));stills.ariaLabel=poster.ariaLabel;stills.onclick=openStills;
  label.append(stills);
 }
 entry.append(poster,label);
 return entry;
}
function buildCinema(){
 filmList=cinema.filter(id=>group==='films'||(group==='brands'?commercial(id):!commercial(id)));
 all('[data-group]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.group===group));
 const cards=filmList.map(screening);
 const aspect=id=>artSize[id][0]/artSize[id][1];
 for(let i=0;i<cards.length;i+=2){
  const a=aspect(filmList[i]),b=cards[i+1]?aspect(filmList[i+1]):a;
  cards[i].style.setProperty('--share',a/(a+b));
  cards[i+1]?.style.setProperty('--share',b/(a+b));
 }
 release($('#program'));$('#program').replaceChildren(...cards);
}
all('[data-group]').forEach(b=>b.onclick=()=>{
 if(group===b.dataset.group)return;
 group=b.dataset.group;buildCinema();
 if(!noMotion.matches)$('#program').animate([{opacity:.25,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}],{duration:330,easing:'ease-out'});
});

function route(instant=false){
 let dest=location.hash.slice(1)||'home';
 if(dest==='works')dest='photos';
 if(['shorts','brands'].includes(dest)){group=dest;buildCinema();dest='films'}
 if(!['photos','films','about','home'].includes(dest))return;
 $('#'+dest).scrollIntoView({behavior:instant||noMotion.matches?'instant':'smooth'});
 updateHeader();
}
function updateHeader(){
 const y=scrollY;
 $('#bar').classList.toggle('scrolled',y>Math.min(innerHeight*.14,120));
 active='home';
 for(const section of ['photos','films','about'])if($('#'+section).getBoundingClientRect().top<innerHeight*.44)active=section;
 if(y+innerHeight>=document.documentElement.scrollHeight-12)active='about';
 all('nav a').forEach(a=>{
  if(a.hash==='#'+active)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
 });
}
all('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 if(location.hash!==a.hash)history.pushState({},'',a.hash);
 route();
}));
if('scrollRestoration'in history)history.scrollRestoration='manual';
addEventListener('popstate',()=>{if(viewer.open)viewer.close();if(social.open)social.close();route()});
addEventListener('scroll',updateHeader,{passive:true});
function openWork(id,collection){
 items=collection;index=items.indexOf(id);
 showWork();viewer.showModal();
}
const num=n=>String(n).padStart(2,'0');
function showFrame(next){
 const id=items[index], f=films[id],len=all('.strip button').length;
 frame=len?(next+len)%len:0;
 full.src=media(f?(frame?id+'-'+frame:'art-'+id):id);
 full.alt=f?title(id)+(frame?tr(' · 剧照 ',' · Still ')+frame:tr(' · 影片封面',' · Film cover')):desc(id);
 all('.strip button').forEach((b,i)=>b.setAttribute('aria-pressed',i===frame));
}
function showWork(){
 const id=items[index], f=films[id],strip=$('.strip'),watch=$('.watch');
 strip.ariaLabel=tr('封面与剧照','Cover and stills');
 const source=$('.photo-link');source.hidden=!!f||!photos[id][4];
 if(source.hidden)source.removeAttribute('href');else{
  source.href=photos[id][4];source.ariaLabel=tr('在 500px 查看 · ','View on 500px · ')+title(id);
 }
 $('#prev').textContent=f?tr('上一部','Previous film'):tr('上一张','Previous photo');
 $('#next').textContent=f?tr('下一部','Next film'):tr('下一张','Next photo');
 $('#position').textContent=num(index+1)+'　/　'+num(items.length);
 $('#project-title').textContent=title(id);
 $('#info').textContent=f?[client(id)+(f.year?'　/　'+f.year:''),commercial(id)?categoryName(id):personal[+en]].join('\n'):categoryName(id)+'　/　Ashen';
 strip.hidden=!f;strip.replaceChildren();
 if(f){
  const count=commercial(id)?5:7;
  for(let i=0;i<count;i++){
   const b=make('button');
   b.append(picture(thumb(i?id+'-'+i:'art-'+id),''));b.ariaLabel=i?tr('剧照 ','Still ')+i:tr('影片封面','Film cover');
   b.onclick=()=>showFrame(i);strip.append(b);
  }
 }
 watch.hidden=!f?.url;
 if(f?.url){
  watch.href=f.url;
  watch.querySelector('span').textContent=(f.url.includes('bilibili')?tr('在 B 站观看','Watch on Bilibili'):tr('在新片场观看','Watch on Xinpianchang'))+'　'+f.time;
 }else watch.removeAttribute('href');
 showFrame(0);viewer.scrollTop=0;
}
function stepWork(n){index=(index+n+items.length)%items.length;showWork()}
function step(n){
 if(films[items[index]])showFrame(frame+n);else stepWork(n);
}
$('#prev').onclick=()=>stepWork(-1);$('#next').onclick=()=>stepWork(1);
swipe(stage,step);
function toggleView(){viewer.classList.toggle('large')}
full.onclick=toggleView;$('#expand').onclick=toggleView;
viewer.addEventListener('close',()=>{viewer.classList.remove('large');full.removeAttribute('src')});
viewer.addEventListener('cancel',e=>{if(viewer.classList.contains('large')){e.preventDefault();toggleView()}});
for(const d of [viewer,social]){
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
}
document.addEventListener('keydown',e=>{
 if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
 const move=e.key==='ArrowRight'?1:-1;
 if(viewer.open){e.preventDefault();if(e.shiftKey)stepWork(move);else step(move)}
 else if(!social.open){
  if(active==='home'){e.preventDefault();selectCover(cover+move)}
  if(active==='photos'&&!overview){e.preventDefault();if(orbit){angle-=move;project()}else selectPhoto(photoIndex+move)}

 }
});
const platforms={
 wechat:['请用微信扫码查看视频号','Scan with WeChat to open Channels'],
 red:['请用小红书扫码','Scan with the RED app'],
 '500px':['扫码查看摄影作品','Scan to see more photographs','https://500px.com.cn/p/Ballian']
};
all('[data-code]').forEach(b=>b.onclick=()=>{
 const code=b.dataset.code, data=platforms[code];
 $('#platform').textContent=b.textContent;
 social.dataset.codeType=code;
 $('#social img').src=window.assets?.['code-'+code+'.png']||'media/code-'+code+'.png';
 $('#social img').alt=b.textContent+tr('二维码',' QR code');
 $('#social p').textContent=data[+en];
 $('#social a').hidden=!data[2];
 if(data[2])$('#social a').href=data[2];else $('#social a').removeAttribute('href');
 social.showModal();
});
function setLanguage(){
 document.documentElement.lang=en?'en':'zh-CN';
 $('#audio').ariaLabel=tr('环境声','Ambient sound');
 document.title=tr('Ashen 阿沈 · 摄影与影片','Ashen · Photography & Film');
 all('[data-zh]').forEach(el=>el.textContent=el.dataset[en?'en':'zh']);
 $('#lang').textContent=tr('EN','中');
 $('#lang').ariaLabel=tr('Switch to English','切换到中文');
 $('.scroll').ariaLabel=tr('浏览作品','Browse works');
 $('.modes').ariaLabel=tr('摄影浏览方式','View photos');
 $('.rail').ariaLabel=tr('摄影展廊','Photo gallery');
 $('.ruler').ariaLabel=tr('选取照片','Select a photograph');
 $('.groups').ariaLabel=tr('影片类型','Film categories');
 $('.turn').ariaLabel=tr('切换封面','Change cover');
 $('#backCover').ariaLabel=tr('上一张','Previous cover');
 $('#nextCover').ariaLabel=tr('下一张','Next cover');
 $('#about img').alt=tr('阿沈 Ashen 的肖像','Portrait of Ashen');
 all('.close').forEach(b=>b.ariaLabel=tr('关闭','Close'));
 $('#expand').ariaLabel=tr('放大','Enlarge');
 labelFormat();setupCovers();buildGallery();makeArc();buildCinema();
}
$('#lang').onclick=()=>{
 const section=$('#'+active);
 const top=section.getBoundingClientRect().top;
 en=!en;setLanguage();
 const delta=section.getBoundingClientRect().top-top;
 if(delta)window.scrollBy({top:delta,behavior:'instant'});
};
// The quiet, slowly beating chord is synthesized locally, only on request.
let sound=false,ac,bus,stopTimer;
function buildSound(){
 ac=new (window.AudioContext||window.webkitAudioContext)();
 bus=ac.createGain();bus.gain.value=0;bus.connect(ac.destination);
 [110,164.81,220.3,277.18,329.64,440.4,493.88].forEach((hz,i)=>{
  const source=ac.createOscillator(),amp=ac.createGain(),mod=ac.createOscillator(),depth=ac.createGain();
  source.frequency.value=hz;mod.frequency.value=.044+i*.013;
  amp.gain.value=.083/(1+i*.6);depth.gain.value=amp.gain.value*.8;
  mod.connect(depth);depth.connect(amp.gain);source.connect(amp);amp.connect(bus);
  source.start();mod.start();
 });
}
function volume(enabled){
 clearTimeout(stopTimer);
 const t=ac.currentTime;
 bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(enabled ? .54 : 0,t,enabled ? .55 : .15);
 if(enabled)ac.resume();else stopTimer=setTimeout(()=>ac.suspend(),900);
}
$('#audio').onclick=()=>{
 if(!ac)buildSound();
 sound=!sound;volume(sound);
 $('#audio').setAttribute('aria-pressed',sound);
 $('#audio span').textContent=sound?'SOUND ON':'SOUND OFF';
};
document.addEventListener('visibilitychange',()=>{if(sound)volume(!document.hidden)});
setLanguage();
if(window.startAtlas&&window.ASHEN_THREE)mountAtlas();
else document.addEventListener("DOMContentLoaded",mountAtlas,{once:true});
layoutMode('arc');if(location.hash)route(true);updateHeader();
})();
