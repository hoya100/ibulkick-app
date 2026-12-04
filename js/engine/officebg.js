/* 로비 배경(통창 로펌) 낮/밤: 저해상도 픽셀 도화지에 칠하고 2배로 키운다. officeBg.draw(캔버스,"day"|"night",{w,h,fy}) */
G.engine.officeBg=(function(){
let W=215,H=450;const BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]];
let c,x;
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rgb=a=>'rgb('+a.map(v=>Math.round(v)).join(',')+')';
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
function px(X,Y,w,h,col,a){x.globalAlpha=a==null?1:a;x.fillStyle=col;x.fillRect(Math.round(X),Math.round(Y),Math.round(w),Math.round(h));x.globalAlpha=1}
/* 세로 그라데이션(디더링): stops=[[0,'#..'],[1,'#..']] */
function vg(X,Y,w,h,stops,bands){bands=bands||14;const cols=stops.map(s=>[s[0],hex(s[1])]);
  const at=t=>{for(let i=0;i<cols.length-1;i++){if(t<=cols[i+1][0]){const q=(t-cols[i][0])/(cols[i+1][0]-cols[i][0]);return mix(cols[i][1],cols[i+1][1],Math.max(0,Math.min(1,q)))}}return cols[cols.length-1][1]};
  for(let j=0;j<h;j++){const t=j/(h-1),f=t*bands,n=Math.floor(f),fr=f-n;const c0=at(n/bands),c1=at(Math.min(1,(n+1)/bands));
    for(let i=0;i<w;i++){const th=(BAY[(j)&3][(i)&3]+.5)/16;x.fillStyle=rgb(fr>th?c1:c0);x.fillRect(X+i,Y+j,1,1)}}}
function circ(cx,cy,r,col,a){x.globalAlpha=a==null?1:a;x.fillStyle=col;for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j)+.5);x.fillRect(Math.round(cx-w),Math.round(cy+j),w*2+1,1)}x.globalAlpha=1}
function glow(cx,cy,r,col,a){for(let k=r;k>0;k-=2)circ(cx,cy,k,col,a*(1-k/r)*.5+.02)}
/* 스카이라인: 한 겹 */
function skyline(X0,X1,base,minH,maxH,body,win,winB,dens){let X=X0;while(X<X1){const w=8+Math.floor(rnd()*14),h=minH+Math.floor(rnd()*(maxH-minH));
    px(X,base-h,w,h,body);px(X,base-h,w,1,win,.25);
    for(let wy=base-h+3;wy<base-3;wy+=4)for(let wx=X+2;wx<X+w-2;wx+=3){if(rnd()<dens)px(wx,wy,2,2,rnd()<.2?winB:win)}
    if(rnd()<.25){px(X+w/2,base-h-5,1,5,body)}
    X+=w+(rnd()<.3?2:0)}}
function star(n,y0,y1){for(let i=0;i<n;i++){const a=.4+rnd()*.6;px(rnd()*W,y0+rnd()*(y1-y0),1,1,'#fff',a)}}
function plank(Y,Y2,c1,c2,c3){vg(0,Y,W,Y2-Y,[[0,c1],[1,c2]],10);for(let yy=Y+3;yy<Y2;yy+=Math.max(3,Math.round((yy-Y)/9)+3)){px(0,yy,W,1,c3,.45)}
  for(let yy=Y;yy<Y2;yy+=7){const o=(yy*13)%40;for(let xx=-o;xx<W;xx+=46)px(xx,yy,1,7,c3,.35)}}
function checker(Y,Y2,c1,c2){for(let yy=Y;yy<Y2;yy++){const t=(yy-Y)/(Y2-Y),s=6+Math.round(t*12);for(let xx=0;xx<W;xx+=1){const a=Math.floor(xx/s),b=Math.floor((yy-Y)/(s*.55));px(xx,yy,1,1,((a+b)&1)?c1:c2)}}}
function plant(X,Y,s){px(X+3*s,Y-6*s,8*s,6*s,'#7a4a2c');px(X+3*s,Y-6*s,8*s,1,'#a8703f');
  const L=['#2f8a4a','#3fae5e','#1f6a38'];for(let i=0;i<9;i++){const a=-1.2+i*.3,len=(10+((i*7)%6))*s;for(let k=0;k<len;k++){const t=k/len;px(X+7*s+Math.sin(a)*k*1.1,Y-6*s-Math.cos(a)*k*1.1+t*t*5,2*s,2*s,L[i%3])}}}
