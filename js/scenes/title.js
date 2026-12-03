/* 타이틀 · 스토리 시청 질문 */
G.scene.title=(function(){
  const T={},ST=G.state,A=G.audio;
  /* 타이틀 3종: 사용자가 고른 시안. 기본은 1번, ?t=2 / ?t=3 으로 미리보기(선택은 localStorage ibk_title). 문구는 모두 "수치심은 법정에서 심판받는다" */
  const TAG='― 수치심은 법정에서 심판받는다 ―';
  const TS='<div class="tn"><div class="tn-tint"></div><div class="tn-beam"></div><div class="tn-dots"></div></div>';
  function variant(){let v='';try{v=(new URLSearchParams(location.search)).get('t')||localStorage.getItem('ibk_title')||''}catch(e){}return /^[123]$/.test(v)?v:'2'}
  /* 인물 위치: 차냉정·한유리를 가운데로 28 모아서 좌우가 잘리지 않게 하고, 끝날 때 원래 자리로 되돌린다 */
  const SH={PROSECUTOR:50,LAWYER:-50};
  function shift(on){const s=G.engine.Stage;for(const r in SH){const e=s.slots[r];if(!e)continue;if(!e.dataset.l0)e.dataset.l0=e.style.left;e.style.left=on?(parseFloat(e.dataset.l0)+SH[r])+'px':e.dataset.l0;
      /* 검사·변호사는 판사 법대보다 앞(위 층)에 두고, 자기 책상 윗면 아래만 잘라 책상에 가려진 것처럼 보이게 한다 */
      e.style.zIndex=on?'3':'';e.style.clipPath=on?'inset(0 0 23px 0)':''}
    if(s.deskCanvas)s.deskCanvas.style.zIndex=on?'2':''}
  T.restore=function(){const b=document.getElementById('tnb');if(b)b.remove();try{shift(false)}catch(e){}};
  T.show=function(){G.engine.Director.abort();G.engine.dialog.hide();G.ui.hud(null);G.scene.office&&G.scene.office.stop();G.$('cine').innerHTML=TS;
    const s=G.engine.Stage,v=variant();s.stageEl.classList.remove('rv','slowmo');['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>s.slots[r].style.opacity=1);G.ui.hudH=0;G.ui.dockH=0;
    try{s.setBackground('hd')}catch(e){}
    try{shift(true)}catch(e){}
    try{s.pose('JUDGE','main',{snap:true});s.pose('PROSECUTOR','point',{snap:true});s.pose('LAWYER','smug',{snap:true});s.expr('JUDGE','neutral');s.expr('PROSECUTOR','angry');s.expr('LAWYER','smirk')}catch(e){}
    s.shot(s.vw<s.vh?{cx:640,cy:340,w:780,h:780*s.vh/s.vw}:{cx:640,cy:285,w:1060,h:596},{dur:0});
    const en=v!=='2',top='<div class="tn-top"><div class="tn-seal">法</div><div class="tn-k">이불킥</div><div class="tn-w">법정</div><div class="tn-en">SHAMELESS COURT</div><div class="tn-e1">SHAMELESS</div><div class="tn-e2">COURT</div><div class="tn-rb">이불킥 법정</div></div>';
    const scr=G.ui.screen('<div class="title-wrap tv-'+v+'">'+top
      +'<div class="tn-low"><div class="tn-sub">'+TAG+'</div><div class="menu"><button class="btn main big" id="t_start">'+(en?'▶ START':'▶ 시  작')+'</button><button class="btn big" id="t_story">📖 '+(en?'STORY':'스토리 보기')+(ST.data.story_seen?'':' ✨')+'</button></div></div></div>','title');
    G.$('cine').firstChild.className='tn tv-'+v;
    setTimeout(()=>{try{if(G.$('cine').querySelector('.tn'))s.shakeIt(9,260)}catch(e){}},420);
    scr.querySelector('#t_start').onclick=()=>{T.restore();A.unlock();A.sfx('ok');ST.resetRun();if(ST.data.story_guide)G.scene.lobby.show();else T.ask()};
    scr.querySelector('#t_story').onclick=()=>{T.restore();A.unlock();A.sfx('ok');ST.data.story_asked=true;ST.data.story_guide=true;ST.save();G.app.story()}};
  const BLK='<div style="position:absolute;inset:0;background:#000"></div>';
  const note=(h,body,btns)=>'<div class="title-wrap ask-wrap" style="animation:askin .6s both"><div style="font-size:52px">'+h[0]+'</div><div class="logo" style="font-size:clamp(22px,6.4vw,34px);letter-spacing:1px;line-height:1.35">'+h[1]+'</div>'
      +'<div class="logo-sub" style="letter-spacing:0;font-weight:500;color:#d8cfbf;line-height:1.75;background:none;border:0;box-shadow:none;padding:0;word-break:keep-all;text-wrap:balance;max-width:min(88vw,520px);margin:0 auto">'+body+'</div><div class="menu">'+btns+'</div></div>';
  /* 처음 한 번만: 스토리의 중요성 안내 → 보기/건너뛰기 */
  T.ask=function(){G.$('cine').innerHTML=BLK;
    const scr=G.ui.screen(note(['📖','스토리를 먼저 보시겠어요?'],'스토리에는 <b style="color:#ffe9a8">튜토리얼과 대부분의 규칙</b>이 담겨 있어요.<br>건너뛰면 재판이 막막할 수 있으니, 처음이라면 꼭 보시길 추천해요.<br><small style="opacity:.7">(약 3분 · 이 질문은 한 번만 나와요)</small>',
      '<button class="btn main big" id="a_yes">📖 스토리 보고 시작하기</button><button class="btn big" id="a_no">건너뛰기</button>'),'ask');
    scr.querySelector('#a_yes').onclick=()=>{A.sfx('ok');ST.data.story_asked=true;ST.data.story_guide=true;ST.save();G.app.story()};
    scr.querySelector('#a_no').onclick=()=>{A.sfx('tap');ST.data.story_asked=true;ST.data.story_guide=true;ST.save();T.skipped()}};
  T.skipped=function(){G.$('cine').innerHTML=BLK;
    const scr=G.ui.screen(note(['👌','알겠습니다!'],'스토리는 <b style="color:#ffe9a8">홈 화면 왼쪽의 📖 스토리 버튼</b>에서<br>언제든 다시 볼 수 있어요.',
      '<button class="btn main big" id="a_ok">⚖️ 홈으로 가기</button>'),'ask');
    scr.querySelector('#a_ok').onclick=()=>{A.sfx('ok');G.scene.lobby.show()}};
  return T})();
