/* 도트 캐릭터 엔진(pixel_hd). 원본 templates.py 의 SPRITES_JS. 전역 D(캐릭터 데이터)를 읽는다. */
const D=G.data;
/* ============ 캐릭터 스프라이트 라이브러리 (도트/픽셀 스타일) ============
   characters.py 의 palette(색)와 style(머리·눈·눈썹·입·의상 이름)을 읽어서 도트 캐릭터를 그린다.
   D.cast[키] = {name, display, palette, style, shout, lines}  ← Python(sprite_payload)에서 넘어온 데이터
   buildFigure(부모, 키) → 머리/몸/표정 조작 함수가 달린 캐릭터 / buildBust(요소, 키) → 재판 화면용 반신상 */
const SPX=100;let SPUID=0;
function spEl(tag,at,p){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in at)e.setAttribute(k,at[k]);if(p)p.appendChild(e);return e}
function spR(p,dx,y,w,h,f,o){return spEl('rect',Object.assign({x:SPX+dx,y:y,width:w,height:h,fill:f},o||{}),p)}
function spP(p,pts,f,o){return spEl('polygon',Object.assign({points:pts.map(q=>(SPX+q[0])+','+q[1]).join(' '),fill:f},o||{}),p)}
function spMir(pts){return pts.map(q=>[-q[0],q[1]])}
function spBoth(p,pts,f,o){spP(p,pts,f,o);spP(p,spMir(pts),f,o)}

/* ---------------- 머리카락 ---------------- */
const SP_HAIR={
 long_wavy:{
  back(F,pal){const g=F.back,H=pal.hair,S=pal.hair_shadow,L=pal.hair_light,ST={stroke:S,'stroke-width':1.2};
   spP(g,[[-36,34],[-31,18],[-18,9],[0,7],[18,9],[31,18],[36,34],[38,66],[-38,66]],H,ST);
   spBoth(g,[[-38,50],[-46,84],[-52,124],[-55,162],[-48,174],[-43,162],[-38,174],[-32,160],[-30,120],[-33,84]],H,ST);
   spP(g,[[-38,60],[38,60],[41,112],[38,152],[-38,152],[-41,112]],H,ST);
   spBoth(g,[[-33,84],[-30,120],[-32,160],[-35,152],[-36,110]],S,{opacity:.55});
   spBoth(g,[[-47,76],[-49,110],[-50,142],[-47,112]],L,{opacity:.85})},
  locks(F,pal){const g=F.torso,H=pal.hair,S=pal.hair_shadow,L=pal.hair_light,ST={stroke:S,'stroke-width':1.2};
   spBoth(g,[[-31,58],[-37,86],[-41,120],[-43,152],[-38,160],[-35,142],[-32,114],[-30,84]],H,ST);
   spBoth(g,[[-36,92],[-39,120],[-40,148],[-38,124]],L,{opacity:.8})},
  front(F,pal){const g=F.head,H=pal.hair,S=pal.hair_shadow,L=pal.hair_light,ST={stroke:S,'stroke-width':1.2};
   spP(g,[[-26,32],[26,32],[22,39],[-22,39]],pal.skin_shadow,{opacity:.5});
   spP(g,[[-7,22],[18,21],[30,31],[34,48],[33,66],[29,52],[24,43],[16,37],[6,33],[-7,31]],H,ST);
   spP(g,[[-7,22],[-12,21],[-28,28],[-34,44],[-34,64],[-30,50],[-26,41],[-18,35],[-7,31]],H,ST);
   spP(g,[[-30,27],[-24,13],[0,9],[24,13],[30,27],[0,21]],H,ST);
   spR(g,-13,12,22,3,L,{opacity:.9});spR(g,2,25,16,2,L,{opacity:.8});spR(g,-24,30,10,2,L,{opacity:.8});
   spR(g,10,33,2,10,S,{opacity:.6});spR(g,-18,36,2,9,S,{opacity:.6})}
 },
 layered_medium:{
  back(F,pal){const g=F.back,H=pal.hair,S=pal.hair_shadow,L=pal.hair_light,ST={stroke:S,'stroke-width':1.2};
   spP(g,[[-36,34],[-31,16],[-16,8],[0,6],[16,8],[31,16],[36,34],[40,70],[44,96],[52,108],[42,108],[35,118],[29,104],[22,114],[14,100],[-14,100],[-22,114],[-29,104],[-35,118],[-42,108],[-52,108],[-44,96],[-40,70]],H,ST);
   spP(g,[[-20,70],[20,70],[16,100],[-16,100]],S,{opacity:.7});
   spBoth(g,[[-42,84],[-46,102],[-49,106],[-44,92]],L,{opacity:.7})},
  locks(F,pal){},
  front(F,pal){const g=F.head,H=pal.hair,S=pal.hair_shadow,L=pal.hair_light,ST={stroke:S,'stroke-width':1.2};
   spP(g,[[-26,32],[26,32],[22,39],[-22,39]],pal.skin_shadow,{opacity:.45});
   spBoth(g,[[0,14],[-14,14],[-30,22],[-35,40],[-33,62],[-30,80],[-26,64],[-24,48],[-16,38],[-6,30],[0,27]],H,ST);
   spBoth(g,[[-22,38],[-25,58],[-21,50],[-19,40]],H,{stroke:S,'stroke-width':1});
   spBoth(g,[[-11,32],[-14,48],[-9,40]],H,{stroke:S,'stroke-width':1});
   spBoth(g,[[-27,62],[-29,84],[-25,74]],H,{stroke:S,'stroke-width':1});
   spR(g,-8,13,12,2.5,L,{opacity:.85});spR(g,-26,26,9,2,L,{opacity:.8});spR(g,17,26,9,2,L,{opacity:.8})}
 },
 messy_short:{
  back(F,pal){const g=F.back,H=pal.hair,S=pal.hair_shadow,ST={stroke:S,'stroke-width':1.2};
   spP(g,[[-34,34],[-32,18],[-20,8],[0,6],[20,8],[32,18],[34,34],[30,60],[-30,60]],H,ST);
   spBoth(g,[[-29,56],[-27,76],[-15,70]],H,ST)},
  locks(F,pal){},
  front(F,pal){const g=F.head,H=pal.hair,S=pal.hair_shadow,L=pal.hair_light,ST={stroke:S,'stroke-width':1.2};
   spP(g,[[-26,32],[26,32],[22,39],[-22,39]],pal.skin_shadow,{opacity:.4});
   spP(g,[[-36,38],[-38,22],[-30,12],[-26,20],[-20,6],[-12,16],[-6,3],[2,15],[10,2],[16,15],[24,5],[28,18],[36,11],[38,26],[35,40],[31,30],[23,35],[17,28],[9,37],[1,29],[-7,38],[-16,31],[-24,40],[-30,33]],H,ST);
   spP(g,[[-24,34],[-21,54],[-16,46],[-13,35]],H,ST);spP(g,[[-6,34],[-3,50],[1,37]],H,ST);spP(g,[[11,33],[14,52],[19,40]],H,ST);
   spBoth(g,[[-30,34],[-30,58],[-27,50]],H,ST);
   spR(g,-14,9,8,2,L,{opacity:.8});spR(g,10,8,9,2,L,{opacity:.8});spR(g,-30,17,6,2,L,{opacity:.7});spR(g,24,14,7,2,L,{opacity:.7})}
 }
};
/* ---------------- 눈 / 눈썹 / 입 ---------------- */
/* ---------------- 얼굴형: BEFORE 의 각진 도트 얼굴을 유지하되, 턱 끝만 살짝 좁혀 네모진 느낌을 줄인 3종 ---------------- */
const SP_FACE={
 jaw_slim:{poly:[[-28,30],[28,30],[29,58],[26,68],[21,77],[15,84],[9,89.5],[4.5,92],[-4.5,92],[-9,89.5],[-15,84],[-21,77],[-26,68],[-29,58]],jaw:[[-24,74],[24,74],[19,79],[11,84],[-11,84],[-19,79]]},     // 변호사: 살짝 샤프
 jaw_clean:{poly:[[-28,30],[28,30],[29,56],[25,68],[20,78],[14,85],[8,90],[4,92.5],[-4,92.5],[-8,90],[-14,85],[-20,78],[-25,68],[-29,56]],jaw:[[-24,74],[24,74],[18,80],[9,85],[-9,85],[-18,80]]},      // 검사: 깔끔한 V 턱
 jaw_tidy:{poly:[[-28,30],[28,30],[29,60],[27,72],[22,80],[16,86],[9,90.5],[4.5,92],[-4.5,92],[-9,90.5],[-16,86],[-22,80],[-27,72],[-29,60]],jaw:[[-24,74],[24,74],[17,80],[10,84],[-10,84],[-17,80]]}      // 판사: 턱선만 정리
};
const SP_EYE={crescent_smile:{H:10,top:49,lidMin:0,cover:1,flick:1,bag:0},cool_half:{H:8,top:51,lidMin:1.6,cover:0,flick:1,bag:0},sleepy_half:{H:9,top:50,lidMin:3.8,cover:0,flick:0,bag:1}};
function spEye(F,pal,side,cfg,hl){const h=F.head,cx=side*14,x0=cx-7,top=cfg.top,H=cfg.H,id='spc'+(++SPUID);
 const cp=spEl('clipPath',{id:id},F.defs);spEl('rect',{x:SPX+x0,y:top,width:14,height:H},cp);
 spR(h,x0,top,14,H,'#fff');
 const pi=spEl('g',{},spEl('g',{'clip-path':'url(#'+id+')'},h));
 spR(pi,cx-4,top-1,8,H+2,pal.eye);spR(pi,cx-3,top+H*0.5,6,H*0.5+1,pal.iris_light,{opacity:.6});spR(pi,cx-2,top,4,H,pal.pupil);
 spR(pi,cx-3.5,top+1,2.5,2.5,pal.eye_light);if(hl>=2)spR(pi,cx+1,top+H-3.5,1.5,1.5,pal.eye_light,{opacity:.85});
 if(cfg.cover)spP(h,[[x0-1,top+H+1],[x0-1,top+H-3.5],[cx-4,top+H-5.5],[cx+4,top+H-5.5],[x0+15,top+H-3.5],[x0+15,top+H+1]],pal.skin);
 if(cfg.bag)spR(h,x0,top+H,14,2,pal.eye_bag,{opacity:.85});
 const lid=spR(h,x0-1,top-1,16,cfg.lidMin,pal.skin),edge=spR(h,x0-1,top-2+cfg.lidMin,16,2,pal.outline);
 spR(h,x0-1.5,top-2.5,17,2.6,pal.outline);if(cfg.flick)spR(h,side>0?x0+14:x0-3.5,top-4.5,3.5,2.4,pal.outline);
 return {g:pi,lid:lid,edge:edge,H:H,top:top,min:cfg.lidMin}}
const SP_BROW={
 arched_raised(g,c){spP(g,[[-22,44],[-17,40.5],[-9,41.5],[-8,43.5],[-16,42.5],[-21,46]],c);spP(g,[[8,42.5],[16,37.5],[23,39.5],[22,41.5],[16,40],[9,44.5]],c)},
 straight_sharp(g,c){spP(g,[[-23,43.5],[-8,46],[-8,48],[-23,45.5]],c);spP(g,[[8,46],[23,43.5],[23,45.5],[8,48]],c)},
 low_tired(g,c){spP(g,[[-22,48],[-8,45],[-8,47.5],[-22,50.5]],c);spP(g,[[8,45],[22,48],[22,50.5],[8,47.5]],c)}};
const SP_MOUTH={
 smirk:{def:'smile',grin:[[-9,69,18,4,'mouth'],[-7,69,14,1.6,'#ffffff'],[9,67.5,2.5,3,'mouth'],[-11,69.5,2,2,'mouth']],smile:[[-6,71,12,2.2,'mouth'],[6,69.5,2.5,2.6,'mouth'],[-7.5,71.2,1.8,1.8,'mouth']],open:[[-6,68,12,9,'mouth'],[-3,73,6,3.5,'tongue']],flat:[[-5,71.5,10,2,'mouth'],[5,70,2.5,2.5,'mouth']],hmm:[[-3,71,6,3.5,'mouth']]},
 thin_cool:{def:'flat',grin:[[-6,71.5,12,1.8,'mouth'],[-7.5,70.2,1.8,1.8,'mouth'],[5.7,70.2,1.8,1.8,'mouth']],smile:[[-5,71.8,10,1.8,'mouth']],open:[[-5,69,10,8,'mouth'],[-3,73,6,3,'tongue']],flat:[[-5,72,10,1.6,'mouth']],hmm:[[-3,71.5,6,3,'mouth']]},
 weary:{def:'flat',grin:[[-5,72,10,1.8,'mouth'],[4,70.8,2.4,1.8,'mouth']],smile:[[-5,72,10,1.8,'mouth'],[-6.6,73.2,1.8,1.6,'mouth'],[4.8,73.2,1.8,1.6,'mouth']],open:[[-6,67,12,13,'mouth'],[-3.5,74,7,4.5,'tongue']],flat:[[-5,72,10,1.8,'mouth'],[-6.6,73.2,1.8,1.6,'mouth'],[4.8,73.2,1.8,1.6,'mouth']],hmm:[[-3,71.5,6,3.5,'mouth']]}};
/* ---------------- 의상 ---------------- */
const SP_OUTFIT={
 slim_suit(F,pal,OL,TH){const g=F.torso;
  spP(g,[[-8,78],[8,78],[9,98],[-9,98]],pal.skin_shadow);
  spP(g,[[-35,96],[35,96],[39,108],[31,152],[34,232],[-34,232],[-31,152],[-39,108]],pal.suit,OL);
  spP(g,[[-35,96],[35,96],[37,103],[-37,103]],pal.suit_light,{opacity:.8});
  spP(g,[[-11,95],[11,95],[0,136]],pal.shirt,TH);
  spBoth(g,[[-12,94],[-27,99],[-23,136],[-8,127]],pal.suit_light,OL);
  spBoth(g,[[-12,93],[-4,99],[-13,106],[-16,98]],pal.shirt,TH);
  spP(g,[[-3,100],[3,100],[4,106],[-4,106]],pal.tie);spP(g,[[-3.5,106],[3.5,106],[5,134],[0,142],[-5,134]],pal.tie);
  spR(g,-24,115,5,1.2,pal.pin);spR(g,-22,113,1.2,5,pal.pin);spR(g,-25,118,7,1.2,pal.pin);   // 라펠의 작은 저울 핀
  F.sleeve={color:pal.suit,cuff:pal.shirt,w:12}},
 charcoal_suit(F,pal,OL,TH){const g=F.torso;
  spP(g,[[-8,78],[8,78],[9,98],[-9,98]],pal.skin_shadow);
  spP(g,[[-33,186],[-1,186],[-1,232],[-30,232]],pal.suit,OL);spP(g,[[33,186],[1,186],[1,232],[30,232]],pal.suit,OL);
  spP(g,[[-39,96],[39,96],[43,110],[40,160],[44,192],[-44,192],[-40,160],[-43,110]],pal.suit,OL);
  spP(g,[[-39,96],[39,96],[41,104],[-41,104]],pal.suit_light,{opacity:.8});
  spP(g,[[-11,95],[11,95],[0,148]],pal.shirt,TH);
  spBoth(g,[[-10,94],[-27,100],[-29,138],[-20,152],[-4,134]],pal.suit_light,OL);
  spBoth(g,[[-11,93],[-3,99],[-12,107],[-15,98]],pal.shirt,TH);
  spP(g,[[-2.5,99],[2.5,99],[3.5,105],[-3.5,105]],pal.tie);spP(g,[[-3,105],[3,105],[4.5,140],[0,148],[-4.5,140]],pal.tie);
  F.sleeve={color:pal.suit,cuff:pal.shirt,w:14}},
 judge_robe(F,pal,OL,TH){const g=F.torso;
  spP(g,[[-9,78],[9,78],[10,98],[-10,98]],pal.skin_shadow);
  spP(g,[[-47,98],[47,98],[54,124],[51,232],[-51,232],[-54,124]],pal.robe,OL);
  spP(g,[[-47,98],[47,98],[51,109],[-51,109]],pal.robe_light,{opacity:.7});
  spP(g,[[-19,97],[19,97],[9,154],[-9,154]],pal.robe_inner);
  spP(g,[[-9,97],[9,97],[0,118]],pal.shirt,TH);
  spBoth(g,[[-19,95],[-38,100],[-35,156],[-8,126]],pal.robe_light,OL);
  spBoth(g,[[-9,95],[-2,100],[-10,107]],pal.shirt,TH);
  spP(g,[[-3,107],[3,107],[4,113],[-4,113]],pal.tie);spP(g,[[-3,113],[4,113],[7,140],[2,152],[-3,140]],pal.tie);
  [-20,-34,20,34].forEach(x=>spR(g,x,150,1.5,80,pal.robe_light,{opacity:.35}));
  const bx=-28,by=132;spR(g,bx-2,by-9,2.4,6,pal.pin);spR(g,bx+1,by-9,2.4,6,pal.pin);spEl('circle',{cx:SPX+bx,cy:by,r:4,fill:pal.pin,stroke:pal.outline,'stroke-width':1},g);   // 라펠의 작은 토끼 핀
  spR(g,bx-2,by-1,1.2,1.2,pal.outline);spR(g,bx+1,by-1,1.2,1.2,pal.outline);
  F.sleeve={color:pal.robe,cuff:pal.shirt,w:17}}
};
/* ---------------- 캐릭터 조립 ---------------- */
function buildFigure(parent,key){
 const C=D.cast[key],pal=C.palette,st=C.style,OL={stroke:pal.outline,'stroke-width':2,'stroke-linejoin':'round'},TH={stroke:pal.outline,'stroke-width':1.2,'stroke-linejoin':'round'};
 const rs=C.render||{},F={key:key,pal:pal,style:st,render:rs,root:spEl('g',{'shape-rendering':rs.shape_rendering||'crispEdges'},parent)};
 F.defs=spEl('defs',{},F.root);F.back=spEl('g',{},F.root);F.torso=spEl('g',{},F.root);F.head=spEl('g',{},F.root);
 const hair=SP_HAIR[st.hair];hair.back(F,pal);SP_OUTFIT[st.outfit](F,pal,OL,TH);hair.locks(F,pal);
 const h=F.head,fc=SP_FACE[st.face];
 spP(h,[[-29,48],[-33,52],[-33,60],[-29,62]],pal.skin,OL);spP(h,[[29,48],[33,52],[33,60],[29,62]],pal.skin,OL);
 spP(h,fc.poly,pal.skin,OL);
 spP(h,fc.jaw,pal.skin_shadow,{opacity:.55});
 spR(h,-24,64,8,4,pal.blush,{opacity:.75});spR(h,16,64,8,4,pal.blush,{opacity:.75});spR(h,-1.5,63,3,3,pal.skin_shadow);
 const cfg=Object.assign({},SP_EYE[st.eyes],{H:st.eye_h,top:st.eye_top,lidMin:st.lid_min}),hl=(C.render&&C.render.eye_highlight_px)||2;
 F.eyes=[spEye(F,pal,-1,cfg,hl),spEye(F,pal,1,cfg,hl)];
 F.brows=spEl('g',{},h);SP_BROW[st.brows](F.brows,pal.brow);
 const md=SP_MOUTH[st.mouth];F.mouths={};['grin','smile','open','flat','hmm'].forEach(n=>{const g=spEl('g',{display:'none'},h);md[n].forEach(r=>spR(g,r[0],r[1],r[2],r[3],pal[r[4]]||r[4]));F.mouths[n]=g});
 F.defaultMouth=md.def;hair.front(F,pal);
 F.showMouth=n=>{for(const k in F.mouths)F.mouths[k].setAttribute('display',k===n?'inline':'none')};
 F.setLid=v=>F.eyes.forEach(e=>{const hgt=e.min+Math.max(0,Math.min(1,v))*(e.H+1-e.min);e.lid.setAttribute('height',hgt.toFixed(2));e.edge.setAttribute('y',(e.top-2+hgt).toFixed(2))});
 F.setGaze=(gx,gy)=>F.eyes.forEach(e=>e.g.setAttribute('transform','translate('+Math.max(-3,Math.min(3,gx*0.55)).toFixed(2)+' '+Math.max(-3,Math.min(3,gy*0.55)).toFixed(2)+')'));
 F.setBrow=dy=>F.brows.setAttribute('transform','translate(0 '+dy.toFixed(2)+')');
 F.showMouth(F.defaultMouth);F.setLid(0);return F}
