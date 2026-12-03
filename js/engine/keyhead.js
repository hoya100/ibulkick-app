/* 절차적 입체 머리 렌더러 (키프레임 방식): 얼굴·머리카락을 '표면 위의 그림'으로 정의하고, 각도마다 그 표면을 도트로 다시 찍는다.
   - 얼굴: 행(높이)마다 단면 타원 + 코·입술·턱 돌기(국소 범프). 눈·눈썹·입·홍조는 표면 좌표(u,y)에서 정의한 모양이라 돌려도 사람처럼 찌그러진다.
   - 머리카락: 두개골 타원체 껍질(뒤통수 결·가르마) + 앞머리/옆머리 가닥(리본)을 껍질 위에 얹는다. 앞머리도 머리와 함께 돈다.
   - 윤곽선은 완성된 그림에서 부위(ID)가 바뀌는 곳에 도트로 긋는다. */
const HDK={ax:34,az:34,ay:52,cy:58,y0:26,
 Wp:[16,21,26,28,29,30,30,31,31,32,32,33,34,33,33,33,33,33,33,33,32,32,32,32,32,32,31,31,31,31,32,33,33,34,34,34,34,34,34,33,33,32,31,29,28,28,28,27,27,26,26,25,24,23,23,22,21,20,19,18,17,15,14,12,11,9,7,5.5,4,2.4,1]};
HDK.locks=[
 {c:[[-9,22],[4,22],[16,28],[27,40],[32,56],[32,80]],w:[3,10,13,13,10,1]},
 {c:[[-9,24],[6,27],[18,36],[24,50],[26,66]],w:[2,7,8,6,1]},
 {c:[[-9,22],[-18,23],[-27,31],[-32,45],[-33,62],[-31,86]],w:[3,10,14,14,11,1]},
 {c:[[-9,24],[-17,28],[-24,38],[-27,54]],w:[2,6,7,1]},
 {c:[[-27,54],[-31,70],[-31,86],[-28,100]],w:[6,8,7,1]},
 {c:[[27,54],[31,70],[31,86],[28,100]],w:[6,8,7,1]},
 {c:[[-33,62],[-36,84],[-38,104],[-36,122]],w:[8,10,8,1]},
 {c:[[33,62],[36,84],[38,104],[36,122]],w:[8,10,8,1]}];
