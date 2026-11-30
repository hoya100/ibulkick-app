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
  const CSS='#wait{position:absolute;inset:0;z-index:45;overflow:hidden;background:#2a1a10;animation:wfade .9s}#wait.out{opacity:0;transition:opacity .5s}@keyframes wfade{from{opacity:0}to{opacity:1}}'
   +'.w-wall{position:absolute;left:0;right:0;top:0;bottom:16%;background:repeating-linear-gradient(90deg,#8a5a34 0 56px,#7a4c2a 56px 60px)}.w-wall:after{content:"";position:absolute;inset:0;background:linear-gradient(#0000 30%,#0006)}'
   +'.w-wain{position:absolute;left:0;right:0;bottom:16%;height:20%;background:#5a3a22;border-top:6px solid #d9b85a}'
   +'.w-shelf{position:absolute;top:10%;bottom:34%;width:17%;border:5px solid #0d0f26;background:repeating-linear-gradient(#0000 0 52px,#2a1a10 52px 60px),repeating-linear-gradient(90deg,#b3261a 0 9px,#2f5a8a 9px 17px,#d9b85a 17px 22px,#2f7a3d 22px 31px,#7b2cbf 31px 38px,#e0a82e 38px 43px)}.w-shelf.l{left:3%}.w-shelf.r{right:3%}'
   +'.w-seal{position:absolute;left:50%;top:4%;transform:translateX(-50%);width:84px;height:84px;border-radius:50%;background:radial-gradient(#fff,#cfd6e6);border:5px solid #c9a24d;box-shadow:0 0 0 4px #7a5a1e;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:#1f5ea8}'
   +'.w-lamp{position:absolute;left:0;right:0;top:0;height:70%;background:radial-gradient(ellipse at 50% 0%,#ffe9a866,#0000 62%)}'
   +'.w-dust i{position:absolute;width:3px;height:3px;background:#ffe9a8;opacity:0;animation:wdust var(--d,12s) linear infinite;animation-delay:var(--l,0s)}@keyframes wdust{0%{transform:translate(0,0);opacity:0}15%{opacity:.7}85%{opacity:.6}100%{transform:translate(30px,-130px);opacity:0}}'
   +'#w-cw{position:absolute;left:50%;bottom:0;transform:translateX(-50%);transform-origin:50% 100%;animation:wsway 10s ease-in-out infinite}@keyframes wsway{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.012)}}'
   +'#w-cw canvas{position:absolute;left:0;top:0;width:100%;height:100%;image-rendering:pixelated}#w-cw svg{display:block;position:relative}'
   +'#w-bubble{position:absolute;left:58%;bottom:100%;margin-bottom:14px;background:#fff;color:#0d0f26;font:700 clamp(13px,2.4vh,17px)/1.45 var(--f-family);padding:8px 14px;opacity:0;transform:translateY(6px);transition:opacity .4s,transform .4s;width:max-content;max-width:min(340px,72vw);white-space:normal;word-break:keep-all;overflow-wrap:break-word;border-radius:10px;box-shadow:0 0 0 3px #0d0f26,4px 8px 0 0 #0006}#w-bubble.on{opacity:1;transform:none}'
   +'#w-bench{position:absolute;left:0;right:0;bottom:0;height:13%;background:#5a3a22;border-top:6px solid #8a5a34;box-shadow:inset 0 6px 0 #d9b85a55}'
   +'#w-vig{position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(#0000 0 2px,#0001 2px 3px);box-shadow:inset 0 0 120px #000a}'
   +'#w-tip{position:absolute;left:50%;bottom:calc(var(--safe-b,0px) + 16px);transform:translateX(-50%);max-width:92%;width:max-content;background:#10162e;color:#ffe9a8;border:3px solid #c9b26b;padding:8px 14px;font:700 clamp(12px,2.6vh,15px)/1.5 var(--f-family);text-align:center;white-space:pre-line;word-break:keep-all;z-index:5;border-radius:10px}'
   +'#w-dots{display:inline-block;width:1.6em;text-align:left}';
  let st=null;
  function ensureCss(){if(document.getElementById('w-css'))return;const s=document.createElement('style');s.id='w-css';s.textContent=CSS;document.head.appendChild(s)}
  /* 의자 등받이(가죽 + 금 단추 + 접힌 무늬) — 픽셀로 칠한 배경 */
  function chairLayer(){const px=new HdPx(HDW,160),br=[90,58,34],br2=[112,72,42],gold=[222,188,92],deep=hdMix(br,[10,6,4],.55),gs=hdMix(gold,[70,44,10],.5),gh=hdMix(gold,HD_WHITE,.55);
    hdRegion(px,[[-52,10],[52,10],[52,17],[-52,17]],{base:gold,sh:gs,lt:gh},{sd:1});
    hdRegion(px,[[-50,17],[50,17],[50,146],[-50,146]],{base:br,sh:deep,lt:br2},{sd:3});
    const cu=hdRegion(px,[[-42,24],[42,24],[42,138],[-42,138]],{base:br2,sh:hdMix(br2,[20,10,6],.42),lt:hdMix(br2,HD_WHITE,.14)},{sd:2});
    for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=-32+c*16,y=34+r*26,dl=hdMix(br2,deep,.4);if(c<4&&r<3){hdLine(px,HDX+x,y,HDX+x+8,y+13,dl,cu);hdLine(px,HDX+x+16,y,HDX+x+8,y+13,dl,cu);hdLine(px,HDX+x+8,y+13,HDX+x,y+26,dl,cu);hdLine(px,HDX+x+8,y+13,HDX+x+16,y+26,dl,cu)}}
    for(let r=0;r<4;r++)for(let c=0;c<5;c++){const x=HDX-32+c*16,y=34+r*26;px.put(x,y,gold);px.put(x+1,y,gold);px.put(x,y+1,gs);px.put(x+1,y+1,gs);px.put(x-1,y-1,gh)}
    hdOutline(px,[22,12,6],0.75);return px.canvas()}
  W.run=async function(kind,work,tip){
    ensureCss();W.stop();
    const root=document.getElementById('stage'),sc=G.el('div','','',root);sc.id='wait';
    sc.innerHTML='<div class="w-wall"></div><div class="w-wain"></div><div class="w-shelf l"></div><div class="w-shelf r"></div><div class="w-seal">法</div><div class="w-lamp"></div><div class="w-dust" id="w-dust"></div>'
      +'<div id="w-bench"></div><div id="w-cw"><canvas id="w-fig" width="200" height="160"></canvas><svg id="w-svg" viewBox="0 0 200 160" shape-rendering="crispEdges"></svg><div id="w-bubble"></div></div><div id="w-vig"></div>'
      +(tip?'<div id="w-tip">'+G.esc(tip)+'<span id="w-dots"></span></div>':'');
    const svg=sc.querySelector('#w-svg'),cv=sc.querySelector('#w-fig'),hdCtx=cv.getContext('2d');hdCtx.imageSmoothingEnabled=false;
    const E=(tag,at,p)=>{const e=document.createElementNS(NS,tag);for(const k in at)e.setAttribute(k,at[k]);(p||svg).appendChild(e);return e};
    const A=(p,x,y,w,h,f,o)=>E('rect',Object.assign({x:x,y:y,width:w,height:h,fill:f},o||{}),p);
    const R=(p,dx,y,w,h,f,o)=>A(p,CX+dx,y,w,h,f,o);
    const hdF=hdBuildFigure('JUDGE'),st0=hdF.style,chairC=chairLayer();
    const gPL=E('g'),gPR=E('g'),gDesk=E('g'),gTool=E('g');
    const SL=[CX-st0.shoulder_dx,st0.shoulder_y],SR=[CX+st0.shoulder_dx,st0.shoulder_y],L1=26,L2=27.5;
    function paper(gr){A(gr,-15,-42,30,42,'#efe6cc',OUT);A(gr,6,-40,7,40,'#d9cca8',{opacity:.55});const ls=[];for(let i=0;i<5;i++)ls.push(A(gr,-11,-35+i*7.4,20,3,'#7d86a8'));E('polygon',{points:'15,-42 15,-34 7,-42',fill:'#c9bd98'},gr);return ls}
    const linesL=paper(gPL),linesR=paper(gPR);
    const newPage=()=>[linesL,linesR].forEach(ls=>ls.forEach(l=>l.setAttribute('width',(8+Math.random()*14).toFixed(1))));newPage();
    const lens=E('g',{},gTool);E('circle',{cx:0,cy:-16,r:11,fill:'#bfe9ff','fill-opacity':.4,stroke:GOLD,'stroke-width':3},lens);A(lens,-2,-5,4,14,GOLD,THIN);A(lens,-6,-22,4,3,'#fff',{opacity:.8});
    const pen=E('g',{},gTool);A(pen,-1.5,-16,3,18,'#222');A(pen,-1.5,-18,3,3,GOLD);E('polygon',{points:'-1.5,2 1.5,2 0,6',fill:'#222'},pen);
    /* 책상: 서류 더미 · 법봉 · 찻잔 · 명패 */
    A(gDesk,0,134,200,26,'#5a3a22');A(gDesk,0,130,200,6,'#8a5a34');A(gDesk,0,134,200,2,GOLD);A(gDesk,0,154,200,6,'#3f2916');
    R(gDesk,-26,143,52,10,GOLD,OUT);E('text',{x:CX,y:151,'font-size':6.2,'text-anchor':'middle',fill:INK,'font-weight':'bold'},gDesk).textContent=D.cast.JUDGE.display;
    R(gDesk,-88,125,36,5,'#efe6cc',OUT);R(gDesk,-86,120,34,5,'#e2d8bb',OUT);R(gDesk,-84,115,32,5,'#efe6cc',OUT);
    R(gDesk,-52,123,18,7,'#c58a4a',OUT);R(gDesk,-60,126,10,3,'#8a5a34',OUT);
    const mugG=E('g',{transform:'translate('+(CX+70)+' 130)'},gDesk);A(mugG,-7,-14,14,14,'#efe6cc',OUT);A(mugG,7,-11,4,8,'#efe6cc',OUT);A(mugG,-5,-12,10,3,'#8a5a2a');
    const steam=[0,1,2].map(i=>A(mugG,-4+i*4,-20,2,4,'#fff',{opacity:.7}));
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
      hdF.setBrow(cur.brow);hdF.setGaze(cur.gx,cur.gy);hdF.setLid(lidv);hdF.showMouth(p.mouth);hdCtx.clearRect(0,0,200,160);hdCtx.drawImage(chairC,0,0);
      hdF.render(hdCtx,{tilt:cur.tilt+tiltAdd,lean:Math.round(bob+cur.lean),ty:(Math.sin(t*1.6)>0.4?1:0),cw:200,ch:160,arms:{L:{S:SL,E:[a.ex,a.ey],H:[a.hx,a.hy]},R:{S:SR,E:[b.ex,b.ey],H:[b.hx,b.hy]}}});
      gPL.setAttribute('display',p.pl?'inline':'none');gPR.setAttribute('display',p.pr?'inline':'none');
      gPL.setAttribute('transform','translate('+a.hx.toFixed(2)+' '+a.hy.toFixed(2)+') rotate(-8)');gPR.setAttribute('transform','translate('+b.hx.toFixed(2)+' '+b.hy.toFixed(2)+') rotate(8)');
      gTool.setAttribute('display',p.tool?'inline':'none');gTool.setAttribute('transform','translate('+b.hx.toFixed(2)+' '+(b.hy+2).toFixed(2)+')');
      lens.setAttribute('display',p.tool==='lens'?'inline':'none');pen.setAttribute('display',p.tool==='pen'?'inline':'none');
      steam.forEach((e,i)=>{const f=((t*0.7+i*0.33)%1);e.setAttribute('y',-20-f*12);e.setAttribute('opacity',(0.7*(1-f)).toFixed(2))})}
    const Wl=(D.cast.JUDGE.lines&&D.cast.JUDGE.lines.wait)||{},plan=PLAN[kind]||PLAN.p1,rndp=a=>a[Math.floor(Math.random()*a.length)];
    let idx=0,step=null,stepEnd=0,bubbleOff=0,prev=null;const bub=sc.querySelector('#w-bubble');
    function say(s,ms){if(!s){bub.className='';return}bub.textContent=s;bub.className='on';if(window.spPlaceBubble)spPlaceBubble(bub);bubbleOff=t+(ms||2600)/1000}
    function nextStep(){if(prev==='flip')newPage();const e=plan[idx%plan.length];idx++;step=e[0];prev=e[0];tgt=P[e[0]];stepEnd=t+e[1]/1000;
      const lines=(e[0]==='ponder')?(Wl.ponder&&Wl.ponder[kind]):Wl[e[0]];if(lines&&lines.length&&Math.random()<0.8)say(rndp(lines),Math.min(e[1]-300,3200))}
    /* 크기 맞춤 + 먼지 입자 */
    const cw=sc.querySelector('#w-cw');
    function fit(){const H=sc.clientHeight,Wd=sc.clientWidth;let w=Math.min(H*0.74*1.25,Wd*1.05);cw.style.width=w+'px';svg.style.width=w+'px';svg.style.height=(w/1.25)+'px';cw.style.height=(w/1.25)+'px'}
    fit();const onR=()=>fit();window.addEventListener('resize',onR);
    {const d=sc.querySelector('#w-dust');for(let i=0;i<18;i++){const e=document.createElement('i');e.style.left=(Math.random()*96)+'%';e.style.top=(30+Math.random()*60)+'%';e.style.setProperty('--d',(9+Math.random()*8)+'s');e.style.setProperty('--l',(-Math.random()*12)+'s');d.appendChild(e)}}
    let last=0,raf=0,dead=false;
    const dotsEl=sc.querySelector('#w-dots');let dn=0;const dIv=setInterval(()=>{if(dotsEl)dotsEl.textContent='.'.repeat(dn++%4)},420);
    function loop(ts){if(dead)return;const dt=Math.min(ts-last,64)/1000;if(last){t+=dt;if(!step||t>=stepEnd)nextStep();if(bubbleOff&&t>bubbleOff){say(null);bubbleOff=0}render(dt)}last=ts;raf=requestAnimationFrame(loop)}
    raf=requestAnimationFrame(loop);
    st={sc:sc,stop(){dead=true;cancelAnimationFrame(raf);clearInterval(dIv);window.removeEventListener('resize',onR);sc.remove()}};
    const t0=performance.now();let out;
    try{out=await work}finally{
      const rest=3200-(performance.now()-t0);if(rest>0)await new Promise(r=>setTimeout(r,rest));
      sc.classList.add('out');await new Promise(r=>setTimeout(r,450));if(st&&st.sc===sc){st.stop();st=null}}
    return out};
  W.stop=function(){if(st){st.stop();st=null}};
  return W})();