/* 재판 화면용 반신상 (viewBox 100×150) */
function buildBust(el,key){const rs=D.cast[key].render||{};if(rs.mode==='pixel_hd')return hdBust(el,key);const svg=spEl('svg',{viewBox:'0 0 100 150','shape-rendering':rs.shape_rendering||'crispEdges'});el.appendChild(svg);
 const F=buildFigure(spEl('g',{transform:'translate(-25 -2) scale(.75)'},svg),key);F.mouths[F.defaultMouth].setAttribute('class','mouth');return F}
/* 말풍선이 화면 밖으로 나가지 않도록 가로 위치를 보정 (글이 길면 박스가 커지고, 화면 가장자리에 닿으면 안쪽으로 밀어 준다) */
function spPlaceBubble(b){try{if(!b.getBoundingClientRect)return;b.style.marginLeft='0px';const r=b.getBoundingClientRect(),W=document.documentElement.clientWidth;let dx=0;if(r.right>W-8)dx=W-8-r.right;if(r.left+dx<8)dx=8-r.left;b.style.marginLeft=dx.toFixed(0)+'px'}catch(e){}}
/* ============ HD 도트 엔진 (픽셀 단위로 직접 칠하는 고해상도 도트 페인터) ============
   SVG 도형이 아니라 '픽셀 격자'에 한 칸씩 색을 칠한 뒤 canvas 로 보여 준다.
   · 머리카락: 한 가닥(lock)마다 중심선 + 폭으로 만들고, 결(밝은 줄/어두운 줄)·윤곽 명암·반사광(천사 고리)을 칠한다.
   · 눈: 공막 음영 · 홍채 세로 그라데이션 · 눈동자 · 이중 하이라이트 · 윗속눈썹/눈꼬리 · 눈꺼풀 그림자.
   · 피부/의상: 왼쪽 위에서 빛이 온다고 보고 밝은 면 · 기본 · 그림자 · 깊은 그림자를 단계별로 칠하고, 윤곽선은 이웃 색을 섞어 색 있는 외곽선으로 만든다.
   characters.py 의 palette/style 을 그대로 읽는다. 도화지 크기 200×232 = 인물 좌표계와 같음(1단위 = 1픽셀). */
const HDW=200,HDH=232,HDX=100;
const hdHex=h=>{h=String(h).replace('#','');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]};
const hdMix=(a,b,t)=>[Math.round(a[0]+(b[0]-a[0])*t),Math.round(a[1]+(b[1]-a[1])*t),Math.round(a[2]+(b[2]-a[2])*t)];
const HD_WHITE=[255,255,255];
function hdRnd(x,y,s){let h=Math.imul(x*7919+(s||0)*104729,374761393)^Math.imul(y*6271+13,668265263);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967295}
class HdPx{constructor(w,h){this.w=w;this.h=h;this.d=new Uint8ClampedArray(w*h*4)}
 put(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=this.w||y>=this.h)return;const i=(y*this.w+x)*4;this.d[i]=c[0];this.d[i+1]=c[1];this.d[i+2]=c[2];this.d[i+3]=255}
 alpha(x,y){return(x<0||y<0||x>=this.w||y>=this.h)?0:this.d[(y*this.w+x)*4+3]}
 col(x,y){const i=(y*this.w+x)*4;return [this.d[i],this.d[i+1],this.d[i+2]]}
 canvas(){const c=document.createElement('canvas');c.width=this.w;c.height=this.h;c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(this.d),this.w,this.h),0,0);return c}}
/* ----- 마스크(칠할 영역) 도구 ----- */
function hdPoly(w,h,pts){const m=new Uint8Array(w*h),n=pts.length;let y0=1e9,y1=-1e9;for(const p of pts){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
 for(let y=Math.max(0,Math.floor(y0));y<=Math.min(h-1,Math.ceil(y1));y++){const yc=y+0.5,xs=[];for(let i=0;i<n;i++){const a=pts[i],b=pts[(i+1)%n];if((a[1]<=yc&&b[1]>yc)||(b[1]<=yc&&a[1]>yc))xs.push(a[0]+(yc-a[1])/(b[1]-a[1])*(b[0]-a[0]))}
  xs.sort((p,q)=>p-q);for(let k=0;k+1<xs.length;k+=2){const xa=Math.ceil(xs[k]-0.5),xb=Math.ceil(xs[k+1]-0.5)-1;for(let x=Math.max(0,xa);x<=Math.min(w-1,xb);x++)m[y*w+x]=1}}return m}
function hdEll(w,h,cx,cy,rx,ry){const m=new Uint8Array(w*h);for(let y=Math.max(0,Math.floor(cy-ry));y<=Math.min(h-1,Math.ceil(cy+ry));y++)for(let x=Math.max(0,Math.floor(cx-rx));x<=Math.min(w-1,Math.ceil(cx+rx));x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1)m[y*w+x]=1}return m}
const hdAt=(m,w,h,x,y)=>(x<0||y<0||x>=w||y>=h)?0:m[y*w+x];
function hdEdge(m,w,h,dx,dy){const o=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x]&&!hdAt(m,w,h,x+dx,y+dy))o[y*w+x]=1;return o}
const hdAnd=(a,b)=>a.map((v,i)=>v&b[i]),hdOr=(a,b)=>a.map((v,i)=>v|b[i]),hdSub=(a,b)=>a.map((v,i)=>(v&&!b[i])?1:0);
function hdShift(m,w,h,dx,dy){const o=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x]){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<w&&ny<h)o[ny*w+nx]=1}return o}
function hdPaint(px,m,c){for(let i=0;i<m.length;i++)if(m[i])px.put(i%px.w,(i/px.w)|0,c)}
function hdLine(px,x0,y0,x1,y1,c,m){x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1);const dx=Math.abs(x1-x0),dy=Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx-dy,g=0;
 for(;;){if(!m||hdAt(m,px.w,px.h,x0,y0))px.put(x0,y0,c);if((x0===x1&&y0===y1)||g++>2000)break;const e2=2*e;if(e2>-dy){e-=dy;x0+=sx}if(e2<dx){e+=dx;y0+=sy}}}
function hdPolyline(px,pts,c,m){for(let i=0;i<pts.length-1;i++)hdLine(px,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],c,m)}
/* 색 있는 외곽선: 투명 픽셀 중 불투명 이웃이 있으면, 이웃 색을 윤곽색 쪽으로 섞어 칠한다 */
function hdRound(px,r){const w=px.w,h=px.h,off=[];for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++)if(dx*dx+dy*dy<=r*r+r*.5)off.push([dx,dy]);
 const A=new Uint8Array(w*h),E=new Uint8Array(w*h),O=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)A[y*w+x]=px.d[(y*w+x)*4+3]?1:0;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!A[y*w+x])continue;let ok=1;for(let i=0;i<off.length;i++){const xx=x+off[i][0],yy=y+off[i][1];if(yy>=h)continue;if(xx<0||xx>=w||yy<0||!A[yy*w+xx]){ok=0;break}}E[y*w+x]=ok}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!E[y*w+x])continue;for(let i=0;i<off.length;i++){const xx=x+off[i][0],yy=y+off[i][1];if(xx>=0&&xx<w&&yy>=0&&yy<h)O[yy*w+xx]=1}}
 for(let i=0;i<w*h;i++)if(A[i]&&!O[i])px.d[i*4+3]=0}
function hdOutline(px,ol,k){const add=[];for(let y=0;y<px.h;y++)for(let x=0;x<px.w;x++){if(px.alpha(x,y))continue;let nb=null;
 if(px.alpha(x-1,y))nb=px.col(x-1,y);else if(px.alpha(x+1,y))nb=px.col(x+1,y);else if(px.alpha(x,y-1))nb=px.col(x,y-1);else if(px.alpha(x,y+1))nb=px.col(x,y+1);
 if(nb)add.push([x,y,hdMix(nb,ol,k)])}add.forEach(a=>px.put(a[0],a[1],a[2]))}
