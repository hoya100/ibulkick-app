/* 로비 허브: 홈(한유리 사무실) + 하단 탭(편성/상점/도감/사무소) + 전체 화면 페이지(프로필/설정). 팝업 대신 "화면 이동" 구조. 소장 접수(변명 입력)는 별도 전체 화면. */
G.scene.lobby=(function(){
  const L={},C=G.cfg,ST=G.state,A=G.audio,S=()=>G.engine.Stage;
  let iv=null;
  const fmtT=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  const coin=()=>ST.data.coin||0;
  function pips(){let h='';for(let k=0;k<C.FEE_MAX;k++)h+='<i class="pip'+(k<ST.data.fee?' on':'')+'"></i>';return '<span class="pips">'+h+'</span>'+(ST.data.fee>C.FEE_MAX?'<b style="color:#ffd36a">+'+(ST.data.fee-C.FEE_MAX)+'</b>':'')}
  function wallet(){ST.regen();const eta=ST.feeEta();
    return '<button class="chip wl" data-go="shop">⚖️ '+pips()+(eta!=null?'<small>'+fmtT(eta)+'</small>':'')+'<em>＋</em></button><span class="chip wl">🪙 <b>'+coin()+'</b></span><span class="chip wl">🔨 <b>'+ST.gold()+'</b></span>'}
  function leave(){clearInterval(iv);iv=null;G.scene.office.stop();G.$('cine').innerHTML='';G.engine.Director.abort();G.engine.dialog.hide();G.ui.hud(null);G.$('cover').style.opacity=0}
  function tick(fn){clearInterval(iv);iv=setInterval(fn,1000)}
  const TABS=[['home','🏠','홈'],['chars','🎭','캐릭터'],['shop','🛒','상점'],['dex','📚','도감']];
  const INTRO={chars:['🎭','캐릭터','판사·변호사·검사와 친해지는 곳이에요.',['<b>인물</b> — 호감도를 올리면 프로필·에피소드가 열려요','<b>🎒 장비</b> — 뽑기로 얻은 조수·조명과 아이템을 고르는 곳']],
    shop:['🛒','상점','재판에 필요한 걸 사고 뽑는 곳이에요.',['<b>상점</b> — 변호사 선임비 충전, 법정 아이템 구매','<b>뽑기</b> — 조수·조명을 얻어요 (장비는 캐릭터 탭에서 고르기)','🪙 합의금은 재판·출석·퀘스트로 모아요']],
    dex:['📚','도감','내가 쌓아 온 흑역사의 기록실이에요.',['<b>칭호·기록</b> — 받은 칭호와 지난 판결 다시 보기','<b>유형</b> — 만난 흑역사 종류 모으기','<b>업적·통계</b> — 달성 보상과 내 재판 성적']]};
  function intro(id){const I=INTRO[id],sn=ST.data.tabsSeen=ST.data.tabsSeen||{};if(!I||sn[id])return;sn[id]=1;ST.save();
    setTimeout(()=>{const m=G.ui.modal('<h3>'+I[0]+' '+I[1]+'</h3><div class="sub" style="text-align:left">'+I[2]+'<ul style="margin:8px 0 0;padding-left:18px;line-height:1.7">'+I[3].map(x=>'<li>'+x+'</li>').join('')+'</ul></div><div class="acts"><button class="btn main" id="in_ok">알겠어요</button></div>');m.querySelector('#in_ok').onclick=()=>G.ui.closeModal()},250)}
  function nav(active,parent){const n=G.el('nav','nav','',parent);
    TABS.forEach(([id,ic,t])=>{const lk=id!=='home'&&!ST.unlocked(id),b=G.el('button','nv'+(id===active?' on':'')+(lk?' lk':''),'<span class="ic">'+(lk?'🔒':ic)+'</span><span>'+t+'</span>'+(!lk&&id!=='home'&&!(ST.data.tabsSeen||{})[id]?'<i class="dot" style="position:absolute;top:6px;right:22%;width:9px;height:9px;border-radius:50%;background:#e0584f"></i>':''),n);
      b.onclick=()=>{if(lk){A.sfx('tap');G.ui.toast(ST.lockMsg(id));return}if(id!==active){A.sfx('tap');L.go(id)}}});return n}
  /* 전체 화면 페이지: 위 제목줄(◀ 뒤로 · 제목 · 지갑) / 가운데 본문(스크롤) / 아래 탭(선택) */
  function page(title,o){o=o||{};leave();const scr=G.ui.screen('','pg th-'+(o.theme||'plum'));
    const top=G.el('header','pg-top','',scr);
    if(o.back){const b=G.el('button','pg-back','◀',top);b.onclick=()=>{A.sfx('tap');L.go(o.back)}}
    G.el('h1','',G.esc(title),top);const w=G.el('div','pg-wl','',top);
    const body=G.el('main','pg-body','',scr);const inner=G.el('div','pg-in','',body);
    if(o.tab){nav(o.tab,scr);intro(o.tab)}
    const refresh=()=>{w.innerHTML=wallet();w.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{A.sfx('tap');L.go(b.dataset.go)});if(o.tickFn)o.tickFn()};
    refresh();tick(refresh);return inner}
  L.go=function(id){({home:L.show,quest:L.quest,cast:L.cast,chars:L.chars,gear:L.gear,shop:L.shop,dex:L.dex,office:L.office,profile:L.profile,settings:L.settings})[id]()};

  /* ================= 홈 ================= */
  L.show=function(){leave();ST.regen();A.bgm('lobby');setTimeout(()=>{if(G._summon){const so=G._summon;G._summon=null;L.summonModal(so)}const nu=ST.newUnlocks();if(ST.data.gift){ST.data.gift=0;ST.save();G.ui.toast('🎁 가입 선물! 🪙'+C.WELCOME.coin+' · 🔨'+C.WELCOME.gold+' 지급',true)}if(nu.length)G.ui.toast('🔓 새 기능 열림: '+nu.map(k=>G.cfg.UNLOCK_NAME[k]).join(', ')+'!')},700);const scr=G.ui.screen('','lobby');G.scene.office.mount();
    const p=ST.data.profile,r=C.rankInfo(p.rep),pct=r.next==null?100:Math.round(Math.min((p.rep-r.cur)/(r.next-r.cur),1)*100);
    const top=G.el('div','hm-top','',scr);
    const card=G.el('button','hm-card','<span class="av">'+r.icon+'</span><span class="tx"><b>'+G.esc(ST.data.user_name)+'</b><small>'+G.esc(r.name)+' · 평판 '+p.rep+(p.streak>=2?' 🔥'+p.streak:'')+'</small><i class="bar2"><i style="width:'+pct+'%"></i></i></span>',top);
    card.onclick=()=>{A.sfx('tap');L.profile()};
    const right=G.el('div','hm-right','',top);const wl=G.el('div','pg-wl','',right);
    const gear=G.el('button','ibtn','⚙️',right);gear.onclick=()=>{A.sfx('tap');L.settings()};
    const refresh=()=>{wl.innerHTML=wallet();wl.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{A.sfx('tap');L.go(b.dataset.go)});const b=scr.querySelector('#sm_court');if(b)b.classList.toggle('off',ST.data.fee<=0);const d=scr.querySelector('#hm_event .dot');if(d)d.style.display=ST.attCanClaim()?'block':'none';const dq=scr.querySelector('#hm_quest .dot');if(dq)dq.style.display=ST.unlocked('office')&&(ST.achReady()||ST.quests().some(q=>!ST.qGot(q)&&ST.qProg(q)>=q.max))?'block':'none'};
    /* 왼쪽 아이콘 열: 자주 쓰는 보조 기능 */
    const side=G.el('div','hm-side','',scr);
    [['hm_story','📖','스토리',()=>G.app.story()],['hm_event','🎉','이벤트',()=>L.event()],['hm_quest','📋','퀘스트',()=>{if(!ST.unlocked('office')){G.ui.toast(ST.lockMsg('office'));return}L.quest()}]].forEach(([id,ic,t,f])=>{
      const lkq=id==='hm_quest'&&!ST.unlocked('office'),b=G.el('button','sbtn'+(lkq?' lock':''),'<span class="ic">'+ic+'</span><span>'+t+'</span>'+(lkq?'<u>🔒</u>':(id==='hm_event'||id==='hm_quest'?'<i class="dot"></i>':'')),side);b.id=id;b.onclick=()=>{A.sfx('tap');f()}});
    const bot=G.el('div','hm-bottom','',scr);
    /* ▶ 게임 시작 → 반투명 검정 가로창(콘텐츠 메뉴)이 열린다. 새 콘텐츠는 MENU 에 한 줄만 추가하면 같은 모양(세로 직사각형)으로 가로로 나란히 붙는다. */
    const start=G.el('button','btn main big start-btn','▶ 게임 시작',bot);
    const menu=G.el('div','start-menu','',bot);menu.style.display='none';
    const MENU=[['court','⚖️','소장<br>접수',()=>{if(ST.data.fee<=0){G.ui.toast('💸 선임비가 바닥났어요! 상점에서 충전할 수 있어요.');A.sfx('no');return}A.sfx('ok');L.input()}],
      ['daily','📰','오늘의<br>사건',()=>{if(!ST.unlocked('daily')){A.sfx('no');G.ui.toast(ST.lockMsg('daily'));return}A.sfx('ok');L.daily()}],
      ['special','🌙','특별<br>법정',()=>{if(!ST.unlocked('daily')){A.sfx('no');G.ui.toast(ST.lockMsg('daily'));return}A.sfx('ok');L.special()}],
      ['rank','🏆','랭킹<br><small>출시 후</small>',null],['chal','🎲','도전 모드<br><small>출시 후</small>',null]];
    MENU.forEach(([id,ic,t,f])=>{const lkd=f&&(id==='daily'||id==='special')&&!ST.unlocked('daily'),b=G.el('button','sm-it'+(f&&!lkd?'':' lock'),'<span class="ic">'+ic+'</span><span class="tt">'+t+'</span>'+(f&&!lkd?'':'<u>🔒</u>'),menu);b.id='sm_'+id;b.onclick=()=>{if(f)f();else{A.sfx('no');G.ui.toast('앱 출시 후 열려요!')}}});
    const cl=G.el('button','sm-it close','<span class="ic">✕</span><span class="tt">닫기</span>',menu);
    const openM=o=>{menu.style.display=o?'flex':'none';start.style.display=o?'none':'';if(o)menu.scrollLeft=0};
    start.onclick=()=>{A.sfx('tap');openM(true)};cl.onclick=()=>{A.sfx('tap');openM(false)};
    nav('home',bot);
    refresh();tick(refresh);setTimeout(()=>G.scene.office.say(G.pick(C.TIPS),3600),3200);
    requestAnimationFrame(()=>{side.style.top=(top.offsetHeight+22)+'px';G.scene.office.fit(top.offsetHeight+16+44,bot.offsetHeight)})};
  L.hide=()=>{leave();G.ui.clearScreen()};

  /* ---- 소장 접수(변명 입력 전 사건 접수) ---- */
  L.input=function(pre){pre=pre||{};clearInterval(iv);const scr=G.ui.screen('','input');scr.style.background='rgba(8,6,14,.82)';scr.style.overflow='auto';scr.style.display='flex';scr.style.pointerEvents='auto';
    const w=G.el('div','paper','<h2>'+(pre.title||'소 장 접 수')+'</h2><div class="sub">'+(pre.sub||'― 흑역사를 고발하라 ―')+'</div>'
     +'<label>피고인 성명 (닉네임)</label><input class="field" id="in_name" maxlength="12" value="'+G.esc(ST.data.user_name)+'">'
     +'<label>흑역사 내용 (1,000자 제한)</label><textarea class="field" id="in_hist" rows="7" maxlength="1000" placeholder="예: 새벽 2시에 감성에 젖어 싸이월드 감성 글을 올렸습니다..." style="resize:none"'+(pre.h?' readonly':'')+'>'+G.esc(pre.h||ST.run.history||'')+'</textarea>'
     +'<div class="note">※ 입력한 내용만 사실로 취급됩니다. 상황이 구체적일수록 공방이 더 정확해집니다. · 재판 1회에 변호사 선임비 1이 듭니다.<br>💡 '+G.esc(G.pick(C.TIPS))+'</div>'
     +'<div class="acts"><button class="btn" id="in_back">◀ 로비</button><button class="btn main" id="in_go">⚖️ 재판 개시</button></div>',scr);
    w.style.margin='auto';
    const name=w.querySelector('#in_name'),hist=w.querySelector('#in_hist'),go=w.querySelector('#in_go');
    w.querySelector('#in_back').onclick=()=>L.show();
    go.onclick=()=>{const h=hist.value.trim();if(!h){G.ui.toast('심판받을 흑역사 내용을 입력해 주세요!');return}if(ST.data.fee<=0){G.ui.toast('선임비가 없어요');return}
      const n=name.value.trim()||'익명의 피고인';ST.run.history=h;G.scene.lobby.hide();A.sfx('ok');G.scene.trial.start(n,h,pre.opts)}};
  L.daily=function(){const c=G.data.todayCase(),done=ST.caseDone();if(ST.data.fee<=0){G.ui.toast('💸 선임비가 바닥났어요!');return}
    L.input({title:'오늘의 사건',sub:'📰 '+c.t+(done?' · 보상 수령 완료':' · 첫 재판 보상 🪙 '+C.CASE_COIN),h:c.h,opts:{kind:'daily'}})};
  L.special=function(){clearInterval(iv);const scr=G.ui.screen('','input');scr.style.background='rgba(8,6,14,.82)';scr.style.overflow='auto';scr.style.display='flex';scr.style.pointerEvents='auto';
    const h=new Date().getHours(),nightOk=h>=C.SPECIAL.night.from||h<C.SPECIAL.night.to;
    const w=G.el('div','paper','<h2>특 별 법 정</h2><div class="sub">― 조건이 있는 특별한 재판 ―</div><div id="sp_l"></div><div class="acts"><button class="btn" id="sp_back">◀ 로비</button></div>',scr);w.style.margin='auto';
    const l=w.querySelector('#sp_l');
    Object.keys(C.SPECIAL).forEach(k=>{const sp=C.SPECIAL[k],ok=k!=='night'||nightOk;
      const d=G.el('div','sp-card'+(ok?'':' lk'),'<span class="ic">'+sp.icon+'</span><div><b>'+sp.name+'</b><br>'+sp.desc+(ok?'':'<br><b style="color:#ffd98a">🔒 지금은 닫혀 있어요</b>')+'</div><button class="btn main sm">입장</button>',l);
      d.querySelector('button').onclick=()=>{if(!ok){A.sfx('no');G.ui.toast('🌙 밤 10시~새벽 5시에 열려요');return}if(ST.data.fee<=0){G.ui.toast('💸 선임비가 바닥났어요!');return}A.sfx('ok');L.input({title:sp.name,sub:sp.icon+' 합의금 🪙 '+sp.coin,opts:{kind:k}})}});
    w.querySelector('#sp_back').onclick=()=>L.show()};
  /* 소환장 링크: 사건을 인코딩해 해시에 싣는다. 받은 사람이 열면 같은 사건으로 재판. */
  L.summonLink=(n,h)=>C.SHARE_URL+'#s='+btoa(unescape(encodeURIComponent(JSON.stringify({n:n,h:h}))));
  L.summonDecode=hs=>{try{const m=/#s=([^&]+)/.exec(hs||'');if(!m)return null;const o=JSON.parse(decodeURIComponent(escape(atob(m[1]))));if(o&&o.h)return{n:String(o.n||'친구').slice(0,12),h:String(o.h).slice(0,1000)}}catch(e){}return null};
  L.summonModal=function(o){const m=G.ui.modal('<h3>📨 소환장이 도착했어요!</h3><div class="sub"><b>'+G.esc(o.n)+'</b> 님의 흑역사 사건</div><div style="max-height:30vh;overflow:auto;font-size:13px;line-height:1.6;margin:8px 0">'+G.esc(o.h)+'</div><div class="acts"><button class="btn" id="sm_no">나중에</button><button class="btn main" id="sm_go">⚖️ 재판 받기</button></div>');
    m.querySelector('#sm_no').onclick=()=>G.ui.closeModal();
    m.querySelector('#sm_go').onclick=()=>{G.ui.closeModal();if(ST.data.fee<=0){G.ui.toast('💸 선임비가 바닥났어요!');return}L.input({title:'소 환 장',sub:'📨 '+o.n+' 님의 사건',h:o.h,opts:{kind:'summon'}})}};;


  /* ================= 이벤트: 왼쪽 목록 + 오른쪽 설명/내용 ================= */
  const EVENTS=[['att','📅','출석 체크'],['case','📰','오늘의 사건'],['season','🎃','시즌 이벤트'],['summon','📨','소환장']];
  function rewardTxt(r){return [r.fee?'⚖️ 선임비 +'+r.fee:'',r.coin?'🪙 합의금 '+r.coin:''].filter(Boolean).join(' · ')}
  L.event=function(sel){sel=sel||'att';const b=page('이벤트',{back:'home',theme:'plum'});b.classList.add('ev');
    b.innerHTML='<div class="ev-list" id="ev_l"></div><div class="ev-main" id="ev_m"></div>';
    const l=b.querySelector('#ev_l'),m=b.querySelector('#ev_m');
    EVENTS.forEach(([id,ic,t])=>{const lock=(id==='case'||id==='summon')?!ST.unlocked('daily'):id!=='att',x=G.el('button','ev-it'+(id===sel?' on':'')+(lock?' lock':''),'<span class="ic">'+ic+'</span><span class="tt">'+t+'</span>'+(lock?'<u>🔒</u>':((id==='att'&&ST.attCanClaim())||(id==='case'&&!ST.caseDone())?'<i class="dot"></i>':'')),l);x.onclick=()=>{if(id!==sel){A.sfx('tap');L.event(id)}}});
    if(sel==='att'){const done=ST.attDone(),can=ST.attCanClaim(),R=C.ATT_REWARDS;
      let h='<h2>📅 출석 체크</h2><div class="sub">하루에 한 번 받을 수 있어요. 건너뛰어도 이어서 받아요. (7일 주기)</div><div class="att-grid">';
      R.forEach((r,i)=>{const got=i<done&&!(done===7&&can&&false),isNext=(done>=7?i===0:i===done)&&can&&done<7||(done>=7&&i===0&&can);
        const state=i<done?'got':(i===done&&can?'now':'');
        h+='<div class="att-day '+state+(i===6?' big':'')+'"><small>'+(i+1)+'일째</small><div class="ri">'+(r.fee&&r.coin?'🎁':r.fee?'⚖️':'🪙')+'</div><b>'+rewardTxt(r).replace(' · ','<br>')+'</b>'+(i<done?'<i class="stamp">✔</i>':'')+'</div>'});
      h+='</div><div class="att-foot"><div class="sub">'+(done>=7?(can?'한 주기를 모두 마쳤어요! 새 주기를 시작할 수 있어요.':'이번 주기를 모두 받았어요! 내일부터 새 주기예요.'):(can?'오늘 보상을 받을 수 있어요!':'오늘 보상은 받았어요. 내일 또 만나요!'))+'</div><button class="btn main big" id="att_go" '+(can?'':'disabled')+'>'+(can?'🎁 오늘 보상 받기':'✔ 오늘은 완료')+'</button></div>';
      m.innerHTML=h;
      const go=m.querySelector('#att_go');go.onclick=()=>{const r=ST.claimAtt();if(!r)return;A.sfx('ok');G.ui.toast('🎁 출석 보상! '+rewardTxt(r));L.event('att')}}
    else if(sel==='case'&&ST.unlocked('daily')){const c=G.data.todayCase(),done=ST.caseDone();
      m.innerHTML='<h2>📰 오늘의 사건</h2><div class="sub">매일 바뀌는 사건이에요. 하루 한 번, 첫 재판에 합의금 🪙 '+C.CASE_COIN+'!</div><div class="sp-card"><span class="ic">📰</span><div><b>'+G.esc(c.t)+'</b><br>'+G.esc(c.h)+'</div></div><button class="btn main big" id="cs_go2">'+(done?'⚖️ 다시 재판 (보상 없음)':'⚖️ 오늘의 사건 재판')+'</button>';
      m.querySelector('#cs_go2').onclick=()=>{A.sfx('ok');L.daily()}}
    else if(sel==='summon'&&ST.unlocked('daily')){const recs=ST.data.profile.records,last=recs.length?recs[recs.length-1].history:'';
      m.innerHTML='<h2>📨 소환장</h2><div class="sub">내 흑역사로 링크를 만들어 친구에게 보내세요. 친구가 열면 같은 사건으로 재판을 받아요.</div><textarea class="field" id="sm_h" rows="4" maxlength="400" placeholder="친구에게 보낼 흑역사 (400자)" style="resize:none;width:100%;box-sizing:border-box">'+G.esc(last.slice(0,400))+'</textarea><button class="btn main big" id="sm_mk" style="margin-top:8px">📨 소환장 링크 만들기</button><div id="sm_out"></div>';
      m.querySelector('#sm_mk').onclick=()=>{const h=m.querySelector('#sm_h').value.trim();if(!h){G.ui.toast('흑역사 내용을 적어 주세요');return}A.sfx('ok');const url=L.summonLink(ST.data.user_name,h);ST.bump('summon');
        const o=m.querySelector('#sm_out');o.innerHTML='<input class="link-box" readonly value="'+G.esc(url)+'"><div class="acts"><button class="btn" id="sm_cp">📋 복사</button><button class="btn main" id="sm_sh">📤 공유</button></div>';
        o.querySelector('#sm_cp').onclick=()=>{try{navigator.clipboard.writeText(url).then(()=>G.ui.toast('📋 링크를 복사했어요'),()=>{o.querySelector('input').select();G.ui.toast('링크를 길게 눌러 복사하세요')})}catch(e){o.querySelector('input').select();G.ui.toast('링크를 길게 눌러 복사하세요')}};
        o.querySelector('#sm_sh').onclick=()=>{if(navigator.share)navigator.share({title:'이불킥 법정 소환장',text:ST.data.user_name+'님이 당신을 소환했어요!',url:url}).catch(()=>{});else o.querySelector('#sm_cp').click()}}}
    else{const info={case:['📰 오늘의 사건','',''],season:['🎃 시즌 이벤트','한정 스토리, 한정 캐릭터, 한정 법정 배경이 열리는 기간 이벤트예요.','이벤트 때 공개'],summon:['📨 소환장','','']}[sel];
      const lockTxt=(sel==='case'||sel==='summon')?'🔒<br>재판을 '+ST.unlockNeed('daily')+'판 더 받으면 열려요.':'🔒<br>'+info[1]+'<br><b style="color:#ffd98a">'+info[2]+'</b>';
      m.innerHTML='<h2>'+info[0]+'</h2><div class="empty" style="padding:28px 0">'+lockTxt+'</div>'}};

  /* ================= 프로필 (홈 → 프로필, ◀ 로 복귀) ================= */
  L.profile=function(){const b=page('프로필',{back:'home',theme:'navy'}),p=ST.data.profile,r=C.rankInfo(p.rep);
    const pct=r.next==null?100:Math.round(Math.min((p.rep-r.cur)/(r.next-r.cur),1)*100);
    b.innerHTML='<div class="pcard"><div class="big-av">'+r.icon+'</div><div><h2>'+G.esc(ST.data.user_name)+'</h2><div class="sub">'+G.esc(r.name)+'</div></div></div>'
     +'<div class="rec"><div class="row"><b>평판 '+p.rep+'</b><span class="sub">'+(r.next!=null?'다음 랭크까지 '+(r.next-p.rep):'최고 랭크!')+'</span></div><div class="bar2"><i style="width:'+pct+'%"></i></div></div>'
     +'<div class="stats"><div><b>'+p.trials+'</b><small>재판</small></div><div><b>'+p.wins+'</b><small>무죄</small></div><div><b>🔥'+(p.streak||0)+'</b><small>연승</small></div><div><b>'+p.badges.length+'</b><small>칭호</small></div></div>'
     +'<div class="rec"><b>랭크 사다리</b><div class="ladder">'+[['👑','이불킥 청정수','200↑'],['🟢','정상인','120↑'],['🟡','새벽 감성러','60↑'],['🟠','이불킥 장인','20↑'],['🔴','인간 흑역사 박물관','시작']].map(x=>'<div'+(r.name===x[1]?' class="me"':'')+'><span>'+x[0]+' '+x[1]+'</span><small>'+x[2]+'</small></div>').join('')+'</div></div>'
     +'<div class="rec"><div class="row"><span>닉네임</span><input class="field" id="pf_nick" maxlength="12" value="'+G.esc(ST.data.user_name)+'" style="max-width:170px;padding:6px 10px"></div></div>';
    b.querySelector('#pf_nick').onchange=e=>{const n=e.target.value.trim();if(n){ST.data.user_name=n;ST.save();G.ui.toast('닉네임을 바꿨어요')}}};

  /* ================= 편성: 내 법정 3자리(검사·판사·변호사) + 역할별 후보 목록 ================= */
  const ROLE={PROSECUTOR:{t:'검사',c:'#e0584f',ic:'🗡️',eff:'공격 스타일과 난이도가 바뀌어요',desc:'냉정한 팩트 폭격기 — 증거를 던져요'},JUDGE:{t:'판사',c:'#9a78e6',ic:'🔨',eff:'법정 성격이 바뀌어요 (어떤 변명에 약한지)',desc:'나른한 퇴근 요정 — 졸리면 관대해져요'},LAWYER:{t:'변호사',c:'#4aa8f0',ic:'🛡️',eff:'방어 스타일과 고유 스킬이 바뀌어요',desc:'능청스러운 포장 장인 — 내 편이에요'}};
  function bust(el,k){try{const f=hdBust(el,k);if(f&&f.pose)f.pose(k==='LAWYER'?'smug':'main',{snap:true})}catch(e){el.textContent='🙂'}}
  /* ================= 캐릭터 탭: 호감도 · 프로필 · 에피소드 · 관계 ================= */
  /* 출시 후 추가 예정 섹션(실루엣 카드). 데이터: G.data.upcoming */
  function upcoming(){const U=G.data.upcoming||[];if(!U.length)return '';
    const ACC={wig:'<path d="M26 30c-4-14 4-22 14-22s18 8 14 22c-3-8-8-11-14-11s-11 3-14 11z"/>',hat:'<path d="M27 26c0-10 6-15 13-15s13 5 13 15z"/><rect x="24" y="25" width="32" height="4" rx="2"/>',glass:'',none:''};
    const sil=a=>'<svg viewBox="0 0 80 96" aria-hidden="true"><g fill="#0b0814"><circle cx="40" cy="34" r="15"/><path d="M8 96c0-22 14-34 32-34s32 12 32 34z"/>'+(ACC[a]||'')+'</g><text x="40" y="43" text-anchor="middle" font-size="22" font-weight="800" fill="#c9a24a">?</text></svg>';
    return '<section class="up-sec"><h3>출시 후 추가 예정</h3><p class="up-note">'+G.esc(G.data.upcomingNote||'')+'</p><div class="up-grid">'
      +U.map(u=>'<button class="up-card" data-up="'+G.esc(u.id)+'"><div class="up-sil">'+sil(u.acc)+'</div><span class="up-role">???</span><b>???</b><small>???</small><em>'+G.esc(u.when)+'</em></button>').join('')+'</div></section>'}
  L.chars=function(sel,dir){sel=sel||'LAWYER';const b=page('캐릭터',{tab:'chars',theme:'navy'}),N=G.data.cast,CH=G.data.chars,ORD=['JUDGE','LAWYER','PROSECUTOR'],R=ROLE[sel],c=CH[sel],lv=ST.favLv(sel),pt=ST.fav(sel),nx=ST.favNext(sel),LV=G.data.favLv;
    const base=LV[lv-1],pct=nx==null?100:Math.round((pt-base)/(nx-base)*100),idx=ORD.indexOf(sel);
    let info='<div class="rec"><b>📖 프로필</b>'+c.bio.map(x=>'<div class="rn">'+(lv>=x[0]?x[1]:G.redact(x[1],20)+' <small>호감도 Lv.'+x[0]+'에서 공개</small>')+'</div>').join('')+'</div>'
     +'<div class="rec"><b>🎬 에피소드</b>'+c.eps.map((e,i)=>({e:e,i:i})).sort((a,b)=>a.e.lv-b.e.lv).map(({e,i})=>{const id=sel+':'+i,ok=lv>=e.lv,seen=ST.epSeen(id);return '<div class="ep-row"><span>'+(ok?(seen?'✅ ':'▶ ')+G.esc(e.title):G.redact(e.title,14)+' <small>Lv.'+e.lv+'</small>')+'</span>'+(ok?'<button class="btn sm main" data-ep="'+i+'">'+(seen?'다시 보기':'보기')+'</button>':'')+'</div>'}).join('')+'</div>'
     +'<div class="rec"><b>🔗 관계</b>'+G.data.rels.filter(r=>r.a===sel||r.b===sel).map(r=>{const o=r.a===sel?r.b:r.a,ok=ST.favLv(r.a)>=r.need&&ST.favLv(r.b)>=r.need;return '<div class="rn">'+(ok?'<b>'+r.name+'</b> · '+G.esc(N[o].name)+'<br>'+r.t:G.redact(r.name+' '+N[o].name,16)+' <small>두 사람 모두 Lv.'+r.need+' 필요</small>')+'</div>'}).join('')+'</div>'+upcoming();
    b.style.overflow='hidden';b.style.padding='0';
    b.innerHTML='<div class="cv" style="--rc:'+R.c+'"><div class="cv-tabs">'+ORD.map(k=>'<button class="cv-tab'+(k===sel?' on':'')+'" data-k="'+k+'" style="--rc:'+ROLE[k].c+'">'+ROLE[k].t+'</button>').join('')+'<button class="cv-tab" id="cv_gear" style="--rc:#c9a24a">🎒 장비</button></div>'
     +'<div class="cv-main"><div class="cv-stage"><button class="cv-arrow l" aria-label="이전">‹</button><div class="cv-fig'+(dir?' sl'+dir:'')+'"><div class="cp"></div></div><button class="cv-arrow r" aria-label="다음">›</button>'
     +'<div class="cv-name"><span class="rl" style="background:'+R.c+'">'+R.t+'</span><b>'+G.esc(N[sel].name)+'</b><small>'+c.ico+' '+c.tag+'</small>'
     +'<div class="fav"><span>💗 Lv.'+lv+(nx==null?' MAX':'')+'</span><div class="fb"><i style="width:'+pct+'%"></i></div><small>'+pt+(nx==null?'':'/'+nx)+'</small></div></div>'
     +'<div class="cv-dots">'+ORD.map((k,i)=>'<i class="'+(i===idx?'on':'')+'"></i>').join('')+'</div></div>'
     +'<div class="cv-info">'+info+'</div></div></div>';
    bust(b.querySelector('.cv-fig .cp'),sel);
    const go=d=>{A.sfx('tap');L.chars(ORD[(idx+d+ORD.length)%ORD.length],d>0?'R':'L')};
    b.querySelector('.cv-arrow.l').onclick=()=>go(-1);b.querySelector('.cv-arrow.r').onclick=()=>go(1);
    b.querySelectorAll('.cv-tab[data-k]').forEach(x=>x.onclick=()=>{if(x.dataset.k!==sel){A.sfx('tap');const t=ORD.indexOf(x.dataset.k);L.chars(x.dataset.k,t>idx?'R':'L')}});
    b.querySelector('#cv_gear').onclick=()=>{A.sfx('tap');L.gear()};
    b.querySelectorAll('[data-up]').forEach(x=>x.onclick=()=>{A.sfx('tap');G.ui.toast('준비 중이에요')});
    {let x0=null,y0=0;const st=b.querySelector('.cv-stage');st.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});st.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)go(dx<0?1:-1)},{passive:true});
      let m0=null;st.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')m0=e.clientX});st.addEventListener('pointerup',e=>{if(m0==null)return;const dx=e.clientX-m0;m0=null;if(Math.abs(dx)>70)go(dx<0?1:-1)})}
    b.querySelectorAll('[data-ep]').forEach(x=>x.onclick=()=>{A.sfx('ok');const i=+x.dataset.ep;G.scene.episode.play(sel+':'+i,c.eps[i])})};
  /* 판사 읽기 노트: 재판에서 단서를 맞힌 태도만 기록된다(미발견은 ???) */
  function judgeNote(){const JP=G.cfg.JUDGE_PROFILE.JUDGE,hits=ST.readHits(),LB={bold:'😏 뻔뻔',tears:'😭 눈물',logic:'🔍 논리'};
    return '<div class="rec read-note"><b>🔎 판사 읽기 노트 · '+JP.type+'</b><div class="sub">'+JP.hint+'</div>'+Object.keys(LB).map(k=>'<div class="rn">'+LB[k]+' → '+(hits[k]?JP.tells[k]+' <em>×'+hits[k]+'</em>':G.redact('아직모름',4)+' <small>아직 못 맞혔어요</small>')+'</div>').join('')+'<div class="sub">재판 중 변명 화면에 뜨는 판사의 표정 단서를 보고 알맞은 태도를 고르면 노트가 채워져요.</div></div>'}
  L.cast=function(sel){sel=sel||'JUDGE';const b=page('법정 편성',{tab:'cast',theme:'plum'}),N=G.data.cast,order=['PROSECUTOR','JUDGE','LAWYER'],R=ROLE[sel];
    b.innerHTML='<div class="cs-head"><b>내 법정</b><span>이 세 명이 재판을 맡아요</span></div>'
      +'<div class="cs-slots" id="cs_slots"></div>'
      +'<div class="cs-ok">✅ 편성 완료 <small>판사 '+G.esc(N.JUDGE.name)+' · 검사 '+G.esc(N.PROSECUTOR.name)+' · 변호사 '+G.esc(N.LAWYER.name)+'</small></div>'
      +'<div class="cs-sec"><h3 style="color:'+R.c+'">'+R.ic+' '+R.t+' 후보</h3><small>'+R.eff+'</small></div>'
      +'<div class="cs-cands" id="cs_c"></div>'
      +'<div class="rec"><b>'+G.esc(N[sel].name)+'</b> · '+R.desc+'</div>'
      +(sel==='JUDGE'?judgeNote():'')
      +'<div class="cs-cta"><button class="btn main big" id="cs_go">⚖️ 이 편성으로 재판 개시</button></div>';
    const slots=b.querySelector('#cs_slots');
    order.forEach(k=>{const r=ROLE[k],c=G.el('button','cs-slot'+(k===sel?' sel':''),'<span class="rl" style="background:'+r.c+'">'+r.t+'</span><div class="cp"></div><b>'+G.esc(N[k].name)+'</b><i class="ck">✓ 편성됨</i>',slots);c.style.setProperty('--rc',r.c);
      bust(c.querySelector('.cp'),k);c.onclick=()=>{if(k!==sel){A.sfx('tap');L.cast(k)}}});
    const cs=b.querySelector('#cs_c');
    const me=G.el('div','cs-cand on','<div class="cp"></div><b>'+G.esc(N[sel].name)+'</b><i class="ck">✓ 편성 중</i>',cs);me.style.setProperty('--rc',R.c);bust(me.querySelector('.cp'),sel);
    me.onclick=()=>G.ui.toast(N[sel].name+' '+R.t+'님이 편성 중이에요');
    for(let i=0;i<2;i++){const q=G.el('div','cs-cand lock','<div class="cp">❔</div><b>'+G.redact('가려진인물',5)+'</b><small>스토리·이벤트·뽑기로 획득</small>',cs);q.onclick=()=>{A.sfx('no');G.ui.toast('🔒 새 '+R.t+'는 캐릭터를 모으면 열려요')}}
    b.querySelector('#cs_go').onclick=()=>{if(ST.data.fee<=0){G.ui.toast('💸 선임비가 바닥났어요! 상점에서 충전할 수 있어요.');A.sfx('no');return}A.sfx('ok');L.input()}};

  /* ================= 상점 ================= */
  /* ===== 뽑기: 배너 · 연출 · 결과 ===== */
  const STAR=n=>('<svg class="fs" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.9 7.5.8-5.6 5.1 1.6 7.4L12 18.1 5.4 22l1.6-7.4L1.4 9.5l7.5-.8z" fill="currentColor" stroke="#6a3a04" stroke-width="1.2" stroke-linejoin="round"/></svg>').repeat(n);
  const entryInfo=e=>{const SH=G.data.shop;if(e[0]==='item'){const i=SH.items[e[1]];return{ic:G.pic('item',e[1]),n:i.n,t:1,cat:'item'}}if(e[0]==='asst'){const i=SH.asst[e[1]];return{ic:G.pic('asst',e[1]),n:'조수 '+i.n,t:3,fx:i.fx,own:ST.own('asst',e[1]),cat:'asst'+e[1]}}
    if(e[0]==='theme'){const i=SH.themes[e[1]];return{ic:G.pic('theme',e[1]),n:i.n,t:2,own:ST.own('themes',e[1]),cat:'theme'}}if(e[0]==='rand3')return{ic:G.pic('rand3'),n:'아이템 3개 묶음',t:2,cat:'rand3'};
    if(e[0]==='gold')return{ic:G.pic('gold',0,e[1]),n:'망치 +'+e[1],t:2,cat:'gold'};return{ic:G.pic('coin',0,e[1]),n:'합의금 +'+e[1],t:e[1]>=200?2:1,cat:'coin'+(e[1]>=200?'2':'1')}};
  const resInfo=r=>{const SH=G.data.shop;if(r.type==='item')return{ic:G.pic('item',r.key),n:SH.items[r.key].n,t:1,sub:SH.items[r.key].fx.split(' · ')[0]};if(r.type==='item3')return{ic:G.pic('item3',r.key),n:SH.items[r.key].n+' ×3',t:2,sub:'3개 한꺼번에 획득'};
    if(r.type==='asst')return{ic:G.pic('asst',r.key),n:'조수 '+SH.asst[r.key].n,t:3,sub:SH.asst[r.key].fx};if(r.type==='theme')return{ic:G.pic('theme',r.key),n:SH.themes[r.key].n,t:2,sub:'법정 분위기를 바꿔요',tint:SH.themes[r.key].c.replace(/[\d.]+\)$/,'.8)')};
    if(r.type==='gold')return{ic:G.pic('gold',0,r.gold),n:'망치 +'+r.gold,t:2,sub:'프리미엄 뽑기에 써요'};return{ic:G.pic('coin',0,r.coin),n:'합의금 +'+r.coin,t:r.coin>=200?2:1,sub:'상점에서 쓸 수 있어요'}};
  /* 배너에 보여줄 상품 타일: 종류별로 묶는다 */
  const prizeTiles=P=>{const seen={},out=[];P.pool.forEach(e=>{const i=entryInfo(e);if(seen[i.cat])return;seen[i.cat]=1;out.push(i)});
    const SH=G.data.shop,grp={item:{ic:G.pic('item','coffee'),n:'아이템 '+Object.keys(SH.items).length+'종',t:1},theme:{ic:G.pic('theme','moon'),n:'조명 '+Object.keys(SH.themes).length+'종',t:2,own:Object.keys(SH.themes).every(k=>ST.own('themes',k))}};
    return out.map(i=>grp[i.cat]||i).sort((a,b)=>b.t-a.t)};
  const costTxt=c=>c.coin?'🪙 '+c.coin.toLocaleString():'🔨 '+c.gold;
  L.pullBanner=function(id){const SH=G.data.shop,P=SH.pulls[id],tot=P.pool.reduce((a,e)=>a+e[2],0),fe=entryInfo(P.feat||P.pool[0]);
    const prizes=prizeTiles(P);
    const pity=P.pity?(ST.data.pity||{})[id]||0:0,top=prizes.filter(i=>i.t===3).length;
    return '<section class="pb '+id+'"><div class="pb-ribbon"><span>'+G.esc(P.name)+'</span></div>'
     +'<div class="pb-stage"><div class="pb-rays"></div>'+[0,1,2,3,4,5,6].map(i=>'<i class="pb-sp s'+i+'">✦</i>').join('')
     +'<div class="pb-feat"><div class="pb-orb">'+fe.ic+'</div><div class="pb-fn"><span class="pb-tag">PICK UP</span> '+G.esc(fe.n)+'</div><div class="pb-st">'+STAR(fe.t)+'</div></div></div>'
     +'<div class="pb-sub">'+G.esc(P.sub||'')+'</div>'
     +(()=>{const sm=t=>P.pool.filter(e=>entryInfo(e).t===t).reduce((x,e)=>x+e[2],0)/tot*100;return '<div class="pb-rate"><span class="t3">'+STAR(3)+' '+sm(3).toFixed(1)+'%</span><span class="t2">'+STAR(2)+' '+sm(2).toFixed(0)+'%</span><span class="t1">'+STAR(1)+' '+sm(1).toFixed(0)+'%</span></div>'})()
     +(P.pity?'<div class="pb-pity"><span>천장 <b>'+pity+'</b>/'+P.pity+'</span><div class="pgg">'+Array.from({length:P.pity},(_,i)=>'<i'+(i<pity?' on':'')+'></i>').join('')+'</div><small>'+P.pity+'회 안에 신규 조수·조명이 반드시 나와요</small></div>':'<div class="pb-pity"><small>'+STAR(3)+' 조수 · '+STAR(2)+' 조명·재화 · '+STAR(1)+' 아이템 — 가볍게!</small></div>')
     +'<div class="pb-prizes">'+prizes.map(i=>'<div class="pz t'+i.t+'" title="'+G.esc(i.n)+'"><span class="pz-ic">'+i.ic+'</span><em>'+STAR(i.t)+'</em>'+(i.t>=2&&i.own===false?'<b class="pz-new">NEW</b>':'')+(i.own?'<b class="pz-own">보유</b>':'')+'</div>').join('')+'</div>'
     +'<div class="pb-btns"><button class="pbtn p1" data-pull="'+id+'" data-n="1" '+(ST.canPay(P.cost)?'':'disabled')+'><small>1회 뽑기</small><b>'+costTxt(P.cost)+'</b></button>'
     +(P.cost10?'<button class="pbtn p10" data-pull="'+id+'" data-n="10" '+(ST.canPay(P.cost10)?'':'disabled')+'><small>10회 뽑기 <u>10% 할인</u></small><b>'+costTxt(P.cost10)+'</b></button>':'')+'</div>'
     +'<button class="pb-odds" data-odds="'+id+'">📊 확률표 보기</button></section>'};
  L.pullOdds=function(id){const SH=G.data.shop,P=SH.pulls[id],tot=P.pool.reduce((a,e)=>a+e[2],0);
    const rows=P.pool.map(e=>({i:entryInfo(e),p:e[2]/tot*100})).sort((a,b)=>b.i.t-a.i.t||b.p-a.p);
    const sum=t=>rows.filter(r=>r.i.t===t).reduce((a,r)=>a+r.p,0);
    const m=G.ui.modal('<h3>📊 '+G.esc(P.name)+' 확률표</h3><div class="odd-sum"><span class="t3">★★★ '+sum(3).toFixed(1)+'%</span><span class="t2">★★ '+sum(2).toFixed(1)+'%</span><span class="t1">★ '+sum(1).toFixed(1)+'%</span></div><div style="max-height:46vh;overflow:auto"><table class="odds">'+rows.map(r=>'<tr class="t'+r.i.t+'"><td>'+r.i.ic+' '+G.esc(r.i.n)+'</td><td>'+STAR(r.i.t)+'</td><td>'+r.p.toFixed(1)+'%</td></tr>').join('')+'</table></div><div class="sub">중복 조수·조명은 🪙 '+SH.dupCoin+'로 바뀌어요.'+(P.pity?'<br>천장 '+P.pity+'회: 그동안 신규가 안 나오면 다음 뽑기에 신규 조수·조명이 확정이에요.':'')+'</div><div class="acts"><button class="btn main" id="od_ok">닫기</button></div>');
    m.querySelector('#od_ok').onclick=()=>G.ui.closeModal()};
  /* 뽑기 연출: 워프 → 섬광 → 소환진 위 카드 뒷면 → 뒤집기 → 공개 (js/engine/gachafx.js) */
  L.pullPlay=function(id,n){const SH=G.data.shop,P=SH.pulls[id];const raw=n===10?ST.pull10(id):ST.pull(id);if(!raw){A.sfx('no');G.ui.toast('재화가 부족해요');return}
    const res=n===10?raw:[raw],best=Math.max.apply(null,res.map(r=>resInfo(r).t)),hero=res.find(r=>resInfo(r).t===best),hi=resInfo(hero);
    const old=document.querySelector('.gfx');if(old)old.remove();
    const KIND={asst:'조수',theme:'조명',item:'아이템',item3:'아이템 묶음',coin:'합의금',gold:'재화'};
    const isNew=!hero.dup&&(hero.type==='asst'||hero.type==='theme');
    let fx;const done=()=>{if(fx)fx.remove();L.shop('pull')};
    const again=n===10?(P.cost10||P.cost):P.cost;
    const gridView=()=>{fx.hideFx();const h=fx.host,cnt=[0,0,0,0];res.forEach(r=>cnt[resInfo(r).t]++);
      h.querySelector('.gfx-acts').innerHTML='';h.querySelector('.gfx-skip').style.display='none';
      const st=G.el('div','pv-stage','',h);
      st.innerHTML='<div class="pv-grid">'+res.map((r,k)=>{const i=resInfo(r);return '<div class="pg-c t'+i.t+'"><div class="pg-f"><div class="pg-bk">?</div><div class="pg-fr"><span class="pg-ic"'+(i.tint?' style="--tint:'+i.tint+'"':'')+'>'+i.ic+'</span><em>'+STAR(i.t)+'</em><small>'+G.esc(i.n)+'</small>'+(r.dup?'<u class="pg-dup">→ 🪙 +'+r.coin+'</u>':'')+(r.dup?'<b class="pz-own">중복</b>':(r.type==='asst'||r.type==='theme')?'<b class="pz-new">NEW</b>':'')+'</div></div></div>'}).join('')+'</div>'
        +'<div class="pv-info"><b class="t3">★★★ '+cnt[3]+'</b> · <b class="t2">★★ '+cnt[2]+'</b> · <b class="t1">★ '+cnt[1]+'</b></div>'
        +'<div class="pv-acts"><button class="pbtn p10" id="pv_ok"><b>확인</b></button><button class="pbtn p1" id="pv_again" '+(ST.canPay(again)?'':'disabled')+'><small>10회 더</small><b>'+costTxt(again)+'</b></button></div>';
      res.forEach((r,k)=>setTimeout(()=>{if(!h.isConnected)return;const c=st.querySelectorAll('.pg-c')[k];if(!c)return;c.classList.add('open');const t=resInfo(r).t;A.sfx(t===3?'sparkle':'tap')},250+k*170));
      st.querySelector('#pv_ok').onclick=done;st.querySelector('#pv_again').onclick=()=>{fx.remove();L.pullPlay(id,n)}};
    fx=G.engine.gachaFx.play({tier:hi.t,name:hi.n,kind:KIND[hero.type]||'',icon:hi.ic,sub:hero.dup?'이미 가진 것 · 합의금 +'+hero.coin:hi.sub,tint:hi.tint,isNew,dup:hero.dup?hero.coin:0,onEnd:api=>{
      const info=hero.dup?'<div class="gfx-info">이미 가진 것! 🪙 '+hero.coin+'로 바뀌었어요.</div>':(isNew?'<div class="gfx-info">🎉 캐릭터 탭 ▸ 장비에서 적용하세요.</div>':(hi.sub?'<div class="gfx-info">'+G.esc(hi.sub)+'</div>':''));
      if(n===10)api.acts.innerHTML=info+'<div class="gfx-btns"><button class="pbtn p10" id="gx_all"><b>10장 모두 보기</b></button></div>';
      else api.acts.innerHTML=info+'<div class="gfx-btns"><button class="pbtn p10" id="gx_ok"><b>확인</b></button><button class="pbtn p1" id="gx_again" '+(ST.canPay(again)?'':'disabled')+'><small>한 번 더</small><b>'+costTxt(again)+'</b></button></div>';
      const q=x=>api.acts.querySelector(x);if(q('#gx_all'))q('#gx_all').onclick=gridView;if(q('#gx_ok'))q('#gx_ok').onclick=done;if(q('#gx_again'))q('#gx_again').onclick=()=>{fx.remove();L.pullPlay(id,n)}}})};
  L.shop=function(tab){tab=tab||'pull';const b=page('상점',{tab:'shop',theme:'gold'});ST.regen();const SH=G.data.shop,full=ST.data.fee>=C.FEE_MAX,eta=ST.feeEta();
    const TB=[['pull','🎰 뽑기'],['shop','🛒 상점']];
    let h='<div class="tabs">'+TB.map(t=>'<button class="tb'+(t[0]===tab?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'</div>';
    if(tab==='shop'){
      h+='<h3>⚖️ 변호사 선임비</h3><div class="rec"><div class="row"><b>보유 '+ST.data.fee+' / '+C.FEE_MAX+'</b><span class="sub">'+(eta!=null?'다음 +1까지 '+fmtT(eta):'가득 참')+'</span></div><div class="sub">10분마다 1개씩 자동으로 충전돼요.</div></div>'
       +'<div class="sgrid"><div class="item"><div class="ic">📺</div><b>광고 보고 충전</b><small>+1 · 연출용 가상 광고</small><button class="btn sm main" id="sp_ad" '+(full?'disabled':'')+'>보기</button><div class="bar2" id="sp_bar" style="display:none;width:100%"><i style="width:0"></i></div></div>'
       +'<div class="item"><div class="ic">⚖️</div><b>선임비 +1</b><small>🪙 '+SH.feePrice+'</small><button class="btn sm main" id="sp_fee" '+(full?'disabled':'')+'>구매</button></div></div>'
       +'<h3>🎒 법정 아이템</h3><div class="sub">재판 중 변명 화면의 🎒 버튼으로 써요. 아이템마다 효과가 달라요. 조건이 안 맞으면 소모되지 않아요.</div><div class="sgrid">'
       +Object.keys(SH.items).map(k=>{const it=SH.items[k];return '<div class="item"><div class="ic">'+G.pic('item',k)+'</div><b>'+it.n+' <small>×'+ST.itemN(k)+'</small></b><small>'+it.fx+'</small><button class="btn sm main" data-buy="'+k+'">🪙 '+it.price+'</button></div>'}).join('')+'</div>'
       +'<h3>🔨 황금 법봉 (테스트 구매)</h3><div class="sgrid">'+SH.gold.map((g,i)=>'<div class="item"><div class="ic">🔨</div><b>법봉 '+g.n+'개</b><small>₩'+g.won.toLocaleString()+' · 데모</small><button class="btn sm" data-gold="'+i+'">테스트 구매</button></div>').join('')+'</div>'
       +'<div class="sub" style="margin-top:8px">※ 지금은 결제가 없는 데모예요. 테스트 구매는 돈이 나가지 않아요.</div>';
    }else if(tab==='pull'){
      h+=Object.keys(SH.pulls).map(id=>L.pullBanner(id)).join('')+'<div class="sub pb-note">🪙는 재판·출석·오늘의 사건으로 모아요. 🔨는 상점에서 테스트 구매로 받을 수 있어요(데모).</div>';
    }
    b.innerHTML=h;
    b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{A.sfx('tap');L.shop(x.dataset.t)});
    const q=(sel,f)=>b.querySelectorAll(sel).forEach(f);
    q('[data-buy]',x=>x.onclick=()=>{const k=x.dataset.buy,it=SH.items[k];if(!ST.pay({coin:it.price})){A.sfx('no');G.ui.toast('🪙 합의금이 부족해요');return}ST.addItem(k,1);A.sfx('ok');G.ui.toast(it.ic+' '+it.n+' 구매!');L.shop('shop')});
    const fee=b.querySelector('#sp_fee');if(fee)fee.onclick=()=>{if(!ST.pay({coin:SH.feePrice})){A.sfx('no');G.ui.toast('🪙 합의금이 부족해요');return}ST.addFee(1);A.sfx('ok');G.ui.toast('⚖️ 선임비 +1');L.shop('shop')};
    q('[data-gold]',x=>x.onclick=()=>{const g=SH.gold[+x.dataset.gold];const m=G.ui.modal('<h3>🔨 테스트 구매</h3><div class="sub">법봉 '+g.n+'개 (₩'+g.won.toLocaleString()+')<br>데모라서 실제 결제는 일어나지 않아요.</div><div class="acts"><button class="btn" id="g_no">취소</button><button class="btn main" id="g_ok">받기</button></div>');m.querySelector('#g_no').onclick=()=>G.ui.closeModal();m.querySelector('#g_ok').onclick=()=>{G.ui.closeModal();ST.addGold(g.n);A.sfx('ok');G.ui.toast('🔨 법봉 +'+g.n+' (테스트)');L.shop('shop')}});
    q('[data-pull]',x=>x.onclick=()=>L.pullPlay(x.dataset.pull,+x.dataset.n||1));
    q('[data-odds]',x=>x.onclick=()=>{A.sfx('tap');L.pullOdds(x.dataset.odds)});
    const sd=b.querySelector('#sp_ad');if(sd)sd.onclick=e=>{const bar=b.querySelector('#sp_bar'),i=bar.querySelector('i');e.target.disabled=true;bar.style.display='block';let t=0;const tv=setInterval(()=>{if(!b.isConnected){clearInterval(tv);return}t++;i.style.width=(t*2.5)+'%';if(t>=40){clearInterval(tv);ST.addFee(1);G.ui.toast('✅ 변호사 선임비가 +1 충전되었습니다!');A.sfx('ok');L.shop('shop')}},100)}};

  /* 장비: 조수·조명·아이템 (캐릭터 탭 안) */
  L.gear=function(){const b=page('장비',{tab:'chars',theme:'navy'}),SH=G.data.shop;let h='<div class="seg wide"><button class="btn" id="gr_back">🎭 인물</button><button class="btn on">🎒 장비</button></div>';

      h+='<h3>🧑‍💼 조수 <small>(1명 선택)</small></h3><div class="sgrid">'+Object.keys(SH.asst).map(k=>{const a=SH.asst[k],own=ST.own('asst',k),eq=ST.eq('asst')===k;return '<div class="item'+(own?'':' lockg')+'"><div class="ic">'+G.pic('asst',k)+'</div><b>'+a.n+'</b><small>'+a.fx+'</small>'+(own?'<button class="btn sm '+(eq?'main':'')+'" data-eq="asst:'+k+'">'+(eq?'✓ 함께하는 중':'함께하기')+'</button>':'<small>🔒 뽑기로 획득</small>')+'</div>'}).join('')+'</div>'
       +'<h3>💡 법정 조명</h3><div class="sub">재판 중 법정 화면 전체에 색이 입혀지는 꾸미기 아이템이에요. 게임 결과(판결·점수)에는 영향이 없어요. 적용하면 다음 재판부터 바뀝니다.</div><div class="sgrid"><div class="item"><div class="ic">⚪</div><b>기본</b><button class="btn sm '+(ST.eq('themes')?'':'main')+'" data-eq="themes:">'+(ST.eq('themes')?'적용':'✓ 적용 중')+'</button></div>'+Object.keys(SH.themes).map(k=>{const t=SH.themes[k],own=ST.own('themes',k),eq=ST.eq('themes')===k;return '<div class="item'+(own?'':' lockg')+'"><div class="th-prev" style="--tint:'+t.c.replace(/[\d.]+\)$/,'.85)')+'"><span class="th-dk"></span><span class="th-bn"></span><span class="th-pl"></span></div><div class="ic">'+G.pic('theme',k)+'</div><b>'+t.n+'</b>'+(own?'<button class="btn sm '+(eq?'main':'')+'" data-eq="themes:'+k+'">'+(eq?'✓ 적용 중':'적용')+'</button>':'<small>🔒 뽑기로 획득</small>')+'</div>'}).join('')+'</div>'
       +'<h3>🎒 아이템</h3><div class="rec">'+Object.keys(SH.items).map(k=>SH.items[k].ic+' '+SH.items[k].n+' ×'+ST.itemN(k)).join(' · ')+'</div>';
    
    b.innerHTML=h;b.querySelector('#gr_back').onclick=()=>{A.sfx('tap');L.chars()};
    b.querySelectorAll('[data-eq]').forEach(x=>x.onclick=()=>{const [kd,k]=x.dataset.eq.split(':');if(!k){ST.data.themes=ST.data.themes||{own:{},eq:''};ST.data.themes.eq='';ST.save()}else{ST.equip(kd,k);if(kd==='themes'&&G.data.shop.themes[k])G.ui.toast('💡 다음 재판부터 법정이 '+G.data.shop.themes[k].n.replace(' 조명','')+' 빛으로 물들어요')}A.sfx('tap');L.gear()})};

  /* ================= 도감 (칭호 · 흑역사 기록) ================= */
  L.dex=function(tab){tab=tab||'badge';const b=page('도감',{tab:'dex',theme:'teal'}),p=ST.data.profile;
    const TB=[['badge','🎖️ 칭호'],['rec','📚 기록'],['typ','🗂️ 유형'],['ach','🏅 업적'],['stat','📊 통계']];
    const bar=(c,m)=>'<div class="fb" style="height:8px;background:#0006;border-radius:5px;overflow:hidden;margin:4px 0"><i style="display:block;height:100%;width:'+Math.round(Math.min(c,m)/m*100)+'%;background:linear-gradient(90deg,#6ad0ff,#7affb0)"></i></div>';
    let html='<div class="seg wide dexseg">'+TB.map(t=>'<button class="btn '+(t[0]===tab?'on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'</div><div style="margin-top:10px">';
    if(tab==='badge'){html+=p.badges.length?p.badges.slice().reverse().map(x=>'<div class="rec">'+G.esc(x)+'</div>').join(''):'<div class="empty">🎖️<br>아직 받은 칭호가 없어요.<br>첫 재판을 받아 보세요!</div>'}
    else if(tab==='typ'){const T=ST.data.typ||{};html+='<div class="sub">'+Object.keys(T).length+'/'+G.data.types.length+'종 · 재판을 받으면 흑역사 내용에 따라 유형이 자동으로 모여요.</div><div class="sgrid">'+G.data.types.map(t=>{const n=T[t.k]||0;return '<div class="item'+(n?'':' lockg')+'"><div class="ic">'+(n?t.ic:'❔')+'</div><b>'+(n?t.n:G.redact(t.n,6))+'</b><small>'+(n?n+'번 재판':'아직 못 만났어요')+'</small></div>'}).join('')+'</div>'}
    else if(tab==='ach'){const A_=G.data.achv;html+='<div class="sub">달성 '+A_.filter(a=>ST.achProg(a)>=a.max).length+' / '+A_.length+'</div>'+(ST.achReady()?'<div class="rec" style="border-color:#ffd98a">🎁 달성한 업적이 있어요! <b>홈 → 📋 퀘스트</b>에서 보상을 받아요.</div>':'<div class="sub">업적 보상은 홈의 📋 퀘스트에서 받아요.</div>')+A_.map(a=>{const c=ST.achProg(a),got=ST.achGot(a),ok=c>=a.max;return '<div class="rec'+(got?' got':'')+'"><div class="row"><b>'+a.ic+' '+a.n+'</b><span>'+(got?'✔ 완료':ok?'🎁 달성!':Math.min(c,a.max)+'/'+a.max)+'</span></div><div class="sub">'+a.d+'</div>'+bar(c,a.max)+'</div>'}).join('')}
    else if(tab==='stat'){const r=C.rankInfo(p.rep);html+='<div class="rec"><div class="rn">🏷️ 랭크 <b>'+G.esc(r.name)+'</b> · 평판 '+p.rep+'</div><div class="rn">⚖️ 재판 '+p.trials+'판 · 무죄 '+p.wins+'회 ('+(p.trials?Math.round(p.wins/p.trials*100):0)+'%)</div><div class="rn">🔥 현재 연승 '+(p.streak||0)+' · 최고 연승 '+(p.best||0)+'</div><div class="rn">🎖️ 칭호 '+p.badges.length+'개 · 🗂️ 유형 '+Object.keys(ST.data.typ||{}).length+'/'+G.data.types.length+'종</div></div>'}
    else{html+=p.records.length?p.records.slice().reverse().map((rc,i)=>{const v=rc.verdict;return '<div class="rec"><b>'+G.esc(rc.ts)+' · '+G.esc(C.RULING_LABEL[v.ruling])+' · '+G.esc(v.badge)+'</b><br>죄목 '+G.esc(v.crime)+'<br>선고 '+G.esc(v.sentence)+'<br><span class="sub">흑역사: '+G.esc(rc.history.slice(0,80))+(rc.history.length>80?'…':'')+'</span><br><button class="btn sm" data-i="'+(p.records.length-1-i)+'" style="margin-top:6px">▶ 판결 다시 보기</button></div>'}).join(''):'<div class="empty">📚<br>아직 기록이 없어요.</div>'}
    html+='</div>';
    b.innerHTML=html;b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{A.sfx('tap');L.dex(x.dataset.t)});
    b.querySelectorAll('[data-i]').forEach(x=>x.onclick=()=>{const rc=p.records[+x.dataset.i];L.hide();ST.run.case_name=rc.name;G.scene.verdict.show(G.scene.trial.cardData(rc.verdict),rc.res,{live:false})})};

  /* ================= 사무소 ================= */
  L.quest=function(){const b=page('퀘스트',{back:'home',theme:'sky'}),Q=ST.quests();let h='';
    const bar=(c,m)=>'<div class="fb" style="height:8px;background:#0006;border-radius:5px;overflow:hidden;margin:4px 0"><i style="display:block;height:100%;width:'+Math.round(c/m*100)+'%;background:linear-gradient(90deg,#6ad0ff,#7affb0)"></i></div>';
    h+='<div class="sub">매일 3개의 퀘스트가 새로 열려요. 완료하면 🪙 합의금을 받아요.</div>'+Q.map((q,i)=>{const c=ST.qProg(q),got=ST.qGot(q),ok=c>=q.max;return '<div class="rec"><div class="row"><b>'+q.ic+' '+q.d+'</b><span>'+c+'/'+q.max+'</span></div>'+bar(c,q.max)+'<button class="btn sm '+(ok&&!got?'main':'')+'" data-q="'+i+'" '+(ok&&!got?'':'disabled')+'>'+(got?'✔ 받음':ok?'🪙 '+q.coin+' 받기':'🪙 '+q.coin)+'</button></div>'}).join('');
    {const A_=G.data.achv,rd=A_.filter(a=>!ST.achGot(a)&&ST.achProg(a)>=a.max),rest=A_.filter(a=>!ST.achGot(a)&&ST.achProg(a)<a.max);
      h+='<h3 style="margin-top:14px">🏅 업적 보상 <small>('+A_.filter(a=>ST.achGot(a)).length+'/'+A_.length+')</small></h3><div class="sub">도감의 업적을 달성하면 여기서 보상을 받아요.</div>'
       +(rd.length?rd.map(a=>'<div class="rec got"><div class="row"><b>'+a.ic+' '+a.n+'</b><span>🎁 달성!</span></div><div class="sub">'+a.d+'</div><button class="btn sm main" data-a="'+a.id+'">🪙 '+a.coin+' 받기</button></div>').join(''):'<div class="rec"><span class="sub">지금 받을 업적 보상이 없어요.</span></div>')
       +(rest.length?'<div class="sub">진행 중 '+rest.length+'개 — 도감 📚 → 🏅 업적에서 확인</div>':'')}
    b.innerHTML=h;b.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{const a=G.data.achv.find(y=>y.id===x.dataset.a);if(ST.achClaim(a)){A.sfx('ok');G.ui.toast('🏅 '+a.n+' 달성! 🪙 '+a.coin);L.quest()}});b.querySelectorAll('[data-q]').forEach(x=>x.onclick=()=>{const q=Q[+x.dataset.q];if(ST.qClaim(q)){A.sfx('ok');G.ui.toast('🎁 🪙 '+q.coin+' 획득!');L.quest()}})};
  L.go=L.go;
  L.office=function(tab){tab=tab||'ach';const b=page('사무소',{tab:'office',theme:'sky'}),p=ST.data.profile,Q=ST.quests();
    const TB=[['ach','🏅 업적'],['stat','📊 기록']];
    let h='<div class="ofc"><div class="ofc-room"><div class="ofc-sign">🏛️ '+G.esc(G.data.cast.LAWYER.name)+' 법률사무소</div></div></div><div class="tabs">'+TB.map(t=>'<button class="tb'+(t[0]===tab?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</button>').join('')+'</div>';
    const bar=(c,m)=>'<div class="fb" style="height:8px;background:#0006;border-radius:5px;overflow:hidden;margin:4px 0"><i style="display:block;height:100%;width:'+Math.round(c/m*100)+'%;background:linear-gradient(90deg,#6ad0ff,#7affb0)"></i></div>';
    if(tab==='ach'){const A_=G.data.achv;h+='<div class="sub">달성 '+A_.filter(a=>ST.achGot(a)).length+' / '+A_.length+'</div>'+A_.map(a=>{const c=ST.achProg(a),got=ST.achGot(a),ok=c>=a.max;return '<div class="rec'+(got?' got':'')+'"><div class="row"><b>'+a.ic+' '+a.n+'</b><span>'+c+'/'+a.max+'</span></div><div class="sub">'+a.d+'</div>'+bar(c,a.max)+'<button class="btn sm '+(ok&&!got?'main':'')+'" data-a="'+a.id+'" '+(ok&&!got?'':'disabled')+'>'+(got?'✔ 받음':ok?'🪙 '+a.coin+' 받기':'🪙 '+a.coin)+'</button></div>'}).join('')}
    else{const r=C.rankInfo(p.rep);h+='<div class="rec"><div class="rn">🏷️ 랭크 <b>'+G.esc(r.name)+'</b> · 평판 '+p.rep+'</div><div class="rn">⚖️ 재판 '+p.trials+'판 · 무죄 '+p.wins+'회 ('+(p.trials?Math.round(p.wins/p.trials*100):0)+'%)</div><div class="rn">🔥 현재 연승 '+(p.streak||0)+' · 최고 연승 '+(p.best||0)+'</div><div class="rn">🎖️ 칭호 '+p.badges.length+'개 · 🗂️ 유형 '+Object.keys(ST.data.typ||{}).length+'/'+G.data.types.length+'종</div></div>'
      +'<div class="rec">🔒 <b>사무소 꾸미기 · 스킨</b><br><span class="sub">소품과 의상을 바꾸는 기능은 나중에 열려요.</span></div>'}
    b.innerHTML=h;
    b.querySelectorAll('[data-t]').forEach(x=>x.onclick=()=>{A.sfx('tap');L.office(x.dataset.t)});
    b.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{const a=G.data.achv.find(y=>y.id===x.dataset.a);if(ST.achClaim(a)){A.sfx('ok');G.ui.toast('🏅 '+a.n+' 달성! 🪙 '+a.coin);L.office('ach')}})};

  /* ================= 설정 ================= */
  /* 문의·신고: 깃허브 이슈 페이지로 연결(무료). 오류 기록 복사 가능 */
  L.help=function(ctx){const logs=G.ops.logs().join('\n'),body=encodeURIComponent((ctx?ctx+'\n\n':'')+'[앱 버전 '+C.VERSION+']\n'+logs),url=C.CONTACT_URL+'/new?title='+encodeURIComponent(ctx?'[신고] AI 대사/판결':'[문의]')+'&body='+body;
    const m=G.ui.modal('<h3>📮 문의 · 신고</h3><div class="sub">불편한 대사, 오류, 건의를 알려 주세요. 아래 버튼을 누르면 문의 페이지가 열려요.'+(ctx?'<br>신고할 내용이 자동으로 채워져요.':'')+'</div><div class="acts"><button class="btn" id="hp_cp">📋 오류 기록 복사</button><a class="btn main" id="hp_go" href="'+url+'" target="_blank" rel="noopener">문의 페이지 열기</a></div><div class="acts"><button class="btn" id="hp_x">닫기</button></div>');
    m.querySelector('#hp_x').onclick=()=>G.ui.closeModal();m.querySelector('#hp_cp').onclick=()=>{try{navigator.clipboard.writeText(logs||'(기록 없음)');G.ui.toast('📋 복사했어요')}catch(e){G.ui.toast('복사하지 못했어요')}}};
  L.settings=function(){const b=page('설정',{back:'home',theme:'slate'}),s=ST.data.settings;
    const seg=(k,opts)=>'<div class="seg">'+opts.map(o=>'<button class="btn '+(s[k]===o[0]?'on':'')+'" data-k="'+k+'" data-v="'+o[0]+'">'+o[1]+'</button>').join('')+'</div>';
    b.innerHTML='<div class="rec"><div class="row"><span>🔊 효과음</span>'+seg('sound',[[true,'켜짐'],[false,'꺼짐']])+'</div><div class="row"><span>🎵 배경음악</span>'+seg('bgm',[[true,'켜짐'],[false,'꺼짐']])+'</div><div class="row"><span>📳 진동</span>'+seg('vib',[[true,'켜짐'],[false,'꺼짐']])+'</div><div class="row"><span>⌨️ 대사 속도</span>'+seg('speed',[['느리게','느리게'],['보통','보통'],['빠르게','빠르게']])+'</div>'
     +'<div class="row"><span>📳 화면 흔들림</span>'+seg('shake',[[true,'켜짐'],[false,'줄임']])+'</div><div class="sub">흔들림을 줄이면 멀미가 덜해요.</div></div>'
     +'<div class="rec"><div class="row"><span>🤖 AI 재판관</span><button class="btn sm" id="st_ai">연결 확인</button></div><div class="sub" id="st_ai_t">'+(C.AI_URL?'AI가 대본을 써 줍니다. 안 될 때는 준비된 대본으로 진행돼요.':'지금은 준비된 대본으로 재판이 진행돼요.')+'</div></div>'
     +'<div class="rec"><div class="row"><span>💬 한 줄 의견</span><button class="btn sm" id="st_fb">보내기</button></div><div class="sub">재밌었던 점, 불편한 점을 알려 주세요.</div><div class="row"><span>📈 익명 이용 기록</span>'+seg('telemetry',[[true,'보냄'],[false,'끔']])+'</div><div class="sub">재판 횟수·결과 같은 숫자만 보내요. 적은 내용은 보내지 않아요.</div></div>'
     +'<div class="rec"><div class="row"><span>📄 약관 · 방침</span><span><button class="btn sm" data-lg="privacy">개인정보</button> <button class="btn sm" data-lg="terms">약관</button> <button class="btn sm" data-lg="age">연령</button></span></div><div class="row"><span>📮 문의 · 신고</span><button class="btn sm" id="st_help">열기</button></div><div class="sub" id="st_ver">버전 '+C.VERSION+(ST.data.dev?' · 🛠 개발자':'')+'</div></div>'
     +'<div class="rec"><div class="row"><span>🏠 타이틀 화면</span><button class="btn sm" id="st_title">이동</button></div><div class="row"><span>🧹 기록 초기화</span><button class="btn sm danger" id="st_reset">초기화</button></div></div>'
     +'<div class="sub" style="text-align:center">이불킥 법정 · 웹판 1단계</div>';
    {const fb=b.querySelector('#st_fb');if(fb)fb.onclick=()=>G.tm.ask()}
    b.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{const k=x.dataset.k;let v=x.dataset.v;if(v==='true')v=true;else if(v==='false')v=false;s[k]=v;A.muted=!s.sound;if(k==='sound'||k==='bgm')A.bgmRefresh();G.engine.dialog.speed=C.SPEED_MS[s.speed]||30;ST.save();x.parentNode.querySelectorAll('.btn').forEach(y=>y.classList.toggle('on',y===x))});
    const ai=b.querySelector('#st_ai'),ait=b.querySelector('#st_ai_t');ai.onclick=async()=>{ai.disabled=true;ai.textContent='확인 중…';const r=await G.ai.ping();ai.disabled=false;ai.textContent='연결 확인';ait.textContent={off:'AI 주소가 아직 설정되지 않았어요. (준비된 대본으로 진행)',ok:'✅ AI 재판관과 연결됐어요!',fail:'⚠️ 연결에 실패했어요. 잠시 뒤 다시 시도하거나 주소를 확인해 주세요. (준비된 대본으로 진행)'}[r]};
    b.querySelector('#st_title').onclick=()=>G.app.title();
    b.querySelectorAll('[data-lg]').forEach(x=>x.onclick=()=>{A.sfx('tap');const d=G.data.legal[x.dataset.lg];const m=G.ui.modal('<h3>'+d.t+'</h3><div class="sub" style="white-space:pre-line;max-height:55vh;overflow:auto;text-align:left;font-size:13px;line-height:1.6">'+G.esc(d.b)+'</div><div class="acts"><button class="btn main" id="lg_ok">닫기</button></div>');m.querySelector('#lg_ok').onclick=()=>G.ui.closeModal()});
    {let n=0,tm=0;b.querySelector('#st_ver').onclick=()=>{n++;clearTimeout(tm);tm=setTimeout(()=>n=0,1500);if(n>=7){n=0;const S=ST.data;S.dev=!S.dev;if(S.dev){S.coin=Math.max(S.coin||0,9999);S.gold=Math.max(S.gold||0,99);S.fee=C.FEE_MAX}ST.save();G.ui.toast(S.dev?'🛠 개발자 모드 ON: 전부 해금 + 재화 지급':'🛠 개발자 모드 OFF');L.settings()}}}
    b.querySelector('#st_help').onclick=()=>{A.sfx('tap');L.help()};
    const rs=b.querySelector('#st_reset');rs.onclick=()=>{if(!rs.dataset.sure){rs.dataset.sure=1;rs.textContent='정말 지울까요?';return}ST.resetAll();G.ui.toast('🧹 기록이 초기화되었습니다.');L.show()}};
  return L})();
