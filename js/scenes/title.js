/* 타이틀 · 스토리 시청 질문 */
G.scene.title=(function(){
  const T={},ST=G.state,A=G.audio;
  /* 예전 웹판 타이틀: 크림색 벽·기둥·법원 문양·법대·타일 바닥(인물 없음). 로고는 가운데 위, 버튼은 그 아래. */
  /* 타이틀: 남색 포스터 배경 + 금색 사선 + 붉은 원 위에 살아 있는 세 인물(법정 배경은 숨김). 영문 SHAMELESS COURT가 중심, 한글은 붉은 리본 */
  const TS='<div class="tn"><div class="tn-desk"></div></div>',TB='<div class="tn-bg"></div><div class="tn-st"></div><div class="tn-circ"></div>';
  T.restore=function(){const s=G.engine.Stage,b=document.getElementById('tnb');if(b)b.remove();const j=s.slots.JUDGE;if(j&&j.dataset.t0)j.style.top=j.dataset.t0;if(s.bgCanvas)s.bgCanvas.style.display='';if(s.deskCanvas)s.deskCanvas.style.display=''};
  T.show=function(){G.engine.Director.abort();G.engine.dialog.hide();G.ui.hud(null);G.scene.office&&G.scene.office.stop();G.$('cine').innerHTML=TS;
    const s=G.engine.Stage;s.stageEl.classList.remove('rv','slowmo');['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>s.slots[r].style.opacity=1);G.ui.hudH=0;G.ui.dockH=0;
    try{s.setBackground('hd')}catch(e){}
    s.bgCanvas.style.display='none';s.deskCanvas.style.display='none';
    {const j=s.slots.JUDGE;if(!j.dataset.t0)j.dataset.t0=j.style.top;j.style.top=(parseFloat(j.dataset.t0)+125)+'px'}
    if(!document.getElementById('tnb')){const b=document.createElement('div');b.id='tnb';b.className='tn';b.innerHTML=TB;s.stageEl.insertBefore(b,s.stageEl.firstChild)}
    try{s.pose('JUDGE','main',{snap:true});s.pose('PROSECUTOR','point',{snap:true});s.pose('LAWYER','smug',{snap:true});s.expr('JUDGE','neutral');s.expr('PROSECUTOR','angry');s.expr('LAWYER','smirk')}catch(e){}
    s.shot(s.vw<s.vh?{cx:640,cy:350,w:780,h:860*s.vh/s.vw}:{cx:640,cy:372,w:1180,h:664},{dur:0});
    const scr=G.ui.screen('<div class="title-wrap"><div class="tn-top"><div class="tn-e1">SHAMELESS</div><div class="tn-e2">COURT</div><div class="tn-rb">이불킥 법정</div></div>'
      +'<div class="tn-low"><div class="tn-sub">― 내 흑역사를 AI 법정이 재판해 드립니다 ―</div><div class="menu"><button class="btn main big" id="t_start">▶ 시  작</button><button class="btn big" id="t_story">📖 스토리 보기'+(ST.data.story_seen?'':' ✨')+'</button></div></div></div>','title');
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