/* ----- 곡선/머리 가닥 ----- */
function hdCatmull(pts,per,closed){const n=pts.length,out=[],seg=closed?n:n-1;for(let i=0;i<seg;i++){const g=k=>pts[closed?(i+k+n)%n:Math.max(0,Math.min(n-1,i+k))],p0=g(-1),p1=g(0),p2=g(1),p3=g(2);
 for(let s=0;s<per;s++){const t=s/per,t2=t*t,t3=t2*t;out.push([0.5*(2*p1[0]+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),0.5*(2*p1[1]+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}
 if(!closed)out.push(pts[n-1]);return out}
const hdAbs=pts=>pts.map(q=>[HDX+q[0],q[1]]);
function hdLockGeom(ctrl,widths){const per=6,P=hdCatmull(hdAbs(ctrl),per,false),Wd=hdCatmull(widths.map((w,i)=>[i,w]),per,false).map(q=>Math.max(0.5,q[1])),L=[],R=[],N=[];
 for(let i=0;i<P.length;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;N.push([nx,ny]);L.push([P[i][0]+nx*Wd[i]/2,P[i][1]+ny*Wd[i]/2]);R.push([P[i][0]-nx*Wd[i]/2,P[i][1]-ny*Wd[i]/2])}
 return {P:P,Wd:Wd,N:N,poly:L.concat(R.reverse())}}
/* 머리 한 가닥: 기본색 → 결(밝은 줄·어두운 줄) → 위쪽 밝은 가장자리 / 아래쪽 그림자 */
function hdLock(px,lk,C,mirror){const w=px.w,h=px.h,ctrl=mirror?lk.c.map(q=>[-q[0],q[1]]):lk.c,g=hdLockGeom(ctrl,lk.w),m=hdPoly(w,h,g.poly);
 hdPaint(px,m,C.base);
 const n=g.P.length;
 [[-0.34,C.sh,0],[-0.12,C.lt,1],[0.12,C.base,0],[0.3,C.sh,2]].forEach(o=>{const pts=[];for(let i=0;i<n;i++)pts.push([g.P[i][0]+g.N[i][0]*o[0]*g.Wd[i],g.P[i][1]+g.N[i][1]*o[0]*g.Wd[i]]);
  if(o[2]===1){hdPolyline(px,pts.slice(Math.floor(n*0.05),Math.floor(n*0.8)),o[1],m)}else if(o[2]===2){hdPolyline(px,pts.slice(Math.floor(n*0.15),Math.floor(n*0.9)),o[1],m)}else if(o[1]!==C.base){hdPolyline(px,pts.slice(Math.floor(n*0.1),Math.floor(n*0.6)),o[1],m)}});
 const sh=hdEdge(m,w,h,2,2),lt=hdEdge(m,w,h,-1,-1);hdPaint(px,hdSub(sh,lt),C.sh);hdPaint(px,hdSub(lt,sh),C.lt);return m}
/* ----- 색 단계(팔레트 → 밝은 면/기본/그림자/깊은 그림자) ----- */
function hdRamps(pal){const H=hdHex,ol=H(pal.outline);
 const R={ol:ol,skin:{hi:hdMix(H(pal.skin),[255,251,240],.55),base:H(pal.skin),sh:hdMix(H(pal.skin_shadow),[226,150,150],.18),deep:hdMix(H(pal.skin_shadow),[150,66,84],.4),blush:H(pal.blush)},
  hair:{hi:hdMix(H(pal.hair_light),HD_WHITE,.34),lt:H(pal.hair_light),base:H(pal.hair),sh:H(pal.hair_shadow),deep:hdMix(H(pal.hair_shadow),[12,8,20],.5)},
  eye:H(pal.eye),eyeL:H(pal.iris_light),pupil:H(pal.pupil),eyeLight:H(pal.eye_light),mouth:H(pal.mouth),tongue:H(pal.tongue)};
 if(pal.suit){const b=H(pal.suit),l=H(pal.suit_light);R.suit={hi:hdMix(hdMix(l,[255,226,196],.2),HD_WHITE,.22),lt:hdMix(hdMix(l,[200,206,228],.2),[255,226,196],.1),base:b,sh:hdMix(b,[18,22,58],.46),deep:hdMix(b,[8,10,34],.72)}}
 if(pal.shirt){const b=H(pal.shirt),s=H(pal.shirt_shadow);R.shirt={hi:HD_WHITE,base:b,sh:s,deep:hdMix(s,[90,96,130],.4)}}
 if(pal.tie){const b=H(pal.tie);R.tie={hi:hdMix(b,HD_WHITE,.32),base:b,sh:hdMix(b,[0,0,0],.45)}}
 if(pal.pin)R.pin={base:H(pal.pin),hi:hdMix(H(pal.pin),HD_WHITE,.5)};
 if(pal.robe){const b=H(pal.robe),l=H(pal.robe_light);R.robe={hi:hdMix(hdMix(l,[255,226,196],.16),HD_WHITE,.2),lt:hdMix(hdMix(l,[200,206,228],.2),[255,226,196],.08),base:b,sh:hdMix(b,[10,12,44],.52),deep:hdMix(b,[4,6,26],.78)};R.robeIn=H(pal.robe_inner)}
 if(pal.eye_bag)R.eyeBag=H(pal.eye_bag);return R}
/* ----- 얼굴 바탕: 피부 4단계 명암 + 홍조 + 코 + 귀 ----- */
function hdPaintFace(px,R,st,HM){const w=px.w,h=px.h,S=R.skin,poly=hdCatmull(hdAbs(SP_FACE[st.face].poly),3,true),FM=hdPoly(w,h,poly);
 const EL=hdEll(w,h,HDX-29.5,62,3.4,6.2),ER=hdEll(w,h,HDX+29.5,62,3.4,6.2);hdPaint(px,EL,S.base);hdPaint(px,ER,S.base);
 hdPaint(px,hdAnd(EL,hdEll(w,h,HDX-29.5,62.5,1.4,3)),S.sh);hdPaint(px,hdAnd(ER,hdEll(w,h,HDX+29.5,62.5,1.4,3)),S.sh);
 hdPaint(px,FM,S.base);
 const lowFace=hdPoly(w,h,hdAbs([[-40,44],[40,44],[40,100],[-40,100]]));
 hdPaint(px,hdAnd(hdAnd(hdEdge(FM,w,h,4,0),lowFace),FM),S.sh);hdPaint(px,hdAnd(hdAnd(hdEdge(FM,w,h,2,0),lowFace),FM),S.deep);                     // 오른쪽 볼 그림자
 hdPaint(px,hdAnd(hdEdge(FM,w,h,0,4),hdPoly(w,h,hdAbs([[-40,70],[40,70],[40,100],[-40,100]]))),S.sh);hdPaint(px,hdAnd(hdEdge(FM,w,h,0,2),hdPoly(w,h,hdAbs([[-40,72],[40,72],[40,100],[-40,100]]))),S.deep);   // 턱 밑 그림자
 const castD=hdSub(hdAnd(hdShift(HM,w,h,1,2),FM),HM),castS=hdSub(hdSub(hdAnd(hdShift(HM,w,h,1,5),FM),HM),castD);hdPaint(px,castS,S.sh);hdPaint(px,castD,S.deep);       // 앞머리가 이마에 드리우는 그림자
 hdPaint(px,hdAnd(hdEll(w,h,HDX-13,66,5,2.6),FM),S.hi);hdPaint(px,hdAnd(hdEll(w,h,HDX-7,40,9,3),FM),S.hi);                                           // 볼·이마 하이라이트
 [[-1,-1],[1,-1]].forEach(()=>{});
 for(let y=63;y<=65;y++)px.put(HDX-1,y,S.hi);px.put(HDX+1,66,S.sh);px.put(HDX,67,S.sh);px.put(HDX,68,S.deep);px.put(HDX-1,68,hdMix(S.sh,S.deep,.4));px.put(HDX+1,68,hdMix(S.sh,S.deep,.4));   // 코
 [-1,1].forEach(s=>{const bm=hdAnd(hdEll(w,h,HDX+s*17.5,68,5.8,2.8),FM),core=hdAnd(bm,hdEll(w,h,HDX+s*17.5,68,3.6,1.7));hdPaint(px,hdSub(bm,core),S.base);
  for(let i=0;i<bm.length;i++)if(bm[i]&&!core[i]){const x=i%w,y=(i/w)|0;if((x+y)%2===0)px.put(x,y,hdMix(S.base,S.blush,.55))}hdPaint(px,core,hdMix(S.base,S.blush,.8))});               // 볼 홍조(가장자리는 체크무늬로 번지게)
 hdOutline(px,R.ol,0.72);return FM}
/* ----- 눈 (캐릭터 데이터의 크기·위치를 따름) ----- */
const HD_EYE={crescent_smile:{tilt:1.2,flick:2.4,smile:1,pink:1,irisRx:5.2,lash:3},cool_half:{tilt:1.6,flick:2.4,smile:0,pink:0,irisRx:5,lash:2},sleepy_half:{tilt:1.2,flick:1.4,smile:0,pink:0,irisRx:5,lash:2,bag:1}};
function hdEyeSprite(R,st,cfg,side,rows,gx,gy,hl){const SW=36,SH=28,s=side,cx=18,top=9,H=st.eye_h,T=cfg.tilt,yc=top+H*0.5,ox=HDX+s*14-cx,oy=st.eye_top-top,px=new HdPx(SW,SH);
 const pts=[[cx-s*6.8,yc+0.6],[cx-s*4.6,top+0.8],[cx-s*1,top-0.5],[cx+s*3,top-0.1-T*0.3],[cx+s*6,top+1-T*0.8],[cx+s*7.4,yc-T*.8],[cx+s*6.6,top+H-0.4-T*0.4],[cx+s*3,top+H+0.5],[cx-s*1,top+H+0.7],[cx-s*4.8,top+H-0.1]];
 const EM=hdPoly(SW,SH,pts),skin=R.skin;
 const cover=new Uint8Array(SW*SH);for(let y=0;y<SH;y++)for(let x=0;x<SW;x++)if(EM[y*SW+x]&&y<top+rows)cover[y*SW+x]=1;const EV=hdSub(EM,cover);
 const SCL=hdMix([246,247,255],HD_WHITE,0),SCLs=[214,219,236],SCLd=hdMix(SCLs,R.ol,.25);
 hdPaint(px,EV,SCL);hdPaint(px,hdAnd(EV,hdEdge(EM,SW,SH,2,0)),SCLs);hdPaint(px,hdAnd(EV,hdEdge(EM,SW,SH,-2,0)),SCLs);
 const ix=cx+gx,iy=yc+gy*0.6+1.7,rx=cfg.irisRx,ry=H*0.6,IM=hdAnd(EV,hdEll(SW,SH,ix,iy,rx,ry)),ird=hdMix(R.eye,R.ol,.5),mid=hdMix(R.eye,R.eyeL,.55);
 for(let y=0;y<SH;y++)for(let x=0;x<SW;x++)if(IM[y*SW+x]){const t=(y+.5-(iy-ry))/(2*ry);px.put(x,y,t<.2?ird:t<.46?R.eye:t<.74?mid:R.eyeL)}
 hdPaint(px,hdAnd(hdEdge(IM,SW,SH,-1,0),IM),ird);hdPaint(px,hdAnd(hdEdge(IM,SW,SH,1,0),IM),ird);hdPaint(px,hdAnd(hdEdge(IM,SW,SH,0,-1),IM),ird);
 hdPaint(px,hdAnd(hdEll(SW,SH,ix,iy+0.5,1.9,H*0.3),IM),R.pupil);
 const hx=Math.round(ix-2.4),hy=Math.round(iy-ry+1.8);[[0,0],[1,0],[0,1],[1,1]].forEach(d=>{if(hdAt(IM,SW,SH,hx+d[0],hy+d[1]))px.put(hx+d[0],hy+d[1],R.eyeLight)});
 if(hl>=2){const lx=Math.round(ix+2.4),ly=Math.round(iy+ry-3.4);if(hdAt(IM,SW,SH,lx,ly))px.put(lx,ly,hdMix(R.eyeLight,R.eyeL,.35))}
 hdPaint(px,hdAnd(EV,hdSub(hdShift(cover,SW,SH,0,1),cover)),hdMix(R.eye,R.ol,.5));                                                             // 눈꺼풀이 드리우는 그림자
 if(cfg.smile){const sm=hdPoly(SW,SH,[[cx-s*9,top+H+3],[cx-s*9,top+H-0.2],[cx-s*5,top+H-2.2],[cx,top+H-3.2],[cx+s*5,top+H-2.2],[cx+s*9,top+H-0.2-T],[cx+s*9,top+H+3]]);hdPaint(px,sm,skin.base);
  hdPolyline(px,[[cx-s*8,top+H-0.8],[cx-s*5,top+H-2],[cx,top+H-2.6],[cx+s*5,top+H-2],[cx+s*8,top+H-0.6-T]].map(q=>[q[0],q[1]+1.2]),skin.hi)}
 let outerY=top;
 for(let x=0;x<SW;x++){let yt=-1;for(let y=0;y<SH;y++)if(EV[y*SW+x]){yt=y;break}if(yt>=0){px.put(x,yt-1,R.ol);px.put(x,yt-2,R.ol);if(cfg.lash>=3)px.put(x,yt-3,hdMix(R.ol,skin.sh,.25));}}
 if(EV.every(v=>!v)){hdPolyline(px,[[cx-s*7,yc+1.5],[cx-s*3,top+H-0.4],[cx+s*2,top+H+0.4],[cx+s*7.5,yc-T+1]],R.ol);hdPolyline(px,[[cx-s*7,yc+0.5],[cx-s*3,top+H-1.4],[cx+s*2,top+H-0.6],[cx+s*7.5,yc-T]],R.ol)}
 let oxp=cx+s*8,oyp=yc-T-2;hdLine(px,oxp,oyp,oxp+s*cfg.flick,oyp-cfg.flick*0.7,R.ol);hdLine(px,oxp,oyp+1,oxp+s*(cfg.flick-1),oyp-cfg.flick*0.7+1,R.ol);
  if(cfg.pink)for(let k=-5;k<=5;k++){const x=Math.round(cx+s*k);px.put(x,top-4,hdMix(skin.base,skin.blush,.45));px.put(x,top-3,hdMix(skin.base,skin.blush,.6))}
 for(let k=-3;k<=4;k++)px.put(Math.round(cx+s*k),top-5.4+(Math.abs(k)>2?1:0),hdMix(skin.base,skin.sh,.85));
 px.put(Math.round(cx-s*7.5),Math.round(yc+1),[232,150,160]);
 if(cfg.bag&&R.eyeBag){for(let x=0;x<SW;x++){let yb=-1;for(let y=SH-1;y>=0;y--)if(EM[y*SW+x]){yb=y;break}if(yb>=0){px.put(x,yb+1,hdMix(skin.base,R.eyeBag,.9));px.put(x,yb+2,hdMix(skin.base,R.eyeBag,.65));if((x+yb)%2===0)px.put(x,yb+3,hdMix(skin.base,R.eyeBag,.4))}}}   // 다크서클
 return {c:px.canvas(),ox:ox,oy:oy}}
/* ----- 눈썹 / 입 ----- */
const HD_BROW={
 arched_raised:{L:{c:[[-25,3],[-19,-0.5],[-12,-1.2],[-6,0.8]],w:[1.4,2.6,2.4,1.1]},R:{c:[[5,-1.6],[13,-5.6],[20,-5.6],[25,-2.6]],w:[1.2,2.8,2.6,1.2]}},
 low_tired:{L:{c:[[-25,2.8],[-16,0.4],[-6,-1.6]],w:[2.2,2.8,1.9]},R:{c:[[6,-1.6],[16,0.4],[25,2.8]],w:[1.9,2.8,2.2]}},
 straight_sharp:{L:{c:[[-25,1.4],[-17,2.6],[-6,3.8]],w:[1.2,2.1,1.3]},R:{c:[[6,3.8],[17,2.6],[25,1.2]],w:[1.3,2.1,1.2]}}};
function hdPaintBrows(R,st){const px=new HdPx(HDW,70),b=HD_BROW[st.brows],c=hdMix(R.hair.base,R.hair.sh,.3),top=st.eye_top-8-20,fix=o=>({c:o.c.map(q=>[q[0],q[1]+st.eye_top-6-top]),w:o.w});
 [b.L,b.R].forEach(o=>{const g=hdLockGeom(fix(o).c,o.w),m=hdPoly(HDW,70,g.poly);hdPaint(px,m,c);hdPaint(px,hdAnd(m,hdEdge(m,HDW,70,0,-1)),hdMix(c,R.hair.lt,.35))});
 return {c:px.canvas(),ox:0,oy:top}}
const HD_MOUTH_X={
 frown:(px,R)=>{hdPolyline(px,[[HDX-6,79],[HDX-3,76.4],[HDX+3,76.4],[HDX+6,79]],R.mouth);hdPolyline(px,[[HDX-6,78],[HDX-3,75.4],[HDX+3,75.4],[HDX+6,78]],R.mouth);hdPolyline(px,[[HDX-3,77.6],[HDX,76.8],[HDX+3,77.6]],hdMix(R.mouth,R.skin.base,.55))},
 wavy:(px,R)=>{hdPolyline(px,[[HDX-6,77],[HDX-3,75.4],[HDX,77.2],[HDX+3,75.4],[HDX+6,77]],R.mouth)}};
const HD_MOUTH={
 smirk:{def:'smile',
  grin:(px,R)=>{const w=px.w,h=px.h,m=hdPoly(w,h,[[HDX-8,74],[HDX,76],[HDX+9,72.5],[HDX+6.5,79.5],[HDX,83],[HDX-6.5,79.5]]);hdPaint(px,m,R.mouth);hdPaint(px,hdPoly(w,h,[[HDX-6.5,75],[HDX,77],[HDX+7.2,74],[HDX+5.5,77.2],[HDX,79],[HDX-5.5,77.2]]),HD_WHITE);hdPaint(px,hdAnd(m,hdEll(w,h,HDX,81.4,3.4,1.8)),R.tongue);hdPolyline(px,[[HDX-8,74],[HDX,76],[HDX+9,72.5]],hdMix(R.mouth,R.ol,.5));px.put(HDX+10,71.5,hdMix(R.skin.sh,R.ol,.3))},
  smile:(px,R)=>{hdPolyline(px,[[HDX-7,75],[HDX-3,77.2],[HDX+3,77.2],[HDX+8,73.6]],R.mouth);hdPolyline(px,[[HDX-5,75.8],[HDX-2,77.8],[HDX+2,77.8],[HDX+6,74.8]],hdMix(R.mouth,R.skin.base,.4));px.put(HDX+9,72.5,hdMix(R.skin.sh,R.ol,.3));px.put(HDX+9,73.4,hdMix(R.skin.sh,R.ol,.2));for(let x=-2;x<=2;x++)px.put(HDX+x,79,R.skin.hi)},
  open:(px,R)=>{const w=px.w,h=px.h,m=hdEll(w,h,HDX,78,4.6,4.8);hdPaint(px,m,R.mouth);hdPaint(px,hdAnd(m,hdEll(w,h,HDX,75.4,3.6,1.1)),HD_WHITE);hdPaint(px,hdAnd(m,hdEll(w,h,HDX,81,2.8,1.6)),R.tongue);hdPaint(px,hdAnd(hdEdge(m,w,h,0,-1),m),hdMix(R.mouth,R.ol,.5))},
  flat:(px,R)=>{hdPolyline(px,[[HDX-5,76.4],[HDX,77.2],[HDX+6,75]],R.mouth);hdPolyline(px,[[HDX-4,77.2],[HDX,78],[HDX+4,76.4]],hdMix(R.mouth,R.skin.base,.5))},
  hmm:(px,R)=>{hdPaint(px,hdEll(px.w,px.h,HDX,77,2.4,2),R.mouth)}},
 weary:{def:'flat',
  grin:(px,R)=>{hdPolyline(px,[[HDX-5,78.4],[HDX+2,78.2],[HDX+6,76.6]],R.mouth);px.put(HDX+7,75.8,hdMix(R.skin.sh,R.ol,.3))},
  smile:(px,R)=>{hdPolyline(px,[[HDX-5,78.8],[HDX,78.2],[HDX+5,78.8]],R.mouth)},
  open:(px,R)=>{const w=px.w,h=px.h,m=hdEll(w,h,HDX,79.5,5.4,7.2);hdPaint(px,m,R.mouth);hdPaint(px,hdAnd(m,hdEll(w,h,HDX,84,3.8,2.6)),R.tongue);hdPaint(px,hdAnd(hdEdge(m,w,h,0,-1),m),hdMix(R.mouth,R.ol,.55))},
  flat:(px,R)=>{hdPolyline(px,[[HDX-5.5,79.6],[HDX-2,77.8],[HDX+2,77.8],[HDX+5.5,79.6]],R.mouth);px.put(HDX-6,80.6,hdMix(R.skin.sh,R.mouth,.5));px.put(HDX+6,80.6,hdMix(R.skin.sh,R.mouth,.5));for(let x=-2;x<=2;x++)px.put(HDX+x,81.2,R.skin.hi)},
  hmm:(px,R)=>{hdPaint(px,hdEll(px.w,px.h,HDX,78.6,2.5,2),R.mouth)}},
 thin_cool:{def:'flat',
  grin:(px,R)=>{hdPolyline(px,[[HDX-6,76],[HDX,77.6],[HDX+6,76]],R.mouth);for(let x=-2;x<=2;x++)px.put(HDX+x,79,R.skin.hi)},
  smile:(px,R)=>{hdPolyline(px,[[HDX-5,76.6],[HDX,77.6],[HDX+5,76.6]],R.mouth)},
  open:(px,R)=>{const w=px.w,h=px.h,m=hdEll(w,h,HDX,78.4,4,4.6);hdPaint(px,m,R.mouth);hdPaint(px,hdAnd(m,hdEll(w,h,HDX,81,2.6,1.5)),R.tongue)},
  flat:(px,R)=>{hdLine(px,HDX-5,77,HDX+5,77,R.mouth);hdLine(px,HDX-3,78,HDX+3,78,hdMix(R.mouth,R.skin.base,.6));px.put(HDX-6,76,hdMix(R.skin.sh,R.mouth,.5));px.put(HDX+6,76,hdMix(R.skin.sh,R.mouth,.5));for(let x=-2;x<=2;x++)px.put(HDX+x,79.5,R.skin.hi)},
  hmm:(px,R)=>{hdPaint(px,hdEll(px.w,px.h,HDX,77.4,2.3,1.9),R.mouth)}}};
/* ----- 머리카락: 뒤쪽 덩어리 + 앞쪽 가닥(lock) 묶음. 가닥마다 결·명암을 칠하고, 정수리에 반사광(천사 고리)을 얹는다 ----- */
function hdStrands(px,M,xs,y0,y1,wave,C,seed){xs.forEach((x0,i)=>{const pts=[];for(let y=y0;y<=y1;y+=3)pts.push([HDX+x0+Math.sin(y*0.09+i*1.7)*wave+(x0/60)*(y-y0)*0.06,y]);
 hdPolyline(px,pts,(i+seed)%3===0?C.lt:(i+seed)%3===1?C.sh:C.base,M)})}
function hdArc(px,cx,cy,rx,ry,a0,a1,c,m){let prev=null;for(let a=a0;a<=a1;a+=2){const p=[HDX+cx+rx*Math.cos(a*Math.PI/180),cy+ry*Math.sin(a*Math.PI/180)];if(prev)hdLine(px,prev[0],prev[1],p[0],p[1],c,m);prev=p}}
function hdFlyaways(px,M,C,seed,ok){const w=px.w,h=px.h,e=hdEdge(M,w,h,0,-1);for(let i=0;i<e.length;i++)if(e[i]){const x=i%w,y=(i/w)|0;if(hdRnd(x,y,seed)<0.1&&ok(x,y)){px.put(x,y-1,C.sh);if(hdRnd(x,y,seed+7)<0.4)px.put(x+(hdRnd(x,y,seed+3)<0.5?-1:1),y-2,C.base)}}}
const HD_HAIR={
 long_wavy:{
  back(px,R){const w=px.w,h=px.h,C=R.hair,M=hdPoly(w,h,hdCatmull(hdAbs([[-29,44],[-31,27],[-19,11],[0,6],[19,11],[31,27],[29,44],[39,70],[43,110],[47,150],[45,184],[40,168],[36,190],[29,170],[23,182],[18,164],[-18,164],[-23,182],[-29,170],[-36,190],[-40,168],[-45,184],[-47,150],[-43,110],[-39,70]]),4,true));
   hdPaint(px,M,C.base);hdPaint(px,hdAnd(M,hdPoly(w,h,hdAbs([[-20,90],[20,90],[18,150],[0,160],[-18,150]]))),C.sh);hdPaint(px,hdAnd(M,hdPoly(w,h,hdAbs([[-14,94],[14,94],[10,130],[-10,130]]))),C.deep);
   hdStrands(px,M,[-45,-37,-29,29,37,45],38,176,2.6,C,0);[-1,1].forEach(m=>{const pts=[];for(let y=70;y<=170;y+=3)pts.push([HDX+m*(36+Math.sin(y*0.075+(m>0?1.2:0))*3.2),y]);hdPolyline(px,pts,C.hi,M);const p2=pts.map(q=>[q[0]+m*3,q[1]+2]);hdPolyline(px,p2,C.lt,M)});hdPaint(px,hdSub(hdEdge(M,w,h,3,3),hdEdge(M,w,h,-1,-1)),C.sh);hdPaint(px,hdSub(hdEdge(M,w,h,-1,-1),hdEdge(M,w,h,3,3)),C.lt);return M},
  locks(px,R){const C=R.hair,m1=hdLock(px,{c:[[-29,62],[-34,90],[-38,120],[-39,150],[-36,166]],w:[7,10,10,8,1]},C,false);hdLock(px,{c:[[-29,62],[-34,90],[-38,120],[-39,150],[-36,166]],w:[7,10,10,8,1]},C,true)},
  front(px,R){const w=px.w,h=px.h,C=R.hair,cap=hdPoly(w,h,hdCatmull(hdAbs([[-26,32],[-23,16],[-10,9],[10,9],[23,16],[26,32],[0,24]]),4,true));hdPaint(px,cap,C.base);
   const L=[{c:[[-9,22],[4,22],[16,28],[27,40],[32,56],[32,80]],w:[3,10,13,13,10,1]},{c:[[-9,24],[6,27],[18,36],[24,50],[26,66]],w:[2,7,8,6,1]},{c:[[-9,22],[-18,23],[-27,31],[-32,45],[-33,62],[-31,86]],w:[3,10,14,14,11,1]},{c:[[-9,24],[-17,28],[-24,38],[-27,54]],w:[2,6,7,1]},{c:[[-27,54],[-31,70],[-31,86],[-28,100]],w:[6,8,7,1]},{c:[[27,54],[31,70],[31,86],[28,100]],w:[6,8,7,1]}];
   let U=cap;L.forEach(l=>{U=hdOr(U,hdLock(px,l,C,false))});
   hdArc(px,0,28,23,15,200,340,C.lt,U);hdArc(px,0,27,21,13,215,325,C.hi,U);hdArc(px,-3,28,15,10,235,300,HD_WHITE.map((v,i)=>[255,244,230][i]),U);
   hdFlyaways(px,U,C,3,(x,y)=>y<30||Math.abs(x-HDX)>31);return U}},
 messy_short:{
  back(px,R){const w=px.w,h=px.h,C=R.hair,M=hdPoly(w,h,hdCatmull(hdAbs([[-30,40],[-33,22],[-20,8],[0,5],[20,8],[33,22],[30,40],[29,62],[-29,62]]),3,true));hdPaint(px,M,C.base);
   hdPaint(px,hdAnd(M,hdPoly(w,h,hdAbs([[-22,50],[22,50],[20,64],[-20,64]]))),C.sh);
   [[-31,58],[-26,78],[-13,72]].forEach((_,i)=>{});const nape=hdPoly(w,h,hdAbs([[-27,58],[-26,80],[-12,74],[-12,58]])),nape2=hdPoly(w,h,hdAbs([[27,58],[26,80],[12,74],[12,58]]));hdPaint(px,nape,C.base);hdPaint(px,nape2,C.base);hdPaint(px,hdAnd(nape,hdEdge(nape,w,h,2,2)),C.sh);hdPaint(px,hdAnd(nape2,hdEdge(nape2,w,h,2,2)),C.sh);
   hdPaint(px,hdSub(hdEdge(M,w,h,3,3),hdEdge(M,w,h,-1,-1)),C.sh);hdPaint(px,hdSub(hdEdge(M,w,h,-1,-1),hdEdge(M,w,h,3,3)),C.lt);return M},
  locks(px,R){},
  front(px,R){const w=px.w,h=px.h,C=R.hair,cap=hdPoly(w,h,hdCatmull(hdAbs([[-33,44],[-36,26],[-27,11],[-10,4],[8,3],[24,9],[34,20],[36,33],[33,44],[28,37],[22,41],[17,32],[11,40],[4,31],[-2,41],[-8,32],[-14,41],[-20,33],[-26,43],[-30,36]]),3,true));
   hdPaint(px,cap,C.base);
   [[-30,40,-36,12],[-22,32,-27,10],[-14,28,-19,6],[-6,28,-5,3],[2,28,10,2],[10,28,17,4],[18,30,25,5],[26,34,36,11],[0,24,0,4],[-10,22,-12,6],[8,22,12,6]].forEach((l,i)=>{hdLine(px,HDX+l[0],l[1],HDX+l[2],l[3],i%2?C.sh:C.lt,cap)});   // 뻗친 머리결(안쪽 → 끝)
   hdPaint(px,hdSub(hdEdge(cap,w,h,2,2),hdEdge(cap,w,h,-1,-1)),C.sh);hdPaint(px,hdSub(hdEdge(cap,w,h,-1,-1),hdEdge(cap,w,h,2,2)),C.lt);
   let U=cap;[{c:[[-22,33],[-21,43],[-19,52]],w:[6,4,1]},{c:[[-6,33],[-5,44],[-3,54]],w:[6,4,1]},{c:[[10,32],[12,43],[15,53]],w:[6,4,1]},{c:[[22,33],[24,43],[24,51]],w:[5,3,1]},{c:[[-29,36],[-30,48],[-28,62]],w:[5,4,1]}].forEach(l=>{U=hdOr(U,hdLock(px,l,C,false))});
   U=hdOr(U,hdLock(px,{c:[[29,36],[30,48],[28,62]],w:[5,4,1]},C,false));
   {const HL=hdMix(C.hi,[190,200,238],.5),HM=hdMix(C.lt,[120,130,170],.5);hdArc(px,-4,36,26,30,208,264,HM,U);hdArc(px,-5,36,24,27,216,256,HL,U);hdArc(px,-5,37,22,25,226,248,HL,U);hdArc(px,8,38,24,31,286,326,HM,U);hdArc(px,8,38,22,28,296,318,HL,U)}hdLine(px,HDX-14,9,HDX-8,8,C.hi,U);hdLine(px,HDX+10,8,HDX+18,9,C.hi,U);hdLine(px,HDX-22,18,HDX-18,13,C.lt,U);hdLine(px,HDX+22,16,HDX+26,21,C.lt,U);hdFlyaways(px,U,C,9,(x,y)=>y<20||Math.abs(x-HDX)>33);return U}},
 layered_medium:{
  back(px,R){const w=px.w,h=px.h,C=R.hair,M=hdPoly(w,h,hdAbs([[-30,40],[-34,22],[-20,9],[0,5],[20,9],[34,22],[30,40],[38,70],[43,96],[50,118],[44,128],[39,112],[35,126],[29,108],[22,120],[14,100],[-14,100],[-22,120],[-29,108],[-35,126],[-39,112],[-44,128],[-50,118],[-43,96],[-38,70]]));
   hdPaint(px,M,C.base);hdPaint(px,hdAnd(M,hdPoly(w,h,hdAbs([[-18,86],[18,86],[14,106],[-14,106]]))),C.sh);hdPaint(px,hdAnd(M,hdPoly(w,h,hdAbs([[-12,90],[12,90],[9,104],[-9,104]]))),C.deep);hdStrands(px,M,[-44,-36,-28,28,36,44],36,126,1.8,C,1);[-1,1].forEach(m=>{const pts=[];for(let y=66;y<=118;y+=3)pts.push([HDX+m*(36+Math.sin(y*0.09)*2.2),y]);hdPolyline(px,pts,C.lt,M)});
   hdPaint(px,hdSub(hdEdge(M,w,h,3,3),hdEdge(M,w,h,-1,-1)),C.sh);hdPaint(px,hdSub(hdEdge(M,w,h,-1,-1),hdEdge(M,w,h,3,3)),C.lt);return M},
  locks(px,R){const C=R.hair,k={c:[[-30,64],[-35,88],[-39,108],[-38,124],[-36,134]],w:[6,9,9,6,1]};hdLock(px,k,C,false);hdLock(px,k,C,true)},
  front(px,R){const w=px.w,h=px.h,C=R.hair,cap=hdPoly(w,h,hdCatmull(hdAbs([[-28,30],[-22,14],[-8,8],[8,8],[22,14],[28,30],[0,22]]),4,true));hdPaint(px,cap,C.base);
   const half=[{c:[[-1,10],[-12,12],[-23,20],[-29,36],[-31,56],[-30,76],[-27,92]],w:[3,10,12,11,9,6,1]},{c:[[-1,14],[-9,20],[-17,30],[-22,44],[-23,58]],w:[3,7,8,6,1]},{c:[[-3,24],[-8,32],[-12,42],[-13,51]],w:[3,4,3,1]}];
   let U=cap;[false,true].forEach(mir=>half.forEach(l=>{U=hdOr(U,hdLock(px,l,C,mir))}));
   hdArc(px,0,26,23,15,200,340,C.lt,U);hdArc(px,0,25,21,13,215,325,C.hi,U);hdFlyaways(px,U,C,5,(x,y)=>y<30||Math.abs(x-HDX)>30);return U}}};

function hdNeck(px,R,wid){const w=px.w,h=px.h,S=R.skin,k=wid||1;
 const m=hdPoly(w,h,hdAbs([[-8*k,78],[8*k,78],[9.5*k,90],[17*k,97],[22*k,102],[-22*k,102],[-17*k,97],[-9.5*k,90]]));hdPaint(px,m,S.sh);
 hdPaint(px,hdAnd(m,hdPoly(w,h,hdAbs([[-8*k,78],[3*k,78],[3*k,102],[-22*k,102],[-17*k,97],[-9.5*k,90]]))),hdMix(S.sh,S.base,.35));
 hdPaint(px,hdAnd(m,hdEll(w,h,HDX,86,14*k,7)),S.deep);
 hdPolyline(px,[[HDX-8*k,84],[HDX-5*k,91],[HDX-2*k,98]],S.deep,m);hdPolyline(px,[[HDX+8*k,84],[HDX+5*k,91],[HDX+2*k,98]],S.deep,m);
 hdLine(px,HDX-12*k,97,HDX-3*k,99,S.deep,m);hdLine(px,HDX+12*k,97,HDX+3*k,99,S.deep,m);
 return m}
/* ----- 의상: 왼쪽 위 빛 기준 명암 + 접힌 주름 + 칼라/넥타이/핀 ----- */
function hdRegion(px,pts,C,o){o=o||{};const m=hdPoly(px.w,px.h,hdAbs(pts));hdPaint(px,m,C.base);const sh=hdEdge(m,px.w,px.h,o.sd||2,o.sd||2),lt=hdEdge(m,px.w,px.h,-1,-1);if(!o.noSh)hdPaint(px,hdSub(sh,lt),C.sh);if(!o.noLt)hdPaint(px,hdSub(lt,sh),C.lt||C.hi);return m}
/* 가슴: 재킷 위에 둥근 볼륨(윗면 하이라이트 + 아랫면 그림자 초승달 + 가슴골 주름)을 얹는다 */
function HD_BUST(px,J,S,bx,by,rx,ry){const w=px.w,h=px.h;[-1,1].forEach(m=>{const cx=HDX+m*bx,full=hdEll(w,h,cx,by,rx,ry),up=hdEll(w,h,cx,by-3,rx,ry);
  hdPaint(px,hdAnd(J,full),S.lt);hdPaint(px,hdAnd(J,hdEll(w,h,cx+m*3,by-4,rx*.55,ry*.45)),S.hi);
  hdPaint(px,hdAnd(J,hdSub(full,up)),S.sh);
  hdPaint(px,hdAnd(J,hdSub(hdEll(w,h,cx,by+4,rx+1,ry),hdEll(w,h,cx,by+1.6,rx+1,ry))),S.deep)})}
const HD_OUTFIT={
 judge_robe(px,R){const w=px.w,h=px.h,RB=R.robe,SH=R.shirt,T=R.tie;
  const neck=hdRegion(px,[[-9,80],[9,80],[10,100],[-10,100]],{base:R.skin.sh,sh:R.skin.deep,lt:R.skin.sh},{sd:2});hdPaint(px,hdAnd(neck,hdEll(w,h,HDX,87,14,6.5)),R.skin.deep);
  const J=hdRegion(px,[[10,95],[24,98],[36,102],[44,110],[47,122],[45,138],[41,156],[37,174],[35,192],[36,212],[39,232],[-39,232],[-36,212],[-35,192],[-37,174],[-41,156],[-45,138],[-47,122],[-44,110],[-36,102],[-24,98],[-10,95]],RB,{sd:3});
  hdPaint(px,hdAnd(J,hdPoly(w,h,hdAbs([[-56,98],[56,98],[56,109],[-56,109]]))),RB.lt);hdPaint(px,hdAnd(J,hdPoly(w,h,hdAbs([[-56,98],[56,98],[56,101],[-56,101]]))),RB.hi);
  [-34,-20,20,34].forEach((x,i)=>{hdPolyline(px,hdAbs([[x,150],[x+(x<0?-1:1),190],[x+(x<0?-2:2),232]]),i%2?RB.sh:RB.lt,J)});hdPolyline(px,hdAbs([[-46,130],[-45,180],[-46,232]]),RB.deep,J);hdPolyline(px,hdAbs([[46,130],[45,180],[46,232]]),RB.deep,J);
  hdPaint(px,hdPoly(w,h,hdAbs([[-19,97],[19,97],[9,154],[-9,154]])),R.robeIn);
  const shirt=hdRegion(px,[[-9,97],[9,97],[0,118]],{base:SH.base,sh:SH.sh,lt:SH.hi},{sd:2});hdPaint(px,hdAnd(shirt,hdPoly(w,h,hdAbs([[1,97],[10,97],[1,118]]))),SH.sh);
  [false,true].forEach(m=>{const f=p=>m?p.map(q=>[-q[0],q[1]]):p;const lap=hdRegion(px,f([[-19,95],[-38,100],[-35,156],[-8,126]]),{base:RB.lt,sh:RB.base,lt:RB.hi},{sd:3});hdPolyline(px,hdAbs(f([[-19,95],[-38,100],[-35,156]])),RB.hi,lap);hdPolyline(px,hdAbs(f([[-35,156],[-8,126]])),RB.deep);hdPolyline(px,hdAbs(f([[-30,108],[-29,140]])),RB.sh,lap);
   hdRegion(px,f([[-9,95],[-2,100],[-10,107]]),{base:SH.base,sh:SH.sh,lt:SH.hi},{sd:1})});
  hdRegion(px,[[-3,107],[3,107],[4,113],[-4,113]],{base:T.base,sh:T.sh,lt:T.hi},{sd:1});const tb=hdRegion(px,[[-3,113],[4,113],[7,140],[2,152],[-3,140]],{base:T.base,sh:T.sh,lt:T.hi},{sd:2});hdPolyline(px,hdAbs([[-1.5,115],[-1.5,138]]),T.hi,tb);
  const P=R.pin,bx=HDX-28,by=132;hdPaint(px,hdEll(w,h,bx,by+1,3.8,3.4),P.base);hdPaint(px,hdEll(w,h,bx-2.2,by-4,1.3,3),P.base);hdPaint(px,hdEll(w,h,bx+2.2,by-4,1.3,3),P.base);   // 라펠의 토끼 핀
  px.put(bx-2,by-4,hdMix(P.base,[230,160,170],.5));px.put(bx+2,by-4,hdMix(P.base,[230,160,170],.5));px.put(bx-1,by,R.ol);px.put(bx+1,by,R.ol);px.put(bx-2,by-1,P.hi);px.put(bx-3,by,P.hi);
  return {base:RB.base,lt:RB.lt,sh:RB.sh,w:17}},
 slim_suit(px,R){const w=px.w,h=px.h,S=R.suit,T=R.tie,SH=R.shirt;
  const neck=hdNeck(px,R,1);
  const J=hdRegion(px,[[9,95],[18,97],[26,100],[32,105],[35,112],[36,120],[35,130],[33,146],[31,162],[30,178],[30,196],[32,214],[34,232],[-34,232],[-32,214],[-30,196],[-30,178],[-31,162],[-33,146],[-35,130],[-36,120],[-35,112],[-32,105],[-26,100],[-18,97],[-9,95]],S,{sd:3});
  hdPolyline(px,hdAbs([[-27,112],[-28,130],[-20,153]]),S.sh,J);hdPolyline(px,hdAbs([[27,112],[28,130],[20,153]]),S.deep,J);hdPolyline(px,hdAbs([[-24,114],[-25,132]]),S.lt,J);
  HD_BUST(px,J,S,12,129,11,7);
  hdPaint(px,hdAnd(J,hdPoly(w,h,hdAbs([[-40,97],[40,97],[40,101],[-40,101]]))),S.lt);
  const shirt=hdRegion(px,[[-11,95],[11,95],[0,134]],{base:SH.base,sh:SH.sh,lt:SH.hi},{sd:2});hdPaint(px,hdAnd(shirt,hdPoly(w,h,hdAbs([[1,95],[12,95],[1,134]]))),SH.sh);
  [false,true].forEach(m=>{const f=p=>m?p.map(q=>[-q[0],q[1]]):p;const lap=hdRegion(px,f([[-12,94],[-27,99],[-23,136],[-8,127]]),{base:S.lt,sh:S.base,lt:S.hi},{sd:2});hdPolyline(px,hdAbs(f([[-12,94],[-27,99],[-23,136]])),S.hi,lap);hdPolyline(px,hdAbs(f([[-8,127],[-23,136]])),S.sh);
   hdRegion(px,f([[-12,93],[-4,99],[-13,106],[-16,98]]),{base:SH.base,sh:SH.sh,lt:SH.hi},{sd:1})});
  hdRegion(px,[[-3,100],[3,100],[4,106],[-4,106]],{base:T.base,sh:T.sh,lt:T.hi},{sd:1});const tb=hdRegion(px,[[-3.5,106],[3.5,106],[5,134],[0,142],[-5,134]],{base:T.base,sh:T.sh,lt:T.hi},{sd:2});hdPolyline(px,hdAbs([[-1.5,108],[-2.5,132]]),T.hi,tb);
  const P=R.pin;[[-22,113],[-24,114],[-23,114],[-22,114],[-21,114],[-20,114],[-24,115],[-20,115],[-25,116],[-24,116],[-23,116],[-21,116],[-20,116],[-19,116]].forEach((q,i)=>px.put(HDX+q[0],q[1],i<1?P.hi:P.base));
  [[-1,150],[-1,151],[0,150],[0,151]].forEach((q,i)=>px.put(HDX+q[0],q[1],i===0?S.lt:S.deep));
  hdSuitDetail(px,S,186,[156,170]);return {base:S.base,lt:S.lt,sh:S.sh,w:12}},
 charcoal_suit(px,R){const w=px.w,h=px.h,S=R.suit,T=R.tie,SH=R.shirt;
  const neck=hdNeck(px,R,1);
  const legC={base:hdMix(S.base,[10,10,20],.12),sh:S.sh,lt:S.lt};
  [false,true].forEach(m=>{const f=p=>m?p.map(q=>[-q[0],q[1]]):p;const leg=hdRegion(px,f([[-34,186],[-1,186],[-1,232],[-30,232]]),legC,{sd:3});hdPolyline(px,hdAbs(f([[-16,190],[-15,232]])),S.lt,leg);hdPolyline(px,hdAbs(f([[-2,190],[-2,232]])),S.deep,leg)});
  const J=hdRegion(px,[[9,95],[19,97],[28,100],[34,105],[37,112],[38,120],[37,130],[35,146],[32,162],[31,178],[31,192],[-31,192],[-31,178],[-32,162],[-35,146],[-37,130],[-38,120],[-37,112],[-34,105],[-28,100],[-19,97],[-9,95]],S,{sd:3});
  hdPaint(px,hdAnd(J,hdPoly(w,h,hdAbs([[-45,97],[45,97],[45,101],[-45,101]]))),S.lt);hdPolyline(px,hdAbs([[-30,114],[-31,132],[-22,158]]),S.sh,J);hdPolyline(px,hdAbs([[30,114],[31,132],[22,158]]),S.deep,J);hdPolyline(px,hdAbs([[-27,116],[-28,134]]),S.lt,J);
  HD_BUST(px,J,S,13,133,11,7);
  hdPaint(px,hdAnd(J,hdPoly(w,h,hdAbs([[-46,188],[46,188],[46,193],[-46,193]]))),S.sh);hdPolyline(px,hdAbs([[-33,192],[33,192]]),S.deep,J);
  const shirt=hdRegion(px,[[-11,95],[11,95],[0,148]],{base:SH.base,sh:SH.sh,lt:SH.hi},{sd:2});hdPaint(px,hdAnd(shirt,hdPoly(w,h,hdAbs([[1,95],[12,95],[1,148]]))),SH.sh);
  [false,true].forEach(m=>{const f=p=>m?p.map(q=>[-q[0],q[1]]):p;const lap=hdRegion(px,f([[-10,94],[-27,100],[-29,138],[-20,152],[-4,134]]),{base:S.lt,sh:S.base,lt:S.hi},{sd:2});hdPolyline(px,hdAbs(f([[-10,94],[-27,100],[-29,138],[-20,152]])),S.hi,lap);hdPolyline(px,hdAbs(f([[-20,152],[-4,134]])),S.sh);hdPolyline(px,hdAbs(f([[-27,100],[-21,108],[-10,106]])),S.deep);
   hdRegion(px,f([[-11,93],[-3,99],[-12,107],[-15,98]]),{base:SH.base,sh:SH.sh,lt:SH.hi},{sd:1})});
  hdRegion(px,[[-2.5,100],[2.5,100],[3.5,106],[-3.5,106]],{base:T.base,sh:T.sh,lt:T.hi},{sd:1});const tb=hdRegion(px,[[-3,106],[3,106],[4.5,140],[0,148],[-4.5,140]],{base:T.base,sh:T.sh,lt:T.hi},{sd:2});hdPolyline(px,hdAbs([[-1.2,108],[-2,138]]),T.hi,tb);
  hdPolyline(px,hdAbs([[0,152],[0,190]]),S.deep,J);[[-1,160],[0,160],[-1,161],[0,161]].forEach((q,i)=>px.put(HDX+q[0],q[1],i===0?S.hi:S.deep));[[-1,174],[0,174],[-1,175],[0,175]].forEach((q,i)=>px.put(HDX+q[0],q[1],i===0?S.hi:S.deep));
  hdSuitDetail(px,S,190,[160,174]);return {base:S.base,lt:S.lt,sh:S.sh,w:14}}};
/* ----- 팔: 어깨→팔꿈치→손을 픽셀 도화지에 직접 칠한다 (소매 명암 · 셔츠 커프스 · 손) ----- */
function hdSeg(px,a,b,w){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l*w/2,ny=dx/l*w/2;return hdPoly(px.w,px.h,[[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny],[a[0]-nx,a[1]-ny]])}

function hdLimb(px,a,b,ws,tt){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,L=[],Rr=[];
 ws.forEach((wd,i)=>{const t=tt[i],cx=a[0]+dx*t,cy=a[1]+dy*t;L.push([cx+nx*wd/2,cy+ny*wd/2]);Rr.push([cx-nx*wd/2,cy-ny*wd/2])});
 return hdPoly(px.w,px.h,L.concat(Rr.reverse()))}
function hdPaintArm(px,S,E,Hh,sl,R,pt){const w=px.w,h=px.h,wU=sl.w,wF=sl.w-1.5;let m=hdOr(hdLimb(px,S,E,[wU*.98,wU*1.04,wU*.96,wU*.84],[0,.22,.6,1]),hdEll(w,h,S[0],S[1],wU*.58,wU*.56));m=hdOr(m,hdEll(w,h,E[0],E[1],wU*.44,wU*.44));m=hdOr(m,hdLimb(px,E,Hh,[wU*.84,wU*.9,wU*.74,wU*.56],[0,.22,.62,1]));hdPaint(px,m,sl.base);
 const sh=hdEdge(m,w,h,2,2),lt=hdEdge(m,w,h,-1,-1);hdPaint(px,hdSub(sh,lt),sl.sh);hdPaint(px,hdSub(lt,sh),sl.lt);
 {const dx=Hh[0]-E[0],dy=Hh[1]-E[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  for(let k=-1;k<=1;k++){const o=k*2.2;hdLine(px,E[0]+nx*(-wU*.42)+dx/L*o-1,E[1]+ny*(-wU*.42)+dy/L*o,E[0]+nx*(wU*.1)+dx/L*o+1,E[1]+ny*(wU*.1)+dy/L*o+1.4,k===0?sl.sh:hdMix(sl.sh,sl.base,.5),m)}
  const ux=E[0]-S[0],uy=E[1]-S[1],UL=Math.hypot(ux,uy)||1;hdLine(px,S[0]+ux*.32+nx*wU*.3,S[1]+uy*.32+ny*wU*.3,S[0]+ux*.62+nx*wU*.2,S[1]+uy*.62+ny*wU*.2,sl.lt,m)}
 const c0=[E[0]+(Hh[0]-E[0])*0.72,E[1]+(Hh[1]-E[1])*0.72],c1=[E[0]+(Hh[0]-E[0])*0.9,E[1]+(Hh[1]-E[1])*0.9],cf=hdSeg(px,c0,c1,wU*.6+1.2);hdPaint(px,cf,R.shirt.base);hdPaint(px,hdAnd(cf,hdEdge(cf,w,h,2,2)),R.shirt.sh);
 const hc=[Hh[0]+(Hh[0]-E[0])*0.06,Hh[1]+(Hh[1]-E[1])*0.06];
 {const dx=Hh[0]-E[0],dy=Hh[1]-E[1],L=Math.hypot(dx,dy)||1,ux=pt!=null?Math.cos(pt):dx/L,uy=pt!=null?Math.sin(pt):dy/L,nx=-uy,ny=ux,K=R.skin;
  if(pt!=null){/* 검지만 편 손: 같은 손 파츠(손바닥·손가락·엄지)를 같은 색·음영으로 칠한다 */
   const palm=hdEll(w,h,hc[0]+ux*1.4,hc[1]+uy*1.4,3.7,3.4);let hm=palm;
   const ix=hc[0]+ux*3.2-nx*1.6,iy=hc[1]+uy*3.2-ny*1.6,tx=hc[0]+ux*10.4-nx*1.6,ty=hc[1]+uy*10.4-ny*1.6;
   hm=hdOr(hm,hdOr(hdSeg(px,[ix,iy],[tx,ty],2.1),hdEll(w,h,tx,ty,1.15,1.15)));
   for(let i=0;i<3;i++){const o=-.3+i*1.7,bx=hc[0]+ux*3.2+nx*o,by=hc[1]+uy*3.2+ny*o;hm=hdOr(hm,hdEll(w,h,bx+ux*.4,by+uy*.4,1.3,1.3))}
   const th=hdEll(w,h,hc[0]+ux*2.8-nx*3.4,hc[1]+uy*2.8-ny*3.4,1.5,1.2);hm=hdOr(hm,th);
   hdPaint(px,hm,K.base);hdPaint(px,hdSub(hdEdge(hm,w,h,2,2),hdEdge(hm,w,h,-1,-1)),K.sh);
   hdLine(px,hc[0]+ux*4.2+nx*.4,hc[1]+uy*4.2+ny*.4,hc[0]+ux*4.2+nx*3,hc[1]+uy*4.2+ny*3,hdMix(K.sh,K.deep,.5),hm);
   hdLine(px,hc[0]+ux*5.4+nx*.4,hc[1]+uy*5.4+ny*.4,hc[0]+ux*5.4+nx*2.6,hc[1]+uy*5.4+ny*2.6,K.sh,hm);
   hdPaint(px,hdAnd(palm,hdEll(w,h,hc[0]-1.2,hc[1]-1.4,1.6,1.2)),K.hi);return}
  const palm=hdEll(w,h,hc[0]+ux*1.2,hc[1]+uy*1.2,3.6,3.3);let hm=palm;
  const fin=[];for(let i=-1.5;i<=1.5;i+=1){const len=5.2-Math.abs(i)*.7,bx=hc[0]+ux*3+nx*i*1.9,by=hc[1]+uy*3+ny*i*1.9,ex=hc[0]+ux*(3+len)+nx*i*2.2,ey=hc[1]+uy*(3+len)+ny*i*2.2;const f=hdOr(hdSeg(px,[bx,by],[ex,ey],1.9),hdEll(w,h,ex,ey,1.05,1.05));fin.push([f,bx,by,ex,ey]);hm=hdOr(hm,f)}
  const th=hdOr(hdSeg(px,[hc[0]-nx*2.6,hc[1]-ny*2.6],[hc[0]-nx*4.3+ux*3.4,hc[1]-ny*4.3+uy*3.4],2.1),hdEll(w,h,hc[0]-nx*4.3+ux*3.4,hc[1]-ny*4.3+uy*3.4,1.2,1.2));hm=hdOr(hm,th);
  hdPaint(px,hm,K.base);hdPaint(px,hdSub(hdEdge(hm,w,h,2,2),hdEdge(hm,w,h,-1,-1)),K.sh);
  fin.forEach((f,i)=>{if(i<3)hdLine(px,f[1]+nx*1.05+ux*1.5,f[2]+ny*1.05+uy*1.5,f[3]+nx*1.05-ux*.3,f[4]+ny*1.05-uy*.3,K.sh,hm)});
  hdPaint(px,hdAnd(palm,hdEll(w,h,hc[0]-1.2,hc[1]-1.2,1.6,1.2)),K.hi);hdLine(px,hc[0]-nx*1.2-ux*1,hc[1]-ny*1.2-uy*1,hc[0]+nx*2.3,hc[1]+ny*2.3,hdMix(K.sh,K.deep,.5),hm)}}
/* ----- 캐릭터 조립: 레이어(뒤머리·몸·얼굴·앞머리)를 한 번만 칠해 두고, 표정(눈·눈썹·입)만 상태에 따라 바꿔 합성한다 ----- */
/* ----- 표정 효과(볼터치·땀·눈물·분노 마크): 얼굴 위에 한 번 칠해 두고 표정이 바뀔 때만 꺼내 쓴다 ----- */
function hdPaintFx(px,R,st,n){const yt=st.eye_top,yb=yt+st.eye_h,sk=R.skin,WT=[236,246,255],BL=[150,205,250],B2=[104,168,228];
 if(n==='arcs'){[-1,1].forEach(s=>{const cx=HDX+s*14,cy=Math.round(yt+(yb-yt)*.55);for(let dx=-13;dx<=13;dx++)for(let dy=-9;dy<=8;dy++)px.put(cx+dx,cy+dy+1,sk.base);const dk=hdMix(R.ol,[30,16,22],.4);for(let dx=-5;dx<=5;dx++){const y=cy+3-Math.round(3*Math.cos(dx/5*Math.PI/2));px.put(cx+dx,y,dk);if(Math.abs(dx)<4)px.put(cx+dx,y+1,dk)}})}
 if(n==='blush')[-1,1].forEach(s=>{const cx=HDX+s*19,cy=yb+5,c=hdMix(sk.base,[244,110,128],.55);for(let k=0;k<3;k++)for(let j=0;j<3;j++)px.put(cx-4+k*3+j,cy+2-j,c)});
 if(n==='tears')[-1,1].forEach(s=>{const x=HDX+s*17;for(let dx=-5;dx<=5;dx++)px.put(HDX+s*14+dx,yb-1,[190,226,255]);for(let y=yb;y<yb+10;y++){px.put(x,y,BL);px.put(x+s,y,y%3===0?WT:[190,226,255])}px.put(x,yb+2,WT);px.put(x-s,yb+10,B2);px.put(x,yb+10,BL);px.put(x,yb+11,B2);px.put(x-s,yb+11,BL)});
 if(n==='sweat'){const x=HDX+28,y=yt-6;px.put(x,y,B2);[[x-1,y+1],[x,y+1],[x+1,y+1],[x-1,y+2],[x,y+2],[x+1,y+2],[x-1,y+3],[x,y+3],[x+1,y+3],[x,y+4]].forEach(q=>px.put(q[0],q[1],BL));px.put(x-1,y+2,WT);px.put(x,y+4,B2)}
 if(n==='vein'){const x=HDX-24,y=yt-13,c=[214,48,60],d=hdMix(c,R.ol,.4);[[0,0],[1,0],[2,0],[0,1],[0,2],[1,1],[3,1],[4,1],[4,2],[3,2],[3,3],[1,3],[2,4],[3,4],[4,4]].forEach(q=>px.put(x+q[0],y+q[1],q[0]+q[1]===2?d:c))}}

/* ----- 입체감 보정: 광원은 왼쪽 위. 몸통은 오른쪽 면을 단계별로 어둡게, 왼쪽 가장자리는 살짝 밝게 ----- */
function hdFormShade(px,A,y0){const w=px.w,h=px.h,dk=[6,6,16];
 for(let y=94;y<116;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!A[i]||!px.d[i*4+3])continue;if(y>0&&!A[(y-1)*w+x]){const c=px.col(x,y);px.put(x,y,hdMix(c,[255,238,214],x<HDX?.3:.16));if(y+1<h&&A[(y+1)*w+x]){const c2=px.col(x,y+1);px.put(x,y+1,hdMix(c2,[255,238,214],x<HDX?.14:.06))}}}
 for(let y=y0;y<h;y++){let a=-1,b=-1;for(let x=0;x<w;x++)if(A[y*w+x]){if(a<0)a=x;b=x}if(a<0)continue;
  for(let x=b-8;x<=b;x++){const i=y*w+x;if(!A[i]||!px.d[i*4+3])continue;const d=b-x;let t=d<2?.34:d<4?.24:d<6?.15:((x+y)%2?.08:0);if(!t)continue;const c=px.col(x,y);px.put(x,y,hdMix(c,dk,t))}
  for(let x=a;x<=a+2;x++){const i=y*w+x;if(!A[i]||!px.d[i*4+3])continue;const c=px.col(x,y);px.put(x,y,hdMix(c,[255,248,235],x-a<1?.16:.09))}}}
function hdBrowShade(face,hm,R){const w=face.w,h=face.h,sh=hdShift(hm,w,h,0,2),sh2=hdShift(hm,w,h,0,4);
 for(let i=0;i<sh.length;i++){const x=i%w,y=(i/w)|0;if(hm[i]||!face.d[i*4+3])continue;if(sh[i]){face.put(x,y,hdMix(face.col(x,y),R.skin.deep,.34))}else if(sh2[i]&&((x+y)%2===0)){face.put(x,y,hdMix(face.col(x,y),R.skin.deep,.2))}}}

function hdSuitDetail(px,S,y0,btn){const w=px.w,h=px.h;
 [-1,1].forEach(m=>{const x0=HDX+m*10,x1=HDX+m*25;hdLine(px,x0,y0,x1,y0-1,S.deep);hdLine(px,x0,y0+1,x1,y0,S.lt);hdLine(px,x0,y0+2,x1,y0+1,hdMix(S.base,S.sh,.5))});
 btn.forEach(y=>{px.put(HDX-1,y,S.hi);px.put(HDX,y,S.lt);px.put(HDX-1,y+1,S.base);px.put(HDX,y+1,S.deep)})}
function hdBuildFigure(key){const C=D.cast[key],pal=C.palette,st=C.style,R=hdRamps(pal),W=HDW,H=HDH,hair=HD_HAIR[st.hair],suit=HD_OUTFIT[st.outfit];
 const back=new HdPx(W,H),torso=new HdPx(W,H),hairF=new HdPx(W,H),face=new HdPx(W,H);
 hair.back(back,R);hdOutline(back,R.ol,0.7);const sl=suit(torso,R);hdRound(torso,st.round_r||6);const A0=new Uint8Array(W*H);for(let i=0;i<A0.length;i++)A0[i]=torso.d[i*4+3]?1:0;hdFormShade(torso,A0,100);hair.locks(torso,R);for(let y=118;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!A0[i]&&torso.d[i*4+3])torso.d[i*4+3]=0}hdOutline(torso,R.ol,0.7);hair.front(hairF,R);hdOutline(hairF,R.ol,0.75);
 const hm=new Uint8Array(W*H);for(let i=0;i<hm.length;i++)hm[i]=hairF.d[i*4+3]?1:0;hdPaintFace(face,R,st,hm);hdBrowShade(face,hm,R);{const sk=R.skin;[[0,62],[0,63],[0,64]].forEach(q=>face.put(HDX+q[0],q[1],hdMix(sk.base,sk.hi,.55)));[[1,65],[2,66],[1,66],[2,65]].forEach((q,i)=>face.put(HDX+q[0],q[1],i<2?hdMix(sk.base,sk.deep,.45):hdMix(sk.base,sk.sh,.5)));face.put(HDX-1,66,hdMix(sk.base,sk.sh,.4));face.put(HDX+3,67,hdMix(sk.base,sk.deep,.25))}
 const cv={back:back.canvas(),torso:torso.canvas(),face:face.canvas(),hairF:hairF.canvas()},rs=C.render||{},hl=rs.eye_highlight_px||2,cfgEye=HD_EYE[st.eyes],brow=hdPaintBrows(R,st),md=HD_MOUTH[st.mouth],mouths={};
 ['grin','smile','open','flat','hmm'].forEach(n=>{const p=new HdPx(W,H);md[n](p,R);mouths[n]=p.canvas()});
 /* 공통 추가 입: 시무룩(frown)·울렁(wavy) — 캐릭터 스타일과 상관없이 같은 모양 */
 ['frown','wavy'].forEach(n=>{const p=new HdPx(W,H);HD_MOUTH_X[n](p,R);mouths[n]=p.canvas()});
 const eyeCache={},eyeAt=(side,rows,gx,gy)=>{const k=side+'|'+rows+'|'+gx+'|'+gy;return eyeCache[k]||(eyeCache[k]=hdEyeSprite(R,st,cfgEye,side,rows,gx,gy,hl))};
 const featC=document.createElement('canvas');featC.width=W;featC.height=H;const fxx=featC.getContext('2d');fxx.imageSmoothingEnabled=false;const tfC=document.createElement('canvas');tfC.width=W;tfC.height=H;const tfx=tfC.getContext('2d');tfx.imageSmoothingEnabled=true;
 const headC=document.createElement('canvas');headC.width=W;headC.height=H;const hx=headC.getContext('2d');hx.imageSmoothingEnabled=false;
 const F={key:key,pal:pal,style:st,R:R,sleeve:{base:sl.base,lt:sl.lt,sh:sl.sh,w:sl.w},state:{lid:0,gx:0,gy:0,brow:0,mouth:md.def,baseMouth:md.def,fx:''},defaultMouth:md.def};
 const fxc={},fxCanvas=k=>fxc[k]||(fxc[k]=(()=>{const p=new HdPx(W,H);k.split(',').forEach(n=>n&&hdPaintFx(p,R,st,n));return p.canvas()})());
 F.setLid=v=>{F.state.lid=v};F.setGaze=(a,b)=>{F.state.gx=a;F.state.gy=b};F.setBrow=d=>{F.state.brow=d};F.showMouth=n=>{F.state.mouth=n};
 let headKey='';
 F.composeHead=function(fs){fs=fs||0;const s=F.state;
  const rows=Math.max(0,Math.round(st.lid_min+Math.max(0,Math.min(1,s.lid+(F._pl||0)))*(st.eye_h+1-st.lid_min))),gx=Math.max(-2,Math.min(2,Math.round(s.gx*0.5))),gy=Math.max(-1,Math.min(1,Math.round(s.gy*0.4))),key=rows+'|'+gx+'|'+gy+'|'+Math.round(s.brow)+'|'+s.mouth+'|'+s.fx+'|'+fs;if(key===headKey)return;headKey=key;hx.clearRect(0,0,W,H);hx.drawImage(cv.face,0,0);
  [-1,1].forEach(side=>{const e=eyeAt(side,rows,gx,gy);hx.drawImage(e.c,e.ox+fs,e.oy)});
  hx.drawImage(brow.c,brow.ox+fs,brow.oy+Math.round(s.brow));if(mouths[s.mouth])hx.drawImage(mouths[s.mouth],fs,0);if(s.fx)hx.drawImage(fxCanvas(s.fx),fs,0);
  fxx.clearRect(0,0,W,H);[-1,1].forEach(side=>{const e=eyeAt(side,rows,gx,gy);fxx.drawImage(e.c,e.ox,e.oy)});fxx.drawImage(brow.c,brow.ox,brow.oy+Math.round(s.brow));if(mouths[s.mouth])fxx.drawImage(mouths[s.mouth],0,0);if(s.fx)fxx.drawImage(fxCanvas(s.fx),0,0)};
 /* 표정 적용: characters.py 의 EXPRESSIONS 표(D.expr)에 적힌 값(입·눈썹·눈꺼풀·시선·효과)을 한 번에 바꾼다 */
 /* 표정 눈썹: 앞머리 위에 따로 얹는 또렷한 눈썹(화남=V, 억울=八, 놀람=치켜올림, 비웃음=한쪽만 올림) */
 const BSHAPE={happy:'arc',delight:'arc',laugh:'arc',dreamy:'arc',fond:'arc',content:'arc',bored:'flat',angry:'v',aggrieved:'w',tears:'w',shock:'up',panic:'up',smirk:'one',smug:'one',concern:'w',pity:'w',moved:'w',flustered:'w',bashful:'w',worried:'w',determined:'v',brave:'v',displeased:'v',stern:'v',curious:'up',attentive:'up',clueless:'up',amused:'one',mischief:'one',skeptical:'one',triumph:'one'},ovc={};
 F.ovFor=function(name){const k=BSHAPE[name];if(!k)return null;if(ovc[k])return ovc[k];const p=new HdPx(W,H),y=st.eye_top-4,col=hdMix(R.hair.sh,[10,8,12],.55),hi=hdMix(R.skin.base,[255,255,255],.3);
  const SH={arc:[[[-23,1],[-14,-3],[-6,0]],[[6,0],[14,-3],[23,1]]],flat:[[[-23,1],[-14,1],[-6,1]],[[6,1],[14,1],[23,1]]],v:[[[-23,-5],[-14,-2],[-6,2]],[[6,2],[14,-2],[23,-5]]],w:[[[-23,1],[-14,-2],[-6,-5]],[[6,-5],[14,-2],[23,1]]],up:[[[-23,-5],[-14,-9],[-6,-6]],[[6,-6],[14,-9],[23,-5]]],one:[[[-23,0],[-14,0],[-6,1]],[[6,-5],[14,-8],[23,-4]]]}[k];
  SH.forEach(pts=>{const a=pts.map(q=>[HDX+q[0],y+q[1]]),b=pts.map(q=>[HDX+q[0],y+q[1]+1]),c=pts.map(q=>[HDX+q[0],y+q[1]+2]);hdPolyline(p,c,hi);hdPolyline(p,a,col);hdPolyline(p,b,col)});return ovc[k]=p.canvas()};
 F.setExpr=function(name){const E=(D.expr||{})[name]||(D.expr||{}).neutral||{},S=F.state;S.baseMouth=(E.mouth&&mouths[E.mouth])?E.mouth:md.def;S.mouth=S.baseMouth;S.brow=Math.round((E.brow||0)*1.7);S.ov=name;S.lid=E.lid||0;S.gx=E.gx||0;S.gy=E.gy||0;S.fx=(E.fx||[]).join(',');F.expr=name};
 F.render=function(ctx,o){o=o||{};ctx.imageSmoothingEnabled=false;const cx=o.cx||0,cy=o.cy||0,ty=Math.round(o.ty||0),lean=Math.round((o.lean||0)+Math.max(0,Math.max(-1,Math.min(1,o.pitch||0)))*3),tilt0=o.tilt||0;
  const tn=o.turn||0,yaw=(Y=>Math.max(-Y,Math.min(Y,(o.yaw||0)+tn*2.2)))(F.key==='LAWYER'&&window.HDK_ON?88:45),pit=Math.max(-1,Math.min(1,o.pitch||0)),tilt=tilt0-Math.sign(yaw)*Math.min(1,Math.abs(yaw)/30)*pit*7,yr=yaw*Math.PI/180,shX=Math.sin(yr)*22,sX=Math.cos(yr*.8),shY=pit*7,sY=1-Math.abs(pit)*.1,pyo=Math.round(pit*2.5);F._pl=pit>0?pit*.28:0;
  const dB=Math.max(-3,Math.min(3,Math.round(-shX*.2))),dT=Math.round(tn*.3),dF=Math.round(shX*.18),dH=Math.round(shX*.5);   /* 3/4 반측면: 머리·얼굴·앞머리·몸을 서로 다른 양만큼 밀어 시차로 '고개 돌림' 입체감을 낸다 */
  const HK=.86,hs=(fn)=>{ctx.save();const py=ty+lean-cy+96;ctx.translate(HDX-cx,py);ctx.scale(HK,HK);ctx.translate(-(HDX-cx),-py);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';fn();ctx.restore()};
  hs(()=>ctx.drawImage((F.key==='LAWYER'&&window.HDK_ON&&(Math.abs(yaw)>=1.5||Math.abs(pit)>=.04))?(F._bkl||(F._bkl=(()=>{const c=document.createElement('canvas');c.width=cv.back.width;c.height=cv.back.height;const x=c.getContext('2d');x.drawImage(cv.back,0,0);x.clearRect(0,0,c.width,56*(c.height/HDH));return c})())):cv.back,-cx+dB,ty+Math.round(lean*.85)-cy));ctx.drawImage(cv.torso,-cx+dT,ty-cy);F.composeHead(Math.round(tn*.6));
  const hb=F._hb||(F._hb=document.createElement('canvas'));if(hb.width!==W+40){hb.width=W+40;hb.height=H}const bx=hb.getContext('2d');bx.imageSmoothingEnabled=false;bx.clearRect(0,0,hb.width,hb.height);
  const dh=(img,dx,dy)=>{dy=dy||0;if(Math.abs(tilt)<0.6)bx.drawImage(img,dx+20,dy);else{const t=Math.tan(tilt*Math.PI/180);for(let y=0;y<104;y++)bx.drawImage(img,0,y,W,1,dx+20+Math.round((96-y)*t),y+dy,W,1);bx.drawImage(img,0,104,W,H-104,dx+20,104+dy,W,H-104)}};
  if(Math.abs(yaw)<1.5&&Math.abs(pit)<.04){dh(headC,dF);dh(cv.hairF,dH);{const ov=F.ovFor(F.state.ov);if(ov)dh(ov,dF)}}
  else if(F.key==='LAWYER'&&window.HDK_ON){const S0=F.state,rows0=Math.max(0,Math.round(st.lid_min+Math.max(0,Math.min(1,S0.lid+(F._pl||0)))*(st.eye_h+1-st.lid_min))),op=Math.max(0,1-(rows0-st.lid_min)/(st.eye_h+1-st.lid_min))*(1-st.lid_min/(st.eye_h+1)*.5),kk=[Math.round(yaw*2),Math.round(pit*40),Math.round(op*20),S0.gx,S0.gy,Math.round(S0.brow),S0.mouth].join('|');
   if(F._kk!==kk){F._kk=kk;F._kc=hdkRender(F.R||R,yaw,pit,{open:op,gx:S0.gx,gy:S0.gy,brow:S0.brow,mouth:S0.mouth})}
   dh(F._kc,0,0)}
  else{/* 고개 돌림·숙임·듦: 얼굴을 타원체로 보고 실제로 회전시킨다. 얼굴 윤곽(턱 포함)·이목구비·귀가 함께 돌아가고 앞머리는 얼굴보다 덜 움직인다 */
   const G=F._geo||(F._geo=hdFaceGeo(cv.face)),yD=yaw,pD=pit*(pit>0?34:36),x0=G.x0,y0=G.y0,gw=G.w,gh=G.h,cxs=HDX,cys=G.cy;
   /* 머리카락 구체: 뒤통수는 머리카락 질감으로 덮는다(맨 구체가 보이지 않게). 얼굴·앞머리와 같은 회전 */
   const ah=G.a+2.8,bh=G.cy-3,hx0=Math.max(0,Math.floor(HDX-ah-3)),hy0=Math.max(0,Math.floor(G.cy-bh-3)),hw=Math.min(W-hx0,Math.ceil(ah*2+6)),hhh=Math.min(H-hy0,Math.ceil(bh*2+6));
   if(!F._hs){const hc=cv.hairF.getContext('2d'),fc=cv.face.getContext('2d');F._hs={Sf:hc.getImageData(hx0,hy0,hw,hhh),Sb:hdBackTex(R,hw,hhh,hx0,hy0,HDX,G.cy,ah,bh),Fa:fc.getImageData(0,0,cv.face.width,cv.face.height).data,fw:cv.face.width,hb:R.hair.base,ol:R.ol,fyMax:G.fy0+(G.fy1-G.fy0)*.72};
    const oc=document.createElement('canvas');oc.width=W;oc.height=H;const ox=oc.getContext('2d'),od=hc.getImageData(0,0,W,H),dd2=od.data;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const nx=(x-HDX)/ah,ny=(y-G.cy)/bh;const q4=(y*W+x)*4;if(nx*nx+ny*ny<=1)dd2[q4+3]=0;else if(dd2[q4+3]){const e0=dd2[q4]-R.ol[0],e1=dd2[q4+1]-R.ol[1],e2=dd2[q4+2]-R.ol[2];if(e0*e0+e1*e1+e2*e2<3000){const m=R.hair.deep;dd2[q4]=(dd2[q4]+m[0]*2)/3;dd2[q4+1]=(dd2[q4+1]+m[1]*2)/3;dd2[q4+2]=(dd2[q4+2]+m[2]*2)/3}}}ox.putImageData(od,0,0);F._hOut=oc;[['L',0,HDX],['R',HDX,W]].forEach(q=>{const c2=document.createElement('canvas');c2.width=W;c2.height=H;c2.getContext('2d').drawImage(oc,q[1],0,q[2]-q[1],H,q[1],0,q[2]-q[1],H);F['_hOut'+q[0]]=c2})}
   const HS=F._hs,hsh={c:R.hair.deep,k:.55*Math.min(1,(Math.abs(yaw)+Math.abs(pit)*25)/22)};
   {const o3=tfx.createImageData(hw,hhh);hdWarpH(HS.Sf,HS.Sb,HS.Fa,HS.fw,o3,hx0,hy0,hw,hhh,HDX,G.cy,ah,bh,yD,pD*.72,'back',hsh,HS.ol,HS.hb,HS.fyMax,G.cy+16,R.hair.deep);tfx.clearRect(0,0,W,H);tfx.putImageData(o3,hx0,hy0);dh(tfC,0,0)}
   /* 귀: 돌아간 반대쪽 뺨에 보인다. 얼굴 뒤에 먼저 깐다 */
   {tfx.clearRect(0,0,W,H);const r=Math.PI/180,cY=Math.cos(yD*r),sY=Math.sin(yD*r),cP=Math.cos(pD*r),sP=Math.sin(pD*r);let any=false;
    if(key==='JUDGE')[-1,1].forEach(sd=>{const nx0=sd*1.0,ny0=.12,y1=ny0,z0=0,xr=nx0*cY+z0*sY,zr=-nx0*sY+z0*cY,yr2=y1*cP+zr*sP,zr2=-y1*sP+zr*cP;if(zr2<.08)return;any=true;
     const ex=Math.round(cxs+xr*G.a+sd*1),ey=Math.round(cys+yr2*G.b-8),k=Math.abs(zr2),dd=sd,wd=[2,4,5,5,5,5,4,3].map(v=>Math.max(1,Math.round(v*(.45+.55*k))));
     for(let j=0;j<8;j++){const w=wd[j],x1=dd>0?ex:ex-w;tfx.fillStyle='rgb('+R.ol.join(',')+')';tfx.fillRect(x1,ey+j,w+1,1)}
     for(let j=1;j<7;j++){const w=wd[j]-1;if(w<1)continue;const x1=dd>0?ex+1:ex-w;tfx.fillStyle='rgb('+R.skin.base.join(',')+')';tfx.fillRect(x1,ey+j,w,1)}
     tfx.fillStyle='rgb('+R.skin.sh.join(',')+')';const ix=dd>0?ex+2:ex-2;tfx.fillRect(ix,ey+2,1,3);tfx.fillRect(ix+(dd>0?1:-1),ey+5,1,1)});
    if(any)dh(tfC,0,0)}
   const MP=hdFaceMap(G,yD,pD*.78),FW=cv.face.width,fI=F._faceFull||(F._faceFull=cv.face.getContext('2d').getImageData(0,0,FW,cv.face.height)),oI=tfx.createImageData(MP.w,MP.h);
   hdApplyMap(MP,fI.data,FW,oI,{tex:(F.key==='JUDGE'||!F._hs)?null:{data:F._hs.Sb.data,w:F._hs.Sb.width,h:F._hs.Sb.height,x0:hx0,y0:hy0},sc:R.skin.sh,sd:(F.key==='JUDGE'?R.skin.deep:hdMix(R.hair.sh,R.hair.deep,.4)),ol:(F.key==='JUDGE'?R.ol:hdMix(R.hair.sh,R.hair.deep,.5)),k:.75*Math.min(1,(Math.abs(yaw)+Math.abs(pit)*25)/22)});{const od=oI.data,ow=oI.width,yl=G.fy0+(G.fy1-G.fy0)*.62-MP.y0,dk=F.key==='JUDGE'?R.skin.deep:hdMix(R.skin.deep,R.skin.sh,.5);for(let y=Math.max(0,Math.floor(yl));y<oI.height;y++)for(let x=0;x<ow;x++){const i=(y*ow+x)*4;if(!od[i+3])continue;const e0=od[i]-R.ol[0],e1=od[i+1]-R.ol[1],e2=od[i+2]-R.ol[2];if(e0*e0+e1*e1+e2*e2<9000){od[i]=dk[0];od[i+1]=dk[1];od[i+2]=dk[2]}}}
   {/* 턱선: 얼굴 아래 경계에 검은 윤곽 + 목에 드리운 그림자(고개를 숙일수록 진하게) */
   const od=oI.data,ow=oI.width,oh=oI.height,pw=Math.max(0,pit),jy=G.fy0+(G.fy1-G.fy0)*.55-MP.y0,jc=F.key==='JUDGE'?R.ol:hdMix(R.ol,R.skin.deep,.25),sc=R.skin.deep;
   const putp=(x,y,c,al)=>{if(y<0||y>=oh)return;const i=(y*ow+x)*4;if(od[i+3])return;od[i]=c[0];od[i+1]=c[1];od[i+2]=c[2];od[i+3]=al};
   if(Math.abs(yD)>8){/* 옆을 볼 때: 먼쪽 볼이 머리 밖으로 새는 것을 자르고, 턱 모서리를 둥글게(앞쪽 크게, 뒤쪽 작게) */
    const sd=yD>0?1:-1,cYl=Math.cos(yD*Math.PI/180),lim=Math.round(cxs-MP.x0-sd*G.a*cYl*1.0);
    for(let y=0;y<oh;y++)for(let x=0;x<ow;x++){if(sd>0?x<lim-1:x>lim+1)od[(y*ow+x)*4+3]=0}
    let x0=ow,x1=-1,y1=-1;for(let y=0;y<oh;y++)for(let x=0;x<ow;x++)if(od[(y*ow+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y>y1)y1=y}
    {/* 슬림: 볼~턱 구간을 아래로 갈수록 안쪽으로 깎아 V턱에 가깝게(뒤쪽 볼을 더 많이) */
     const ky=Math.min(1,Math.abs(yD)/30),yt=Math.round(y1-(y1-G.fy0*0-MP.y0)*0+0);let ytop=oh;for(let y=0;y<oh&&ytop===oh;y++)for(let x=0;x<ow;x++)if(od[(y*ow+x)*4+3]){ytop=y;break}
     {/* 턱 아래가 너무 길어 보이지 않게 얼굴 맨 아래 8%를 잘라낸다(아래 둥근 모서리 처리로 다시 둥글어진다) */
      const yc=Math.round(ytop+(y1-ytop)*(.94-.04*ky));for(let y=yc+1;y<=y1;y++)for(let x=0;x<ow;x++)od[(y*ow+x)*4+3]=0;y1=yc}
     const ys=ytop+(y1-ytop)*.5,span2=Math.max(1,y1-ys);
     for(let y=Math.ceil(ys);y<=y1;y++){const f=Math.pow((y-ys)/span2,1.15),tb=Math.round((3+2*ky)*f),tf=Math.round((.5+.8*ky)*f);
      for(let k=0;k<ow;k++){}
      let a0=-1,a1=-1;for(let x=0;x<ow;x++)if(od[(y*ow+x)*4+3]){if(a0<0)a0=x;a1=x}
      if(a0<0)continue;const bl=sd>0?tb:tf,br=sd>0?tf:tb;
      for(let x=a0;x<a0+bl;x++)od[(y*ow+x)*4+3]=0;for(let x=a1-br+1;x<=a1;x++)od[(y*ow+x)*4+3]=0}
     {/* 얼굴 아래를 타원으로 둥글게 마감(평평한 턱 바닥 방지) */
      const ym2=Math.round(ytop+(y1-ytop)*.47);let A0=-1,A1=-1;for(let x=0;x<ow;x++)if(od[(ym2*ow+x)*4+3]){if(A0<0)A0=x;A1=x}
      if(A0>=0){const hw2=(A1-A0)/2,c=(A0+A1)/2+sd*hw2*.16;for(let y=ym2+1;y<=y1;y++){const t=(y-ym2)/Math.max(1,y1-ym2),lm=hw2*Math.pow(Math.max(0,1-Math.pow(t,2.2)),.5);for(let x=0;x<ow;x++)if(Math.abs(x-c)>lm+.5)od[(y*ow+x)*4+3]=0}}}
     {/* 앞 윤곽에 입술 아래 오목(턱끝 홈)을 파서 입술-턱이 분리돼 보이게 */
      const Hf=y1-ytop,G0=(2+2.5*ky),gy=ytop+Hf*.84,sg=Hf*.05;
      for(let y=Math.floor(gy-sg*2.5);y<=Math.ceil(gy+sg*2.5);y++){const d=Math.round(G0*Math.exp(-Math.pow((y-gy)/sg,2)));if(d<1||y<0||y>=oh)continue;
       let e=-1;if(sd>0){for(let x=ow-1;x>=0;x--)if(od[(y*ow+x)*4+3]){e=x;break}if(e>=0)for(let x=e-d+1;x<=e;x++)od[(y*ow+x)*4+3]=0}
       else{for(let x=0;x<ow;x++)if(od[(y*ow+x)*4+3]){e=x;break}if(e>=0)for(let x=e;x<e+d;x++)od[(y*ow+x)*4+3]=0}}}
     x0=ow;x1=-1;for(let y=0;y<oh;y++)for(let x=0;x<ow;x++)if(od[(y*ow+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x}}
    const kk=Math.min(1,Math.abs(yD)/35),rf=Math.round(9+8*kk),rb=Math.round(8+6*kk),front=sd>0?x1:x0,back=sd>0?x0:x1;
    [[front,rf],[back,rb]].forEach(q=>{const ex=q[0],r=q[1],dir=ex===front?sd:-sd,cx2=ex-dir*r,cy2=y1-r;for(let y=cy2;y<=y1;y++)for(let x=Math.min(ex,cx2);x<=Math.max(ex,cx2);x++){if((x-cx2)*dir<0)continue;const dx=x-cx2,dy=y-cy2;if(dx*dx+dy*dy>r*r)od[(y*ow+x)*4+3]=0}})}
   const yb=new Int16Array(ow).fill(-1);for(let x=0;x<ow;x++)for(let y=oh-2;y>=0;y--)if(od[(y*ow+x)*4+3]){yb[x]=y;break}
   if(pw>.12){/* 숙일 때 턱 끝이 뾰족하게 튀어나오지 않게: 아래 경계를 넓게 평균내어 둥글게 깎는다 */
    const rr=2+Math.round(7*Math.min(1,pw)),sm=new Float32Array(ow);
    for(let p2=0;p2<2;p2++){const src=p2?sm:Float32Array.from(yb);for(let x=0;x<ow;x++){if(yb[x]<jy){sm[x]=yb[x];continue}let t=0,c=0;for(let k=-rr;k<=rr;k++){const q=x+k;if(q<0||q>=ow||yb[q]<jy)continue;t+=src[q];c++}sm[x]=c?t/c:yb[x]}}
    for(let x=0;x<ow;x++){if(yb[x]<jy)continue;const lim=Math.round(sm[x]);if(lim<yb[x]){for(let y=lim+1;y<=yb[x];y++)od[(y*ow+x)*4+3]=0;yb[x]=lim}}}
   for(let x=0;x<ow;x++){const b0=yb[x];if(b0<jy)continue;const pv=x>0&&yb[x-1]>=jy?yb[x-1]:b0,nx=x<ow-1&&yb[x+1]>=jy?yb[x+1]:b0,lo=Math.min(b0,pv,nx),hi=Math.max(b0,pv,nx);
    for(let y=lo+1;y<=hi+1;y++)putp(x,y,jc,240);
    const t2=pw>.25;if(t2)putp(x,b0+2,jc,200);
    if(pw>.04){const al=Math.round(200*Math.min(1,pw*1.5)),o2=t2?1:0;putp(x,b0+2+o2,sc,al);putp(x,b0+3+o2,sc,Math.round(al*.6));if(pw>.4)putp(x,b0+4+o2,sc,Math.round(al*.3))}}}
   if(Math.abs(yD)>8){/* 목: 돌아간 얼굴 아래에 목 살색을 깔아 머리카락 갈색 경계 없이 옷깃과 이어지게 한다 */
    const ow=oI.width,oh=oI.height,od=oI.data;let ym=0;for(let y=oh-1;y>=0&&!ym;y--)for(let x=0;x<ow;x++)if(od[(y*ow+x)*4+3]){ym=y;break}
    const sd=yD>0?1:-1,nw=Math.round(G.a*.55),nx0=Math.round(cxs-sd*G.a*.12-nw/2),ny0=MP.y0+ym-4,nh=19;
    tfx.clearRect(0,0,W,H);
    for(let j=0;j<nh;j++){const t=j/nh,c=t<.25?R.skin.deep:t<.6?R.skin.sh:R.skin.base;tfx.fillStyle='rgb('+c.join(',')+')';tfx.fillRect(nx0,ny0+j,nw,1)}
    dh(tfC,0,0)}
   tfx.clearRect(0,0,W,H);tfx.putImageData(oI,MP.x0,MP.y0);dh(tfC,0,0);
   /* 이목구비(+눈썹 겹침)도 같은 회전 */
   {const ov=F.ovFor(F.state.ov),tc=F._ftmp||(F._ftmp=document.createElement('canvas'));tc.width=W;tc.height=H;const tx=tc.getContext('2d');tx.drawImage(featC,0,0);if(ov)tx.drawImage(ov,0,0);
    const sI=tx.getImageData(0,0,W,H),o2=tfx.createImageData(MP.w,MP.h);hdApplyMap(MP,sI.data,W,o2,null);if(Math.abs(yD)>8){/* 깎인 얼굴 밖으로 눈·입이 튀어나오지 않게 얼굴 윤곽으로 자른다 */const fa=oI.data,oa=o2.data;for(let q=3;q<oa.length;q+=4)if(!fa[q])oa[q]=0;if(Math.abs(yD)>18){/* 옆을 볼 때 눈 아래로 삐져나와 보이는 푸른 흰자 조각은 살색으로 */const sk=R.skin.base;for(let q=0;q<oa.length;q+=4){if(oa[q+3]&&oa[q]>140&&oa[q+2]>oa[q]+6){oa[q]=sk[0];oa[q+1]=sk[1];oa[q+2]=sk[2]}}}}tfx.clearRect(0,0,W,H);tfx.putImageData(o2,MP.x0,MP.y0);dh(tfC,0,0)}
   {const o4=tfx.createImageData(hw,hhh);hdWarpH(HS.Sf,HS.Sb,HS.Fa,HS.fw,o4,hx0,hy0,hw,hhh,HDX,G.cy,ah,bh,yD,pD*.72,'front',hsh,HS.ol,HS.hb,HS.fyMax,G.cy+16,R.hair.deep);tfx.clearRect(0,0,W,H);tfx.putImageData(o4,hx0,hy0);dh(tfC,0,0)}
   /* 코: 레퍼런스처럼 콧대 선과 코끝이 회전을 따라가고, 많이 돌아가면 윤곽 밖으로 살짝 튀어나온다 */
   if(Math.abs(yaw)>8||Math.abs(pit)>.3){const r=Math.PI/180,cY=Math.cos(yD*r),sY=Math.sin(yD*r),cP=Math.cos(pD*r),sP=Math.sin(pD*r);
    const proj=(nx,ny,nz)=>{const x1=nx*cY+nz*sY,z1=-nx*sY+nz*cY,y2=ny*cP+z1*sP,z2=-ny*sP+z1*cP;return {x:Math.round(cxs+x1*G.a),y:Math.round(cys+y2*G.b),z:z2}};
    const t=proj(0,.32,1.14),u=proj(0,-.06,1.0);if(t.z>0){tfx.clearRect(0,0,W,H);const sh='rgb('+hdMix(R.skin.sh,R.ol,.35).join(',')+')',lt='rgb('+hdMix(R.skin.base,[255,255,255],.35).join(',')+')';
     const dx=t.x-u.x,dy=t.y-u.y,n=Math.max(1,Math.max(Math.abs(dx),Math.abs(dy)));tfx.fillStyle=sh;for(let i=0;i<=n;i++){tfx.fillRect(Math.round(u.x+dx*i/n)+(yaw>0?-1:1),Math.round(u.y+dy*i/n),1,1)}
     if(Math.abs(yaw)>22){/* 코끝: 얼굴 앞 윤곽 밖으로 살짝 튀어나온 코 모양(옆모습의 핵심) */
      const sdn=yaw>0?1:-1,fa=oI.data,fw2=oI.width,ry=Math.round(t.y-MP.y0);let xe=-1;
      for(let dy=-1;dy<=1;dy++){const yy=ry+dy;if(yy<0||yy>=oI.height)continue;for(let x=sdn>0?fw2-1:0;sdn>0?x>=0:x<fw2;x+=-sdn){if(fa[(yy*fw2+x)*4+3]){xe=sdn>0?Math.max(xe,x):(xe<0?x:Math.min(xe,x));break}}}
      if(xe>=0){const L=Math.round(2+3.5*Math.min(1,(Math.abs(yaw)-18)/27)),bx=MP.x0+xe,by=t.y-1,fill='rgb('+R.skin.base.join(',')+')',sh2='rgb('+R.skin.sh.join(',')+')',ol2='rgb('+hdMix(R.ol,R.skin.deep,.35).join(',')+')';
       for(let j=-5;j<=4;j++){/* 콧대(완만한 경사) → 둥근 코끝 → 콧볼 아래로 들어가는 곡선 */
        const u=j<=0?L*(1-Math.pow(-j/5,1.4)):L*Math.sqrt(Math.max(0,1-Math.pow(j/4.2,2))),len=Math.round(u);if(len<1&&j<-3)continue;
        for(let k=0;k<=len;k++){tfx.fillStyle=(j>=3||k===len&&j>0)?sh2:fill;tfx.fillRect(bx+sdn*k,by+j,1,1)}
        tfx.fillStyle=ol2;tfx.fillRect(bx+sdn*(len+1),by+j,1,1)}
       tfx.fillStyle=ol2;tfx.fillRect(bx+sdn*Math.max(1,L-2),by+3,1,1)}}
     else{tfx.fillStyle=sh;tfx.fillRect(t.x-1,t.y,3,1)}
     dh(tfC,0,0)}}
   /* 구체 밖으로 늘어진 옆머리·잔머리: 시차 이동 */
   {const far=yaw>0?F._hOutL:F._hOutR,near=yaw>0?F._hOutR:F._hOutL,put=(cvx,k,under)=>{tfx.clearRect(0,0,W,H);tfx.save();tfx.translate(HDX+shX*k,68);tfx.scale(1-(1-(1+sX)/2)*(under?.6:1),1);tfx.translate(-HDX,-68);tfx.drawImage(cvx,0,0);tfx.restore();if(under)bx.globalCompositeOperation='destination-over';dh(tfC,0,Math.round(pit*5));bx.globalCompositeOperation='source-over'};
    put(far,.3,true);put(near,.5,false)}}
  {const py=ty+lean-cy+96;ctx.save();ctx.translate(HDX-cx,py);ctx.scale(HK,HK);ctx.translate(-(HDX-cx),-py);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(hb,-cx-20,ty+lean-cy+(pit<0?Math.round(-pit*9):0));ctx.restore();ctx.imageSmoothingEnabled=false}
  if(o.arms){const cw=o.cw||W,ch=o.ch||H;F._arc=F._arc||{};
   ['L','R'].forEach(k=>{const a=o.arms[k];if(!a)return;const pts=[a.S,a.E,a.H].map(q=>[q[0]-cx,q[1]-cy]),xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),
    x0=Math.max(0,Math.floor(Math.min.apply(null,xs))-12),y0=Math.max(0,Math.floor(Math.min.apply(null,ys))-12),x1=Math.min(cw,Math.ceil(Math.max.apply(null,xs))+12),y1=Math.min(ch,Math.ceil(Math.max.apply(null,ys))+12),bw=x1-x0,bh=y1-y0;if(bw<=0||bh<=0)return;
    const px=new HdPx(bw,bh),q=pts.map(p=>[p[0]-x0,p[1]-y0]);hdPaintArm(px,q[0],q[1],q[2],F.sleeve,R,a.pt);hdOutline(px,R.ol,0.7);
    const c=F._arc[k]||(F._arc[k]=document.createElement('canvas'));if(c.width<bw||c.height<bh){c.width=Math.max(c.width,bw);c.height=Math.max(c.height,bh)}
    const cx2=c.getContext('2d');cx2.clearRect(0,0,c.width,c.height);cx2.putImageData(new ImageData(px.d,bw,bh),0,0);ctx.drawImage(c,0,0,bw,bh,x0,y0,bw,bh)})}};
 return F}
/* 재판/스토리용 반신상: 134×200 픽셀 도화지에 그리고, 말하는 동안 입을 여닫는다 */
/* ----- 2배 해상도 보정(2.5D): 그림을 2배로 키운 뒤 '반 칸 단위'로 입체 음영(디더) · 윤곽 안쪽 림라이트 · 얇은 윤곽선을 더한다 ----- */
const HD_BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function hdEnhance(src,dst){const w=src.width,h=src.height,sd=src.getContext('2d').getImageData(0,0,w,h).data,W2=w*2,H2=h*2,dx=dst.getContext('2d'),out=dx.createImageData(W2,H2),o=out.data;
 const al=(x,y)=>(x<0||y<0||x>=w||y>=h)?0:sd[(y*w+x)*4+3],px=(x,y,c)=>sd[(y*w+x)*4+c];
 for(let y=0;y<H2;y++){const sy=y>>1;for(let x=0;x<W2;x++){const sx=x>>1,i=(sy*w+sx)*4,a=sd[i+3];if(!a)continue;let r=sd[i],g=sd[i+1],b=sd[i+2];
  const q=(y*W2+x)*4,fx=x&1,fy=y&1,bay=HD_BAYER[(y&3)*4+(x&3)]/16;
  const eL=al(sx-1,sy)===0,eR=al(sx+1,sy)===0,eT=al(sx,sy-1)===0,eB=al(sx,sy+1)===0,edge=eL||eR||eT||eB;
  if(edge&&r+g+b<170){let nx=sx,ny=sy;if(eL&&fx===1)nx=sx+1;else if(eR&&fx===0)nx=sx-1;else if(eT&&fy===1)ny=sy+1;else if(eB&&fy===0)ny=sy-1;
   if((nx!==sx||ny!==sy)&&al(nx,ny)){r=px(nx,ny,0);g=px(nx,ny,1);b=px(nx,ny,2)}}
  else if(!edge){const sh=(x/W2-.46)*.75+(y/H2-.5)*.9;
   if(sh>0){if(sh*1.35>bay){r*=.8;g*=.8;b*=.84}}else if(-sh*1.1>bay){r=Math.min(255,r*1.13+6);g=Math.min(255,g*1.13+6);b=Math.min(255,b*1.09+6)}
   if((al(sx-2,sy)===0||al(sx,sy-2)===0)&&fx+fy===0){r=Math.min(255,r+44);g=Math.min(255,g+40);b=Math.min(255,b+34)}
   else if((al(sx+2,sy)===0||al(sx,sy+2)===0)&&fx+fy===2){r*=.72;g*=.72;b*=.78}}
  o[q]=r;o[q+1]=g;o[q+2]=b;o[q+3]=a}}
 dx.putImageData(out,0,0)}
/* ===== 포즈 장치: 같은 캐릭터(도트 인물)가 팔(역기구학)·고개 기울임·몸 숙임·소품(서류 더미·책상·망치·삿대질)으로 연속 동작을 한다 =====
   HD_POSES[캐릭터][자세이름] = { la/ra: 왼팔/오른팔 사용, lx,ly / rx,ry: 손 위치(캐릭터 도화지 좌표), tilt: 고개 기울기, lean: 고개 숙임(px), ty: 몸 내려앉음(px),
   turn: 3/4 반측면 시차(px, +는 오른쪽을 봄), docs: 서류 더미 높이(0~1), desk: 책상 올라옴(0~1), gon/gv: 망치 들기/각도, pl/pa: 왼손 삿대질(길이/각도), burst: 타격 이펙트, doze: 꾸벅임, jit: 떨림 }
   새 자세를 만들려면 이 표에 한 줄만 추가하세요. */
const HD_POSES={
 JUDGE:{
  main:{docs:.6,ty:12,lean:3,tilt:4,turn:-3,doze:2.4,la:1,lx:HDX-38,ly:190,ra:1,rx:HDX+38,ry:190},
  immerse:{pitch:.9,docs:.6,ty:16,lean:10,tilt:5,turn:-3,jit:.1,la:1,lx:HDX-38,ly:190,ra:1,rx:HDX+14,ry:148},
  sigh:{pitch:.35,docs:.6,ty:14,lean:7,tilt:7,turn:-3,doze:.9,la:1,lx:HDX-38,ly:190,ra:1,rx:HDX+20,ry:64},
  sleep:{docs:1,desk:1,ty:22,lean:70,tilt:8,turn:-2,la:1,lx:HDX-30,ly:166,ra:1,rx:HDX+30,ry:166},
  gavUp:{docs:.5,desk:1,ty:0,lean:-3,tilt:-3,turn:-4,la:1,lx:HDX-46,ly:150,ra:1,rx:HDX+56,ry:78,gon:1,gv:24},
  gavHit:{docs:.5,desk:1,ty:5,lean:6,tilt:2,turn:-6,la:1,lx:HDX-46,ly:150,ra:1,rx:HDX+36,ry:150,gon:1,gv:-62,burst:1},
  write:{pitch:.8,docs:.6,desk:.5,ty:14,lean:12,tilt:10,turn:-3,la:1,lx:HDX-40,ly:152,ra:1,rx:HDX+14,ry:150,jit:.35},
  /* 지문(괄호 속 행동)에 맞춘 동작: 손목시계 힐끗 · 눈 비비기 · 차 마시기 · 기지개 */
  watch:{pitch:.5,docs:.6,ty:12,lean:5,tilt:7,turn:-5,la:1,lx:HDX-38,ly:190,ra:1,rx:HDX+14,ry:134},
  rub:{pitch:.3,docs:.6,ty:13,lean:6,tilt:-2,turn:-3,la:1,lx:HDX-38,ly:190,ra:1,rx:HDX+4,ry:58,jit:.5},
  sip:{pitch:-.35,docs:.6,ty:12,lean:2,tilt:4,turn:-3,la:1,lx:HDX-38,ly:190,ra:1,rx:HDX+22,ry:112},
  stretch:{pitch:-.4,docs:.6,ty:8,lean:-5,tilt:-5,turn:-3,la:1,lx:HDX-54,ly:66,ra:1,rx:HDX+54,ry:66}},
 PROSECUTOR:{
  main:{desk:0,ty:3,turn:3,la:1,lx:HDX+26,ly:146,ra:1,rx:HDX-26,ry:150},
  windup:{pitch:-.3,desk:0,turn:5,lean:-5,tilt:2,ty:0,la:1,lx:HDX-34,ly:188,ra:1,rx:HDX+46,ry:74},
  slam:{pitch:.4,desk:0,turn:10,lean:10,tilt:3,ty:8,la:1,lx:HDX-40,ly:164,ra:1,rx:HDX+36,ry:166,burst:1},
  ask:{desk:0,turn:0,lean:5,tilt:0,ty:4,la:1,lx:HDX-34,ly:188,ra:1,rx:HDX+34,ry:188},
  panic:{desk:0,turn:4,lean:-3,tilt:3,ty:4,la:1,lx:HDX-20,ly:140,ra:1,rx:HDX+20,ry:140},
  /* 다양한 동작: 팔짱 · 턱 짚기 · 삿대질 · 주먹 · 서류 탕 · 넥타이 매만짐 · 고개 돌림 */
  cross:{desk:0,turn:3,lean:-2,tilt:-3,ty:3,la:1,lx:HDX+27,ly:142,ra:1,rx:HDX-27,ry:146},
  chin:{pitch:.35,desk:0,turn:2,lean:3,tilt:4,ty:3,la:1,lx:HDX-34,ly:188,ra:1,rx:HDX+10,ry:88},
  point:{desk:0,turn:7,lean:3,tilt:-2,ty:3,la:1,lx:HDX-34,ly:188,pr:1,pa:-32,ra:1,rx:HDX+68,ry:92},
  fist:{desk:0,turn:6,lean:7,tilt:2,ty:5,la:1,lx:HDX-30,ly:142,ra:1,rx:HDX+30,ry:142,jit:.25},
  slap:{desk:0,turn:4,lean:9,tilt:2,ty:7,la:1,lx:HDX-14,ly:156,ra:1,rx:HDX+14,ry:156,burst:1},
  adjust:{pitch:.25,desk:0,turn:2,lean:1,tilt:3,ty:3,la:1,lx:HDX-34,ly:188,ra:1,rx:HDX+6,ry:112},
  front:{desk:0,turn:0,lean:0,tilt:0,ty:3,la:1,lx:HDX+27,ly:142,ra:1,rx:HDX-27,ry:146},
  sip:{pitch:-.3,desk:0,turn:0,lean:1,tilt:2,ty:3,la:1,lx:HDX-34,ly:188,ra:1,rx:HDX+22,ry:110},
  tap:{pitch:.4,desk:0,turn:0,lean:3,tilt:3,ty:3,la:1,lx:HDX+2,ly:136,ra:1,rx:HDX+26,ry:140},
  away:{yaw:-40,pitch:.1,desk:0,turn:-8,lean:-1,tilt:6,ty:3,la:1,lx:HDX+27,ly:142,ra:1,rx:HDX-27,ry:146}},
 LAWYER:{
  smug:{pitch:-.25,turn:-6,lean:1,tilt:3,la:1,lx:HDX+25,ly:142,ra:1,rx:HDX-24,ry:146},
  cross:{pitch:-.3,turn:-9,lean:-3,tilt:-5,la:1,lx:HDX+26,ly:138,ra:1,rx:HDX-25,ry:144},
  panic:{pitch:-.2,yaw:10,turn:-4,lean:4,tilt:5,ty:2,la:1,lx:HDX-28,ly:192,ra:1,rx:HDX+17,ry:44},
  plead:{pitch:.2,turn:-5,lean:-2,tilt:-3,ty:0,la:1,lx:HDX+32,ly:118,ra:1,rx:HDX-30,ry:122},
  despair:{pitch:.95,turn:-3,lean:7,tilt:15,ty:7,la:1,lx:HDX-28,ly:192,ra:1,rx:HDX+28,ry:192},
  stand:{turn:-6,lean:0,tilt:2,ty:1,la:1,lx:HDX-28,ly:192,ra:1,rx:HDX+28,ry:192},
  /* 거만·능글 계열: 팔짱 끼고 상체를 뒤로 젖힘 · 턱 괴기 · 머리 쓸어넘김 · 어깨 으쓱 · 검지 흔들기 · 손 휘휘 */
  lean:{pitch:-.35,turn:-7,lean:-3,tilt:-6,ty:-1,la:1,lx:HDX+28,ly:140,ra:1,rx:HDX-28,ry:144},
  lean2:{pitch:-.4,turn:-8,lean:-4,tilt:-4,ty:-1,la:1,lx:HDX+30,ly:138,ra:1,rx:HDX-30,ry:142},
  chin:{pitch:.2,turn:-6,lean:2,tilt:9,ty:2,la:1,lx:HDX+20,ly:150,ra:1,rx:HDX-16,ry:88},
  flip:{turn:-7,lean:-2,tilt:-7,ty:0,la:1,lx:HDX-36,ly:66,ra:1,rx:HDX-26,ry:146},
  shrug:{turn:-5,lean:-1,tilt:7,ty:-1,la:1,lx:HDX-52,ly:120,ra:1,rx:HDX+52,ry:120},
  point:{turn:-6,lean:-3,tilt:-4,ty:0,la:1,lx:HDX-44,ly:112,pl:1,pa:-70,ra:1,rx:HDX-28,ry:146},
  wave:{turn:-6,lean:-4,tilt:-6,ty:0,la:1,lx:HDX+28,ly:142,ra:1,rx:HDX-46,ry:98}}};
HD_POSES.LAWYER.main=HD_POSES.LAWYER.smug;
const HD_BASE_POSE={tilt:0,lean:0,ty:0,turn:0,pitch:0,yaw:0,desk:0,docs:0,gv:0,gon:0,pl:0,pa:0,pr:0,doze:0,jit:0};
function hdFaceGeo(cvs){const w=cvs.width,h=cvs.height,d=cvs.getContext('2d').getImageData(0,0,w,h).data;let x0=w,x1=0,y0=h,y1=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>0){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 const wp=[];for(let y=y0;y<=y1;y++){let l=w,r=0;for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>0){if(x<l)l=x;r=x}wp.push(r-l+1)}
 const a=(x1-x0)/2+2,cyy=(y0+y1)/2,b=(y1-y0)/2+2;return {wp:wp,fy0:y0,fy1:y1,x0:Math.max(0,Math.floor(HDX-a-6)),y0:Math.max(0,Math.floor(y0-4)),w:Math.min(w,Math.ceil(a*2+12)),h:Math.min(h-Math.max(0,Math.floor(y0-4)),Math.ceil(b*2+8)),a:a,b:b,cy:cyy}}
/* 타원체 역회전 샘플링: 회전된 얼굴의 각 화소가 원본 어느 점인지 거꾸로 찾는다(구멍 없음). yaw>0=오른쪽으로 돌림, pitch>0=숙임 */
function hdWarp(S,D,x0,y0,w,h,cx,cy,a,b,yaw,pit,sh){const r=Math.PI/180,cY=Math.cos(yaw*r),sY=Math.sin(yaw*r),cP=Math.cos(pit*r),sP=Math.sin(pit*r),sd=S.data,dd=D.data;
 for(let y=0;y<h;y++){const ny=(y+y0-cy)/b;for(let x=0;x<w;x++){const nx=(x+x0-cx)/a,r2=nx*nx+ny*ny;if(r2>1)continue;const nz=Math.sqrt(1-r2),y1=ny*cP-nz*sP,z1=ny*sP+nz*cP,xs=nx*cY-z1*sY,z0=nx*sY+z1*cY;if(z0<0)continue;
  const sx=Math.round(cx+xs*a-x0),sy=Math.round(cy+y1*b-y0);if(sx<0||sy<0||sx>=w||sy>=h)continue;const si=(sy*w+sx)*4;if(sd[si+3]===0)continue;const di=(y*w+x)*4;let r0=sd[si],g0=sd[si+1],b0=sd[si+2];
  if(sh){/* 구면 음영: 왼쪽 위에서 빛이 온다고 보고, 빛에서 멀어지는 면·가장자리를 어둡게 */const lum=nz*.72-nx*.28-ny*.12,f=Math.max(0,Math.min(1,.62-lum))*sh.k;if(f>0){r0+=(sh.c[0]-r0)*f;g0+=(sh.c[1]-g0)*f;b0+=(sh.c[2]-b0)*f}}
  dd[di]=r0;dd[di+1]=g0;dd[di+2]=b0;dd[di+3]=sd[si+3]}}}
/* 머리카락 구체: 얼굴보다 약간 큰 타원체. 뒤통수(z<0)는 머리카락 질감으로 덮고, 앞머리(hairF)는 같은 구체 표면에 붙어 얼굴과 함께 돌아간다.
   pass='back' → 뒤쪽 반구만, pass='front' → 앞쪽 반구만(앞머리 + 얼굴 윤곽 밖 두피 채움) */
function hdWarpH(Sf,Sb,Fa,fw,D,x0,y0,w,h,cx,cy,a,b,yaw,pit,pass,sh,ol,hb,fyMax,yLim,dp){const sh2=[(dp[0]+hb[0])/2,(dp[1]+hb[1])/2,(dp[2]+hb[2])/2],r=Math.PI/180,cY=Math.cos(yaw*r),sY=Math.sin(yaw*r),cP=Math.cos(pit*r),sP=Math.sin(pit*r),dd=D.data;
 for(let y=0;y<h;y++){const ny=(y+y0-cy)/b;for(let x=0;x<w;x++){const nx=(x+x0-cx)/a,r2=nx*nx+ny*ny;if(r2>1)continue;const nz=Math.sqrt(1-r2),y1=ny*cP-nz*sP,z1=ny*sP+nz*cP,xs=nx*cY-z1*sY,z0=nx*sY+z1*cY,bk=z0<0;if((pass==='back')!==bk)continue;
  const sx=Math.round(cx+xs*a-x0),sy=Math.round(cy+y1*b-y0);if(bk&&sy+y0>yLim)continue;if(sx<0||sy<0||sx>=w||sy>=h)continue;const si=(sy*w+sx)*4,di=(y*w+x)*4;let c0,c1,c2,fillp=false;
  if(bk){c0=Sb.data[si];c1=Sb.data[si+1];c2=Sb.data[si+2];const tz=Math.max(0,1-Math.abs(z0)/.45);if(tz>0){c0+=(hb[0]-c0)*tz;c1+=(hb[1]-c1)*tz;c2+=(hb[2]-c2)*tz}}
  else if(Sf.data[si+3]>0){c0=Sf.data[si];c1=Sf.data[si+1];c2=Sf.data[si+2]}
  else{const ax=sx+x0,ay=sy+y0;if(ay<fyMax&&ax>=0&&(Fa[(ay*fw+ax)*4+3]===0||r2>.8)){c0=hb[0];c1=hb[1];c2=hb[2];fillp=true}else continue}
  {const L=.3*c0+.59*c1+.11*c2,Ld=.3*dp[0]+.59*dp[1]+.11*dp[2];if(!bk&&!fillp&&L<Ld+34){const t=Math.min(.75,(Ld+34-L)/34*.75);c0+=(sh2[0]-c0)*t;c1+=(sh2[1]-c1)*t;c2+=(sh2[2]-c2)*t}}
  if(r2>.8&&(bk||fillp)){c0=c0*.75+dp[0]*.25;c1=c1*.75+dp[1]*.25;c2=c2*.75+dp[2]*.25}
  else if(sh){const lum=nz*.72-nx*.28-ny*.12,f=Math.max(0,Math.min(1,.62-lum))*sh.k;if(f>0){c0+=(sh.c[0]-c0)*f;c1+=(sh.c[1]-c1)*f;c2+=(sh.c[2]-c2)*f}}
  dd[di]=c0;dd[di+1]=c1;dd[di+2]=c2;dd[di+3]=255}}}
/* 뒤통수 머리카락 질감(세로 가닥 + 정수리 가르마 + 아래로 갈수록 어둡게) */
function hdBackTex(R,w,h,x0,y0,cx,cy,a,b){const im=new ImageData(w,h),d=im.data,C=Object.assign({},R.hair);C.deep=hdMix(R.hair.sh,R.hair.deep,.35);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const nx=(x+x0-cx)/a,ny=(y+y0-cy)/b;if(nx*nx+ny*ny>1)continue;const ln=nx/Math.max(.25,Math.sqrt(Math.max(0,1-ny*ny))),k=Math.floor(ln*13+20),rn=hdRnd(k,7,5);let c=C.base;
  if(ny>.35)c=C.sh;if(rn<.22)c=C.lt;else if(rn<.45)c=ny>.1?C.deep:C.sh;
  if(Math.abs(nx)<.04&&ny<.2)c=C.deep;if(ny<-.55&&rn>.7)c=C.hi;
  const i=(y*w+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=255}
 return im}
/* ---- 옆얼굴 입체 모델: 얼굴을 '행마다 타원 단면'으로 보되, 앞쪽 깊이를 높이별로 다르게 둔다(이마·코끝·입술·턱이 앞으로 튀어나온 옆선).
   고개를 돌리면 정면 텍스처가 그 단면 위에서 돌아가고, 얼굴 가장자리 뒤로는 뺨·턱선 옆면 파츠가 이어진다. ---- */
const HD_PROF=[[0,.9],[.1,.98],[.25,1.02],[.4,1.0],[.47,1.02],[.55,1.14],[.6,1.2],[.64,1.17],[.68,1.04],[.74,1.07],[.8,1.0],[.88,1.05],[.95,.93],[1,.8]];
function hdProf(t){t=Math.max(0,Math.min(1,t));for(let i=1;i<HD_PROF.length;i++)if(t<=HD_PROF[i][0]){const a=HD_PROF[i-1],b=HD_PROF[i],u=(t-a[0])/(b[0]-a[0]||1),e=(1-Math.cos(Math.PI*u))/2;return a[1]+(b[1]-a[1])*e}return HD_PROF[HD_PROF.length-1][1]}
function hdFaceMap(G,yaw,pit){const dn=Math.max(0,Math.min(1,pit/27));if(pit>0)pit*=1-.3*dn;const r=Math.PI/180,cY=Math.cos(yaw*r),sY=Math.sin(yaw*r),cP=Math.cos(pit*r),sP=Math.sin(pit*r),DL=.78,cx=HDX,cy=G.cy,a0=G.a;
 const mx0=Math.max(0,Math.floor(HDX-a0*1.32-4)),mw=Math.ceil(a0*2.64+8),my0=G.y0,mh=G.h;
 const n=mw*mh,sx=new Int16Array(n).fill(-1),sy=new Int16Array(n),kd=new Uint8Array(n),sd=new Uint8Array(n),sh=new Uint8Array(n),fy0=G.fy0,fy1=G.fy1,span=fy1-fy0||1;
 const A=r_=>{const i=Math.max(0,Math.min(G.wp.length-1,Math.round(r_)-fy0));return G.wp[i]/2+.5},DZ=r_=>a0*1.1*hdProf((r_-fy0)/span)*(1-.16*Math.min(1,Math.pow(Math.abs((r_-fy0)/span-.55)/.5,1.4)))*(1-.3*dn*Math.max(0,Math.min(1,(r_-fy0-span*.45)/(span*.55))));
 for(let y=0;y<mh;y++){const ys=y+my0-cy;for(let x=0;x<mw;x++){const xs=x+mx0-cx;let Y=ys/cP,best=null,out=false;
   for(let it=0;it<5;it++){const row=Math.max(fy0,Math.min(fy1,Math.round(cy+Y)));
    const a=A(row),dz=DZ(row),p=a*cY,q=dz*sY,R=Math.hypot(p,q);out=Math.abs(xs)>R;
    const ph0=Math.atan2(q,p),da=Math.acos(Math.max(-1,Math.min(1,xs/R)));let bz=-1e9;best=null;
    [ph0+da,ph0-da].forEach(ph=>{while(ph<-DL)ph+=2*Math.PI;while(ph>=2*Math.PI-DL)ph-=2*Math.PI;if(ph>Math.PI+DL)return;
     const z1=-a*Math.cos(ph)*sY+dz*Math.sin(ph)*cY,z2=-Y*sP+z1*cP;if(z2>bz){bz=z2;best={ph:ph,z1:z1,z2:z2,a:a,dz:dz,R:R,row:row}}});
    if(!best)break;Y=(ys-best.z1*sP)/cP}
   if(!best||out)continue;const ph=best.ph,i=y*mw+x;let kind=1,s_=0;
   if(ph<0){kind=2;s_=-ph/DL}else if(ph>Math.PI){kind=2;s_=(ph-Math.PI)/DL}
   const row=Math.round(cy+Y);if(row<fy0||row>fy1)continue;
   if(kind===2){const lim=fy1-s_*(fy1-(cy+14));if(row>lim||row<fy0+span*.44)continue;if(row>lim-1.1||s_>.9)kd[i]=3;else kd[i]=2}else kd[i]=1;
   sx[i]=Math.round(cx+best.a*Math.cos(Math.max(0,Math.min(Math.PI,ph))));sy[i]=row;sd[i]=Math.round(s_*255);
   const nzn=Math.max(0,Math.min(1,best.z2/Math.max(1,best.dz))),nxn=xs/best.R;sh[i]=Math.round(Math.max(0,Math.min(1,.62-(nzn*.72-nxn*.28)))*255)}}
 return {x0:mx0,y0:my0,w:mw,h:mh,sx:sx,sy:sy,kd:kd,sd:sd,sh:sh}}
function hdApplyMap(M,Sd,SW,D,side){const dd=D.data;for(let i=0;i<M.sx.length;i++){const k=M.kd[i];if(!k)continue;const di=i*4;
  if(k>=2){if(!side)continue;let c=side.sc;if(side.tex&&k===2){const tx=M.sx[i]-side.tex.x0,ty=M.sy[i]-side.tex.y0;if(tx>=0&&ty>=0&&tx<side.tex.w&&ty<side.tex.h){const ti=(ty*side.tex.w+tx)*4,t=M.sd[i]/255*.55;c=[side.tex.data[ti]*(1-t)+side.sd[0]*t*.5,side.tex.data[ti+1]*(1-t)+side.sd[1]*t*.5,side.tex.data[ti+2]*(1-t)+side.sd[2]*t*.5];dd[di]=c[0];dd[di+1]=c[1];dd[di+2]=c[2];dd[di+3]=255;continue}}if(k===3)c=side.ol;else{const t=M.sd[i]/255;c=[side.sc[0]+(side.sd[0]-side.sc[0])*t*.6,side.sc[1]+(side.sd[1]-side.sc[1])*t*.6,side.sc[2]+(side.sd[2]-side.sc[2])*t*.6]}
   dd[di]=c[0];dd[di+1]=c[1];dd[di+2]=c[2];dd[di+3]=255;continue}
  const si=(M.sy[i]*SW+M.sx[i])*4;if(Sd[si+3]===0)continue;let r0=Sd[si],g0=Sd[si+1],b0=Sd[si+2];
  if(side){const f=M.sh[i]/255*side.k;if(f>0){r0+=(side.sd[0]-r0)*f;g0+=(side.sd[1]-g0)*f;b0+=(side.sd[2]-b0)*f}}
  dd[di]=r0;dd[di+1]=g0;dd[di+2]=b0;dd[di+3]=Sd[si+3]}}
function hdBust(el,key){const F=hdBuildFigure(key),cvs=document.createElement('canvas');cvs.width=348;cvs.height=400;cvs.className='hdc';el.appendChild(cvs);const ctx=cvs.getContext('2d');
 const tmp=document.createElement('canvas');tmp.width=174;tmp.height=200;const tctx=tmp.getContext('2d',{willReadFrequently:true});tctx.imageSmoothingEnabled=false;
 const sd=F.style,CXo=13,CYo=3,SLx=HDX-sd.shoulder_dx,SRx=HDX+sd.shoulder_dx,SYo=sd.shoulder_y,JD=(F.key==='JUDGE'),L1=JD?41:46,L2=JD?37:41,REST={L:[SLx-4,SYo+64],R:[SRx+4,SYo+64]};
 const NUM=['lx','ly','rx','ry','tilt','lean','ty','turn','pitch','yaw','desk','docs','gv','gon','pl','pa','pr','doze','jit','burst'];
 const base0=()=>Object.assign({},HD_BASE_POSE,{lx:REST.L[0],ly:REST.L[1],rx:REST.R[0],ry:REST.R[1],burst:0});
 const cur=base0(),tgt=base0();let armL=false,armR=false,laT=false,raT=false,rate=9,t=0,raf=0,lastTs=0,lastDraw=0,hl=[0,0],hr=[0,0],er=[0,0],talk=null;
 function ik2(S,T){const dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy),maxd=L1+L2-.6,mind=Math.abs(L1-L2)+2,reach=Math.max(mind,Math.min(maxd,d)),base=Math.atan2(dy,dx),cb=(L1*L1+reach*reach-L2*L2)/(2*L1*reach),b=Math.acos(Math.max(-1,Math.min(1,cb)));
  const c=[base+b,base-b].map(a=>({ey:S[1]+L1*Math.sin(a),ex:S[0]+L1*Math.cos(a)})).sort((p,q)=>{const sd=S[0]<HDX?-1:1,cr=(S[0]<HDX)===(T[0]>HDX)&&Math.abs(T[0]-HDX)<34,sc=o=>(JD||!cr)?(sd*(o.ex-S[0])+.5*(o.ey-S[1])):(sd*(o.ex-S[0])*.25+1.4*(o.ey-S[1]));return sc(q)-sc(p)})[0];return {ex:c.ex,ey:c.ey,hx:S[0]+reach*Math.cos(base),hy:S[1]+reach*Math.sin(base)}}
 const rgb=c=>'rgb('+c[0]+','+c[1]+','+c[2]+')',SK=F.R.skin;
 function props(){const c=tctx;
  if(cur.docs>.02){const pile=(x0,w,hh,seed)=>{const n=Math.max(1,Math.round(hh/6));for(let i=0;i<n;i++){const yy=200-(i+1)*6,off=((i*37+seed)%7)-3,ww=w-((i*11+seed)%9);c.fillStyle='#2a1a10';c.fillRect(x0+off-1,yy-1,ww+2,8);c.fillStyle=i%2?'#efe6c6':'#fffaf0';c.fillRect(x0+off,yy,ww,6);c.fillStyle='#9aa0bb';c.fillRect(x0+off+3,yy+3,Math.max(2,ww-9),1)}};pile(18,40,64*cur.docs,3);pile(116,40,52*cur.docs,11)}
  if(cur.desk>.02){const top=Math.round(200-cur.desk*46),K=F.key==='PROSECUTOR'?['#3a0f0c','#a8402c','#e58a62','#7a2a1d']:['#2a1608','#8f5a30','#e0a86e','#6f4222'];c.fillStyle=K[0];c.fillRect(-2,top-2,180,206-top);c.fillStyle=K[1];c.fillRect(-2,top,180,206-top);c.fillStyle=K[2];c.fillRect(-2,top,180,3);c.fillStyle=K[3];c.fillRect(-2,top+16,180,2)}
  if(cur.gon>.5){const x=hr[0]-CXo,y=hr[1]-CYo;c.save();c.translate(x,y);c.rotate(cur.gv*Math.PI/180);c.fillStyle='#2a1608';c.fillRect(-4,-34,8,38);c.fillStyle='#8a5a2c';c.fillRect(-2.5,-33,5,36);
   c.fillStyle='#2a1608';c.fillRect(-14,-46,28,14);c.fillStyle='#b07a3e';c.fillRect(-12.5,-44.5,25,11);c.fillStyle='#e8c25a';c.fillRect(-9,-44.5,3,11);c.fillRect(6,-44.5,3,11);c.fillStyle='#ffffff55';c.fillRect(-12.5,-44.5,25,3);c.restore()}
  if(F.poseName==='sip'&&armR){const x=hr[0]-CXo,y=hr[1]-CYo;c.fillStyle='#2a1608';c.fillRect(x-6,y-10,12,12);c.fillStyle='#f4efe6';c.fillRect(x-5,y-9,10,10);c.fillStyle='#7a4a22';c.fillRect(x-5,y-9,10,3);c.fillStyle='#2a1608';c.fillRect(x+5,y-7,4,6);c.fillStyle='#f4efe6';c.fillRect(x+6,y-6,2,4);c.fillStyle='#ffffff88';c.fillRect(x-3,y-14,1,3);c.fillRect(x+1,y-15,1,4)}
  if((F.poseName==='watch'||F.poseName==='tap')&&armR){const x=hr[0]-CXo,y=hr[1]-CYo;c.fillStyle='#2a1608';c.fillRect(x-7,y-4,10,8);c.fillStyle='#e8c25a';c.fillRect(x-6,y-3,8,6);c.fillStyle='#fffbe8';c.fillRect(x-4,y-2,4,4);c.fillStyle='#2a1608';c.fillRect(x-3,y-1,1,2);c.fillRect(x-3,y,2,1)}
 if(false&&cur.pl>.5){const x=hl[0]-CXo,y=hl[1]-CYo,a=cur.pa*Math.PI/180,len=17;c.lineCap='round';c.strokeStyle='#2a1020';c.lineWidth=6;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);c.stroke();c.strokeStyle=rgb(SK.base);c.lineWidth=3.2;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);c.stroke()}

  if(cur.burst>.03){const pk=F.key==='PROSECUTOR',x=hr[0]-CXo,y=(pk?Math.max(hr[1],162)+3:hr[1])-CYo,b=cur.burst;c.lineCap='butt';for(let i=0;i<10;i++){const a=i/10*Math.PI*2+.3,r0=7+(1-b)*10,r1=r0+8+b*12;c.strokeStyle=i%2?'#fff':'#ffd23f';c.lineWidth=2;c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.stroke()}}}
 function draw(){const tn=cur.turn,dT=Math.round(tn*.3),ty=Math.round(cur.ty);let ln=cur.lean,tl=cur.tilt,jx=0,jy=0;
  if(cur.doze>.02){ln+=Math.sin(t*1.5)*cur.doze;tl+=Math.sin(t*1.1)*cur.doze*.6}
  if(cur.jit>.02){jx=(Math.random()-.5)*cur.jit*2;jy=(Math.random()-.5)*cur.jit*2;tl+=(Math.random()-.5)*cur.jit}
  tctx.clearRect(0,0,tmp.width,tmp.height);const arms={};
  if(armL){const S=[SLx+dT,SYo+ty],r=ik2(S,[cur.lx+jx,cur.ly+jy]);arms.L={S:S,E:[r.ex,r.ey],H:[r.hx,r.hy],pt:cur.pl>.5?cur.pa*Math.PI/180:null};hl=[r.hx,r.hy]}
  if(armR){const S=[SRx+dT,SYo+ty],r=ik2(S,[cur.rx-jx,cur.ry+jy]);arms.R={S:S,E:[r.ex,r.ey],H:[r.hx,r.hy],pt:cur.pr>.5?cur.pa*Math.PI/180:null};hr=[r.hx,r.hy];er=[r.ex,r.ey]}
  F.render(tctx,{cx:CXo,cy:CYo,tilt:tl,lean:Math.round(ln),ty:ty,turn:tn,pitch:cur.pitch,yaw:cur.yaw,arms:(armL||armR)?arms:null});props();hdEnhance(tmp,cvs)}
 function tick(ts){raf=0;const dt=Math.min(.06,(ts-lastTs)/1000||.016);lastTs=ts;t+=dt;const k=1-Math.exp(-rate*dt);let mv=0;
  for(const n of NUM){const d=tgt[n]-cur[n];cur[n]+=d*k;mv=Math.max(mv,Math.abs(d))}
  if(cur.burst>0)cur.burst=Math.max(0,cur.burst-dt*2.6);
  if(laT)armL=true;else if(armL&&Math.hypot(cur.lx-REST.L[0],cur.ly-REST.L[1])<3)armL=false;
  if(raT)armR=true;else if(armR&&Math.hypot(cur.rx-REST.R[0],cur.ry-REST.R[1])<3)armR=false;
  if(mv>1.5||ts-lastDraw>=40){lastDraw=ts;draw()}
  if(mv>.12||tgt.doze>0||tgt.jit>0||cur.burst>.03||cur.doze>.03||cur.jit>.03||(armL&&!laT)||(armR&&!raT))raf=requestAnimationFrame(tick);else draw()}
 function kick(){if(!raf){lastTs=performance.now();raf=requestAnimationFrame(tick)}}
 /* 자세 바꾸기: F.pose('slam',{rate:40}) / 일부만 덮어쓰기 F.pose({lx:-70},{rate:30}) / {snap:true}=즉시 */
 F.pose=function(p,o){o=o||{};const named=typeof p==='string',P=named?((HD_POSES[key]||{})[p]||(HD_POSES[key]||{}).main||{}):p;
  if(named)Object.assign(tgt,base0(),P);else Object.assign(tgt,P);
  if(named||('la' in P))laT=!!P.la;if(named||('ra' in P))raT=!!P.ra;if(o.over)Object.assign(tgt,o.over);
  rate=o.rate||9;if(P.burst)cur.burst=P.burst;tgt.burst=0;if(named)F.poseName=p;
  if(o.snap){for(const n of NUM)cur[n]=tgt[n];if(laT)armL=true;if(raT)armR=true;cur.burst=P.burst||0}kick()};
 let jt=0;F.setJit=v=>{tgt.jit=Math.min(v,.4);clearTimeout(jt);if(v>0)jt=setTimeout(()=>{tgt.jit=0;kick()},1300);kick()};
 draw();
 F.setTalking=on=>{if(on&&!talk){let o=false;talk=setInterval(()=>{o=!o;F.state.mouth=o?'open':(F.state.baseMouth||F.defaultMouth);draw()},220)}else if(!on&&talk){clearInterval(talk);talk=null;F.state.mouth=F.state.baseMouth||F.defaultMouth;draw()}};F.redraw=draw;return F}

/* ----- 대기 장면: 판사석 의자 등받이(가죽 + 금 단추 + 접힌 무늬)를 픽셀로 칠한 배경 ----- */
function hdChairLayer(){const px=new HdPx(HDW,160),w=px.w,h=px.h,br=[90,58,34],br2=[112,72,42],gold=[222,188,92],deep=hdMix(br,[10,6,4],.55),gs=hdMix(gold,[70,44,10],.5),gh=hdMix(gold,HD_WHITE,.55);
 hdRegion(px,[[-52,10],[52,10],[52,17],[-52,17]],{base:gold,sh:gs,lt:gh},{sd:1});
 hdRegion(px,[[-50,17],[50,17],[50,146],[-50,146]],{base:br,sh:deep,lt:br2},{sd:3});
 const cu=hdRegion(px,[[-42,24],[42,24],[42,138],[-42,138]],{base:br2,sh:hdMix(br2,[20,10,6],.42),lt:hdMix(br2,HD_WHITE,.14)},{sd:2});
 for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=-32+c*16,y=34+r*26,dl=hdMix(br2,deep,.4);if(c<4&&r<3){hdLine(px,HDX+x,y,HDX+x+8,y+13,dl,cu);hdLine(px,HDX+x+16,y,HDX+x+8,y+13,dl,cu);hdLine(px,HDX+x+8,y+13,HDX+x,y+26,dl,cu);hdLine(px,HDX+x+8,y+13,HDX+x+16,y+26,dl,cu)}}
 for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=HDX-32+c*16,y=34+r*26;px.put(x,y,gold);px.put(x+1,y,gold);px.put(x,y+1,gs);px.put(x+1,y+1,gs);px.put(x-1,y-1,gh)}
 hdLine(px,HDX-36,26,HDX-24,60,hdMix(br2,HD_WHITE,.2),cu);hdLine(px,HDX-34,26,HDX-22,60,hdMix(br2,HD_WHITE,.1),cu);
 hdOutline(px,[22,12,6],0.75);return px.canvas()}
