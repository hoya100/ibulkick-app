/* 배경 렌더러: 레이어 방식(벽→창문→방청석→바닥→조명→책상). 외부 이미지 없음. */
G.engine.bg={};
function rnd(i){let x=Math.sin(i*127.1)*43758.5453;return x-Math.floor(x)}
function drawCourt(ctx,W,H,T){
  T=T||G.data.backgrounds.classic.theme;
  /* 1) 벽: 세로 판넬 + 아래쪽 하단 벽판(웨인스코팅) */
  const wallBot=H*0.62;
  let g=ctx.createLinearGradient(0,0,0,wallBot);g.addColorStop(0,T.wallB);g.addColorStop(.55,T.wallA);g.addColorStop(1,T.wallB);
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const pw=W/9;
  for(let i=0;i<9;i++){const x=i*pw;
    const pg=ctx.createLinearGradient(x,0,x+pw,0);pg.addColorStop(0,'rgba(0,0,0,.28)');pg.addColorStop(.12,'rgba(255,255,255,.05)');pg.addColorStop(.5,'rgba(255,225,170,.07)');pg.addColorStop(1,'rgba(0,0,0,.22)');
    ctx.fillStyle=pg;ctx.fillRect(x,H*.06,pw,wallBot-H*.06);
    ctx.fillStyle=T.trim;ctx.fillRect(x-1,H*.06,3,wallBot-H*.06)}
  /* 몰딩(천장·허리) */
  const molding=(y,h)=>{let m=ctx.createLinearGradient(0,y,0,y+h);m.addColorStop(0,T.panel);m.addColorStop(.5,T.trim);m.addColorStop(1,'#000');ctx.fillStyle=m;ctx.fillRect(0,y,W,h)};
  molding(H*.045,H*.022);molding(wallBot-H*.012,H*.03);
  /* 2) 창문(좌우) — 빛이 들어오는 느낌 */
  const win=(x,y,w,h)=>{
    ctx.fillStyle=T.trim;ctx.fillRect(x-8,y-8,w+16,h+16);
    let sg=ctx.createLinearGradient(0,y,0,y+h);sg.addColorStop(0,T.sky);sg.addColorStop(1,'#fff7e6');ctx.fillStyle=sg;ctx.fillRect(x,y,w,h);
    ctx.fillStyle=T.trim;ctx.fillRect(x+w/2-3,y,6,h);ctx.fillRect(x,y+h*.45,w,5);
    /* 블라인드 느낌의 가로 결 */
    ctx.fillStyle='rgba(120,90,50,.12)';for(let k=0;k<h;k+=9)ctx.fillRect(x,y+k,w,2)};
  win(W*.075,H*.14,W*.12,H*.33);win(W*.805,H*.14,W*.12,H*.33);
  /* 중앙 상단: 법원 문양 판 + 가는 액자 */
  const fr=(x,y,w,h)=>{ctx.fillStyle=T.trim;ctx.fillRect(x,y,w,h);ctx.fillStyle=T.panel;ctx.fillRect(x+4,y+4,w-8,h-8);ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x+4,y+4,w-8,h-8)};
  fr(W*.26,H*.13,W*.15,H*.26);fr(W*.59,H*.13,W*.15,H*.26);
  /* 3) 방청석(멀리·흐림): 의자 줄 + 사람 실루엣 */
  ctx.save();ctx.filter='blur(3.5px)';
  const by=H*.46;
  ctx.fillStyle='rgba(20,10,5,.55)';ctx.fillRect(0,by,W,H*.16);
  for(let i=0;i<14;i++){const x=W*.03+i*(W*.07)+rnd(i)*10,hh=H*.075+rnd(i+30)*H*.025;
    if(rnd(i+7)>.28){ctx.fillStyle=['#3a2818','#2c2c3a','#4a3a30','#2a2018'][i%4];ctx.beginPath();ctx.arc(x,by+H*.02,H*.032,0,7);ctx.fill();ctx.fillRect(x-H*.045,by+H*.045,H*.09,hh)}}
  ctx.restore();
  ctx.fillStyle=T.bench;ctx.fillRect(0,by+H*.115,W,H*.035);
  /* 4) 바닥 */
  let fg=ctx.createLinearGradient(0,wallBot,0,H);fg.addColorStop(0,T.wallB);fg.addColorStop(.25,T.floor);fg.addColorStop(1,'#000');
  ctx.fillStyle=fg;ctx.fillRect(0,wallBot,W,H-wallBot);
  /* 5) 조명: 위에서 내려오는 따뜻한 빛 + 창문 빛줄기 + 가장자리 어둡게 */
  let l=ctx.createRadialGradient(W*.5,-H*.1,H*.05,W*.5,H*.2,H*.95);l.addColorStop(0,'rgba('+hexRgb(T.light)+',.42)');l.addColorStop(1,'rgba('+hexRgb(T.light)+',0)');ctx.fillStyle=l;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalCompositeOperation='screen';[[W*.135,H*.14,W*.12],[W*.865,H*.14,W*.12]].forEach(([x,y,w])=>{ctx.fillStyle='rgba('+hexRgb(T.light)+',.10)';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x+w/2,y);ctx.lineTo(x+w*1.6,H*.9);ctx.lineTo(x-w*1.6,H*.9);ctx.fill()});ctx.restore();
  let v=ctx.createRadialGradient(W/2,H*.52,H*.35,W/2,H*.52,H*.95);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
}
function hexRgb(h){h=h.replace('#','');return parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)}
/* 책상(앞 레이어): 상판 + 앞판 판넬 + 명패 + 그림자 */
function drawDesk(ctx,x,y,w,h,T,plate){
  /* 접지 그림자 */
  let sg=ctx.createLinearGradient(0,y-14,0,y+4);sg.addColorStop(0,'rgba(0,0,0,0)');sg.addColorStop(1,'rgba(0,0,0,.35)');ctx.fillStyle=sg;ctx.fillRect(x,y-14,w,18);
  /* 상판 */
  let tg=ctx.createLinearGradient(0,y,0,y+h*.16);tg.addColorStop(0,T.deskEdge);tg.addColorStop(.35,T.deskTop);tg.addColorStop(1,T.desk);ctx.fillStyle=tg;ctx.fillRect(x,y,w,h*.16);
  ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(x,y,w,2);
  /* 앞판 */
  let fg=ctx.createLinearGradient(0,y+h*.16,0,y+h);fg.addColorStop(0,T.desk);fg.addColorStop(1,T.deskDark);ctx.fillStyle=fg;ctx.fillRect(x,y+h*.16,w,h*.84);
  /* 판넬 홈 */
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=3;const pad=w*.06;ctx.strokeRect(x+pad,y+h*.26,w-pad*2,h*.6);
  ctx.strokeStyle='rgba(255,220,170,.14)';ctx.lineWidth=1.5;ctx.strokeRect(x+pad+3,y+h*.26+3,w-pad*2-6,h*.6-6);
  /* 명패 */
  if(plate){const pw=w*.52,ph=h*.13,px=x+w/2-pw/2,py=y+h*.13+2;
    ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(px+3,py+4,pw,ph);
    let ng=ctx.createLinearGradient(0,py,0,py+ph);ng.addColorStop(0,'#3a3030');ng.addColorStop(1,'#16110f');ctx.fillStyle=ng;ctx.fillRect(px,py,pw,ph);
    ctx.strokeStyle='#d9b45a';ctx.lineWidth=2;ctx.strokeRect(px+3,py+3,pw-6,ph-6);
    ctx.fillStyle='#f6ead0';ctx.font='700 '+Math.round(ph*.5)+'px "Malgun Gothic","Apple SD Gothic Neo",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(plate,px+pw/2,py+ph/2+1)}
}

/* ===== 월드 조립: 핵심 장면(1280×720)을 가운데 두고 사방을 늘려서, 세로·초광폭 화면에서도 빈 곳이 없게 한다 ===== */
G.engine.WORLD={EW:2000,EH:3000,OX:360,OY:1100,CW:1280,CH:720};
/* 사진 배경: 가로 1280에 맞추고(비율 3:2 → 높이 853) 위로 40px 올려서 핵심 장면 720px 안에 넣는다. 사진은 한 번만 읽어 두고 재사용. */
const PH={ox:0,oy:-40,w:1280,h:853};let photoImg=null;
function photo(cb){if(!G.data.courtPhoto){cb(null);return}if(photoImg&&photoImg.complete){cb(photoImg);return}if(!photoImg){photoImg=new Image();photoImg.src=G.data.courtPhoto.src}photoImg.addEventListener('load',()=>cb(photoImg))}
G.engine.bg.preload=()=>new Promise(res=>{res()});
function drawPhoto(c){const draw=im=>{c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(im,PH.ox,PH.oy,PH.w,PH.h)};photo(draw)}
/* 앞가림막(난간·법대 앞면): 사진 %좌표 다각형을 핵심 장면 좌표로 바꿔서 사진을 한 번 더 오려 얹는다 */
const OCC=[[0,68.3],[31,68.3],[31,54.6],[69,54.6],[69,68.3],[100,68.3],[100,100],[0,100]];
G.engine.bg.build=function(bgId){
  const B=G.data.backgrounds[bgId],T=B.theme,Wd=G.engine.WORLD;
  if(B.hd){/* 고해상도: 핵심 장면은 2배 캔버스로 또렷하게, 바깥 확장은 1배 */
    const hi=document.createElement('canvas');hi.width=Wd.CW*2;hi.height=Wd.CH*2;hi.className='layer';hi.style.cssText='left:'+Wd.OX+'px;top:'+Wd.OY+'px;width:'+Wd.CW+'px;height:'+Wd.CH+'px';
    const hc=hi.getContext('2d');hc.scale(2,2);G.engine.drawHDCourt(hc);
    const ext=document.createElement('canvas');ext.width=Wd.EW;ext.height=Wd.EH;ext.className='layer';const w=ext.getContext('2d');
    const core=document.createElement('canvas');core.width=Wd.CW;core.height=Wd.CH;core.getContext('2d').drawImage(hi,0,0,Wd.CW,Wd.CH);
    ext.getContext('2d');w.drawImage(core,Wd.OX,Wd.OY);
    w.drawImage(core,0,0,1,Wd.CH,0,Wd.OY,Wd.OX,Wd.CH);w.drawImage(core,Wd.CW-1,0,1,Wd.CH,Wd.OX+Wd.CW,Wd.OY,Wd.EW-Wd.OX-Wd.CW,Wd.CH);
    w.drawImage(core,0,0,Wd.CW,1,Wd.OX,0,Wd.CW,Wd.OY);w.drawImage(core,0,Wd.CH-1,Wd.CW,1,Wd.OX,Wd.OY+Wd.CH,Wd.CW,Wd.EH-Wd.OY-Wd.CH);
    [[0,0,0,0,Wd.OX,Wd.OY],[Wd.CW-1,0,Wd.OX+Wd.CW,0,Wd.EW-Wd.OX-Wd.CW,Wd.OY],[0,Wd.CH-1,0,Wd.OY+Wd.CH,Wd.OX,Wd.EH-Wd.OY-Wd.CH],[Wd.CW-1,Wd.CH-1,Wd.OX+Wd.CW,Wd.OY+Wd.CH,Wd.EW-Wd.OX-Wd.CW,Wd.EH-Wd.OY-Wd.CH]].forEach(a=>w.drawImage(core,a[0],a[1],1,1,a[2],a[3],a[4],a[5]));
    let g=w.createLinearGradient(0,0,0,Wd.OY);g.addColorStop(0,'rgba(0,0,0,.9)');g.addColorStop(1,'rgba(0,0,0,0)');w.fillStyle=g;w.fillRect(0,0,Wd.EW,Wd.OY);
    g=w.createLinearGradient(0,Wd.OY+Wd.CH,0,Wd.EH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.75)');w.fillStyle=g;w.fillRect(0,Wd.OY+Wd.CH,Wd.EW,Wd.EH-Wd.OY-Wd.CH);
    g=w.createLinearGradient(0,0,Wd.OX,0);g.addColorStop(0,'rgba(0,0,0,.8)');g.addColorStop(1,'rgba(0,0,0,0)');w.fillStyle=g;w.fillRect(0,Wd.OY,Wd.OX,Wd.CH);
    g=w.createLinearGradient(Wd.OX+Wd.CW,0,Wd.EW,0);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.8)');w.fillStyle=g;w.fillRect(Wd.OX+Wd.CW,Wd.OY,Wd.EW-Wd.OX-Wd.CW,Wd.CH);
    const box=document.createElement('div');box.style.cssText='position:absolute;left:0;top:0;width:'+Wd.EW+'px;height:'+Wd.EH+'px';box.appendChild(ext);box.appendChild(hi);return box}
  const core=document.createElement('canvas');core.width=Wd.CW;core.height=Wd.CH;const c=core.getContext('2d');
  if(B.photo)drawPhoto(c);else drawCourt(c,Wd.CW,Wd.CH,T);
  const world=document.createElement('canvas');world.width=Wd.EW;world.height=Wd.EH;world.className='layer';const w=world.getContext('2d');
  w.drawImage(core,Wd.OX,Wd.OY);
  /* 가장자리 한 줄을 늘려서 확장(벽·천장·바닥이 이어지는 느낌) */
  w.drawImage(core,0,0,1,Wd.CH,0,Wd.OY,Wd.OX,Wd.CH);
  w.drawImage(core,Wd.CW-1,0,1,Wd.CH,Wd.OX+Wd.CW,Wd.OY,Wd.EW-Wd.OX-Wd.CW,Wd.CH);
  w.drawImage(core,0,0,Wd.CW,1,Wd.OX,0,Wd.CW,Wd.OY);
  w.drawImage(core,0,Wd.CH-1,Wd.CW,1,Wd.OX,Wd.OY+Wd.CH,Wd.CW,Wd.EH-Wd.OY-Wd.CH);
  [[0,0,0,0,Wd.OX,Wd.OY],[Wd.CW-1,0,Wd.OX+Wd.CW,0,Wd.EW-Wd.OX-Wd.CW,Wd.OY],[0,Wd.CH-1,0,Wd.OY+Wd.CH,Wd.OX,Wd.EH-Wd.OY-Wd.CH],[Wd.CW-1,Wd.CH-1,Wd.OX+Wd.CW,Wd.OY+Wd.CH,Wd.EW-Wd.OX-Wd.CW,Wd.EH-Wd.OY-Wd.CH]].forEach(a=>w.drawImage(core,a[0],a[1],1,1,a[2],a[3],a[4],a[5]));
  /* 천장 쪽은 어둡게, 아래쪽은 바닥 그림자 */
  let g=w.createLinearGradient(0,0,0,Wd.OY);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(1,'rgba(0,0,0,0)');w.fillStyle=g;w.fillRect(0,0,Wd.EW,Wd.OY);
  g=w.createLinearGradient(0,Wd.OY+Wd.CH,0,Wd.EH);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.7)');w.fillStyle=g;w.fillRect(0,Wd.OY+Wd.CH,Wd.EW,Wd.EH-Wd.OY-Wd.CH);
  return world};
