/* 타이틀 · 스토리 시청 질문 */
G.scene.title=(function(){
  const T={},ST=G.state,A=G.audio;
  /* 예전 웹판 타이틀: 크림색 벽·기둥·법원 문양·법대·타일 바닥(인물 없음). 로고는 가운데 위, 버튼은 그 아래. */
  const TS='<div class="ts"><div class="ts-wall"></div><div class="ts-pil l"></div><div class="ts-pil r"></div><div class="ts-seal">法</div><div class="ts-bench"></div><div class="ts-floor"></div><div class="ts-crt"></div><div class="ts-copy">모든 캐릭터·세계관·그래픽은 이 게임을 위해 새로 창작한 오리지널입니다</div></div>';
  T.show=function(){G.engine.Director.abort();G.engine.dialog.hide();G.ui.hud(null);G.scene.office&&G.scene.office.stop();G.$('cine').innerHTML=TS;
    const s=G.engine.Stage;s.stageEl.classList.remove('rv','slowmo');['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>s.slots[r].style.opacity=1);G.ui.hudH=0;G.ui.dockH=0;
    const scr=G.ui.screen('<div class="title-wrap"><div><div class="logo">이불킥<br>법정</div><div class="logo-sub">― 내 흑역사를 AI 법정이 재판해 드립니다 ―</div></div>'
      +'<div class="menu"><button class="btn main big" id="t_start">▶ 시  작</button><button class="btn big" id="t_story">📖 스토리 보기'+(ST.data.story_seen?'':' ✨')+'</button></div></div>','title');
    scr.querySelector('#t_start').onclick=()=>{A.unlock();A.sfx('ok');ST.resetRun();if(ST.data.story_asked)G.scene.lobby.show();else T.ask()};
    scr.querySelector('#t_story').onclick=()=>{A.unlock();A.sfx('ok');ST.data.story_asked=true;ST.save();G.app.story()}};
  T.ask=function(){G.$('cine').innerHTML=TS;const scr=G.ui.screen('<div class="title-wrap"><div style="font-size:54px">📖</div><div class="logo" style="font-size:clamp(24px,7vw,38px);letter-spacing:2px">스토리를 보시겠습니까?</div>'
      +'<div class="logo-sub" style="letter-spacing:0;font-weight:500;color:#c9bfae">이 질문은 한 번만 나와요.<br>처음이라면 스토리를 추천해요!</div>'
      +'<div class="menu"><button class="btn main big" id="a_yes">📖 스토리 보고 시작하기</button><button class="btn big" id="a_no">⚡ 바로 재판장으로 가기</button></div></div>','ask');
    scr.querySelector('#a_yes').onclick=()=>{ST.data.story_asked=true;ST.save();G.app.story()};
    scr.querySelector('#a_no').onclick=()=>{ST.data.story_asked=true;ST.save();G.scene.lobby.show()}};
  return T})();