function frame(X,Y,w,h,col,inner){px(X,Y,w,h,col);px(X+2,Y+2,w-4,h-4,inner||'#10131f')}
function init(cv,w,h){W=w||215;H=h||450;c=cv;c.width=W;c.height=H;x=c.getContext('2d');x.imageSmoothingEnabled=false;seed=7}
/* ───── 1안: 통창 로펌 (night / day) ───── */
function cloud(X,Y,s,col,a){for(const [dx,dy,w,h] of [[0,6,22,5],[4,2,12,6],[12,0,12,8],[20,4,14,6]])px(X+dx*s,Y+dy*s,w*s,h*s,col,a)}
function v1(cv,mode,o){mode=mode||'night';const N=mode==='night';o=o||{};const w0=o.w||215,h0=o.h||450,FY=o.fy||316;init(cv,w0,h0);
  const WB=FY-12,WT=22,WH=WB-WT,sc=Math.max(.45,Math.min(1,WH/282)),NP=Math.max(4,Math.round((W-16)/50)),PX=i=>Math.round(8+i*(W-19)/NP);
  px(0,0,W,H,N?'#0d1130':'#2e3a66');
  px(0,0,W,16,N?'#0a0d26':'#222c58');for(let i=0;i<Math.round(W/42);i++){px(18+i*42,6,16,3,N?'#ffe9a8':'#f4f0e0');px(18+i*42,9,16,1,'#ffe9a8',N?.25:.1)}
  vg(8,WT,W-16,WH,N?[[0,'#050824'],[.55,'#1d2563'],[.82,'#5a3f86'],[1,'#e08a8a']]:[[0,'#3f9ef0'],[.55,'#8fd0ff'],[1,'#e4f5ff']],16);
  const mx=Math.round(W*.78),my=Math.round(WT+WH*(o.my||.3));
  if(N){star(Math.round(W*WH/860),WT+2,WT+WH*.6);glow(mx,my,26,'#fff3c4',.9);circ(mx,my,9,'#fff7d6')}
  else{const sy=Math.round(WT+WH*.38);glow(mx,sy,40,'#fffbe0',1);circ(mx,sy,12,'#fffdf0');for(let i=0;i<Math.round(W/55);i++){seed=i*9+3;cloud(Math.round(rnd()*(W-50)),Math.round(WT+10+rnd()*WH*.5),1,'#fff',.7+rnd()*.2)}}
  const L=N?[['#2b2f74','#7f86d8','#ffe28a',.16],['#1a1f55','#c9a45a','#ffd98a',.28],['#0d1030','#ffd98a','#8fd0ff',.34]]
           :[['#a9c3e4','#e4f2ff','#ffffff',.2],['#86a6d2','#d2e8ff','#ffffff',.26],['#5f7fb0','#bcdcff','#f2faff',.3]];
  const S=v=>Math.round(v*sc);
  seed=11;skyline(8,W-8,WB-4,S(34),S(92),L[0][0],L[0][1],L[0][2],L[0][3]);
  seed=23;skyline(8,W-8,WB+2,S(24),S(78),L[1][0],L[1][1],L[1][2],L[1][3]);
  seed=31;skyline(8,W-8,WB+8,S(14),S(52),L[2][0],L[2][1],L[2][2],L[2][3]);
  if(N){for(const f of [.33,.7]){const ax=Math.round(W*f);px(ax,WB-S(186),1,S(26),'#0d1030');px(ax,WB-S(188),2,2,'#ff4a4a')}}
  for(const f of [.14,.45,.75]){const sx=Math.round(W*f);for(let j=WT;j<WB;j++){px(sx+(j-WT)*.35,j,Math.round(6+W*.03),1,'#fff',N?.045:.12)}}
  const M=N?'#0a0c20':'#232a50';px(8,WT,W-16,3,M);px(8,WB,W-16,3,M);for(let i=0;i<=NP;i++)px(PX(i),WT,3,WH+3,M);px(0,16,W,6,N?'#161a40':'#2a3262');px(0,WB,W,FY-WB,N?'#161a40':'#2a3262');px(0,WB,W,1,'#d9b25a');px(0,FY-1,W,1,'#d9b25a',.6);
  px(8,WT,W-16,1,'#8a96d0',N?.4:.7);for(let i=0;i<=NP;i++)px(PX(i),WT,1,WH+3,'#8a96d0',N?.4:.7);
  if(N)plank(FY,H,'#2a1b1d','#120b0e','#000');else plank(FY,H,'#a8754a','#5a3a26','#2a170f');
  if(N){for(let j=FY;j<FY+56;j++){const q=(j-FY)*.5;px(W*.19-q,j,W*.7+q*2,1,'#ffe9a8',.035-(j-FY)*.0004)}}
  else{const nb=Math.max(4,Math.round(W/54));for(let i=0;i<nb;i++){const x0=W*(.05+.9*i/nb);for(let j=FY+2;j<H;j++){const t=(j-FY)/(H-FY);px(x0-t*30,j,34+t*40,1,'#fff4c8',.16*(1-t*.8))}}}
  plant(10,FY-4,3);
  const LX=W-22,LT=FY-90;px(LX,LT,2,88,'#2a2a3a');px(LX-7,FY-2,16,3,'#2a2a3a');
  if(N){px(LX-8,LT-12,18,14,'#ffe9a8');px(LX-8,LT-12,18,2,'#fff6d0');glow(LX+1,LT-4,30,'#ffd98a',.8)}else{px(LX-8,LT-12,18,14,'#d8d2bc');px(LX-8,LT-12,18,2,'#f0ecda')}
  px(0,FY,W,2,'#000',.45)}
return {draw:v1}})();
