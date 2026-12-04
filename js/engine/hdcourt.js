/* 고해상도 법정 배경(직접 그림, 사진 없음). 1280×720 좌표로 그리되 캔버스는 2배(2560×1440)라서 확대해도 선명하다.
   색·질감은 캐릭터(부드러운 면 + 어두운 외곽선)와 맞추고, 붉은 법정 톤(진홍 벽 + 금 장식 + 짙은 나무)을 이어 간다. */
(function(){
const R=(c,x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const LG=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
const RG=(c,x,y,r0,r1,st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const GOLD='#e0b04e',GOLD2='#a87a22',GOLD3='#fff0b0',OUT='#1c0f0a';
function rnd(i){let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}

/* ---- 기둥(벽 기둥): 세로 홈 + 금 받침 ---- */
function pilaster(c,x,y0,y1,w){
  R(c,x,y0,w,y1-y0,LG(c,x,0,x+w,0,[[0,'#3a2114'],[.3,'#7a4a2a'],[.55,'#a8703e'],[1,'#3a2114']]));
  c.fillStyle='rgba(0,0,0,.28)';for(let i=1;i<5;i++)c.fillRect(x+i*w/5-1,y0+12,2,y1-y0-24);
  c.fillStyle='rgba(255,230,170,.18)';for(let i=1;i<5;i++)c.fillRect(x+i*w/5+1,y0+12,1.5,y1-y0-24);
  R(c,x-5,y0,w+10,12,LG(c,0,y0,0,y0+12,[[0,GOLD3],[.4,GOLD],[1,GOLD2]]));R(c,x-5,y0+12,w+10,3,OUT);
  R(c,x-6,y1-16,w+12,16,LG(c,0,y1-16,0,y1,[[0,GOLD],[1,GOLD2]]));R(c,x-6,y1-16,w+12,2.5,GOLD3);
}
/* ---- 아치 창 ---- */
function archWindow(c,x,y,w,h){
  const r=w/2;
  c.save();c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+r);c.arc(x+r,y+r,r,Math.PI,0);c.lineTo(x+w,y+h);c.closePath();
  c.fillStyle=OUT;c.fill();c.restore();
  const m=8;c.save();c.beginPath();c.moveTo(x+m,y+h-m);c.lineTo(x+m,y+r);c.arc(x+r,y+r,r-m,Math.PI,0);c.lineTo(x+w-m,y+h-m);c.closePath();c.clip();
  R(c,x,y,w,h,LG(c,0,y,0,y+h,[[0,'#9fd0ff'],[.55,'#e8f4ff'],[1,'#fff6dc']]));
  /* 멀리 보이는 건물 실루엣 */
  c.fillStyle='rgba(120,150,190,.55)';[[.1,.52,.16,.5],[.3,.42,.2,.6],[.56,.58,.16,.4],[.74,.46,.18,.55]].forEach(b=>c.fillRect(x+b[0]*w,y+h*b[1]+30,b[2]*w,h*b[3]));
  c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(x+w*.3,y+h*.28,w*.28,9,0,0,7);c.ellipse(x+w*.62,y+h*.34,w*.22,7,0,0,7);c.fill();
  c.restore();
  c.strokeStyle='#2a1810';c.lineWidth=5;c.beginPath();c.moveTo(x+w/2,y+m);c.lineTo(x+w/2,y+h-m);c.moveTo(x+m,y+h*.52);c.lineTo(x+w-m,y+h*.52);c.stroke();
  c.strokeStyle=GOLD;c.lineWidth=3;c.beginPath();c.moveTo(x+3,y+h);c.lineTo(x+3,y+r);c.arc(x+r,y+r,r-3,Math.PI,0);c.lineTo(x+w-3,y+h);c.stroke();
  R(c,x-8,y+h,w+16,12,LG(c,0,y+h,0,y+h+12,[[0,'#c88a4a'],[1,'#5a3418']]));R(c,x-8,y+h,w+16,2,GOLD3);
}
/* ---- 천장 조명(샹들리에 느낌의 등) ---- */
function lamp(c,x,y){
  c.strokeStyle='#111';c.lineWidth=2;c.beginPath();c.moveTo(x,0);c.lineTo(x,y-14);c.stroke();
  R(c,x-14,y-16,28,6,GOLD2);
  c.fillStyle=RG(c,x,y,2,22,[[0,'#fffbe0'],[.5,'#ffe9a0'],[1,'rgba(255,220,120,0)']]);c.fillRect(x-24,y-24,48,48);
  c.fillStyle=LG(c,0,y-10,0,y+8,[[0,'#fff6c8'],[1,'#f0c860']]);rr(c,x-12,y-10,24,16,6);c.fill();c.lineWidth=2;c.strokeStyle=OUT;c.stroke();
}
/* ---- 등받이 높은 가죽 의자 ---- */
function chair(c,x,y,w,h){
  c.save();
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(x,y,w*.62,8,0,0,7);c.fill();
  rr(c,x-w/2,y-h,w,h,w*.22);c.fillStyle=LG(c,x-w/2,0,x+w/2,0,[[0,'#3a1608'],[.45,'#7a3a1c'],[1,'#34130a']]);c.fill();c.lineWidth=3;c.strokeStyle=OUT;c.stroke();
  rr(c,x-w/2+8,y-h+10,w-16,h*.58,w*.16);c.fillStyle=LG(c,0,y-h,0,y,[[0,'#8a2e22'],[1,'#5c1810']]);c.fill();c.lineWidth=2;c.strokeStyle='rgba(0,0,0,.5)';c.stroke();
  c.fillStyle=GOLD;for(let i=0;i<8;i++){const t=i/7;c.beginPath();c.arc(x-w/2+14+t*(w-28),y-h+12,2.2,0,7);c.fill()}
  c.fillStyle='rgba(255,220,160,.3)';c.beginPath();c.ellipse(x-w*.12,y-h*.62,w*.14,h*.22,-.3,0,7);c.fill();
  c.restore();
}
/* ===== 본 배경(뒤 레이어) ===== */
G.engine.drawHDCourt=function(c){
  /* 0) 바탕 */
  R(c,0,0,1280,720,'#1a0e09');
  /* 1) 천장: 격자 + 등 */
  R(c,0,0,1280,70,LG(c,0,0,0,70,[[0,'#150a06'],[1,'#3a2012']]));
  c.fillStyle='rgba(0,0,0,.4)';for(let i=0;i<9;i++)c.fillRect(i*160-3,0,6,70);
  R(c,0,62,1280,10,LG(c,0,62,0,72,[[0,GOLD3],[.3,GOLD],[1,GOLD2]]));R(c,0,72,1280,3,OUT);
  /* 2) 양옆 나무 벽 */
  [[0,300],[980,300]].forEach(([x0,w])=>{
    R(c,x0,75,w,380,LG(c,0,75,0,455,[[0,'#3a2012'],[.6,'#5a3219'],[1,'#3a2012']]));
    for(let i=0;i<w/30;i++){c.fillStyle=i%2?'rgba(255,200,130,.05)':'rgba(0,0,0,.18)';c.fillRect(x0+i*30,75,30,380)}
    /* 아래 벽널(웨인스코팅) */
    R(c,x0,360,w,95,LG(c,0,360,0,455,[[0,'#6a3c1e'],[1,'#3a2012']]));
    c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=3;for(let i=0;i<3;i++)rr(c,x0+16+i*92,372,78,70,4),c.stroke();
    c.strokeStyle='rgba(255,210,150,.18)';c.lineWidth=1.5;for(let i=0;i<3;i++)rr(c,x0+19+i*92,375,72,64,3),c.stroke();
    R(c,x0,356,w,7,LG(c,0,356,0,363,[[0,GOLD3],[.4,GOLD],[1,GOLD2]]));
  });
  archWindow(c,70,112,128,236);archWindow(c,1082,112,128,236);
  /* 3) 가운데 진홍 벽 + 누빔 */
  R(c,330,75,620,380,LG(c,0,75,0,455,[[0,'#8a2220'],[.5,'#6e1a1a'],[1,'#4a1010']]));
  c.save();c.beginPath();c.rect(330,75,620,380);c.clip();
  c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=2;
  for(let i=-8;i<26;i++){c.beginPath();c.moveTo(330+i*40,75);c.lineTo(330+i*40+380,455);c.stroke();c.beginPath();c.moveTo(330+i*40+380,75);c.lineTo(330+i*40,455);c.stroke()}
  c.strokeStyle='rgba(255,170,150,.12)';c.lineWidth=1.2;
  for(let i=-8;i<26;i++){c.beginPath();c.moveTo(331+i*40,75);c.lineTo(331+i*40+380,455);c.stroke()}
  c.fillStyle='rgba(30,0,0,.4)';for(let i=0;i<16;i++)for(let j=0;j<10;j++){const x=330+i*40+(j%2)*20,y=75+j*40;c.beginPath();c.arc(x,y,2.3,0,7);c.fill()}
  c.restore();
  c.strokeStyle=GOLD;c.lineWidth=5;c.strokeRect(344,89,592,352);c.strokeStyle=OUT;c.lineWidth=2;c.strokeRect(339,84,602,362);c.strokeRect(349,94,582,342);
  /* 법원 문장 */
  c.save();c.translate(640,168);
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.arc(4,7,84,0,7);c.fill();
  c.fillStyle=LG(c,0,-80,0,80,[[0,GOLD3],[.5,GOLD],[1,GOLD2]]);c.beginPath();c.arc(0,0,80,0,7);c.fill();c.lineWidth=3;c.strokeStyle=OUT;c.stroke();
  c.fillStyle=RG(c,-14,-18,6,70,[[0,'#a02a26'],[1,'#4e0f10']]);c.beginPath();c.arc(0,0,66,0,7);c.fill();c.strokeStyle='rgba(255,230,160,.8)';c.lineWidth=2;c.stroke();
  /* 저울 */
  c.strokeStyle=GOLD3;c.fillStyle=GOLD3;c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(0,-38);c.lineTo(0,34);c.stroke();c.beginPath();c.moveTo(-40,-26);c.lineTo(40,-26);c.stroke();
  c.lineWidth=2;[[-40,1],[40,-1]].forEach(([x])=>{c.beginPath();c.moveTo(x,-26);c.lineTo(x-14,4);c.moveTo(x,-26);c.lineTo(x+14,4);c.stroke();c.beginPath();c.ellipse(x,5,17,6,0,0,Math.PI);c.fill()});
  c.beginPath();c.arc(0,-40,6,0,7);c.fill();R(c,-20,34,40,8,GOLD3);
  c.restore();
  /* 4) 기둥 */
  pilaster(c,300,75,455,34);pilaster(c,946,75,455,34);
  pilaster(c,0,75,455,22);pilaster(c,1258,75,455,22);
  /* 5) 등 */
  [150,470,810,1130].forEach((x,i)=>lamp(c,x,50));
  /* 6) 재판관 의자 3개(가운데가 크고 높다) */
  chair(c,500,452,78,128);chair(c,780,452,78,128);chair(c,640,452,96,168);
  /* 7) 바닥 */
  R(c,0,455,1280,265,LG(c,0,455,0,720,[[0,'#3a2112'],[.35,'#5a3219'],[1,'#2a170c']]));
  c.save();c.beginPath();c.rect(0,455,1280,265);c.clip();
  c.strokeStyle='rgba(0,0,0,.34)';c.lineWidth=2;for(let i=-14;i<=14;i++){c.beginPath();c.moveTo(640+i*30,455);c.lineTo(640+i*200,720);c.stroke()}
  c.strokeStyle='rgba(255,210,150,.07)';c.lineWidth=1.4;for(let i=-14;i<=14;i++){c.beginPath();c.moveTo(641+i*30,455);c.lineTo(641+i*200,720);c.stroke()}
  c.strokeStyle='rgba(0,0,0,.25)';let y=455,st=9;while(y<720){c.beginPath();c.moveTo(0,y);c.lineTo(1280,y);c.stroke();y+=st;st*=1.16}
  /* 가운데 붉은 카펫 */
  c.beginPath();c.moveTo(560,455);c.lineTo(720,455);c.lineTo(870,720);c.lineTo(410,720);c.closePath();c.fillStyle=LG(c,0,455,0,720,[[0,'#7a1c1c'],[1,'#a02a26']]);c.fill();
  c.strokeStyle=GOLD;c.lineWidth=4;c.beginPath();c.moveTo(568,455);c.lineTo(436,720);c.moveTo(712,455);c.lineTo(844,720);c.stroke();
  c.strokeStyle='rgba(255,230,160,.35)';c.lineWidth=1.5;c.beginPath();c.moveTo(574,455);c.lineTo(452,720);c.moveTo(706,455);c.lineTo(828,720);c.stroke();
  c.restore();
  /* 8) 창에서 들어오는 빛줄기 */
  c.save();c.globalCompositeOperation='screen';
  [[134,1],[1146,-1]].forEach(([x,d])=>{c.fillStyle=LG(c,x,110,x+d*260,600,[[0,'rgba(255,236,180,.16)'],[1,'rgba(255,236,180,0)']]);
    c.beginPath();c.moveTo(x-52,150);c.lineTo(x+52,150);c.lineTo(x+d*330+120,640);c.lineTo(x+d*330-130,640);c.closePath();c.fill()});
  c.restore();
  /* 9) 위쪽 따뜻한 조명 + 가장자리 어둡게 */
  c.fillStyle=RG(c,640,40,20,700,[[0,'rgba(255,214,140,.30)'],[1,'rgba(255,214,140,0)']]);c.fillRect(0,0,1280,720);
  c.fillStyle=RG(c,640,380,300,820,[[0,'rgba(0,0,0,0)'],[1,'rgba(8,2,2,.62)']]);c.fillRect(0,0,1280,720);
  /* 10) 아주 옅은 필름 입자 */
  for(let i=0;i<1400;i++){c.fillStyle=rnd(i+9)>.5?'rgba(255,240,210,.035)':'rgba(0,0,0,.05)';c.fillRect(rnd(i)*1280,rnd(i+500)*720,1.6,1.6)}
};
/* ===== 앞 레이어: 재판관석 + 검사석·변호사석 ===== */
G.engine.drawHDFront=function(d,B){
  G.engine.drawHDBench(d);
  drawHDDesks(d,B)};
G.engine.drawHDBench=function(d){
  /* 재판관석(높고 길다): 윗면 y=441 에서 허리가 가려진다 */
  const bx=410,bw=460,by=441,bh=112;
  d.fillStyle='rgba(0,0,0,.4)';d.beginPath();d.ellipse(bx+bw/2,by+bh+4,bw*.56,12,0,0,7);d.fill();
  R(d,bx-14,by-2,bw+28,16,LG(d,0,by-2,0,by+14,[[0,'#f1c779'],[.35,'#b97c44'],[1,'#6a3e1c']]));R(d,bx-14,by-2,bw+28,2.5,GOLD3);d.strokeStyle=OUT;d.lineWidth=2;d.strokeRect(bx-14,by-2,bw+28,16);
  R(d,bx,by+14,bw,bh-14,LG(d,0,by+14,0,by+bh,[[0,'#6a3a1c'],[1,'#2a1408']]));d.strokeStyle=OUT;d.lineWidth=3;d.strokeRect(bx,by+14,bw,bh-14);
  for(let i=0;i<4;i++){const px=bx+14+i*((bw-28)/4);d.strokeStyle='rgba(0,0,0,.5)';d.lineWidth=3;rr(d,px,by+28,(bw-28)/4-10,bh-40,4);d.stroke();d.strokeStyle='rgba(255,210,150,.22)';d.lineWidth=1.5;rr(d,px+3,by+31,(bw-28)/4-16,bh-46,3);d.stroke();
    d.strokeStyle=GOLD;d.lineWidth=1.6;d.beginPath();d.arc(px+((bw-28)/4-10)/2,by+bh/2+8,9,0,7);d.stroke()}
  R(d,bx,by+bh-6,bw,6,'#1c0f0a');
  /* 판사 책상 위 소품: 법봉, 서류 */
  d.save();d.translate(bx+36,by-5);R(d,0,0,56,9,'#e8dcc0');R(d,2,-4,50,5,'#fff6dc');d.strokeStyle='rgba(0,0,0,.4)';d.lineWidth=1;d.strokeRect(0,0,56,9);d.restore();
  d.save();d.translate(bx+bw-110,by-5);d.fillStyle='#2a1608';d.fillRect(0,2,40,6);d.fillStyle='#5a3418';d.beginPath();d.ellipse(60,4,12,7,0,0,7);d.fill();d.fillStyle='#e0b04e';d.fillRect(40,3,4,3);d.restore();
};
function drawHDDesks(d,B){
  /* 검사석·변호사석: 앞에 놓인 낮은 책상 */
  const T=B.theme;const dy=B.deskTopY,dh=B.deskH,N=G.data.names;
  for(const k of ['PROSECUTOR','LAWYER']){
    const x=B.seats[k].x-B.deskW/2,w=B.deskW;
    d.fillStyle=LG(d,0,dy-16,0,dy+4,[[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.4)']]);d.fillRect(x,dy-16,w,20);
    R(d,x-10,dy,w+20,22,LG(d,0,dy,0,dy+22,[[0,'#f1c779'],[.3,'#c98a48'],[1,'#7a4a26']]));R(d,x-10,dy,w+20,2.5,GOLD3);d.strokeStyle=OUT;d.lineWidth=2.5;d.strokeRect(x-10,dy,w+20,22);
    R(d,x,dy+22,w,dh-22,LG(d,0,dy+22,0,dy+dh,[[0,'#6a3a1c'],[1,'#2a1408']]));d.strokeStyle=OUT;d.lineWidth=3;d.strokeRect(x,dy+22,w,dh-22);
    const n=3,pw=(w-40)/n;for(let i=0;i<n;i++){const px=x+14+i*(pw+6);d.strokeStyle='rgba(0,0,0,.5)';d.lineWidth=3;rr(d,px,dy+40,pw-2,dh-70,5);d.stroke();d.strokeStyle='rgba(255,210,150,.2)';d.lineWidth=1.5;rr(d,px+3,dy+43,pw-8,dh-76,4);d.stroke()}
    /* 명패 */
    const pl=N[k].title+' '+N[k].name,pwid=w*.5,pht=22,px=x+w/2-pwid/2,py=dy+26;
    d.fillStyle='rgba(0,0,0,.5)';d.fillRect(px+3,py+4,pwid,pht);d.fillStyle=LG(d,0,py,0,py+pht,[[0,'#3a3030'],[1,'#16110f']]);d.fillRect(px,py,pwid,pht);d.strokeStyle=GOLD;d.lineWidth=2;d.strokeRect(px+3,py+3,pwid-6,pht-6);
    d.fillStyle='#f6ead0';d.font='700 13px "Malgun Gothic","Apple SD Gothic Neo",sans-serif';d.textAlign='center';d.textBaseline='middle';d.fillText(pl,px+pwid/2,py+pht/2+1);
  }
  /* 검사석 서류·변호사석 서류: 클립 꽂힌 서류 뭉치·바인더·펜 */
  const SH=(x0,y0,w,col,tab)=>{R(d,x0,y0,w,8,'#2a1a10');R(d,x0+1,y0+1,w-2,6,col);R(d,x0+1,y0+1,w-2,1.5,'#fff');R(d,x0+1,y0+5,w-2,2,'#c9bd9a');if(tab)R(d,x0+6,y0-2,12,3,tab)};
  d.save();d.translate(B.seats.PROSECUTOR.x+90,dy-9);SH(0,6,64,'#efe6cc','#b8453a');SH(4,0,56,'#fffaf0');R(d,10,3,30,1.5,'#8d96b8');R(d,10,6,20,1.5,'#b9bfd6');R(d,46,-3,8,3,'#c9ccd8');R(d,46,-4,2,4,'#8e93a6');R(d,70,6,22,2.5,'#2a1a10');R(d,71,6.5,20,1.5,'#b8453a');R(d,90,6,4,2.5,'#e8c25a');d.restore();
  d.save();d.translate(B.seats.LAWYER.x-156,dy-9);SH(0,6,66,'#efe6cc');SH(5,0,54,'#fffaf0');R(d,11,3,28,1.5,'#8d96b8');R(d,11,6,18,1.5,'#b9bfd6');R(d,72,-3,34,14,'#1e2a66');R(d,73,-2,32,12,'#2a3a8a');R(d,73,-2,32,2,'#4a5ab0');R(d,73,7,32,3,'#161f50');R(d,76,-2,4,12,'#d9a95a');R(d,86,1,14,6,'#efe6cc');R(d,88,3,10,1,'#8d96b8');d.restore()};

/* ===== 법원 건물 바깥(스토리 컷신용) — 법정 안과 같은 방식으로 직접 그린 고해상도 그림 ===== */
G.engine.drawCourtExt=function(c){
  const W=1000,H=625,HZ=350,VX=500;
  const sd=(i)=>rnd(i*3.1+7);
  /* 하늘 */
  R(c,0,0,W,HZ+4,LG(c,0,0,0,HZ,[[0,'#141852'],[.3,'#3d3488'],[.55,'#a1508a'],[.8,'#ff8f7a'],[1,'#ffdca4']]));
  for(let i=0;i<110;i++){const y=sd(i+40)*190;c.fillStyle='rgba(255,255,255,'+(.15+.5*(1-y/190)*sd(i))+')';c.fillRect(sd(i)*W,y,1.4,1.4)}
  c.fillStyle=RG(c,300,HZ-6,10,330,[[0,'rgba(255,214,150,.75)'],[.4,'rgba(255,170,120,.3)'],[1,'rgba(255,140,110,0)']]);c.fillRect(0,0,W,HZ+4);
  /* 구름 */
  const cloud=(x,y,w,h,a)=>{for(let i=0;i<9;i++){const px=x+(sd(i+x)-.5)*w,py=y+(sd(i+y)-.5)*h*.6,rw=w*(.18+sd(i+9)*.16),rh=h*(.35+sd(i+3)*.3);
      c.fillStyle='rgba(255,196,190,'+a+')';c.beginPath();c.ellipse(px,py+rh*.25,rw,rh*.8,0,0,7);c.fill();
      c.fillStyle='rgba(120,90,170,'+(a*.9)+')';c.beginPath();c.ellipse(px,py-rh*.15,rw,rh*.7,0,0,7);c.fill()}};
  cloud(180,110,300,60,.5);cloud(760,80,260,50,.45);cloud(520,190,380,50,.35);cloud(860,230,220,40,.4);cloud(90,250,200,34,.4);
  /* 철새 */
  c.strokeStyle='rgba(40,20,60,.8)';c.lineWidth=1.6;[[620,120],[648,134],[600,142],[690,112]].forEach(([x,y])=>{c.beginPath();c.moveTo(x-8,y+2);c.quadraticCurveTo(x-3,y-5,x,y);c.quadraticCurveTo(x+3,y-5,x+8,y+2);c.stroke()});
  /* 먼 도시 윤곽 두 겹 */
  [['rgba(120,84,150,.75)',70,.5],['rgba(54,38,96,.95)',46,.8]].forEach(([col,mh,lit],li)=>{let x=-10;while(x<W){const w=24+sd(x+li*50)*40,h=18+sd(x*1.7+li)*mh;c.fillStyle=col;c.fillRect(x,HZ-h,w,h+2);
      if(li===1)for(let k=0;k<h/9;k++)if(sd(x+k*13)>.55){c.fillStyle='rgba(255,214,130,.8)';c.fillRect(x+4+sd(k+x)*(w-9),HZ-h+4+k*8,2.2,2.6)}x+=w+2}});
  /* 땅(광장) */
  R(c,0,HZ,W,H-HZ,LG(c,0,HZ,0,H,[[0,'#9a8fa8'],[.25,'#6e6384'],[1,'#2a2440']]));
  /* 건물 뒤쪽 잔디 띠 */
  R(c,0,HZ-6,W,10,'#2c5a3a');
  /* ---------- 법원 건물 ---------- */
  const glass=(x,y,w,h,lit)=>{
    R(c,x,y,w,h,LG(c,x,0,x+w,0,[[0,'#dfe2ea'],[.6,'#c6cad6'],[1,'#8c91a6']]));
    c.save();c.beginPath();c.rect(x+5,y+8,w-10,h-8);c.clip();
    R(c,x,y,w,h,LG(c,0,y,0,y+h,[[0,'#38507e'],[.7,'#5878ae'],[1,'#e8b78a']]));
    for(let i=0;i<w;i+=9){c.fillStyle='rgba(20,30,60,.55)';c.fillRect(x+i+5,y+8,2,h)}
    for(let j=0;j<h;j+=14){c.fillStyle='rgba(230,235,250,.5)';c.fillRect(x,y+8+j,w,2)}
    for(let i=0;i<w/9;i++)for(let j=0;j<h/14;j++)if(sd(i*31+j*7+x)<lit){c.fillStyle='rgba(255,224,140,.9)';c.fillRect(x+6+i*9,y+11+j*14,6,9)}
    c.restore();
    c.strokeStyle='#2b3350';c.lineWidth=2;c.strokeRect(x,y,w,h);
    R(c,x-4,y-6,w+8,8,LG(c,0,y-6,0,y+2,[[0,'#f2f3f7'],[1,'#b6bac8']]));c.strokeRect(x-4,y-6,w+8,8);
    c.fillStyle='rgba(10,10,40,.28)';c.fillRect(x+w*.62,y,w*.38,h)};
  /* 바닥층 기단 */
  R(c,140,292,720,62,LG(c,0,292,0,354,[[0,'#e4e4ea'],[1,'#a3a3b4']]));c.strokeStyle='#2b3350';c.lineWidth=2;c.strokeRect(140,292,720,62);
  R(c,136,288,728,8,LG(c,0,288,0,296,[[0,'#fbfbfd'],[1,'#c4c4d0']]));
  /* 좌우 원통형 부속동 */
  [[196,0],[754,1]].forEach(([x,k])=>{R(c,x,176,68,130,LG(c,x,0,x+68,0,[[0,'#eaeaf0'],[.5,'#c8c9d6'],[1,'#7e8296']]));c.strokeStyle='#2b3350';c.strokeRect(x,176,68,130);
    c.fillStyle='#d2d3de';c.beginPath();c.ellipse(x+34,176,34,9,0,0,7);c.fill();c.stroke();
    for(let i=0;i<4;i++)for(let j=0;j<7;j++){c.fillStyle=sd(i*9+j+k*5)<.4?'rgba(255,222,140,.95)':'rgba(70,96,150,.9)';c.fillRect(x+8+i*14,184+j*17,9,11)}});
  /* 가운데 낮은 몸체 */
  R(c,372,176,256,124,LG(c,372,0,628,0,[[0,'#e8e8ee'],[.65,'#d0d1dc'],[1,'#9496aa']]));c.strokeStyle='#2b3350';c.strokeRect(372,176,256,124);
  for(let i=0;i<12;i++){c.fillStyle='rgba(70,96,150,.85)';c.fillRect(380+i*20.5,184,12,22)}
  /* 쌍둥이 탑 */
  glass(274,44,104,262,.28);glass(622,44,104,262,.3);
  [[274,0],[622,1]].forEach(([x,k])=>{R(c,x+34,22,36,22,'#c6c9d6');c.strokeStyle='#2b3350';c.strokeRect(x+34,22,36,22);c.beginPath();c.moveTo(x+52,22);c.lineTo(x+52,-4);c.stroke();c.fillStyle='#ff4a3a';c.beginPath();c.arc(x+52,-2,2.5,0,7);c.fill();
    c.fillStyle=RG(c,x+52,-2,1,14,[[0,'rgba(255,90,70,.9)'],[1,'rgba(255,90,70,0)']]);c.fillRect(x+36,-16,32,28)});
  /* 문장(둥근 상징) */
  c.save();c.translate(500,232);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.arc(3,5,40,0,7);c.fill();
  c.fillStyle=LG(c,0,-40,0,40,[[0,'#fff0b0'],[.5,'#e0b04e'],[1,'#a87a22']]);c.beginPath();c.arc(0,0,39,0,7);c.fill();c.lineWidth=2;c.strokeStyle=OUT;c.stroke();
  c.fillStyle=RG(c,-8,-10,3,36,[[0,'#4f9be8'],[1,'#173f88']]);c.beginPath();c.arc(0,0,32,0,7);c.fill();
  c.strokeStyle='#fff6d0';c.fillStyle='#fff6d0';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,-20);c.lineTo(0,17);c.moveTo(-20,-13);c.lineTo(20,-13);c.stroke();c.lineWidth=1.4;[-20,20].forEach(x=>{c.beginPath();c.moveTo(x,-13);c.lineTo(x-7,2);c.moveTo(x,-13);c.lineTo(x+7,2);c.stroke();c.beginPath();c.ellipse(x,3,8,3,0,0,Math.PI);c.fill()});c.fillRect(-10,17,20,4);c.restore();
  /* 현관(기둥 + 처마) */
  R(c,384,262,232,10,LG(c,0,262,0,272,[[0,'#fff'],[1,'#b6b8c8']]));c.strokeStyle='#2b3350';c.strokeRect(384,262,232,10);
  R(c,378,254,244,10,LG(c,0,254,0,264,[[0,'#f2d58a'],[1,'#a87a22']]));c.strokeRect(378,254,244,10);
  R(c,404,272,192,82,'#2a2440');
  R(c,468,296,64,58,LG(c,0,296,0,354,[[0,'#ffeaa8'],[1,'#e09a40']]));c.strokeStyle='#4a2c10';c.lineWidth=2.5;c.strokeRect(468,296,64,58);c.beginPath();c.moveTo(500,296);c.lineTo(500,354);c.stroke();
  c.fillStyle=RG(c,500,330,4,120,[[0,'rgba(255,224,150,.65)'],[1,'rgba(255,224,150,0)']]);c.fillRect(380,250,240,140);
  for(let i=0;i<9;i++){const x=404+i*22.5;R(c,x,272,13,82,LG(c,x,0,x+13,0,[[0,'#fbfbfd'],[.55,'#d8dae6'],[1,'#8a8ea4']]));c.strokeStyle='#2b3350';c.lineWidth=1.4;c.strokeRect(x,272,13,82)}
  /* 양옆 깃대 */
  [[352,0],[648,1]].forEach(([x,k])=>{c.strokeStyle='#c9ccd8';c.lineWidth=2.5;c.beginPath();c.moveTo(x,352);c.lineTo(x,214);c.stroke();R(c,x+(k?0:-34),216,34,20,k?'#2a4a9a':'#c9342f');c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x+(k?0:-34),216,34,5)});
  /* 건물 앞 울타리 화단 */
  [[142,372],[630,860]].forEach(([a,b])=>{for(let x=a;x<b;x+=22){const h=8+sd(x)*5;c.fillStyle=LG(c,0,346-h,0,356,[[0,'#3f8a4c'],[1,'#1c4a2a']]);c.beginPath();c.ellipse(x+11,352,13,h,0,0,7);c.fill()}});
  /* 건물 하단에 올라오는 조명 */
  c.fillStyle=RG(c,500,356,10,430,[[0,'rgba(255,214,140,.28)'],[1,'rgba(255,214,140,0)']]);c.fillRect(0,100,W,300);
  /* ---------- 광장 바닥 ---------- */
  c.save();c.beginPath();c.rect(0,HZ+3,W,H);c.clip();
  c.strokeStyle='rgba(20,10,40,.22)';c.lineWidth=1.6;for(let i=-10;i<=10;i++){c.beginPath();c.moveTo(VX+i*8,HZ);c.lineTo(VX+i*150,H);c.stroke()}
  c.strokeStyle='rgba(255,230,200,.06)';for(let i=-10;i<=10;i++){c.beginPath();c.moveTo(VX+i*8+1,HZ);c.lineTo(VX+i*150+1,H);c.stroke()}
  for(let i=1;i<16;i++){const y=HZ+Math.pow(i/16,1.7)*(H-HZ);c.strokeStyle='rgba(20,10,40,.2)';c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  c.restore();
  /* 좌우 잔디밭 */
  const lawn=(sx)=>{c.save();c.beginPath();c.moveTo(sx<0?0:W,HZ+2);c.lineTo(sx<0?330:670,HZ+2);c.lineTo(sx<0?-300:1300,H);c.lineTo(sx<0?0:W,H);c.closePath();c.clip();
    R(c,0,HZ,W,H-HZ,LG(c,0,HZ,0,H,[[0,'#3b7a48'],[1,'#17361f']]));
    for(let i=0;i<260;i++){const y=HZ+sd(i+3)*(H-HZ),x=sd(i)*W,h=3+(y-HZ)*.02;c.strokeStyle='rgba('+(60+sd(i)*50|0)+','+(130+sd(i+1)*60|0)+',70,.45)';c.lineWidth=1;c.beginPath();c.moveTo(x,y);c.lineTo(x+1.5,y-h);c.stroke()}
    c.restore()};
  lawn(-1);lawn(1);
  /* ---------- 계단(원근) ---------- */
  const N=15,T=y=>(y-HZ)/(H-HZ),xl=t=>405-470*t,xr=t=>595+470*t,tb=i=>Math.pow(i/N,1.55);
  /* 측벽 */
  [[-1],[1]].forEach(([d])=>{c.fillStyle=LG(c,0,HZ,0,H,[[0,'#8c8a9c'],[1,'#4a4660']]);c.beginPath();const t0=0,t1=1;
    const o=d<0?-26:26;c.moveTo(xl(0)+(d<0?0:190)+0,HZ+2);c.lineTo((d<0?xl(0):xr(0)),HZ+2);c.lineTo(d<0?xl(1):xr(1),H);c.lineTo((d<0?xl(1):xr(1))+o*3,H);c.lineTo((d<0?xl(0):xr(0))+o*.4,HZ+2);c.closePath();c.fill()});
  for(let i=0;i<N;i++){const t0=HZ+tb(i)*(H-HZ),t1=HZ+tb(i+1)*(H-HZ),tm=t0+(t1-t0)*.42,a=T(t0),b=T(tm),e=T(t1);
    c.fillStyle=i%2?'#b2aa98':'#bdb5a2';c.beginPath();c.moveTo(xl(a),t0);c.lineTo(xr(a),t0);c.lineTo(xr(b),tm);c.lineTo(xl(b),tm);c.closePath();c.fill();
    c.fillStyle=i%2?'#f0e8d6':'#e8dfca';c.beginPath();c.moveTo(xl(b),tm);c.lineTo(xr(b),tm);c.lineTo(xr(e),t1);c.lineTo(xl(e),t1);c.closePath();c.fill();
    c.strokeStyle='rgba(255,252,240,.95)';c.lineWidth=1.4;c.beginPath();c.moveTo(xl(a),t0);c.lineTo(xr(a),t0);c.stroke();
    c.strokeStyle='rgba(90,80,60,.45)';c.beginPath();c.moveTo(xl(b),tm);c.lineTo(xr(b),tm);c.stroke()}
  c.fillStyle=RG(c,500,HZ+4,10,320,[[0,'rgba(255,224,160,.35)'],[1,'rgba(255,224,160,0)']]);c.fillRect(150,HZ,700,H);
  /* 난간(청동) */
  c.strokeStyle='#caa14a';c.lineWidth=3;[[xl,-1],[xr,1]].forEach(([f,d])=>{c.beginPath();c.moveTo(f(0)+d*(-6),HZ-1);c.lineTo(f(1)+d*(-6)*8,H-130);c.stroke();for(let i=0;i<=N;i+=3){const y=HZ+tb(i)*(H-HZ),t=T(y);c.fillStyle='#f0cf7a';c.beginPath();c.arc(f(t)+d*(-6)*(1+t*7),y-6-t*30,2+t*3,0,7);c.fill();c.strokeStyle='#8a6a22';c.lineWidth=1.5;c.beginPath();c.moveTo(f(t)+d*(-6)*(1+t*7),y-4-t*30);c.lineTo(f(t)+d*(-6)*(1+t*7),y);c.stroke()}});
  /* 가로등 */
  const lampPost=(x,y,sc)=>{c.save();c.translate(x,y);c.scale(sc,sc);c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(4,2,16,4,0,0,7);c.fill();R(c,-3,-150,6,152,LG(c,-3,0,3,0,[[0,'#6a6070'],[1,'#2a2438']]));R(c,-7,-6,14,8,'#2a2438');
    c.fillStyle=RG(c,0,-158,2,70,[[0,'rgba(255,236,170,.95)'],[.25,'rgba(255,214,120,.45)'],[1,'rgba(255,190,90,0)']]);c.fillRect(-72,-228,144,140);
    c.fillStyle='#fff4c0';rr(c,-9,-168,18,16,5);c.fill();c.lineWidth=2;c.strokeStyle='#2a2438';c.stroke();R(c,-12,-172,24,5,'#2a2438');c.restore()};
  lampPost(70,520,1);lampPost(930,520,1);lampPost(300,412,.6);lampPost(700,412,.6);
  /* 나무 */
  const tree=(x,y,sc)=>{c.save();c.translate(x,y);c.scale(sc,sc);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(8,2,52,9,0,0,7);c.fill();
    R(c,-9,-130,18,132,LG(c,-9,0,9,0,[[0,'#4a3020'],[.6,'#2a1a12'],[1,'#1a100c']]));c.strokeStyle='#14090a';c.lineWidth=2;c.strokeRect(-9,-130,18,132);
    const blob=(cx,cy,r,col1,col2)=>{c.fillStyle=RG(c,cx-r*.3,cy-r*.35,r*.1,r,[[0,col1],[1,col2]]);c.beginPath();c.arc(cx,cy,r,0,7);c.fill()};
    [[-34,-150,42],[34,-150,44],[0,-190,52],[-52,-122,36],[52,-120,38],[0,-130,44]].forEach(([a,b,r],i)=>blob(a,b,r,i%2?'#5aa860':'#4a9a56','#1c4a2a'));
    c.fillStyle='rgba(255,170,110,.22)';c.beginPath();c.arc(-30,-196,26,0,7);c.fill();c.restore()};
  tree(150,470,1.15);tree(870,470,1.15);tree(40,560,1.5);tree(960,560,1.5);
  /* 전체 분위기 */
  c.fillStyle=RG(c,500,300,200,720,[[0,'rgba(0,0,0,0)'],[1,'rgba(10,4,30,.55)']]);c.fillRect(0,0,W,H);
  c.fillStyle=LG(c,0,H-70,0,H,[[0,'rgba(10,4,30,0)'],[1,'rgba(10,4,30,.55)']]);c.fillRect(0,H-70,W,70);
  for(let i=0;i<900;i++){c.fillStyle=sd(i+9)>.5?'rgba(255,240,210,.03)':'rgba(0,0,0,.05)';c.fillRect(sd(i)*W,sd(i+500)*H,1.4,1.4)}
};
let extURL=null;
G.engine.courtExtURL=function(){if(extURL)return extURL;const cv=document.createElement('canvas');cv.width=2000;cv.height=1250;const c=cv.getContext('2d');c.scale(2,2);G.engine.drawCourtExt(c);extURL=cv.toDataURL('image/jpeg',.9);return extURL};
})();
