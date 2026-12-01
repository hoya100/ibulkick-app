/* 로비 배경 장면 "한유리 법률사무소": 도시 스카이라인(시간대별 하늘) + 책상에서 노트북 치고·커피 마시고·기지개 켜는 한유리.
   옛 웹판 로비를 새 틀로 옮김. #cine 안에 그려지고, 위쪽 칩·아래쪽 버튼은 lobby.js 가 올린다. */
G.scene.office=(function(){
  const O={},NS='http://www.w3.org/2000/svg',CX=100,INK='#0d0f26',SL=[CX-33,102],SR=[CX+33,102],L1=24,L2=24.5;
  let host=null,raf=0,fitFn=null,api=null;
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
    host.innerHTML='<div id="o_sky"></div><div id="o_stars"></div><div id="o_sun"></div>'
      +'<div class="o-cloud" style="top:14%;--d:90s;animation-delay:-20s"></div><div class="o-cloud" style="top:26%;--d:120s;animation-delay:-70s"></div><div class="o-cloud" style="top:8%;--d:105s;animation-delay:-45s"></div>'
      +'<svg id="o_city" viewBox="0 0 400 100" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges"></svg>'
      +'<div id="o_plaza"></div><div id="o_papers"></div><div id="o_sign"></div>'
      +'<div id="o_cw"><canvas id="o_fig"></canvas><svg id="o_desk" viewBox="0 0 200 160" shape-rendering="crispEdges"></svg><div id="o_bubble"></div></div>'
      +'<div id="o_vig"></div>';
    const cast=G.data.cast.LAWYER,city=$('o_city'),desk=$('o_desk');
    const h=new Date().getHours();host.className='office '+((h>=6&&h<17)?'day':(h>=17&&h<20)?'dusk':'night');
    if(host.classList.contains('night'))$('o_sun').style.boxShadow='inset -14px -4px 0 #26306f,0 0 30px #fff3b0';
    $('o_sign').innerHTML='🏛️ '+G.esc(cast.name)+' 법률사무소 · <b>영업 중</b>';
    /* 스카이라인 */
    const blds=[[0,40,34,60],[30,52,26,48],[52,34,30,66],[78,46,28,54],[300,44,30,56],[326,30,28,70],[350,50,26,50],[372,38,28,62]];
    blds.forEach((b,i)=>{E('rect',{class:i%2?'b2':'b1',x:b[0],y:b[1],width:b[2],height:b[3]},city);
      for(let wy=b[1]+6;wy<b[1]+b[3]-6;wy+=10)for(let wx=b[0]+4;wx<b[0]+b[2]-4;wx+=8)if(((wx*7+wy*3+i)%5)!==0)E('rect',{class:'w',x:wx,y:wy,width:4,height:5},city)});
    E('rect',{class:'b2',x:140,y:36,width:120,height:64},city);E('rect',{class:'b1',x:150,y:30,width:100,height:70},city);
    E('rect',{class:'b2',x:176,y:14,width:48,height:16},city);E('rect',{class:'b1',x:184,y:6,width:32,height:10},city);E('rect',{class:'ink',x:198,y:0,width:4,height:8},city);
    E('circle',{cx:200,cy:52,r:11,fill:'#1f5ea8',stroke:'#e8b84a','stroke-width':2},city);
    for(let i=0;i<6;i++)E('rect',{class:'b2',x:152+i*18,y:68,width:5,height:32},city);
    E('rect',{class:'ink',x:188,y:78,width:24,height:22},city);E('rect',{class:'b2',x:146,y:64,width:108,height:4},city);
    /* 떨어지는 종이 */
    for(let i=0;i<12;i++){const e=G.el('div','o-paper','',$('o_papers'));e.style.left=(Math.random()*96)+'%';e.style.setProperty('--fd',(11+Math.random()*9)+'s');e.style.setProperty('--fl',(-Math.random()*16)+'s')}
    /* 인물(픽셀 도화지) + 책상·노트북·머그잔(SVG) */
    const hdF=hdBuildFigure('LAWYER'),cv=$('o_fig');cv.width=200;cv.height=160;const hdCtx=cv.getContext('2d');hdCtx.imageSmoothingEnabled=false;
    const gDesk=E('g',{},desk),gMugDesk=E('g',{},desk),gMugHand=E('g',{},desk);
    A(gDesk,0,138,200,22,'#8a5a34');A(gDesk,0,138,200,4,'#b88555');A(gDesk,0,154,200,6,'#6e4526');
    R(gDesk,-26,146,52,9,'#ffd23f',OUT);E('text',{x:CX,y:153,'font-size':6,'text-anchor':'middle',fill:INK,'font-weight':'bold'},gDesk).textContent=cast.name+' 법률사무소';
    R(gDesk,-30,112,60,28,'#cfd3e6',OUT);R(gDesk,-27,115,54,22,'#e6e9f5');R(gDesk,-34,139,68,3,'#9aa0bb');
    E('text',{x:CX,y:132,'font-size':15,'text-anchor':'middle'},gDesk).textContent='⚖';
    const led=R(gDesk,24,117,3,3,'#59f08a');
    R(gDesk,-92,132,28,6,'#fff',OUT);R(gDesk,-90,127,26,6,'#f3f3ff',OUT);R(gDesk,-58,124,9,14,'#4aa8ff',OUT);R(gDesk,-56,118,2,8,'#d2336b');R(gDesk,-53,119,2,7,'#222');
    function mug(g){A(g,-7,-14,14,14,'#efe6cc',OUT);A(g,7,-11,4,8,'#efe6cc',OUT);A(g,-5,-12,10,3,'#5a2d0c');const st=[];for(let i=0;i<3;i++)st.push(A(g,-4+i*4,-20,2,4,'#fff',{opacity:.7}));return st}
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
    let last=0;function loop(ts){if(last){const dt=Math.min(ts-last,64)/1000;t+=dt;if(!step||t>=stepEnd)nextStep();if(bubbleOff&&t>bubbleOff){say(null);bubbleOff=0}render(dt)}last=ts;raf=requestAnimationFrame(loop)}
    $('o_cw').addEventListener('click',()=>{G.audio&&G.audio.sfx('tap');queue.unshift({p:'wave',d:1800,s:rnd(LL.poke||['앗!'])});stepEnd=0});
    /* 크기: 위(상태줄)와 아래(버튼) 사이에 책상 세트가 앉는다 */
    let top=56,bottom=150;
    function fit(tp,bt){if(tp!=null)top=tp;if(bt!=null)bottom=bt;const W=host.clientWidth,H=host.clientHeight-top-bottom;{const ct=$('o_city');if(ct){if(W<host.clientHeight){ct.setAttribute('preserveAspectRatio','xMidYMax meet');ct.style.height=Math.round(W*.34)+'px'}else{ct.setAttribute('preserveAspectRatio','xMidYMax slice');ct.style.height=''}}}let w=Math.min(H*1.25,W*1.05)*.74;w=Math.max(w,150);$('o_sign').style.top=(top-30)+'px';
      const cw=$('o_cw');cw.style.bottom=bottom+'px';cw.style.width=w+'px';cw.style.height=(w/1.25)+'px';
      /* 칸 크기가 바뀌면 도화지 CSS 크기도 따라간다(캔버스 내부 해상도는 200×160 고정) */}
    fitFn=()=>fit();window.addEventListener('resize',fitFn);
    api={say:say,fit:fit};fit();raf=requestAnimationFrame(loop);return O};
  return O})();
