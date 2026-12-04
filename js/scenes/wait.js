/* 대기(로딩) 연출 — 옛 웹판의 '판사가 서류를 살피며 고민하는' 몰입형 장면. AI 응답(또는 예비 대본)을 기다리는 동안 보여 준다.
   G.scene.wait.run(kind, work, tip) : kind = 'p1'|'p2'|'verdict', work = 기다릴 Promise → 결과를 그대로 돌려줌 */
G.scene.wait=(function(){
  const W={},NS='http://www.w3.org/2000/svg',CX=100,INK='#0d0f26',GOLD='#d9b85a';
  const OUT={stroke:INK,'stroke-width':2},THIN={stroke:INK,'stroke-width':1.2};
  const PLAN={
    p1:[['read',5000],['flip',900],['read',4500],['magnify',4500],['ponder',4200],['yawn',2400],['read',4500],['flip',900],['compare',5200],['rub',2200]],
    p2:[['compare',5200],['ponder',4400],['read',4200],['flip',900],['write',4600],['yawn',2400],['magnify',4200],['rub',2200]],
    verdict:[['ponder',5200],['compare',4600],['write',4600],['rub',2200],['ponder',5400],['yawn',2400],['read',4200],['flip',900]]};
  /* 서가·벽·조명(옛 웹판 CSS) */
  const CSS='#wait{position:absolute;inset:0;z-index:45;overflow:hidden;background:#150a06;animation:wfade .9s}#wait.out{opacity:0;transition:opacity .5s}@keyframes wfade{from{opacity:0}to{opacity:1}}'
   +'#w-cam{position:absolute;left:0;top:0;width:1280px;height:720px;transform-origin:0 0;will-change:transform}#w-cam>img{position:absolute;left:0;top:0;width:1280px;height:720px;display:block}#w-cw2{position:absolute;pointer-events:none;animation:wsway 10s ease-in-out infinite;transform-origin:50% 100%}#w-cw2 svg{display:block}'
   +'#w-cw{position:absolute;transform-origin:50% 100%;animation:wsway 10s ease-in-out infinite}@keyframes wsway{0%,100%{transform:scale(1)}50%{transform:scale(1.012)}}'
   +'#w-cw canvas{position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated}#w-cw svg{display:block;position:relative}'
   +'#w-bubble{position:absolute;left:0;top:0;background:#fff;color:#0d0f26;font:700 clamp(13px,2.4vh,17px)/1.45 var(--f-family);padding:8px 14px;opacity:0;transition:opacity .4s;width:max-content;max-width:min(300px,64vw);white-space:normal;word-break:keep-all;overflow-wrap:break-word;border-radius:10px;box-shadow:0 0 0 3px #0d0f26;z-index:4;pointer-events:none}#w-bubble.on{opacity:1}'
   +'#w-vig{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#0000 55%,#0009);box-shadow:inset 0 0 140px #000b}'
   +'#w-cap{position:absolute;left:0;right:0;bottom:calc(var(--safe-b,0px) + 7%);text-align:center;padding:0 6%;color:#fff;opacity:.72;font:700 clamp(15px,3vh,22px)/1.6 var(--f-family);text-shadow:0 1px 6px #000,0 0 14px #000;word-break:keep-all;white-space:pre-line;z-index:5;pointer-events:none}#w-cap small{display:block;margin-top:4px;font-size:.78em;font-weight:500;opacity:.85}'
   +'#w-dots{display:inline-block;width:1.6em;text-align:left}'
   +'#w-pre{position:absolute;inset:0;background:#000;z-index:8;display:flex;align-items:center;justify-content:center;padding:0 8%;text-align:center;color:#f1e8d0;font:700 clamp(16px,3.2vh,24px)/1.8 var(--f-family);white-space:pre-line;word-break:keep-all;transition:opacity 1s}#w-pre.go{opacity:0;pointer-events:none}';
  let st=null,courtURL=null,benchURL=null;
  function benchImg(){if(benchURL)return benchURL;const c=document.createElement('canvas');c.width=2560;c.height=1440;const x=c.getContext('2d');x.scale(2,2);G.engine.drawHDBench(x);benchURL=c.toDataURL('image/png');return benchURL}
  function courtImg(){if(courtURL)return courtURL;const c=document.createElement('canvas');c.width=2560;c.height=1440;const x=c.getContext('2d');x.scale(2,2);G.engine.drawHDCourt(x);courtURL=c.toDataURL('image/jpeg',.9);return courtURL}
  function ensureCss(){if(document.getElementById('w-css'))return;const s=document.createElement('style');s.id='w-css';s.textContent=CSS;document.head.appendChild(s)}
  /* 의자 등받이(가죽 + 금 단추 + 접힌 무늬) — 픽셀로 칠한 배경 */
  function chairLayer(){const px=new HdPx(HDW,160),br=[90,58,34],br2=[112,72,42],gold=[222,188,92],deep=hdMix(br,[10,6,4],.55),gs=hdMix(gold,[70,44,10],.5),gh=hdMix(gold,HD_WHITE,.55);
    hdRegion(px,[[-52,10],[52,10],[52,17],[-52,17]],{base:gold,sh:gs,lt:gh},{sd:1});
    hdRegion(px,[[-50,17],[50,17],[50,146],[-50,146]],{base:br,sh:deep,lt:br2},{sd:3});
    const cu=hdRegion(px,[[-42,24],[42,24],[42,138],[-42,138]],{base:br2,sh:hdMix(br2,[20,10,6],.42),lt:hdMix(br2,HD_WHITE,.14)},{sd:2});
    for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=-32+c*16,y=34+r*26,dl=hdMix(br2,deep,.4);if(c<4&&r<3){hdLine(px,HDX+x,y,HDX+x+8,y+13,dl,cu);hdLine(px,HDX+x+16,y,HDX+x+8,y+13,dl,cu);hdLine(px,HDX+x+8,y+13,HDX+x,y+26,dl,cu);hdLine(px,HDX+x+8,y+13,HDX+x+16,y+26,dl,cu)}}
    for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=HDX-32+c*16,y=34+r*26;px.put(x,y,gold);px.put(x+1,y,gold);px.put(x,y+1,gs);px.put(x+1,y+1,gs);px.put(x-1,y-1,gh)}
    hdOutline(px,[22,12,6],0.75);return px.canvas()}
  W.run=async function(kind,work,pre,src){
    ensureCss();W.stop();
    const root=document.getElementById('stage'),sc=G.el('div','','',root);sc.id='wait';
    const first=kind==='p1';
    sc.innerHTML='<div id="w-cam"><img src="'+courtImg()+'" alt=""><div id="w-cw"><canvas id="w-fig" width="200" height="160"></canvas></div><img class="w-bench" src="'+benchImg()+'" alt=""><div id="w-cw2"><svg id="w-svg" viewBox="0 0 200 160" shape-rendering="crispEdges"></svg></div></div><div id="w-bubble"></div><div id="w-vig"></div>'
      +'<div id="w-cap">잠시만요, 재판 내용을 검토하며 고민 중입니다<span id="w-dots"></span>'+(!first&&pre?'<small>'+G.esc(pre)+'</small>':'')+'</div>'
      +(first&&pre?'<div id="w-pre"></div>':'');
    const svg=sc.querySelector('#w-svg'),cv=sc.querySelector('#w-fig'),hdCtx=cv.getContext('2d');hdCtx.imageSmoothingEnabled=false;
    const E=(tag,at,p)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);(p||svg).appendChild(e);return e};
    const A=(p,x,y,w,h,f,o)=>E('rect',Object.assign({x:x,y:y,width:w,height:h,fill:f},o||{}),p);
    const R=(p,dx,y,w,h,f,o)=>A(p,CX+dx,y,w,h,f,o);
    const hdF=hdBuildFigure('JUDGE'),st0=hdF.style;
    const gPL=E('g'),gPR=E('g'),gTool=E('g');
    const SL=[CX-st0.shoulder_dx,st0.shoulder_y],SR=[CX+st0.shoulder_dx,st0.shoulder_y],L1=26,L2=27.5;
    function paper(gr){A(gr,-14,-40,30,42,'#2a1c0e',{opacity:.35});A(gr,-15,-42,30,42,'#f2e9d0',OUT);A(gr,-15,-42,30,3,'#fff8e4');A(gr,8,-40,6,40,'#ddd0aa',{opacity:.6});A(gr,-15,-5,30,3,'#d2c49a');const ls=[];for(let i=0;i<5;i++)ls.push(A(gr,-11,-35+i*7.4,20,2.4,'#6f7aa3'));E('polygon',{points:'15,-42 15,-33 6,-42',fill:'#cdbf96',stroke:INK,'stroke-width':1.2},gr);A(gr,-11,-39,8,2,'#a33a2a');return ls}
    const linesL=paper(gPL),linesR=paper(gPR);
    const newPage=()=>[linesL,linesR].forEach(ls=>ls.forEach(l=>l.setAttribute('width',(8+Math.random()*14).toFixed(1))));newPage();
    const lens=E('g',{},gTool);A(lens,-2.5,-6,5,17,'#6b3f1d',THIN);A(lens,-2.5,-6,2,17,'#8a5a2b');A(lens,-3.5,-8,7,4,'#e3b64a',THIN);E('circle',{cx:0,cy:-17,r:12,fill:'none',stroke:INK,'stroke-width':6},lens);E('circle',{cx:0,cy:-17,r:12,fill:'#cfeeff','fill-opacity':.45,stroke:'#e3b64a','stroke-width':3.4},lens);E('circle',{cx:0,cy:-17,r:9.2,fill:'none',stroke:'#fff3c4','stroke-width':.8,'stroke-opacity':.7},lens);A(lens,-7,-24,5,2,'#fff',{opacity:.9});A(lens,-7,-21,2,2,'#fff',{opacity:.9});
    const pen=E('g',{},gTool);A(pen,-1.5,-16,3,18,'#222');A(pen,-1.5,-18,3,3,GOLD);E('polygon',{points:'-1.5,2 1.5,2 0,6',fill:'#222'},pen);
    /* 책상: 서류 더미 · 법봉 · 찻잔 · 명패 */
    /* 역기구학: 어깨→팔꿈치→손 */
    function ik(S,T){const dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy),maxd=L1+L2-0.6,mind=Math.abs(L1-L2)+2,reach=Math.max(mind,Math.min(maxd,d));
      const base=Math.atan2(dy,dx),cb=(L1*L1+reach*reach-L2*L2)/(2*L1*reach),b=Math.acos(Math.max(-1,Math.min(1,cb)));
      const c=[base+b,base-b].map(a=>({ey:S[1]+L1*Math.sin(a),ex:S[0]+L1*Math.cos(a)})).sort((p,q)=>q.ey-p.ey)[0];
      return {hx:S[0]+reach*Math.cos(base),hy:S[1]+reach*Math.sin(base),ex:c.ex,ey:c.ey}}
    /* 자세: 서류 읽기 · 넘기기 · 두 장 비교 · 돋보기 · 턱 괴고 고민 · 눈 비비기 · 하품 · 메모 */
    const P={
      read:{L:[CX-38,118],R:[CX+24,128],pl:1,pr:0,tilt:-4,gx:0,gy:4,lid:.3,brow:0,mouth:'flat',lean:1,scan:1},
      flip:{L:[CX-38,118],R:[CX+34,126],pl:1,pr:0,tilt:-3,gx:0,gy:4,lid:.3,brow:0,mouth:'flat',lean:1,scan:1,sweep:1},
      compare:{L:[CX-36,120],R:[CX+36,120],pl:1,pr:1,tilt:-5,gx:-3,gy:3,lid:.2,brow:0,mouth:'flat',lean:0,cmp:1},
      magnify:{L:[CX-30,126],R:[CX+4,124],pl:1,pr:0,tilt:2,gx:0,gy:5,lid:.5,brow:1,mouth:'flat',lean:5,tool:'lens',jit:1},
      ponder:{L:[CX-40,126],R:[CX+10,90],pl:0,pr:0,tilt:6,gx:-3,gy:-2,lid:.2,brow:1,mouth:'hmm',lean:0,stroke:1},
      rub:{L:[CX-40,126],R:[CX+8,56],pl:0,pr:0,tilt:-3,gx:0,gy:2,lid:1,brow:2,mouth:'flat',lean:1,rub:1},
      yawn:{L:[CX-40,126],R:[CX+3,77],pl:0,pr:0,tilt:-5,gx:0,gy:0,lid:1,brow:2,mouth:'open',lean:0},
      write:{L:[CX-28,124],R:[CX+10,127],pl:1,pr:0,tilt:-2,gx:2,gy:5,lid:.35,brow:1,mouth:'flat',lean:3,tool:'pen',scribble:1}};
    const cur={R:[CX+24,128],L:[CX-38,118],tilt:0,gx:0,gy:0,lid:0,lean:0,brow:0};
    let tgt=P.read,t=0;const ap=(c,v,k,dt)=>c+(v-c)*(1-Math.exp(-k*dt));
    function render(dt){const p=tgt;
      cur.R[0]=ap(cur.R[0],p.R[0],7,dt);cur.R[1]=ap(cur.R[1],p.R[1],7,dt);cur.L[0]=ap(cur.L[0],p.L[0],7,dt);cur.L[1]=ap(cur.L[1],p.L[1],7,dt);
      cur.tilt=ap(cur.tilt,p.tilt,5,dt);cur.lid=ap(cur.lid,p.lid,8,dt);cur.lean=ap(cur.lean,p.lean,5,dt);cur.brow=ap(cur.brow,p.brow,6,dt);
      let gxT=p.gx,gyT=p.gy,tiltAdd=0,rx=cur.R[0],ry=cur.R[1],lx=cur.L[0],ly=cur.L[1];
      if(p.scan){const f=(t*1.3)%1,line=Math.floor(t*1.3)%3;gxT=-3+f*6;gyT=3+line*0.7}
      if(p.cmp){const side=Math.floor(t/1.8)%2;gxT=side?4:-4;tiltAdd=side?10:0}
      if(p.jit)gxT=Math.sin(t*3)*1.4;
      if(p.stroke){ry+=Math.sin(t*5)*1.6;gxT=-3+Math.sin(t*0.7)*3}
      if(p.rub){rx+=Math.sin(t*10)*2.5;ry+=Math.cos(t*8)*1.5}
      if(p.scribble){rx+=Math.sin(t*8)*3;ry+=Math.cos(t*6)*1.5}
      if(p.sweep)rx=CX+34-((t*1.5)%1)*40;
      cur.gx=ap(cur.gx,gxT,10,dt);cur.gy=ap(cur.gy,gyT,10,dt);
      const a=ik(SL,[lx,ly]),b=ik(SR,[rx,ry]),bob=Math.sin(t*1.6)*0.6,lidv=Math.max(cur.lid,((t%3.9)<0.12)?1:0);
      hdF.setBrow(cur.brow);hdF.setGaze(cur.gx,cur.gy);hdF.setLid(lidv);hdF.showMouth(p.mouth);hdCtx.clearRect(0,0,200,160);
      hdF.render(hdCtx,{tilt:cur.tilt+tiltAdd,lean:Math.round(bob+cur.lean),ty:(Math.sin(t*1.6)>0.4?1:0),cw:200,ch:160,arms:{L:{S:SL,E:[a.ex,a.ey],H:[a.hx,a.hy]},R:{S:SR,E:[b.ex,b.ey],H:[b.hx,b.hy]}}});
      gPL.setAttribute('display',p.pl?'inline':'none');gPR.setAttribute('display',p.pr?'inline':'none');
      gPL.setAttribute('transform','translate('+a.hx.toFixed(2)+' '+a.hy.toFixed(2)+') rotate(-8)');gPR.setAttribute('transform','translate('+b.hx.toFixed(2)+' '+b.hy.toFixed(2)+') rotate(8)');
      gTool.setAttribute('display',p.tool?'inline':'none');gTool.setAttribute('transform','translate('+b.hx.toFixed(2)+' '+(b.hy+2).toFixed(2)+')');
      lens.setAttribute('display',p.tool==='lens'?'inline':'none');pen.setAttribute('display',p.tool==='pen'?'inline':'none');
    }
    const Wl=(D.cast.JUDGE.lines&&D.cast.JUDGE.lines.wait)||{},plan=PLAN[kind]||PLAN.p1,rndp=a=>a[Math.floor(Math.random()*a.length)];
    let idx=0,step=null,stepEnd=0,bubbleOff=0,prev=null;const bub=sc.querySelector('#w-bubble');
    function say(s,ms){if(!s){bub.className='';return}bub.textContent=s;bub.className='on';bubbleOff=t+(ms||2600)/1000}
    function nextStep(){if(prev==='flip')newPage();const e=plan[idx%plan.length];idx++;step=e[0];prev=e[0];tgt=P[e[0]];stepEnd=t+e[1]/1000;
      const lines=(e[0]==='ponder')?(Wl.ponder&&Wl.ponder[kind]):Wl[e[0]];if(lines&&lines.length&&Math.random()<0.8)say(rndp(lines),Math.min(e[1]-300,3200))}
    /* 카메라: 옛 웹판처럼 전경에서 재판관 쪽으로 천천히 다가간다 */
    const cam=sc.querySelector('#w-cam'),cw=sc.querySelector('#w-cw'),JW=210,JH=JW*0.8,JX=640,JB=441+30*(JW/200);
    const cw2=sc.querySelector('#w-cw2'),box='left:'+(JX-JW/2)+'px;top:'+(JB-JH)+'px;width:'+JW+'px;height:'+JH+'px';cw.style.cssText=box;cw2.style.cssText=box;svg.style.width=JW+'px';svg.style.height=JH+'px';
    let Wc=1,Hc=1,s0=1;function fit(){Wc=sc.clientWidth;Hc=sc.clientHeight;s0=Math.max(Wc/1280,Hc/720)}fit();const onR=()=>fit();window.addEventListener('resize',onR);
    const ease=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3),lerp=(a,b,k)=>a+(b-a)*k;
    function jz(){return Math.max(1.3,Math.min(2.4,(Wc/s0)/420))}
    const SEATX={PROSECUTOR:294,P:294,LAWYER:986,L:986};
    const srcX=SEATX[src];let T0={fx:640,fy:360,z:1},T1={fx:JX,fy:JB-JH*0.52,z:0},dur=18,delay=(first&&pre)?3.5:0;
    if(!first&&srcX){T0={fx:srcX,fy:520,z:Math.max(1.3,jz()*0.8)};dur=1.7;delay=0}else if(!first){T0=null}
    const preEl=sc.querySelector('#w-pre');let preDone=!preEl;
    if(preEl){const full=pre,len=[...full].length;let n=0;const iv=setInterval(()=>{n++;preEl.textContent=[...full].slice(0,n).join('');if(n>=len){clearInterval(iv);setTimeout(()=>{preEl.classList.add('go');preDone=true},1100)}},58);const od=st&&st.stop;setTimeout(()=>{},0);sc._iv=iv}
    function camRender(){const zE=jz();T1.z=zE;let c;
      if(!T0){const k=Math.min(1,t/26);c={fx:JX,fy:T1.fy,z:zE*(1+0.14*ease(k))}}
      else{const tt=Math.max(0,t-delay);if(first){const k=ease(tt/dur);c={fx:lerp(T0.fx,T1.fx,k),fy:lerp(T0.fy,T1.fy,k),z:lerp(T0.z,zE,k)*(1+0.12*ease((tt-dur)/26))}}
        else{const k=ease(tt/dur);c={fx:lerp(T0.fx,T1.fx,k),fy:lerp(T0.fy,T1.fy,k),z:lerp(T0.z,zE,k)*(1+0.14*ease((tt-dur)/26))}}}
      const sc2=s0*c.z;cam.style.transform='translate('+(Wc/2-c.fx*sc2).toFixed(2)+'px,'+(Hc/2-c.fy*sc2).toFixed(2)+'px) scale('+sc2.toFixed(4)+')';
      /* 말풍선: 재판관 머리 옆(화면 좌표) */
      const bx=Wc/2+(JX+56-c.fx)*sc2,by=Hc/2+(JB-JH*0.9-c.fy)*sc2,bw=bub.offsetWidth,bh=bub.offsetHeight;
      bub.style.left=Math.max(8,Math.min(Wc-bw-8,bx))+'px';bub.style.top=Math.max(8,by-bh)+'px'}
    let last=0,raf=0,dead=false;
    const dotsEl=sc.querySelector('#w-dots');let dn=0;const dIv=setInterval(()=>{if(dotsEl)dotsEl.textContent='.'.repeat(dn++%4)},420);
    function loop(ts){if(dead)return;const dt=Math.min(ts-last,64)/1000;if(last){t+=dt;if(!step||t>=stepEnd)nextStep();if(bubbleOff&&t>bubbleOff){say(null);bubbleOff=0}render(dt)}camRender();last=ts;raf=requestAnimationFrame(loop)}
    raf=requestAnimationFrame(loop);
    st={sc:sc,stop(){dead=true;cancelAnimationFrame(raf);clearInterval(dIv);clearInterval(sc._iv);window.removeEventListener('resize',onR);sc.remove()}};
    const t0=performance.now();let out;
    try{out=await work}finally{
      const rest=(first&&preEl?4600:3200)-(performance.now()-t0);if(rest>0)await new Promise(r=>setTimeout(r,rest));
      sc.classList.add('out');await new Promise(r=>setTimeout(r,450));if(st&&st.sc===sc){st.stop();st=null}}
    return out};
  W.stop=function(){if(st){st.stop();st=null}};
  return W})();
