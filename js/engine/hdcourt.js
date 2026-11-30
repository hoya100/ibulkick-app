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
  const T=B.theme;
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
  /* 검사석·변호사석: 앞에 놓인 낮은 책상 */
  const dy=B.deskTopY,dh=B.deskH,N=G.data.names;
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
  /* 검사석 서류·변호사석 서류 */
  d.save();d.translate(B.seats.PROSECUTOR.x+90,dy-3);R(d,0,0,60,8,'#efe6cc');R(d,6,-4,50,5,'#fff');d.restore();
  d.save();d.translate(B.seats.LAWYER.x-150,dy-3);R(d,0,0,64,8,'#efe6cc');R(d,6,-4,52,5,'#fff');d.fillStyle='#2a3a8a';d.fillRect(70,-5,34,13);d.restore();
};
})();
