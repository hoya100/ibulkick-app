/* 로비 + 소장 접수(입력) + 프로필·상점·설정. 로비는 "한 화면, 한 목적": 가운데 큰 [재판 개시] 버튼 하나, 정보는 상단 한 줄, 기능은 하단 탭. */
G.scene.lobby=(function(){
  const L={},C=G.cfg,ST=G.state,A=G.audio,S=()=>G.engine.Stage;
  let iv=null;
  const fmtT=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  function stageIdle(shot){const s=S();s.stageEl.classList.remove('rv','slowmo');['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>{s.slots[r].style.opacity=1;G.engine.Director.setExpr(r,'neutral')});
    s.pose('LAWYER','smug',{snap:true});s.pose('PROSECUTOR','main',{snap:true});s.pose('JUDGE','main',{snap:true});s.shot(shot||'WIDE',{dur:'slow'})}
  function pips(){let h='';for(let k=0;k<C.FEE_MAX;k++)h+='<i class="pip'+(k<ST.data.fee?' on':'')+'"></i>';return '<span class="pips">'+h+'</span>'}
  L.show=function(){G.engine.Director.abort();G.engine.dialog.hide();G.ui.hud(null);G.$('cover').style.opacity=0;ST.regen();
    const scr=G.ui.screen('','lobby');clearInterval(iv);G.scene.office.mount();
    const top=G.el('div','lobby-top','',scr),bot=G.el('div','lobby-bottom','',scr);
    const chips=G.el('div','','',top);chips.style.cssText='display:flex;gap:8px;flex-wrap:wrap;align-items:center;flex:1';
    function drawTop(){ST.regen();const p=ST.data.profile,r=C.rankInfo(p.rep),eta=ST.feeEta();
      chips.innerHTML='<span class="chip">'+r.icon+' <b>'+G.esc(ST.data.user_name)+'</b> · '+G.esc(r.name)+'</span><span class="chip">평판 <b>'+p.rep+'</b>'+(p.streak>=2?' 🔥'+p.streak:'')+'</span><span class="chip">⚖️ '+pips()+(eta!=null?' <span style="color:var(--c-text-dim)">'+fmtT(eta)+'</span>':'')+'</span>';
      const b=bot.querySelector('.start-btn');if(b)b.disabled=ST.data.fee<=0}
    const start=G.el('button','btn main big start-btn','⚖️ 재판 개시',bot);start.onclick=()=>{if(ST.data.fee<=0){G.ui.toast('💸 선임비가 바닥났어요! 🛒 상점에서 충전할 수 있어요.');A.sfx('no');return}A.sfx('ok');L.input()};
    const tabs=G.el('div','tabs','',bot);
    [['👤','프로필',L.profile],['🛒','상점',L.shop],['📖','스토리',()=>G.app.story()],['⚙️','설정',L.settings]].forEach(([ic,t,f])=>{const b=G.el('button','tab','<span class="ic">'+ic+'</span><span>'+t+'</span>',tabs);b.onclick=()=>{A.sfx('tap');f()}});
    drawTop();iv=setInterval(drawTop,1000);
    setTimeout(()=>G.scene.office.say(G.pick(C.TIPS),3600),3200);
    requestAnimationFrame(()=>{G.scene.office.fit(top.offsetHeight+16+44,bot.offsetHeight)})};
  L.hide=()=>{clearInterval(iv);iv=null;G.scene.office.stop();G.$('cine').innerHTML='';G.ui.clearScreen()};

  /* ---- 소장 접수(변명 입력 전 사건 접수) ---- */
  L.input=function(){clearInterval(iv);const scr=G.ui.screen('','input');scr.style.background='rgba(8,6,14,.82)';scr.style.overflow='auto';scr.style.display='flex';scr.style.pointerEvents='auto';
    const w=G.el('div','paper','<h2>소 장 접 수</h2><div class="sub">― 흑역사를 고발하라 ―</div>'
     +'<label>피고인 성명 (닉네임)</label><input class="field" id="in_name" maxlength="12" value="'+G.esc(ST.data.user_name)+'">'
     +'<label>흑역사 내용 (1,000자 제한)</label><textarea class="field" id="in_hist" rows="7" maxlength="1000" placeholder="예: 새벽 2시에 감성에 젖어 싸이월드 감성 글을 올렸습니다..." style="resize:none">'+G.esc(ST.run.history||'')+'</textarea>'
     +'<div class="note">※ 입력한 내용만 사실로 취급됩니다. 상황이 구체적일수록 공방이 더 정확해집니다. · 재판 1회에 변호사 선임비 1이 듭니다.<br>💡 '+G.esc(G.pick(C.TIPS))+'</div>'
     +'<div class="acts"><button class="btn" id="in_back">◀ 로비</button><button class="btn main" id="in_go">⚖️ 재판 개시</button></div>',scr);
    w.style.margin='auto';
    const name=w.querySelector('#in_name'),hist=w.querySelector('#in_hist'),go=w.querySelector('#in_go');
    w.querySelector('#in_back').onclick=()=>L.show();
    go.onclick=()=>{const h=hist.value.trim();if(!h){G.ui.toast('심판받을 흑역사 내용을 입력해 주세요!');return}if(ST.data.fee<=0){G.ui.toast('선임비가 없어요');return}
      const n=name.value.trim()||'익명의 피고인';ST.run.history=h;G.scene.lobby.hide();A.sfx('ok');G.scene.trial.start(n,h)}};

  /* ---- 프로필 ---- */
  L.profile=function(tab){tab=tab||'badge';const p=ST.data.profile,r=C.rankInfo(p.rep);
    const pct=r.next==null?100:Math.round(Math.min((p.rep-r.cur)/(r.next-r.cur),1)*100);
    let html='<h2>👤 내 프로필</h2><div class="rec"><b>'+r.icon+' '+G.esc(r.name)+'</b> · 평판 '+p.rep+(r.next!=null?' <span class="sub">(다음 랭크까지 '+(r.next-p.rep)+')</span>':'')+'<div class="bar2" style="margin:8px 0"><i style="width:'+pct+'%"></i></div>'
      +'<span class="sub">연승 🔥'+(p.streak||0)+' · 무죄 '+p.wins+' / 재판 '+p.trials+' · 칭호 '+p.badges.length+'</span></div>'
      +'<div class="seg"><button class="btn '+(tab==='badge'?'on':'')+'" id="tb1">🎖️ 칭호</button><button class="btn '+(tab==='rec'?'on':'')+'" id="tb2">📚 흑역사 기록</button></div><div style="margin-top:10px">';
    if(tab==='badge'){html+=p.badges.length?p.badges.slice().reverse().map(b=>'<div class="rec">'+G.esc(b)+'</div>').join(''):'<div class="sub">아직 받은 칭호가 없습니다. 첫 재판을 받아 보세요!</div>'}
    else{html+=p.records.length?p.records.slice().reverse().map((rc,i)=>{const v=rc.verdict;return '<div class="rec"><b>'+G.esc(rc.ts)+' · '+G.esc(C.RULING_LABEL[v.ruling])+' · '+G.esc(v.badge)+'</b><br>죄목 '+G.esc(v.crime)+'<br>선고 '+G.esc(v.sentence)+'<br><span class="sub">흑역사: '+G.esc(rc.history.slice(0,80))+(rc.history.length>80?'…':'')+'</span><br><button class="btn sm" data-i="'+(p.records.length-1-i)+'" style="margin-top:6px">▶ 판결 다시 보기</button></div>'}).join(''):'<div class="sub">아직 기록이 없습니다.</div>'}
    html+='</div><div class="sub" style="margin-top:10px">랭크 기준: 👑 이불킥 청정수 200↑ · 🟢 정상인 120↑ · 🟡 새벽 감성러 60↑ · 🟠 이불킥 장인 20↑ · 🔴 인간 흑역사 박물관</div><div class="acts"><button class="btn" id="pf_close">닫기</button></div>';
    const m=G.ui.modal(html);m.querySelector('#tb1').onclick=()=>L.profile('badge');m.querySelector('#tb2').onclick=()=>L.profile('rec');m.querySelector('#pf_close').onclick=G.ui.closeModal;
    m.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const rc=p.records[+b.dataset.i];G.ui.closeModal();L.hide();ST.run.case_name=rc.name;G.scene.verdict.show(G.scene.trial.cardData(rc.verdict),rc.res,{live:false})})};

  /* ---- 상점(선임비 충전) ---- */
  L.shop=function(){ST.regen();const full=ST.data.fee>=C.FEE_MAX,eta=ST.feeEta();
    const m=G.ui.modal('<h2>🛒 상점</h2><div class="rec"><b>⚖️ 변호사 선임비 '+ST.data.fee+'/'+C.FEE_MAX+'</b><br><span class="sub">⏳ 자동 충전: 10분마다 +1'+(eta!=null?' (다음 +1까지 '+fmtT(eta)+')':'')+'</span></div>'
     +'<div class="rec"><b>📺 광고 보고 충전 (+1)</b><br><span class="sub">연출용 가상 광고입니다. 4초 뒤 충전됩니다.</span><br><button class="btn sm" id="sp_ad" style="margin-top:6px" '+(full?'disabled':'')+'>광고 보기</button><div class="bar2" id="sp_bar" style="margin-top:8px;display:none"><i style="width:0"></i></div></div>'
     +'<div class="rec"><b>🎁 오늘의 출석 보상 (+1)</b><br><button class="btn sm" id="sp_daily" style="margin-top:6px" '+(full||ST.dailyClaimed()?'disabled':'')+'>'+(ST.dailyClaimed()?'오늘은 이미 받았습니다':'보상 받기')+'</button></div>'
     +'<div class="rec">🔒 선임비 3개 팩 · 법정 스킨 · 캐릭터 의상 · 시즌 패스<br><span class="sub">앱 출시 후 열려요! (현재는 결제가 없는 데모입니다)</span></div><div class="acts"><button class="btn" id="sp_close">닫기</button></div>');
    m.querySelector('#sp_close').onclick=()=>{G.ui.closeModal();if(G.$('screen').querySelector('.lobby'))L.show()};
    m.querySelector('#sp_daily').onclick=()=>{if(ST.claimDaily()){G.ui.toast('🎁 출석 보상! 선임비 +1');A.sfx('ok');L.shop()}};
    m.querySelector('#sp_ad').onclick=e=>{const bar=m.querySelector('#sp_bar'),i=bar.querySelector('i');e.target.disabled=true;bar.style.display='block';let t=0;const tv=setInterval(()=>{t++;i.style.width=(t*2.5)+'%';if(t>=40){clearInterval(tv);ST.addFee(1);G.ui.toast('✅ 변호사 선임비가 +1 충전되었습니다!');A.sfx('ok');L.shop()}},100)}};

  /* ---- 설정 ---- */
  L.settings=function(){const s=ST.data.settings;
    const seg=(k,opts)=>'<div class="seg">'+opts.map(o=>'<button class="btn '+(s[k]===o[0]?'on':'')+'" data-k="'+k+'" data-v="'+o[0]+'">'+o[1]+'</button>').join('')+'</div>';
    const m=G.ui.modal('<h2>⚙️ 설정</h2><div class="row"><span>닉네임</span><input class="field" id="st_nick" maxlength="12" value="'+G.esc(ST.data.user_name)+'" style="max-width:190px;padding:6px 10px"></div>'
     +'<div class="row"><span>🔊 효과음</span>'+seg('sound',[[true,'켜짐'],[false,'꺼짐']])+'</div><div class="row"><span>⌨️ 대사 속도</span>'+seg('speed',[['느리게','느리게'],['보통','보통'],['빠르게','빠르게']])+'</div>'
     +'<div class="row"><span>📳 화면 흔들림</span>'+seg('shake',[[true,'켜짐'],[false,'줄임']])+'</div><div class="sub">효과음·속도는 바로 적용돼요. 흔들림을 줄이면 멀미가 덜해요.</div><hr>'
     +'<div class="row"><span>🏠 타이틀 화면</span><button class="btn sm" id="st_title">이동</button></div><div class="row"><span>🧹 기록 초기화</span><button class="btn sm danger" id="st_reset">초기화</button></div><div class="acts"><button class="btn main" id="st_close">저장하고 닫기</button></div>');
    m.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;let v=b.dataset.v;if(v==='true')v=true;else if(v==='false')v=false;s[k]=v;A.muted=!s.sound;G.engine.dialog.speed=C.SPEED_MS[s.speed]||30;ST.save();b.parentNode.querySelectorAll('.btn').forEach(x=>x.classList.toggle('on',x===b))});
    const rs=m.querySelector('#st_reset');rs.onclick=()=>{if(!rs.dataset.sure){rs.dataset.sure=1;rs.textContent='정말 지울까요?';return}ST.resetAll();G.ui.closeModal();G.ui.toast('🧹 기록이 초기화되었습니다.');L.show()};
    m.querySelector('#st_title').onclick=()=>{G.ui.closeModal();G.app.title()};
    m.querySelector('#st_close').onclick=()=>{const n=m.querySelector('#st_nick').value.trim();if(n)ST.data.user_name=n;ST.save();G.ui.closeModal();if(G.$('screen').querySelector('.lobby'))L.show()}};
  return L})();
