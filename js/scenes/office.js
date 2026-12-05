/* 로비 배경 장면 "한유리 법률사무소": 도시 스카이라인(시간대별 하늘) + 책상에서 노트북 치고·커피 마시고·기지개 켜는 한유리.
   옛 웹판 로비를 새 틀로 옮김. #cine 안에 그려지고, 위쪽 칩·아래쪽 버튼은 lobby.js 가 올린다. */
G.scene.office=(function(){
  const O={},NS='http://www.w3.org/2000/svg',CX=100,INK='#0d0f26',SL=[CX-33,102],SR=[CX+33,102],L1=24,L2=24.5;
  let host=null,raf=0,fitFn=null,api=null,mode='night',bgRaf=0;
  const $=id=>host.querySelector('#'+id);
  function E(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);parent.appendChild(e);return e}
  function A(p,x,y,w,h,f,o){return E('rect',Object.assign({x:x,y:y,width:w,height:h,fill:f},o||{}),p)}
  function R(p,dx,y,w,h,f,o){return A(p,CX+dx,y,w,h,f,o)}
  const OUT={stroke:INK,'stroke-width':2};
  const rnd=a=>a[Math.floor(Math.random()*a.length)];

  O.stop=function(){cancelAnimationFrame(raf);raf=0;window.removeEventListener('resize',fitFn||(()=>{}));fitFn=null;if(host){host.remove();host=null}api=null};
  O.say=function(s,ms){api&&api.say(s,ms)};
  /* 위·아래 UI 높이(px)를 알려주면 캐릭터가 그 사이에 맞춰 앉는다 */
  O.fit=function(top,bottom){api&&api.fit(top,bottom)};

  O.mount=function(){
    O.stop();const cine=G.$('cine');cine.innerHTML='';
    host=G.el('div','office','',cine);host.style.cssText='position:absolute;inset:0;pointer-events:auto';
    host.innerHTML='<canvas id="o_bg"></canvas><div id="o_sign"></div>'
      +'<div id="o_cw"><canvas id="o_fig"></canvas><svg id="o_desk" viewBox="0 0 200 160" shape-rendering="crispEdges"></svg><div id="o_bubble"></div></div>'
      +'<div id="o_vig"></div>';
    const cast=G.data.cast.LAWYER,desk=$('o_desk');
    const h=new Date().getHours(),DAY=h>=6&&h<19;mode=DAY?'day':'night';host.className='office '+mode;
    $('o_sign').innerHTML='🏛️ '+G.esc(cast.name)+' 법률사무소 · <b>영업 중</b>';
    /* 인물(픽셀 도화지) + 책상·노트북·머그잔(SVG) */
    const hdF=hdBuildFigure('LAWYER'),cv=$('o_fig');cv.width=200;cv.height=160;const hdCtx=cv.getContext('2d');hdCtx.imageSmoothingEnabled=false;
    const gDesk=E('g',{},desk),gMugDesk=E('g',{},desk),gMugHand=E('g',{},desk);
    const DK=mode==='day'?['#6a4a2c','#b88555','#4a2f1a']:['#3a2214','#7a4a2c','#24130b'];A(gDesk,0,138,200,22,DK[0]);A(gDesk,0,138,200,4,DK[1]);A(gDesk,0,154,200,6,DK[2]);A(gDesk,0,139,200,1,'#ffffff55');A(gDesk,0,141,200,1,'#d9a95a');A(gDesk,0,152,200,1,'#d9a95a');
    R(gDesk,-26,146,52,9,'#ffd23f',OUT);E('text',{x:CX,y:153,'font-size':6,'text-anchor':'middle',fill:INK,'font-weight':'bold'},gDesk).textContent=cast.name+' 법률사무소';
    R(gDesk,-30,112,60,28,'#8e93a6',OUT);R(gDesk,-28,114,56,24,'#d9dded');R(gDesk,-28,114,56,2,'#ffffff');R(gDesk,-28,114,2,24,'#f4f6fc');R(gDesk,26,114,2,24,'#aeb3c8');R(gDesk,-28,136,56,2,'#aeb3c8');R(gDesk,-28,120,56,1,'#ffffff55');
    R(gDesk,-34,139,68,3,'#8e93a6');R(gDesk,-34,139,68,1,'#c9cde0');R(gDesk,-3,113,6,1,'#6a7090');
    /* 뚜껑 위 금빛 저울 문장 */
    R(gDesk,-1,122,2,9,'#d9a95a');R(gDesk,-9,122,18,2,'#d9a95a');R(gDesk,-9,122,18,1,'#f6dc7a');R(gDesk,-10,124,1,5,'#d9a95a');R(gDesk,9,124,1,5,'#d9a95a');R(gDesk,-12,129,6,2,'#d9a95a');R(gDesk,6,129,6,2,'#d9a95a');R(gDesk,-4,131,8,2,'#d9a95a');
    const led=R(gDesk,24,117,3,3,'#59f08a');
    A(gDesk,150,131,10,7,'#d9a95a');A(gDesk,154,118,2,14,'#d9a95a');A(gDesk,144,108,22,10,'#2f8a4a');A(gDesk,144,108,22,2,'#6fd08a');A(gDesk,146,118,18,1,'#ffe9a8');
    R(gDesk,-96,132,34,6,'#efe6cc',OUT);R(gDesk,-95,133,32,1,'#fff');R(gDesk,-95,136,32,1,'#c9bd9a');R(gDesk,-94,128,6,2,'#b8453a');R(gDesk,-93,126,30,6,'#fffaf0',OUT);R(gDesk,-92,127,28,1,'#fff');R(gDesk,-90,129,16,1,'#8d96b8');R(gDesk,-90,131,10,1,'#b9bfd6');R(gDesk,-72,125,6,3,'#c9ccd8');R(gDesk,-72,124,2,4,'#8e93a6');R(gDesk,-67,124,1,4,'#8e93a6');
    R(gDesk,-60,124,12,15,'#2f6ad0',OUT);R(gDesk,-59,125,3,13,'#74a6f4');R(gDesk,-51,125,2,13,'#1f4a98');R(gDesk,-59,136,10,2,'#1f4a98');for(let my=127;my<136;my+=3)R(gDesk,-57,my,6,1,'#1f4a98');R(gDesk,-58,115,2,10,'#d2336b');R(gDesk,-55,118,2,7,'#222');R(gDesk,-52,114,2,11,'#59f08a');R(gDesk,-49,117,2,8,'#ffd23f');R(gDesk,-61,123,14,2,'#9fc0f8');
    function mug(g){A(g,7,-11,6,9,INK);A(g,7,-10,5,2,'#f4efe6');A(g,11,-10,1,7,'#f4efe6');A(g,7,-5,4,1,'#f4efe6');A(g,-7,-14,14,14,'#f4efe6',OUT);A(g,-6,-13,3,12,'#fff');A(g,3,-13,3,12,'#d3c9b8');A(g,-6,-2,12,1,'#bfb4a0');A(g,-6,-14,12,3,'#5a2d0c');A(g,-4,-13,4,1,'#9a6a3c');A(g,-7,-14,14,1,'#fff');A(g,-4,-9,1,3,'#2f6ad0');A(g,-2,-8,1,2,'#d23a3a');const st=[];for(let i=0;i<3;i++)st.push(A(g,-4+i*4,-20,2,4,'#fff',{opacity:.7}));return st}
    gMugDesk.setAttribute('transform','translate('+(CX+62)+' 138)');const steamD=mug(gMugDesk),steamH=mug(gMugHand);
    /* 역기구학 */
    function ik(S,T){const dx=T[0]-S[0],dy=T[1]-S[1],d=Math.hypot(dx,dy),maxd=L1+L2-0.6,mind=Math.abs(L1-L2)+2,reach=Math.max(mind,Math.min(maxd,d));
      const base=Math.atan2(dy,dx),cb=(L1*L1+reach*reach-L2*L2)/(2*L1*reach),b=Math.acos(Math.max(-1,Math.min(1,cb)));
      const c=[base+b,base-b].map(a=>({a:a,ey:S[1]+L1*Math.sin(a),ex:S[0]+L1*Math.cos(a)})).sort((p,q)=>q.ey-p.ey)[0];
      return {ex:c.ex,ey:c.ey,hx:S[0]+reach*Math.cos(base),hy:S[1]+reach*Math.sin(base)}}
    const P={
      work:{R:[CX+12,134],L:[CX-12,134],tilt:3,gx:0,gy:3,lid:.3,mouth:'smile'},
      idle:{R:[CX+42,133],L:[CX-42,133],tilt:0,gx:0,gy:0,lid:0,mouth:'grin'},
      wave:{R:[CX+54,62],L:[CX-42,133],tilt:-4,gx:0,gy:0,lid:0,mouth:'grin',wave:1},
      stretch:{R:[CX+62,36],L:[CX-62,36],tilt:-7,gx:0,gy:-1,lid:1,mouth:'open'},
      think:{R:[CX+9,87],L:[CX-42,133],tilt:5,gx:-3,gy:-2,lid:.15,mouth:'flat'},
      reach:{R:[CX+62,131],L:[CX-42,133],tilt:0,gx:3,gy:2,lid:0,mouth:'grin'},
      lift:{R:[CX+17,88],L:[CX-42,133],tilt:-2,gx:0,gy:0,lid:.4,mouth:'grin',hold:1},
      sip:{R:[CX+12,84],L:[CX-42,133],tilt:-6,gx:0,gy:0,lid:1,mouth:'hidden',hold:1,mugTilt:-24}};
    const cur={R:[CX+42,133],L:[CX-42,133],tilt:0,gx:0,gy:0,lid:0,mugTilt:0};
    let tgt=P.idle,t=0,step=null,stepEnd=0,bubbleOff=0;
    const ap=(c,g,k,dt)=>c+(g-c)*(1-Math.exp(-k*dt));
    function render(dt){
      const p=tgt,k=7;cur.R[0]=ap(cur.R[0],p.R[0],k,dt);cur.R[1]=ap(cur.R[1],p.R[1],k,dt);cur.L[0]=ap(cur.L[0],p.L[0],k,dt);cur.L[1]=ap(cur.L[1],p.L[1],k,dt);
      cur.tilt=ap(cur.tilt,p.tilt||0,6,dt);cur.gx=ap(cur.gx,p.gx||0,8,dt);cur.gy=ap(cur.gy,p.gy||0,8,dt);cur.lid=ap(cur.lid,p.lid||0,10,dt);cur.mugTilt=ap(cur.mugTilt,p.mugTilt||0,7,dt);
      let rx=cur.R[0],ry=cur.R[1],lx=cur.L[0],ly=cur.L[1];
      if(tgt===P.work){const w=t*13;lx+=Math.sin(w)*3;ly+=(Math.sin(w*1.7)>0?1.5:0);rx+=Math.sin(w+1.8)*3;ry+=(Math.sin(w*1.3+1)>0?1.5:0)}
      if(p.wave)rx+=Math.sin(t*9)*7;
      const a=ik(SL,[lx,ly]),b=ik(SR,[rx,ry]);
      const bob=Math.sin(t*2)*0.6+(tgt===P.work?Math.sin(t*9)*0.5:0),blink=((t%4.2)<0.13)?1:0,lid=Math.max(cur.lid,blink);
      hdF.setGaze(cur.gx,cur.gy);hdF.setLid(lid);hdF.showMouth(p.mouth);hdCtx.clearRect(0,0,200,160);
      hdF.render(hdCtx,{tilt:cur.tilt,lean:Math.round(bob),ty:(Math.sin(t*1.6)>0.4?1:0),cw:200,ch:160,arms:{L:{S:SL,E:[a.ex,a.ey],H:[a.hx,a.hy]},R:{S:SR,E:[b.ex,b.ey],H:[b.hx,b.hy]}}});
      const holding=!!(p.hold||(step&&step.hold));
      gMugDesk.setAttribute('display',holding?'none':'inline');gMugHand.setAttribute('display',holding?'inline':'none');
      gMugHand.setAttribute('transform','translate('+b.hx.toFixed(2)+' '+(b.hy+3).toFixed(2)+') rotate('+cur.mugTilt.toFixed(2)+')');
      [steamD,steamH].forEach(s=>s.forEach((e,i)=>{const f=((t*0.8+i*0.33)%1);e.setAttribute('y',-20-f*12);e.setAttribute('opacity',(0.75*(1-f)).toFixed(2))}));
      led.setAttribute('fill',(Math.sin(t*5)>0)?'#59f08a':'#2fbf63')}
    /* 행동 계획 */
    const LL=(cast.lines&&cast.lines.lobby)||{};
    const SAY={work:LL.work||['…'],think:LL.think||['…'],stretch:LL.stretch||['…'],idle:LL.idle||['…'],wave:LL.wave||['…']};
    const coffee=()=>[{p:'reach',d:1000,s:(LL.coffee||['☕ 커피 타임~'])[0]},{p:'lift',d:1000},{p:'sip',d:1900,s:(LL.coffee||['','후루룩… 크으~'])[1]},{p:'lift',d:800},{p:'reach',d:1000,hold:1},{p:'work',d:300}];
    const plan=()=>[{p:'work',d:6500,s:rnd(SAY.work)}].concat(coffee(),[{p:'work',d:5500,s:rnd(SAY.work)},{p:'think',d:3200,s:rnd(SAY.think)},{p:'work',d:5000},{p:'stretch',d:3400,s:rnd(SAY.stretch)},{p:'idle',d:3200,s:rnd(SAY.idle)}]);
    let queue=[{p:'wave',d:2600,s:rnd(SAY.wave)}].concat(plan());
    const bub=$('o_bubble');
    function say(s,ms){if(!s){bub.classList.remove('on');return}bub.textContent=s;bub.classList.add('on');spPlaceBubble(bub);bubbleOff=t+(ms||2600)/1000}
    function nextStep(){if(!queue.length)queue=plan();step=queue.shift();tgt=P[step.p];stepEnd=t+step.d/1000;if(step.s)say(step.s,Math.min(step.d,3400))}
    /* 성능: 사무실 캐릭터는 초당 약 24번만 그리고(느린 기기는 그리기 시간의 3배 간격), 탭이 숨겨졌으면 쉰다 */
    let last=0,lastR=0,costMs=0;function loop(ts){if(document.hidden){last=ts;raf=requestAnimationFrame(loop);return}if(last){const dt=Math.min(ts-last,64)/1000;t+=dt;if(!step||t>=stepEnd)nextStep();if(bubbleOff&&t>bubbleOff){say(null);bubbleOff=0}
      if(ts-lastR>=Math.max(41,costMs*3)){const rdt=Math.min(ts-lastR,100)/1000;lastR=ts;const q0=performance.now();render(rdt);costMs=costMs*.8+(performance.now()-q0)*.2}}last=ts;raf=requestAnimationFrame(loop)}
    $('o_cw').addEventListener('click',()=>{G.audio&&G.audio.sfx('tap');queue.unshift({p:'wave',d:1800,s:rnd(LL.poke||['앗!'])});stepEnd=0});
    /* 배경(통창 도시)은 책상 세트 위치에 맞춰 바닥선(fy)을 잡아 다시 그린다 */
    function drawBg(cwTop,cwH){cancelAnimationFrame(bgRaf);bgRaf=requestAnimationFrame(()=>{if(!host)return;const cv=$('o_bg');if(!cv)return;const hw=host.clientWidth,hh=host.clientHeight;if(!hw||!hh)return;
      G.engine.officeBg.draw(cv,mode,{w:Math.round(hw/2),h:Math.round(hh/2),fy:Math.round((cwTop+cwH*.52)/2)})})}
    /* 크기: 위(상태줄)와 아래(버튼) 사이에 책상 세트가 앉는다 */
    let top=56,bottom=150;
    function fit(tp,bt){if(tp!=null)top=tp;if(bt!=null)bottom=bt;const W=host.clientWidth,H=host.clientHeight-top-bottom;let w=Math.min(H*1.25,W*1.05)*.74;w=Math.max(w,150);$('o_sign').style.top=(top-30)+'px';
      const cw=$('o_cw');cw.style.bottom=bottom+'px';cw.style.width=w+'px';cw.style.height=(w/1.25)+'px';drawBg(host.clientHeight-bottom-w/1.25,w/1.25);
      /* 칸 크기가 바뀌면 도화지 CSS 크기도 따라간다(캔버스 내부 해상도는 200×160 고정) */}
    fitFn=()=>fit();window.addEventListener('resize',fitFn);
    api={say:say,fit:fit};fit();raf=requestAnimationFrame(loop);return O};
  return O})();
