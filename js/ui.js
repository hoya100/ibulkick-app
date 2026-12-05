/* 공통 화면 도구: 전체 화면 전환(screen), 모달, 토스트, HUD/대사창 영역 높이 보고(카메라가 이 영역을 피해 구도를 잡는다) */
G.ui=(function(){
  const U={hudH:0,dockH:0};
  U.screen=function(html,cls){const host=G.$('screen');host.innerHTML='';const s=G.el('div','scr '+(cls||''),html,host);return s};
  /* 로비(홈·탭 화면)가 법정 장면을 완전히 덮고 있으면 뒤의 캐릭터·효과는 그릴 필요가 없다(모바일 성능) */
  U.stageCovered=()=>!!document.querySelector('#screen>.scr.lobby,#screen>.scr.pg');
  U.watchCover=()=>{const sc=document.getElementById('screen'),st=document.getElementById('world');if(!sc||!st||!window.MutationObserver)return;
    const f=()=>{st.style.visibility=U.stageCovered()?'hidden':''};new MutationObserver(f).observe(sc,{childList:true});f()};
  U.clearScreen=()=>{G.$('screen').innerHTML=''};
  U.modal=function(html,cls){const m=G.$('modal');m.innerHTML='<div class="mbox '+(cls||'')+'">'+html+'</div>';m.classList.add('on');return m.firstChild};
  U.closeModal=()=>{const m=G.$('modal');m.classList.remove('on');m.innerHTML=''};
  let tt=null;U.toast=function(msg,top){const t=G.$('toast');t.textContent=msg;t.classList.toggle('top',!!top);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)};
  /* 하단 영역/상단 영역이 차지하는 높이를 카메라에 알린다 → 구도가 대사창에 가려지지 않는다 */
  U.measure=function(){const d=G.$('dock'),h=G.$('hud');const vh=window.innerHeight;
    U.dockH=d&&d.firstElementChild?Math.min(vh*.5,d.offsetHeight+16):0;U.hudH=h&&h.firstElementChild?h.offsetHeight+10:0;
    if(G.engine.Stage.refit)G.engine.Stage.refit()};
  U.dock=function(node){const d=G.$('dock');d.innerHTML='';if(node)d.appendChild(node);requestAnimationFrame(U.measure)};
  U.hud=function(node){const h=G.$('hud');h.innerHTML='';if(node)h.appendChild(node);requestAnimationFrame(U.measure)};
  window.addEventListener('resize',()=>requestAnimationFrame(U.measure));
  return U})();
