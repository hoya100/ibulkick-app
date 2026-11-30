/* ===== 무대(Stage): 월드 + 캐릭터 + 카메라 =====
   - 월드: 핵심 장면 1280×720 + 사방 확장(2000×2400). 어떤 화면비에서도 빈 곳이 없다.
   - 카메라: 좌표를 직접 쓰지 않고 "찍고 싶은 상자(box: 중심·가로·세로)"를 정한다. 화면비에 맞춰 자동으로 배율·중심을 계산(자동 프레이밍).
   - 앵커: 캐릭터 머리·책상 위치는 배경 데이터(seats)와 스프라이트 규격에서 계산 → 캐릭터·배경이 바뀌어도 구도 유지. */
G.engine.Stage=(function(){
  const S={figs:{},slots:{},cam:{cx:640,cy:400,w:1300,h:700,angle:0},shake:{x:0,y:0},bgId:'photo',vw:1,vh:1,shotName:'WIDE'};
  const ROLES=['LAWYER','PROSECUTOR','JUDGE'];
  const DUR={cut:0,fast:350,normal:700,slow:1400};

  /* ---- 앵커 계산 (핵심 장면 좌표계, OX/OY 더하기 전) ---- */
  S.anchor=function(key){
    const B=G.data.backgrounds[S.bgId],sp=G.data.sprite,seat=B.seats[key];
    const k=seat.k||1,bottom=seat.bottom||(B.deskTopY+18),headCy=bottom-(sp.logicalH-sp.headY)*sp.unit*k;
    return {x:seat.x,bottom,k,head:{x:seat.x,y:headCy},desk:{x:seat.x,y:B.deskTopY}}};
  /* ---- 샷 라이브러리: 이름 → 상자. 값은 앵커에서 계산 ---- */
  /* 샷은 "멀찍이" 잡는다: 스프라이트가 화면에서 1.7배 넘게 커지면 도트가 보이므로, 얼굴 샷도 상자 가로를 790×(캐릭터 배율) 이상으로 둔다. fit()에서도 최대 배율을 제한한다. */
  const SHOTS={
    WIDE:()=>({cx:640,cy:360,w:1280,h:720}),
    LAWYER:()=>face('LAWYER',790),PROSECUTOR:()=>face('PROSECUTOR',790),JUDGE:()=>face('JUDGE',790),
    LAWYER_CLOSE:()=>face('LAWYER',640),PROSECUTOR_CLOSE:()=>face('PROSECUTOR',640),JUDGE_CLOSE:()=>face('JUDGE',640),
    DUO_PJ:()=>duo('PROSECUTOR','JUDGE'),DUO_JL:()=>duo('JUDGE','LAWYER'),DUO_PL:()=>duo('PROSECUTOR','LAWYER'),
    LAWYER_EXIT:()=>{const a=S.anchor('LAWYER');return {cx:a.x+120,cy:a.head.y+70,w:640,h:360}},
    DESKS:()=>({cx:640,cy:420,w:1100,h:620})
  };
  function face(r,f){const a=S.anchor(r),w=f*a.k;return {cx:a.head.x,cy:a.head.y+70*a.k,w,h:w*.5625}}
  function duo(k1,k2){const a=S.anchor(k1),b=S.anchor(k2),w=Math.abs(b.x-a.x)+520;return {cx:(a.x+b.x)/2,cy:Math.min(a.head.y,b.head.y)+110,w,h:w*.5625}}
  S.shots=SHOTS;

  /* ---- 상자 → 실제 변환(배율·이동) ---- */
  function fit(box){
    const Wd=G.engine.WORLD,vw=S.vw,vh=S.vh,P=S.pad();           // P: 대사창·HUD가 차지하는 위/아래 영역(px). 그 밖의 "보이는 영역"에 상자를 맞춘다
    const eh=vh-P.top-P.bottom;
    let s=Math.min(vw/box.w,eh/box.h);
    s=Math.min(s,S.maxS||2.0);s=Math.max(s,vw/Wd.EW,vh/Wd.EH);                   // 월드 밖이 보이지 않게
    /* 보이는 영역의 중심이 화면 중심에서 벗어난 만큼, 카메라 중심을 반대로 옮긴다 */
    const off=((P.top+eh/2)-vh/2)/s;
    const halfW=vw/s/2,halfH=vh/s/2;
    let cx=Wd.OX+box.cx,cy=Wd.OY+box.cy-off;
    cx=G.clamp(cx,halfW,Wd.EW-halfW);cy=G.clamp(cy,halfH,Wd.EH-halfH);
    return {s,cx,cy}}
  /* 화면 종류별 가림 영역: 세로 화면은 아래 28%를 대사창 자리로 비워 둔다. (1-b에서 실제 UI 높이로 대체) */
  S.pad=function(){const u=G.ui||{};return {top:u.hudH||0,bottom:u.dockH||0}};
  S.refit=function(){apply()};
  function apply(){
    const f=fit(S.cam),W=S.world,ang=S.cam.angle||0;
    const tx=S.vw/2-f.cx*f.s+S.shake.x,ty=S.vh/2-f.cy*f.s+S.shake.y;
    W.style.transform='translate('+tx.toFixed(2)+'px,'+ty.toFixed(2)+'px) scale('+f.s.toFixed(4)+')'+(ang?' rotate('+ang+'deg)':'');
    W.style.transformOrigin=ang?(f.cx+'px '+f.cy+'px'):'0 0';
    if(ang){W.style.transform='translate('+(S.vw/2-f.cx*f.s+S.shake.x).toFixed(2)+'px,'+(S.vh/2-f.cy*f.s+S.shake.y).toFixed(2)+'px) scale('+f.s.toFixed(4)+') rotate('+ang+'deg)';W.style.transformOrigin='0 0'}
    S.scale=f.s}
  S.resize=function(){S.vw=S.stageEl.clientWidth;S.vh=S.stageEl.clientHeight;apply()};

  /* ---- 샷 이동: 표준 시간(cut/fast/normal/slow)과 이징 ---- */
  let tw=null;
  S.shot=function(name,o){o=o||{};const box=typeof name==='string'?SHOTS[name]():name;S.shotName=typeof name==='string'?name:'custom';
    const dur=typeof o.dur==='number'?o.dur:(DUR[o.dur||'normal']);const ease=G.ease[o.ease||'inOut'],ang1=o.angle||0;
    if(tw)tw.cancel=true;
    if(!dur){S.cam=Object.assign({},box,{angle:ang1});apply();return Promise.resolve()}
    const a=Object.assign({},S.cam),t0=performance.now(),me={cancel:false};tw=me;
    return new Promise(res=>{(function step(now){if(me.cancel){res();return}
      const p=G.clamp((now-t0)/dur,0,1),e=ease(p);
      /* 가로·세로는 로그 보간(줌이 일정한 속도로 느껴짐) */
      S.cam={cx:G.lerp(a.cx,box.cx,e),cy:G.lerp(a.cy,box.cy,e),w:Math.exp(G.lerp(Math.log(a.w),Math.log(box.w),e)),h:Math.exp(G.lerp(Math.log(a.h),Math.log(box.h),e)),angle:G.lerp(a.angle||0,ang1,e)};
      apply();if(p<1)requestAnimationFrame(step);else res()})(t0)})};
  S.shakeIt=function(power,ms){power=power||8;ms=ms||300;const t0=performance.now();(function st(now){const p=(now-t0)/ms;if(p>=1){S.shake={x:0,y:0};apply();return}const k=(1-p)*power;S.shake={x:(Math.random()-.5)*2*k,y:(Math.random()-.5)*2*k};apply();requestAnimationFrame(st)})(t0)};

  /* ---- 초기화 ---- */
  S.init=function(stageEl,bgId){
    S.stageEl=stageEl;S.bgId=bgId||'classic';const Wd=G.engine.WORLD,B=G.data.backgrounds[S.bgId],sp=G.data.sprite;
    const world=document.createElement('div');world.id='world';world.style.width=Wd.EW+'px';world.style.height=Wd.EH+'px';stageEl.appendChild(world);S.world=world;
    S.bgCanvas=G.engine.bg.build(S.bgId);world.appendChild(S.bgCanvas);
    ROLES.forEach(k=>{const a=S.anchor(k),el=document.createElement('div');el.className='slot';el.dataset.role=k;
      const sw=sp.slotW*a.k,sh=sp.slotH*a.k;el.style.width=sw+'px';el.style.height=sh+'px';el.style.left=(Wd.OX+a.x-sw/2)+'px';el.style.top=(Wd.OY+a.bottom-sh)+'px';
      world.appendChild(el);el.dataset.l0=el.style.left;S.slots[k]=el;S.figs[k]=buildBust(el,k)});
    S.deskCanvas=G.engine.bg.buildDesks(S.bgId);world.appendChild(S.deskCanvas);
    G.engine.fx.init(world,B);
    window.addEventListener('resize',S.resize);S.resize();
    return S};
  S.setBackground=function(id){S.bgId=id;const B=G.data.backgrounds[id];
    const nb=G.engine.bg.build(id);S.world.replaceChild(nb,S.bgCanvas);S.bgCanvas=nb;
    const nd=G.engine.bg.buildDesks(id);S.world.replaceChild(nd,S.deskCanvas);S.deskCanvas=nd;
    G.engine.fx.setBackground(B);apply()};
  S.pose=(k,n,o)=>S.figs[k].pose(n,Object.assign({snap:false},o||{}));
  S.expr=(k,n)=>{S.figs[k].setExpr(n);S.figs[k].redraw()};
  S.talk=(k,on)=>S.figs[k].setTalking(on);
  return S})();