/* 책상 + 명패: 핵심 장면 크기 캔버스 1장 + 아래쪽 확장은 CSS 그라데이션(메모리 절약) */
G.engine.bg.buildDesks=function(bgId){
  const B=G.data.backgrounds[bgId],T=B.theme,Wd=G.engine.WORLD,N=G.data.names;
  if(B.hd){const box=document.createElement('div');box.style.cssText='position:absolute;left:0;top:0;width:'+Wd.EW+'px;height:'+Wd.EH+'px;pointer-events:none';
    const cv=document.createElement('canvas');cv.width=Wd.CW*2;cv.height=Wd.CH*2;cv.className='layer';cv.style.cssText='left:'+Wd.OX+'px;top:'+Wd.OY+'px;width:'+Wd.CW+'px;height:'+Wd.CH+'px';box.appendChild(cv);const d=cv.getContext('2d');d.scale(2,2);G.engine.drawHDFront(d,B);
    /* 책상 아래쪽은 화면 아래까지 이어지게 */
    const ext=document.createElement('div');ext.style.cssText='position:absolute;left:'+(Wd.OX)+'px;top:'+(Wd.OY+Wd.CH-1)+'px;width:'+Wd.CW+'px;height:'+(Wd.EH-Wd.OY-Wd.CH+1)+'px;background:linear-gradient(#1c0f0a,#000)';
    const ex2=document.createElement('div');ex2.style.cssText='position:absolute;left:'+(Wd.OX+B.seats.PROSECUTOR.x-B.deskW/2)+'px;top:'+(Wd.OY+B.deskTopY+B.deskH-1)+'px;width:'+B.deskW+'px;height:'+(Wd.EH-Wd.OY-B.deskTopY-B.deskH+1)+'px;background:linear-gradient(#2a1408,#000)';
    const ex3=ex2.cloneNode();ex3.style.left=(Wd.OX+B.seats.LAWYER.x-B.deskW/2)+'px';box.appendChild(ex2);box.appendChild(ex3);return box}
  if(B.photo){const box=document.createElement('div');box.style.cssText='position:absolute;left:0;top:0;width:'+Wd.EW+'px;height:'+Wd.EH+'px;pointer-events:none';
    const cv=document.createElement('canvas');cv.width=Wd.CW;cv.height=Wd.CH;cv.className='layer';cv.style.cssText='left:'+Wd.OX+'px;top:'+Wd.OY+'px';box.appendChild(cv);const d=cv.getContext('2d');
    photo(im=>{d.save();d.beginPath();OCC.forEach((p,i)=>{const x=p[0]/100*PH.w+PH.ox,y=p[1]/100*PH.h+PH.oy;i?d.lineTo(x,y):d.moveTo(x,y)});d.closePath();d.clip();d.imageSmoothingEnabled=true;d.imageSmoothingQuality='high';d.drawImage(im,PH.ox,PH.oy,PH.w,PH.h);d.restore()});
    return box}
  const box=document.createElement('div');box.style.cssText='position:absolute;left:0;top:0;width:'+Wd.EW+'px;height:'+Wd.EH+'px;pointer-events:none';
  const cv=document.createElement('canvas');cv.width=Wd.CW;cv.height=Wd.CH;cv.className='layer';cv.style.cssText='left:'+Wd.OX+'px;top:'+Wd.OY+'px';box.appendChild(cv);const d=cv.getContext('2d');
  const dy=B.deskTopY,dh=B.deskH;
  for(const k of ['LAWYER','PROSECUTOR','JUDGE']){
    const x=B.seats[k].x-B.deskW/2;
    drawDesk(d,x,dy,B.deskW,dh,T,N[k].title+' '+N[k].name);
    const ext=document.createElement('div');ext.style.cssText='position:absolute;left:'+(Wd.OX+x)+'px;top:'+(Wd.OY+dy+dh-1)+'px;width:'+B.deskW+'px;height:'+(Wd.EH-Wd.OY-dy-dh+1)+'px;background:linear-gradient(to bottom,'+T.deskDark+',#000)';box.appendChild(ext)}
  d.save();d.translate(B.seats.JUDGE.x-B.deskW/2+B.deskW*.12,dy-4);d.fillStyle='#2a1608';d.fillRect(0,0,70,12);d.fillStyle='#b07a3e';d.fillRect(2,2,66,6);d.fillStyle='#2a1608';d.fillRect(80,-8,34,24);d.fillStyle='#c98a48';d.fillRect(82,-6,30,10);d.restore();
  return box};