const hdkSm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const hdkG=(d,s)=>Math.exp(-(d/s)*(d/s));
function hdkDepthBase(y){const K=[[24,.74],[30,.9],[38,.99],[50,1],[64,1],[76,.97],[84,.92],[90,.84],[94,.7]];if(y<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(y<=K[i][0]){const a=K[i-1],b=K[i],t=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t}return K[K.length-1][1]}
/* 코·입술·턱·이마 돌기: 코는 튀어나오고(7.6) 입술·턱은 훨씬 덜 나온다 */
function hdkBump(u,y){let h=0;
 const nu=2.2+1.5*hdkSm(56,66,y),a=hdkSm(49,66,y),nf=y<66.5?a*(.45+.55*a):1-hdkSm(66.5,71.5,y);
 h+=6.2*nf*hdkG(u,nu);
 h+=2.8*hdkG(u-3.4,1.7)*hdkG(y-68.4,2)+2.8*hdkG(u+3.4,1.7)*hdkG(y-68.4,2);
 h+=2.6*hdkG(u,8)*hdkG(y-77.2,3.2);
 h+=2.5*hdkG(u,9)*hdkG(y-88.5,3.6);
 h+=1.4*hdkG(u,19)*hdkG(y-36,9)+1.3*hdkG(u,17)*hdkG(y-50,2.6);
 return h}
HDK.Ws=HDK.Wp.map((_,i,a)=>{let s=0,n=0;for(let k=-4;k<=4;k++){const j=i+k;if(j>=0&&j<a.length){const w=5-Math.abs(k);s+=a[j]*w;n+=w}}return s/n});
function hdkW(y){const f=y-HDK.y0,n=HDK.Ws.length-1;let w;if(f<=0)w=HDK.Ws[0];else if(f>=n)w=HDK.Ws[n];else{const i=Math.floor(f),t=f-i;w=HDK.Ws[i]*(1-t)+HDK.Ws[i+1]*t}return (w+.5)*(.94-.17*hdkSm(60,90,y))}
function hdkFaceZ(t,y){const u=hdkW(y)*Math.sin(t),c=Math.cos(t);return 31*hdkDepthBase(y)*c+(c>0?hdkBump(u,y)*Math.pow(c,.35):0)}
const hdkCross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
/* 입 모양(표면 u 기준 y 오프셋) */
function hdkMouthY(u){const P=[[-7,75],[-3,77.2],[3,77.2],[8,73.6]];if(u<P[0][0]||u>P[3][0])return null;for(let i=1;i<4;i++)if(u<=P[i][0]){const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])}return P[3][1]}
function hdkRender(R,yaw,pit,st){
 const W=HDW,H=HDH,Z=new Float32Array(W*H).fill(-1e9),ID=new Uint8Array(W*H),COL=new Uint8ClampedArray(W*H*4);
 const th=yaw*Math.PI/180,cT=Math.cos(th),sT=Math.sin(th),pp=pit*(pit>0?30:34)*Math.PI/180,cP=Math.cos(pp),sP=Math.sin(pp),cy=HDK.cy,S=R.skin,C=R.hair,OL=R.ol,ax=HDK.ax,az=HDK.az,ay=HDK.ay;
 const rot=(x,y,z)=>{const x1=x*cT+z*sT,z1=-x*sT+z*cT,yy=y-cy;return [HDX+x1,cy+yy*cP+z1*sP,-yy*sP+z1*cP]};
 const rotN=n=>{const x1=n[0]*cT+n[2]*sT,z1=-n[0]*sT+n[2]*cT;return [x1,n[1]*cP+z1*sP,-n[1]*sP+z1*cP]};
 const LX=-.42,LY=-.5,LZ=.76,LL=Math.hypot(LX,LY,LZ);
 const lum=n=>{const l=Math.hypot(n[0],n[1],n[2])||1;return (n[0]*LX+n[1]*LY+n[2]*LZ)/(l*LL)};
 const splat=(p,id,c)=>{const x=Math.round(p[0]),y=Math.round(p[1]);if(x<0||y<0||x>=W||y>=H)return;const i=y*W+x;if(p[2]<=Z[i])return;Z[i]=p[2];ID[i]=id;const j=i*4;COL[j]=c[0];COL[j+1]=c[1];COL[j+2]=c[2];COL[j+3]=255};
 const SK=[S.deep,S.sh,S.base,S.hi],HR=[C.deep,C.sh,C.base,C.lt,C.hi];
 const skinIdx=l=>l>.97?3:l>.52?2:l>.3?1:0,hairIdx=l=>l>.86?3:l>.5?2:l>.28?1:0;
 const open=Math.max(0,Math.min(1,st.open==null?1:st.open)),gx=st.gx||0,gy=st.gy||0,brow=st.brow||0,mouth=st.mouth||'smile';
 const dkBrow=hdMix(C.sh,C.deep,.25),lashC=hdMix(OL,[60,30,30],.25),WHITE=[247,248,255],SCS=[214,219,236],MOUTH=R.mouth;
 /* ---------- 얼굴 표면의 그림 (u: 좌우 px, y: 높이 px) ---------- */
 const faceCol=(u,y,l,sx,sy)=>{let c=SK[skinIdx(l)];
  /* 홍조 */
  for(const s of [-1,1]){const bu=u-s*17.5,by=y-68.3,e=(bu/5.8)*(bu/5.8)+(by/2.8)*(by/2.8);if(e<1){if(e<.34)c=hdMix(c,S.blush,.8);else if((sx+sy)%2===0)c=hdMix(c,S.blush,.55)}}
  /* 콧구멍 */
  for(const s of [-1,1]){const nu=u-s*1.9,ny=y-69.9;if(nu*nu/1.4+ny*ny/.8<1)c=S.deep}
  /* 입 */
  if(mouth==='open'||mouth==='grin'){const mu=u,my=y-78.2,e=(mu/4.8)*(mu/4.8)+(my/4.6)*(my/4.6);if(e<1){c=my<-1.6?WHITE:(my>1.8?R.tongue:MOUTH)}}
  else{const my=hdkMouthY(u);if(my!=null){const d=y-my;if(d>-.75&&d<.75)c=MOUTH;else if(d>=.75&&d<1.7)c=hdMix(c,S.hi,.5)}}
  /* 눈 */
  for(const s of [-1,1]){const dx=(u-s*14.4)*s,dy0=y-58.6,dy=dy0+dx*.1;
   if(dx>-10&&dx<12&&dy>-9&&dy<9){
    if(open<.3){const yc=1.4-3.2*(1-Math.min(1,(dx/8.8)*(dx/8.8)));if(dx>-9&&dx<9.5&&Math.abs(dy-yc)<1.05)c=lashC;else if(dx>=9.5&&dx<11.6&&Math.abs(dy-(yc-(dx-9.5)*.9))<.9)c=lashC}
    else{const ry=5.2*open,ex=dx/8.5,ey=(dy+.2)/ry,E=ex*ex+ey*ey;
     if(E<1){c=WHITE;if(dy<-ry+2.4)c=SCS;
      const ix=(dx-gx*1.2)/4.7,iy=(dy-.6-gy*.8)/(ry*1.1),I=ix*ix+iy*iy;
      if(I<1){c=I>.6?hdMix(R.eye,OL,.45):R.eye;if(iy>.15&&I<.8)c=hdMix(R.eye,R.eyeL,.6);if((dx-gx*1.2)*(dx-gx*1.2)/4.4+(dy-.6-gy*.8)*(dy-.6-gy*.8)/9<1)c=R.pupil;
       if(Math.abs(dx-gx*1.2+2.2)<.95&&Math.abs(dy+2.1)<.95)c=WHITE;if(Math.abs(dx-gx*1.2-2)<.6&&Math.abs(dy-2.2)<.6)c=hdMix(WHITE,R.eyeL,.3)}}
     if(E>.55&&E<1.14&&dy<ry*.1)c=lashC;
     if(dx>6.4&&dx<11.4&&Math.abs(dy-(-ry*.55-(dx-6.4)*.9))<1.1)c=lashC;
     if(E>.88&&E<1.1&&dy>ry*.25)c=hdMix(S.deep,lashC,.45)}}
   /* 눈썹 */
   const tx=dx,arc=-13.2+.045*(tx-1.5)*(tx-1.5)+brow*.8;
   if(tx>-9.8&&tx<10.4){const half=Math.max(.45,1.25*(1-Math.abs(tx-1)/12)+.35);if(Math.abs(dy-arc)<half)c=dkBrow}}
  return c};
 /* ---------- 얼굴 점 찍기 ---------- */
 for(let y=31;y<=96.5&&window.__sk!==3;y+=.34){const Wy=hdkW(y);const tm=Math.PI/2-.35*(1-hdkSm(32,46,y))+.12;for(let t=-tm;t<=tm;t+=.32/Wy){
   const u=Wy*Math.sin(t),z=hdkFaceZ(t,y),de=.4,dy=[0,1,hdkFaceZ(t,y+de)-z],ut=hdkW(y)*Math.sin(t+.02),dt=[ut-u,0,hdkFaceZ(t+.02,y)-z];
   const dyv=[hdkW(y+de)*Math.sin(t)-u,de,hdkFaceZ(t,y+de)-z];let n=hdkCross(dyv,dt);if(n[0]*u+n[2]*z<0)n=[-n[0],-n[1],-n[2]];
   const l=lum(rotN(n)),p=rot(u,y,z);splat(p,1,faceCol(u,y,l,Math.round(p[0]),Math.round(p[1])))}}
 /* ---------- 머리 껍질(뒤통수·정수리) ---------- */
 const hairline=x0=>{const r=Math.abs(x0)/ax;return r<.8?33+34*r*r:54.8+(r-.8)/.2*45};
 const hairCol=(l,k,ny,ph,lam)=>{let i=hairIdx(l);const rn=hdRnd(k,7,5);if(rn<.3)i=Math.min(4,i+1);else if(rn>.62)i=Math.max(0,i-1);
  if(Math.abs(ph+.22)<.035&&lam>.95)return C.deep;return HR[i]};
 for(let lam=-.75;lam<=Math.PI/2;lam+=.008){if(window.__sk===1)break;const cl=Math.cos(lam),sl=Math.sin(lam),nph=Math.max(12,Math.ceil(2*Math.PI*ax*cl/.3));
  for(let j=0;j<nph;j++){const ph=-Math.PI+2*Math.PI*j/nph,x0=ax*cl*Math.sin(ph),y0=cy-ay*sl,z0=az*cl*Math.cos(ph);
   if(y0>=hairline(x0)&&z0>-4-Math.max(0,Math.min(12,(y0-60)*.4)))continue;if(lam<-.3&&(Math.abs(yaw)<25||pit<-.2))continue;
   const n=[x0/(ax*ax),(y0-cy)/(ay*ay),z0/(az*az)],l=lum(rotN(n)),k=Math.floor(ph*34+60),c=hairCol(l,k,sl,ph,lam),p=rot(x0,y0,z0+1.2);splat(p,3,c)}}
 /* ---------- 앞머리·옆머리 가닥(리본) ---------- */
 HDK.locks.forEach((lk,idx)=>{if(window.__sk===2)return;const g=hdLockGeom(lk.c,lk.w),P=g.P,Wd=g.Wd,N=g.N;
  for(let i=0;i<P.length-1;i++){const dl=Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]),m=Math.max(1,Math.ceil(dl/.25));
   for(let s=0;s<m;s++){const f=s/m,px=P[i][0]+(P[i+1][0]-P[i][0])*f-HDX,py=P[i][1]+(P[i+1][1]-P[i][1])*f,wd=Wd[i]+(Wd[i+1]-Wd[i])*f,nx=N[i][0]+(N[i+1][0]-N[i][0])*f,ny=N[i][1]+(N[i+1][1]-N[i][1])*f,tl=(i+f)/(P.length-1),nk=Math.max(2,Math.ceil(wd/.28));
    for(let q=0;q<=nk;q++){const k=-1+2*q/nk,x0=px+nx*k*wd/2,y0=py+ny*k*wd/2,vt=y0<cy?(y0-cy)/ay:0,e=1-(x0/ax)*(x0/ax)-vt*vt,z0=az*Math.sqrt(Math.max(.04,e))+2.4+(1-Math.abs(k))*1.1+idx*.12;
     const nn=[x0/(ax*ax),vt/ay,z0/(az*az)],l=lum(rotN(nn));let ci=hairIdx(l);
     const seg=Math.floor(tl*9);
     if(Math.abs(k+.45)<.1&&hdRnd(seg,idx,3)<.8)ci=Math.max(0,ci-1);else if(Math.abs(k-.05)<.09&&hdRnd(seg,idx,4)<.75)ci=Math.min(4,ci+1);else if(Math.abs(k-.5)<.1&&hdRnd(seg,idx,5)<.7)ci=Math.max(0,ci-1);
     if(Math.abs(k)>.84)ci=Math.max(0,ci-1);
     splat(rot(x0,y0,z0),10+idx,HR[ci])}}}});
 /* ---------- 윤곽선 ---------- */
 const px=new HdPx(W,H);for(let i=0;i<W*H;i++){if(!ID[i])continue;px.d[i*4]=COL[i*4];px.d[i*4+1]=COL[i*4+1];px.d[i*4+2]=COL[i*4+2];px.d[i*4+3]=255}
 const seam=hdMix(C.deep,OL,.4),seam2=hdMix(C.sh,C.deep,.5);
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,id=ID[i];if(id<3)continue;
  for(const o of [-1,1,-W,W]){const j=i+o,q=ID[j];if(q===id)continue;
   if(q===0){continue}
   if(q===1||q===2){px.put(x,y,seam);break}
   if(Z[i]<Z[j]){px.put(x,y,seam2);break}}}
 hdOutline(px,OL,.72);
 return px.canvas()}
