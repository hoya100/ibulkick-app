/* 재판 진행: 대기 연출 → 1막 → 변명 → 2막(최후의 변론 이벤트) → 판결. HUD는 게이지·타이머·메뉴 세 가지만 (12-1 정보 우선순위). */
G.scene.trial=(function(){
  const C=G.cfg,ST=G.state,A=G.audio,T={};
  const D=()=>G.engine.Director,S=()=>G.engine.Stage,dl=()=>G.engine.dialog;
  const ACT2_OPEN=[{s:'JUDGE',t:'2막을 시작합니다!',k:'act2',cam:'WIDE'}];
  const LS_OPEN=[{s:'JUDGE',t:'…좋습니다. 최후의 변론을 허가합니다. 기회는 딱 한 번뿐이니, 가진 진심을 전부 쏟아 보세요.',k:'ls',cam:'J'}];
  let alive=false,hud=null,gg=null,tm=null,giveUp=null;

  /* ---------- HUD: 게이지 · 타이머 · 메뉴 ---------- */
  function buildHud(){const row=G.el('div','','');row.style.cssText='display:flex;gap:8px;align-items:center;width:100%';
    const g=G.el('div','gauge','<div class="lab"><span>⚖️ 유죄 게이지 <b class="v">0</b>%<b class="d"></b></span></div><div class="bar"><i class="fill"></i><s class="mark ok" style="left:'+C.NOT_GUILTY_MAX+'%"></s><s class="mark bad" style="left:'+C.GUILTY_MIN+'%"></s></div><div class="zones"><span style="width:'+C.NOT_GUILTY_MAX+'%">무죄</span><span style="width:'+(C.GUILTY_MIN-C.NOT_GUILTY_MAX)+'%">감형</span><span style="width:'+(100-C.GUILTY_MIN)+'%">유죄</span></div>',row);
    const hb=G.el('div','hb','<i>💓</i><b>1:30</b>',row);const mb=G.el('button','icon-btn','⚙️',row);mb.onclick=openMenu;
    let cur=0,tgt=0,iv=null;const fill=g.querySelector('.fill'),num=g.querySelector('.v'),dd=g.querySelector('.d');
    gg={el:g,
      set(v,instant){v=G.clamp(Math.round(v),0,100);tgt=v;fill.style.transition=instant?'none':'';fill.style.width=v+'%';g.classList.toggle('danger',v>=C.LAST_STAND_AT);
        if(instant){cur=v;num.textContent=v;return}clearInterval(iv);iv=setInterval(()=>{if(cur===tgt){clearInterval(iv);return}cur+=cur<tgt?1:-1;num.textContent=cur},24)},
      step(v){v=G.clamp(Math.round(v),0,100);const d=v-tgt;if(!d){return}dd.textContent=(d>0?' ▲ +':' ▼ ')+d;dd.className='d '+(d>0?'up':'dn')+' on';setTimeout(()=>dd.classList.remove('on'),1600);const pc=d>0?'hit-up':'hit-dn';g.classList.remove('hit-up','hit-dn');void g.offsetWidth;g.classList.add(pc);setTimeout(()=>g.classList.remove(pc),700);if(Math.abs(d)>=5){if(d>0){A.vib(Math.min(120,Math.abs(d)*8));A.beep(160,.18,.06,'sawtooth')}else{A.beep(880,.08,.05);setTimeout(()=>A.beep(1175,.1,.05),80)}}gg.set(v)}};
    tm={el:hb,t:0,iv:null,cb:null,off:false,
      start(sec,cb){tm.stop();tm.t=sec;tm.cb=cb;tm.off=false;hb.style.display='inline-flex';hb.classList.remove('off','low');draw();tm.iv=setInterval(()=>{if(tm.off||G.paused)return;tm.t--;draw();if(tm.t<=0){const f=tm.cb;tm.stop();tm.hide();if(f)f()}},1000)},
      stop(){clearInterval(tm.iv);tm.iv=null},hide(){hb.style.display='none'},freeze(on){tm.off=!!on;hb.classList.toggle('off',!!on)}};
    function draw(){const n=tm.t,b=hb.querySelector('b');b.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');hb.classList.toggle('low',n<=15);hb.querySelector('i').style.setProperty('--hbs',(n<=15?.5:n<=45?.75:1)+'s')}
    hud=row;return row}
  function openMenu(){G.paused=true;D().setPaused(true);const s=ST.data.settings;
    const m=G.ui.modal('<h2>⚙️ 일시정지</h2><div class="row"><span>🔊 효과음</span><button class="btn sm" id="m_snd">'+(s.sound?'켜짐':'꺼짐')+'</button></div><div class="acts"><button class="btn main" id="m_go">▶ 계속하기</button></div><div class="acts"><button class="btn danger" id="m_quit">🏳️ 재판 포기 (로비로)</button></div>');
    m.querySelector('#m_snd').onclick=e=>{s.sound=!s.sound;A.muted=!s.sound;e.target.textContent=s.sound?'켜짐':'꺼짐';ST.save()};
    m.querySelector('#m_go').onclick=()=>{G.ui.closeModal();G.paused=false;D().setPaused(false)};
    const q=m.querySelector('#m_quit');q.onclick=()=>{if(!q.dataset.sure){q.dataset.sure=1;q.textContent='정말 포기할까요? 한 번 더 누르면 로비로';return}G.ui.closeModal();G.paused=false;D().setPaused(false);if(giveUp)giveUp()}}

  /* ---------- 공통 보조 ---------- */
  function resetStage(){const s=S();s.stageEl.classList.remove('rv','slowmo');['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>{s.slots[r].style.opacity=1;s.slots[r].style.transition='';s.slots[r].style.left=s.slots[r].dataset.l0;D().setExpr(r,'neutral');s.figs[r].setJit(0)});
    s.pose('LAWYER','smug',{snap:true});s.pose('PROSECUTOR','main',{snap:true});s.pose('JUDGE','main',{snap:true});G.$('cover').style.opacity=0;G.$('vig').style.opacity=0}
  function setCaption(t){D().caption(t)}
  const sheetWrap=()=>{const w=G.el('div','');return w};
  /* 변명 입력 시트. 태도 버튼을 누르면 제출. 시간이 다 되면 쓴 내용 그대로(없으면 더듬기) 자동 제출 */
  function excuseSheet(o){return new Promise(res=>{const w=sheetWrap(),stOn=!!o.stances&&ST.unlocked('stance'),defSt=o.defStance||null;
    if(o.hint)G.el('div','hint-bar',o.hint,w);
    const sh=G.el('div','sheet','<h3>'+(stOn?o.title:o.title.replace(' → 태도를 눌러 제출',' → 제출'))+'</h3>',w);
    /* 판사 읽기: 판사 표정 단서(2판 이후). 단서에 맞는 태도를 고르면 보너스 */
    if(o.mood&&stOn&&ST.unlocked('cast')){ST.tip('read','🔓 새 기능! 판사 읽기 — 판사의 표정을 보고 알맞은 태도를 고르세요.');const JP=G.cfg.JUDGE_PROFILE.JUDGE;G.el('div','read','🔎 <b>판사 읽기</b> '+G.esc(G.data.cast.JUDGE.name)+': '+JP.tells[o.mood],sh)}
    /* 증거 카드: 변명칸 옆 동그란 버튼(부채꼴 카드) → 누르면 카드 창. 1장 선택해 변명과 함께 제시(1판 이후) */
    let picked=null;const allC=o.cards||[];
    if(allC.length&&ST.unlocked('evidence')){ST.tip('evidence','🔓 새 기능! 오른쪽 위 카드 버튼으로 증거 카드를 낼 수 있어요.');
      const fab=G.el('button','cd-fab','<span class="fan"><i></i><i></i><i></i></span><em class="n"></em>',sh);
      const upd=()=>{const left=allC.filter(c=>!c.used).length;fab.classList.toggle('has',!!picked);fab.querySelector('.n').textContent=picked?'✓':left;fab.style.display=left?'':'none'};
      fab.onclick=()=>{A.sfx('tap');const LBL={'드립':'웃기는 한 방','감정':'마음을 건드리는 한 줄','사실':'팩트 그 자체'};
        const m=G.ui.modal('<h3>📎 증거 카드</h3><div class="sub">한 번에 1장 제시할 수 있어요. 판사 취향에 따라 효과가 달라져요.</div><div class="cd-list"></div><div class="cd-act"><button class="btn" id="cd_clr">선택 해제</button><button class="btn main" id="cd_ok">닫기</button></div>','cd-pop'),list=m.querySelector('.cd-list');
        allC.forEach(c=>{const b=G.el('button','cd-item'+(picked===c?' on':'')+(c.used?' used':''),'<span class="ic">'+(G.script.CARD_ICON[c.type]||'📜')+'</span><span class="tx"><b>'+G.esc(c.title||c.type+' 카드')+' <small>'+c.type+' 카드 · '+LBL[c.type]+'</small></b>'+G.esc(c.fact.length>60?c.fact.slice(0,59)+'…':c.fact)+'</span><i>'+(c.used?'사용함':(picked===c?'✓ 선택됨':'선택'))+'</i>',list);
          if(!c.used)b.onclick=()=>{A.sfx('tap');picked=picked===c?null:c;upd();G.ui.closeModal();G.ui.toast(picked?'📎 증거 카드 장전! 변명을 제출하면 함께 제시돼요':'증거 카드 선택을 해제했어요')}});
        m.querySelector('#cd_clr').onclick=()=>{picked=null;upd();G.ui.closeModal()};m.querySelector('#cd_ok').onclick=()=>G.ui.closeModal()};
      upd()}
    if(ST.unlocked('shop')){let pitem=null;const SHI=G.data.shop.items,ph=o.ph||1,bag=G.el('button','cd-fab bag','<span style="font-size:30px;line-height:62px">🎒</span><em class="n"></em>',sh);
      const bu=()=>{const n=Object.keys(SHI).reduce((a,k)=>a+ST.itemN(k),0);bag.querySelector('.n').textContent=pitem?'✓':n;bag.classList.toggle('has',!!pitem);bag.style.display=(n||pitem)?'':'none'};
      /* 모래시계는 고르는 순간 제한시간이 멈춘다(해제하면 다시 흐른다) */
      const pick=k=>{pitem=k;try{tm.freeze(k==='sand')}catch(e){}bu()};
      bag.onclick=()=>{A.sfx('tap');const m=G.ui.modal('<h3>🎒 법정 아이템</h3><div class="sub">한 번에 1개 사용할 수 있어요. 아이템마다 효과가 달라요.</div><div class="cd-list"></div><div class="cd-act"><button class="btn" id="bg_clr">선택 해제</button><button class="btn main" id="bg_ok">닫기</button></div>','cd-pop'),list=m.querySelector('.cd-list');
        Object.keys(SHI).forEach(k=>{const it=SHI[k],n=ST.itemN(k),can=!it.ph||it.ph.indexOf(ph)>=0;const b=G.el('button','cd-item'+(pitem===k?' on':'')+(n&&can?'':' used'),'<span class="ic">'+G.pic('item',k)+'</span><span class="tx"><b>'+it.n+' <small>×'+n+(can?'':' · 1차 변명 전용')+'</small></b>'+it.fx+'</span>',list);if(n&&can)b.onclick=()=>{A.sfx('tap');pick(pitem===k?null:k);G.ui.closeModal();G.ui.toast(pitem?'🎒 '+it.n+' 준비! '+(it.tip||'변명을 제출하면 사용돼요'):'아이템 선택을 해제했어요')}});
        m.querySelector('#bg_clr').onclick=()=>{pick(null);G.ui.closeModal()};m.querySelector('#bg_ok').onclick=()=>G.ui.closeModal()};
      sh.__item=()=>pitem;bu()}
    const mode=o.sug?G.el('div','md','<button class="btn md-b" data-m="q"><span>⚡</span>빠른 변명<small>후보 중 탭 한 번</small></button><button class="btn md-b" data-m="t"><span>✍️</span>직접 쓰기<small>창의성 보너스</small></button>',sh):null;
    const pq=G.el('div','pane','',sh),pt=G.el('div','pane','<textarea rows="3" maxlength="'+o.max+'" placeholder="'+o.ph+'"></textarea><div class="cnt">0/'+o.max+'</div>',sh);
    const ta=pt.querySelector('textarea'),cnt=pt.querySelector('.cnt');let done=false;
    const finish=(text,stance,timeout,extra)=>{if(done)return;done=true;try{G.ui.closeModal()}catch(e){}try{D().stopAsk()}catch(e){}tm.stop();tm.hide();res(Object.assign({text,stance,timeout,card:picked,item:sh.__item?sh.__item():null},extra||{}))};
    const typedOk=t=>t.length>=10;
    let btns=[];
    if(stOn){ST.tip('stance','🔓 새 기능! 이제 태도(뻔뻔·눈물·논리)를 골라 제출할 수 있어요.');const box=G.el('div','stances','',pt);Object.keys(C.STANCES).forEach(k=>{const lab=C.STANCES[k],sp=lab.indexOf(' ');const b=G.el('button','btn','<span style="font-size:18px">'+lab.slice(0,sp)+'</span><br>'+lab.slice(sp+1),box);b.disabled=true;b.onclick=()=>{const t=ta.value.trim().slice(0,o.max);finish(t,k,false,{typed:typedOk(t)})};btns.push(b)})}
    else{const b=G.el('button','btn main big','📜 변론 제출',pt);b.style.width='100%';b.disabled=true;b.onclick=()=>{const t=ta.value.trim().slice(0,o.max);finish(t,defSt,false,{typed:typedOk(t)})};btns.push(b)}
    /* 빠른 변명: AI(없으면 예비)가 만든 후보 3개. 탭 한 번으로 바로 제출 */
    if(o.sug){const row=G.el('div','qk-row','<div class="qk-load">변명 후보를 찾는 중…</div>',pq),LB={bold:'😏 뻔뻔하게',tears:'😭 눈물로',logic:'🔍 논리로'};
      o.sug.then(list=>{if(done)return;row.innerHTML='';list.forEach(x=>{const b=G.el('button','qk-chip',(stOn?'<b>'+LB[x.stance]+'</b>':'')+'<span>'+G.esc(x.text)+'</span>',row);b.onclick=()=>{A.sfx('tap');finish(x.text.slice(0,o.max),stOn?x.stance:defSt,false,{quick:true})}})}).catch(()=>{row.innerHTML=''})}
    /* 빠른 변명 / 직접 쓰기 중 하나를 고르면 그 칸만 열린다 */
    const show=m=>{if(mode)mode.querySelectorAll('.md-b').forEach(b=>b.classList.toggle('on',b.dataset.m===m));pq.style.display=m==='q'?'':'none';pt.style.display=m==='t'?'':'none';if(m==='t')setTimeout(()=>{try{ta.focus({preventScroll:true})}catch(e){}},200)};
    if(mode){mode.querySelectorAll('.md-b').forEach(b=>b.onclick=()=>{A.sfx('tap');show(b.dataset.m)});pq.style.display='none';pt.style.display='none'}else{pq.style.display='none';show('t')}
    ta.oninput=()=>{cnt.textContent=ta.value.length+'/'+o.max;btns.forEach(b=>b.disabled=!ta.value.trim())};
    G.ui.dock(w);try{D().idleAsk()}catch(e){}
    if(o.timer)tm.start(o.sec||C.TIMER_SEC,()=>{const v=ta.value.trim();if(v)finish(v.slice(0,o.max),null,false,{typed:typedOk(v)});else finish(C.STUTTER,null,true)});else tm.hide();
    })}

  /* ---------- 대기 연출: 판사가 서류를 살피며 고민하는 동안 AI(또는 예비 대본) 응답을 기다린다 ---------- */
  const WAIT_PRE={p1:'재판관이 접수된 소장을 펼쳐 놓고\n쟁점을 하나씩 짚어 보고 있습니다.',p2:'재판관이 방금 들은 1차 변명을 곱씹으며\n다음 심문을 준비하고 있습니다.',verdict:'재판관이 모든 변론과 증거를 검토하며\n최종 판결을 깊이 고민하고 있습니다.'};
  async function waitScene(kind,work,src){const d=D();d.clearCombo();dl().hide();G.ui.hud(null);setCaption('');resetStagePoses();
    let out;try{out=await G.scene.wait.run(kind,work,WAIT_PRE[kind],src)}finally{G.scene.wait.stop()}
    return out}
  function resetStagePoses(){const s=S();s.pose('LAWYER','smug',{snap:true});s.pose('PROSECUTOR','main',{snap:true});s.pose('JUDGE','main',{snap:true});['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>D().setExpr(r,'neutral'))}

  /* ---------- 오프닝 인트로: 문 열림 → 입장 → 착석 → 전체 샷 ---------- */
  function intro(){return new Promise(res=>{const s=S(),d=D(),cover=G.$('cover');let over=false;const tm_=[];const T_=(ms,f)=>tm_.push(setTimeout(()=>{if(!over)f()},ms));
    const skip=G.el('button','btn sm ghost','SKIP ▶',G.$('stage'));skip.style.cssText='position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:75';
    const fin=()=>{if(over)return;over=true;tm_.forEach(clearTimeout);skip.remove();setCaption('');cover.style.transition='none';cover.style.opacity=0;s.shot('WIDE',{dur:'cut'});res()};
    skip.onclick=fin;G.ui.hud(null);dl().hide();
    const W=s.shots.WIDE();s.shot({cx:W.cx,cy:W.cy+170,w:W.w*1.5,h:W.h*1.5},{dur:'cut'});cover.style.transition='none';cover.style.opacity=1;void cover.offsetWidth;
    setCaption('재판정 문 앞에 선다…');
    T_(900,()=>{cover.style.transition='opacity 1.4s';cover.style.opacity=0;setCaption('끼이익— 법정 문이 열린다');A.beep(110,.5,.05);A.beep(160,.4,.04)});
    T_(1900,()=>{setCaption('(발소리)');s.shot('WIDE',{dur:3400,ease:'inOut'});for(let k=0;k<6;k++)setTimeout(()=>{if(!over)A.sfx('step',k)},k*550)});
    T_(5500,()=>setCaption('피고인석에 앉는다.'));T_(6700,()=>setCaption('법정 안의 모든 시선이 나를 향한다…'));T_(8200,fin)})}

  /* ---------- 흐름 ---------- */
  /* 아이템·증거 카드를 쓰면 화면 가운데에 크게 알려 준다(약 1.3초). 끝나면 resolve */
  function useFx(o){return new Promise(res=>{const st=G.$('stage')||document.body,w=G.el('div','usefx '+(o.cls||''),'<i class="uf-fl"></i><div class="uf-card"><div class="uf-ic">'+o.ic+'</div><div class="uf-tx"><small>'+G.esc(o.tag)+'</small><b>'+G.esc(o.title)+'</b><em>'+G.esc(o.sub||'')+'</em></div></div>',st);
    try{A.sfx(o.sfx||'ok');if(A.vib)A.vib(25)}catch(e){}setTimeout(()=>{w.remove();res()},o.ms||1400)})}
  const itemUse=async(k,f)=>{const Sg=G.engine.Stage,F=Sg.figs&&Sg.figs.LAWYER;try{G.engine.Director.look('L');if(F){F.pose({turn:-4,lean:2,tilt:3,la:1,lx:100-30,ly:184,ra:1,rx:100+40,ry:92},{rate:6});setTimeout(()=>F.holdCard(['#ffd36a','#ffd36a','#ffd36a','item']),350)}}catch(e){}await G.sleep(1100);try{if(F){F.holdCard(null);F.pose('smug',{rate:5})}}catch(e){}return itemUse0(k,f)};
  const itemUse0=(k,msg)=>{const it=G.data.shop.items[k];return useFx({cls:'item',ic:G.pic('item',k),tag:it.use||'아이템 사용',title:it.n,sub:msg||'',sfx:'ok',ms:1700})};
  const CARD_TAG={'드립':'웃기는 한 방','감정':'마음을 건드리는 한 줄','사실':'팩트 그 자체'};
  const CC_ART={
   '사실':'<svg viewBox="0 0 64 64"><rect x="14" y="8" width="30" height="40" rx="3" fill="#f6f1e2" stroke="#3a2c14" stroke-width="3"/><path d="M20 18h18M20 25h18M20 32h12" stroke="#7a6a48" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="42" r="9" fill="#bfe6ff55" stroke="#2a4a7a" stroke-width="4"/><path d="M49 49l9 9" stroke="#2a4a7a" stroke-width="5" stroke-linecap="round"/></svg>',
   '감정':'<svg viewBox="0 0 64 64"><path d="M32 54C10 38 6 26 6 19a13 13 0 0 1 26-3 13 13 0 0 1 26 3c0 7-4 19-26 35z" fill="#ff6f9c" stroke="#5a1030" stroke-width="3.5" stroke-linejoin="round"/><path d="M15 20c0-4 3-7 7-7" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".8"/></svg>',
   '드립':'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="25" fill="#ffd54a" stroke="#5a3a08" stroke-width="3.5"/><circle cx="23" cy="26" r="3.5" fill="#3a2406"/><circle cx="41" cy="26" r="3.5" fill="#3a2406"/><path d="M17 36c4 12 26 12 30 0z" fill="#fff" stroke="#3a2406" stroke-width="3" stroke-linejoin="round"/><path d="M45 12l8-6M50 18l9-2" stroke="#ff8a3a" stroke-width="3.5" stroke-linecap="round"/></svg>'};
  const CC_COL={'사실':'#6fc3ff','감정':'#ff7fb0','드립':'#ffd23f'};
  function cardUse(c){return new Promise(res=>{const st=G.$('stage')||document.body,Sg=G.engine.Stage,F=Sg.figs&&Sg.figs.LAWYER,sl=Sg.slots&&Sg.slots.LAWYER,ty=c.type,g=((G.script.cardSteps(c)[1]||{}).g)||0;
    const fact=c.fact&&c.fact.length>70?c.fact.slice(0,69)+'…':(c.fact||'');
    const HC={'사실':['#7cc8ff','#7cc8ff','#4a9ee0'],'감정':['#ff8fb8','#ff8fb8','#e84a86'],'드립':['#ffd84a','#ffd84a','#e8a010']};
    try{if(F){F.pose({turn:-4,lean:2,tilt:3,la:1,lx:HDX_L-30,ly:184,ra:1,rx:HDX_L+40,ry:92},{rate:6});setTimeout(()=>{if(!done)F.holdCard(HC[ty])},380)}}catch(e){}
    try{A.sfx('sparkle')}catch(e){}
    let done=false;const w=G.el('div','cc t-'+ty,'<i class="cc-dim"></i><i class="cc-burst"></i><div class="cc-card" style="--cc:'+CC_COL[ty]+'"><div class="cc-in"><div class="cc-top"><b>'+G.esc(c.title||ty+' 카드')+'</b><span class="cc-ty">'+ty+'</span></div><div class="cc-art">'+(CC_ART[ty]||'')+'</div><div class="cc-tag">[ '+ty+' 카드 · '+(CARD_TAG[ty]||'')+' ]</div><p>'+G.esc(fact)+'</p></div><i class="cc-shine"></i></div><div class="cc-ban">증거 제시!</div><div class="cc-fx">'+(g<0?'유죄 게이지 '+String(g).replace('-','−'):'효과 발동')+'</div>',st);
    w.style.setProperty('--cc',CC_COL[ty]);const T=[];
    const fin=()=>{if(done)return;done=true;T.forEach(clearTimeout);w.classList.add('out');try{if(F){F.holdCard(null);F.pose('smug',{rate:5})}}catch(e){}setTimeout(()=>{w.remove();res()},380)};
    T.push(setTimeout(()=>{w.classList.add('s1');try{if(F)F.holdCard(null);A.sfx('ok');if(A.vib)A.vib(30)}catch(e){}},1000));
    T.push(setTimeout(()=>{w.classList.add('s2');try{A.sfx('sparkle')}catch(e){}},1900));
    T.push(setTimeout(()=>{w.classList.add('s3');try{A.sfx('ok')}catch(e){}},2700));
    T.push(setTimeout(fin,4700));
    setTimeout(()=>{w.style.pointerEvents='auto';w.addEventListener('pointerdown',fin)},1500)})}
  const HDX_L=100;G.trialFx={cardUse:cardUse,itemUse:itemUse};
  /* 아이템 규칙: 아이템마다 메커니즘이 다르다. 조건이 안 맞으면 소모하지 않고(null) 알려 준다.
     c={ph:1|2, stance, timeout, hit(판사 읽기 이미 적중), q(변명 점수), base(1차 게이지 변화)}
     결과 {k,add(게이지 가산),msg(배너),shield,bombs} */
  const fg=n=>'게이지 '+(n<0?'−'+(-n):'+'+n);
  const itemPlan=(k,c)=>{if(!k)return null;const it=G.data.shop.items[k];if(!it||ST.itemN(k)<1)return null;
    const no=m=>{G.ui.toast('🎒 '+m);return null},st=c.stance,to=c.timeout,B=c.base||0,P={k:k,add:0,msg:'',shield:false,bombs:0};
    if(it.ph&&it.ph.indexOf(c.ph)<0)return no(it.n+'은(는) 1차 변명에만 쓸 수 있어요');
    if(k==='coffee'){if(!st||to)return no('시간 초과라 커피는 아껴 뒀어요');if(c.hit)return no('판사 기분을 이미 맞혀서 커피는 아껴 뒀어요');
      P.add=G.cfg.JUDGE_PROFILE.JUDGE.bonus;P.msg='판사 읽기 적중 · '+fg(P.add)}
    else if(k==='hanky'){if(st!=='tears')return no('눈물 태도가 아니라서 손수건은 아껴 뒀어요');
      P.add=c.ph===1?Math.min(0,-14-B):-12;P.msg=c.ph===1?'눈물 호소 극대화 · 이번 변명 '+fg(B+P.add):'눈물 호소 극대화 · '+fg(P.add)}
    else if(k==='bomb'){P.bombs=3;P.msg='검사의 다음 반박 3번 무효'}
    else if(k==='band'){if(c.ph===1&&to){P.add=-12;P.msg='시간 초과 페널티 무효 · '+fg(0)}else{P.shield=true;P.msg=to?'시간 초과 페널티 방어':'다음 페널티(시간 초과·모순) 1번 방어 대기'}}
    else if(k==='sand'){P.msg='제한시간 정지 · 시간 초과 걱정 없이 제출'}
    else if(k==='horn'){if(to)return no('시간 초과라 확성기는 아껴 뒀어요');
      if(c.ph===1){const q0=c.q==null?40:c.q;P.add=Math.min(0,G.script.gaugeDelta(Math.min(100,q0+20),st,false)-G.script.gaugeDelta(q0,st,false))}else P.add=-8;
      P.msg='변명 점수 +20'+(P.add?' · '+fg(P.add):'')}
    return P};
  const useItemPlan=async P=>{if(!P||!ST.useItem(P.k))return false;ST.bump('item');await itemUse(P.k,P.msg);return true};
  T.start=async function(name,history,opts){A.bgm('trial');const R=ST.data&&ST.run;ST.resetRun();const run=ST.run;run.stage='start';G.tm&&G.tm.log('trial_start',opts&&opts.kind||'');run.case_name=name;run.history=history;run.opts=opts||null;alive=true;
    const SP=opts&&C.SPECIAL[opts.kind];run.maxc=(SP&&SP.max)||200;run.sec=(SP&&SP.sec)||C.TIMER_SEC;run.mw=SP&&SP.weights;
    const asst=ST.eq('asst');if(asst==='clerk')run.sec+=10;run.gs=C.GUILT_START-(asst==='guard'?5:0);if(asst==='intern')ST.addItem('coffee',1);
    try{const th=ST.eq('themes');S().stageEl.className=S().stageEl.className.replace(/\bth-\w+/g,'').trim();if(th&&!(opts&&opts.kind==='night'))S().stageEl.classList.add('th-'+th)}catch(e){}
    G.paused=false;ST.data.user_name=name;ST.save();const my=++G._trialId;
    G.ui.clearScreen();resetStage();S().stageEl.classList.toggle('night',!!(opts&&opts.kind==='night'));giveUp=()=>{alive=false;D().abort();tm&&tm.stop();T.exit()};
    buildHud();
    try{
      /* p1 */
      const r1=await waitScene('p1',G.ai.call('p1',{name:run.case_name,history:run.history}),null);if(!alive)return;
      const c1={name:run.case_name,history:run.history};let p1;try{p1=G.script.normalizePhase1(r1.raw,run.history)}catch(e){console.warn('p1 대본 형식 오류, 예비 대본 사용',e);r1.fallback=true;p1=G.script.normalizePhase1(G.script.fallbackRaw('p1',c1),run.history)}run.p1=p1;run.facts=p1.facts;run.cards=G.script.makeCards(run.facts,p1.cards);run.sug1=G.ai.suggest({name:run.case_name,history:run.history,facts:run.facts,question:p1.question});if(r1.fallback&&C.AI_URL)G.ui.toast('📜 AI 법정이 붐벼서 이번 재판은 ‘준비된 대본’으로 진행됐어요. (선임비는 차감되지 않았습니다)');else ST.spendFee();
      const first=ST.data.profile.trials===0;run.first=first;run.guide=first&&!ST.data.story_seen;
      if(run.guide&&p1.steps.length>2)p1.steps.splice(2,0,{s:'LAWYER',t:'(작게 속삭이며) 의뢰인님, 첫 재판이시죠? 걱정 마세요. 검사님이 질문하시면 그때 변명하시면 돼요. 위쪽 게이지는 유죄 확률이니까, 75%를 넘기 전에 막아 주세요!',c:'',e:'smug',g:0});
      const end1=G.script.gaugeWalk(p1.steps,run.gs,C.P1_RANGE[0],C.P1_RANGE[1]);run.guilt=end1;run.g0=run.gs;run.ls_used=false;run.cut=false;
      /* 1막 */
      G.ui.hud(hud);gg.set(run.gs,true);tm.hide();await intro();if(!alive)return;G.ui.hud(hud);gg.set(run.gs,true);
      await playActs(p1.steps,{hint:'🚨 태도를 고르고 변명을 제출하세요 ▼'},my);if(!alive)return;
      run.mood1=G.script.rollMood(null,run.mw);
      const e1=await excuseSheet({hint:run.first?'💬 한유리: 쓰기 귀찮으면 ‘빠른 변명’을 탭하세요. 직접 쓰면 보너스가 붙어요!':undefined,title:'1차 변명 · 쓰고 → 태도를 눌러 제출',ph:'1차 변명을 입력하세요 (최대 '+run.maxc+'자)',max:run.maxc,sec:run.sec,stances:true,defStance:'logic',timer:true,ph:1,sug:run.sug1,cards:run.cards,mood:run.mood1});if(!alive)return;
      run.stage='ex1';G.tm&&G.tm.log('ex1_done');run.ex1=e1.text;run.stance1=e1.stance;run.timeout1=e1.timeout;
      /* p2 */
      const r2=await waitScene('p2',G.ai.call('p2',{name:run.case_name,history:run.history,facts:run.facts,tr1:TR(p1.steps),ex1:run.ex1,stance:run.stance1}),KEY(p1.steps));if(!alive)return;
      let p2;try{p2=G.script.normalizePhase2(r2.raw)}catch(e){console.warn('p2 대본 형식 오류, 예비 대본 사용',e);p2=G.script.normalizePhase2(G.script.fallbackRaw('p2',{name:run.case_name,history:run.history,facts:run.facts,tr1:TR(p1.steps),ex1:run.ex1,stance:run.stance1}))}let q=p2.quality;q=q==null?G.script.fallbackQuality(run.ex1):q;if(run.ex1.trim().length<10&&!run.timeout1)q=Math.min(q,20);else if(e1.typed&&q>20){q=Math.min(100,q+6);G.ui.toast('✍️ 직접 쓴 변명! 창의성 보너스')}
      const JPB=G.cfg.JUDGE_PROFILE.JUDGE.bonus,hit1=ST.unlocked('cast')&&e1.stance&&e1.stance===run.mood1&&!run.timeout1;if(hit1){ST.readHit(e1.stance);G.ui.toast('🎯 판사 읽기 적중! 게이지가 더 내려가요')}
      const base1=G.script.gaugeDelta(q,run.stance1,run.timeout1)+(hit1?JPB:0);let pl1=itemPlan(e1.item,{ph:1,stance:e1.stance,timeout:e1.timeout,hit:hit1,q,base:base1});
      if(pl1&&await useItemPlan(pl1)){if(pl1.shield)run.shield=1}else pl1=null;if(!alive)return;
      const itf1=pl1?pl1.add:0,g0=run.guilt,delta=base1+itf1;let rs=G.script.reactionSteps(run.stance1,q,run.timeout1);
      if(pl1&&pl1.k==='band'&&run.timeout1)rs=[{s:'LAWYER',t:'(반창고를 찰싹 붙이며) 방금은 못 들은 걸로 해 주세요! 이 정도는 안 아프거든요…!',c:'',pose:'l_smug',e:'smug'},{s:'PROSECUTOR',t:'…이번 시간 초과는 기록에서 지우겠습니다. 이번 한 번만입니다.',c:'',e:'neutral'}];
      if(rs.length){const half=Math.round(delta/2);rs[0].g=half;if(rs.length>1)rs[1].g=delta-half}
      let cs1=[];if(e1.card){e1.card.used=true;ST.bump('card');cs1=G.script.cardSteps(e1.card);await cardUse(e1.card);if(!alive)return}
      if(run.guide)p2.steps.unshift({s:'LAWYER',t:'(속삭이며) 방금 변명이 게이지에 반영됐어요. 잘 쓰면 내려가고, 앞뒤가 안 맞으면 올라가요. 한 번만 더 해명하면 판결이에요!',c:'',e:'smug',g:0});
      if(pl1&&pl1.bombs){let n=pl1.bombs;p2.steps.forEach(x=>{if(n>0&&x.s==='PROSECUTOR'&&(x.g==null||x.g>0)){x.g=0;x.c='';x.e='panic';x.pose='p_panic';x.note='🗂️ 서류 더미에 파묻힌 검사… 반박이 먹히지 않았다 (게이지 +0)';n--}})}
      p2.steps=rs.concat(cs1,p2.steps);const g1=G.script.gaugeWalk(p2.steps,g0,5,100);const hit=p2.steps.findIndex(x=>x.gv>=C.LAST_STAND_AT);
      run.sug2=G.ai.suggest({name:run.case_name,history:run.history,facts:run.facts,ex1:run.ex1,question:p2.question});p2.ls_idx=hit>=0?hit:null;p2.ls_g=hit>=0?p2.steps[hit].gv:g1;run.g0=g0;run.guilt=g1;run.p2=p2;
      /* 2막 */
      G.ui.hud(hud);gg.set(g0,true);
      const steps2=ACT2_OPEN.concat(p2.steps),lsIdx=p2.ls_idx!=null?p2.ls_idx+ACT2_OPEN.length:-1;
      const res2=await playActs(steps2,{hint:'🔥 앞뒤가 맞게 다시 해명하세요 ▼',lsIdx,stance:true},my);if(!alive)return;
      run.mood2=G.script.rollMood(null,run.mw);let ex2;
      if(res2==='ls'){ex2=await lastStand(p2);if(!alive)return}
      else if(res2==='cut'){run.cut=true;run.guilt=p2.ls_g;ex2={text:'(변론할 기회를 얻지 못하고 판결이 내려짐)',stance:null,timeout:false}}
      else ex2=await excuseSheet({title:'최후 변명 · 쓰고 → 태도를 눌러 제출',ph:'최후 변명을 입력하세요 (최대 '+run.maxc+'자)',max:run.maxc,sec:run.sec,stances:true,defStance:'logic',timer:true,ph:2,sug:run.sug2,cards:run.cards,mood:run.mood2});
      if(!alive)return;
      const hit2=!!(ex2.stance&&res2==='end'&&ST.unlocked('cast')&&ex2.stance===run.mood2&&!ex2.timeout);
      if(hit2){ST.readHit(ex2.stance);run.guilt=G.clamp(run.guilt+G.cfg.JUDGE_PROFILE.JUDGE.bonus,0,100);gg.set(run.guilt);G.ui.toast('🎯 판사 읽기 적중! 게이지가 더 내려가요')}
      if(ex2.item&&res2==='end'){const pl2=itemPlan(ex2.item,{ph:2,stance:ex2.stance,timeout:ex2.timeout,hit:hit2});if(pl2&&await useItemPlan(pl2)){if(!alive)return;if(pl2.shield)run.shield=1;if(pl2.add){run.guilt=G.clamp(run.guilt+pl2.add,0,100);gg.step(run.guilt)}}}
      if(ex2.card&&res2==='end'){ex2.card.used=true;ST.bump('card');await cardUse(ex2.card);if(!alive)return;const cs=G.script.cardSteps(ex2.card);run.guilt=G.script.gaugeWalk(cs,run.guilt,0,100);await playActs(cs,{},my);if(!alive)return}
      run.stage='ex2';G.tm&&G.tm.log('ex2_done');run.ex2=ex2.text;run.typed2=!!ex2.typed;run.stance2=ex2.stance;run.timeout2=ex2.timeout;
      /* 판결 */
      const r3=await waitScene('verdict',G.ai.call('verdict',{name:run.case_name,history:run.history,facts:run.facts,tr1:TR(p1.steps),tr2:TR(run.p2.steps),ls_text:run.ls_text||'',ex1:run.ex1,ex2:run.ex2,guilt:run.guilt,stance1:run.stance1,stance2:run.stance2,timeout2:run.timeout2,ls:!!run.ls_text,cut:run.cut}),KEY(steps2));if(!alive)return;
      const ctx={timeout2:!!run.timeout2,last_stand:!!run.ls_text,cut:!!run.cut,guilt:run.guilt,shield:!!run.shield};
      const vctx={name:run.case_name,history:run.history,facts:run.facts,tr1:TR(p1.steps),tr2:TR(run.p2.steps),ls_text:run.ls_text||'',ex1:run.ex1,ex2:run.ex2,guilt:run.guilt,stance1:run.stance1,stance2:run.stance2,timeout2:run.timeout2,ls:!!run.ls_text,cut:run.cut};try{run.verdict=G.script.normalizeVerdict(r3.raw,run.ex1,run.ex2,ctx)}catch(e){console.warn('판결 형식 오류, 예비 판결 사용',e);run.verdict=G.script.normalizeVerdict(G.script.fallbackRaw('verdict',vctx),run.ex1,run.ex2,ctx)}run.verdict=run.verdict;if(run.typed2&&run.verdict.score!=null)run.verdict.score=Math.min(100,run.verdict.score+5);run.verdict.gauge=[run.guilt,run.verdict.final_guilt];
      const res=ST.finishTrial();run.stage='done';try{G.tm.log('trial_end',run.verdict&&run.verdict.ruling||'')}catch(e){}
      await verdictScene(run.verdict,res);
    }catch(e){console.error(e);if(alive){G.lastErr=String(e&&e.stack||e);try{localStorage.setItem('ibk_last_err',G.lastErr.slice(0,800))}catch(_){}G.ui.toast('😴 재판 중 문제가 생겼어요: '+String(e&&e.message||e).slice(0,60)+' · 로비로 돌아갑니다. (선임비는 차감되지 않았습니다)');T.exit()}}
  };
  const TR=steps=>(steps||[]).map(x=>({s:x.s,t:x.t}));
  const KEY=steps=>{const l=steps[steps.length-1];return l?({JUDGE:'JUDGE',PROSECUTOR:'P',LAWYER:'L'})[l.s]||'JUDGE':'JUDGE'};
  G._trialId=0;

  async function playActs(steps,o,my){
    const r=await D().play(steps,{mode:'debate',stopAtEnd:true,onGauge:v=>gg.step(v),onStep:(i,st)=>{if(st&&st.note)G.ui.toast(st.note)},hook:async(i,st)=>{if(i===o.lsIdx){const x=await lsEvent();return x}}});
    if(r==='aborted')return 'aborted';
    if(r==='stopped')return lsResult;
    /* 마지막 줄 끝: 카메라를 질문한 사람 쪽으로 천천히 밀고 힌트 */
    const last=steps[steps.length-1];D().push(KEYS[last.s]||'J');G.ui.hud(hud);await readPause(last.t);return 'end'}
  /* 마지막 대사가 다 나온 뒤 곧바로 변명칸이 뜨면 읽을 틈이 없다 → 탭하거나(최소 0.9초 후) 글자 수에 비례한 시간이 지나야 넘어간다 */
  function readPause(t){return new Promise(res=>{const n=dl().node&&dl().node();if(!n){res();return}const ms=Math.min(9000,2600+String(t||'').length*90);let ok=false,done=false,a,b;
    const fin=()=>{if(done)return;done=true;clearTimeout(a);clearTimeout(b);n.classList.remove('await');n.removeEventListener('click',on);hint.remove();res()},on=()=>{if(ok)fin()};
    const hint=G.el('div','rp-h','▼ 탭하면 변명을 시작해요',n);n.classList.add('await');n.addEventListener('click',on);b=setTimeout(()=>ok=true,900);a=setTimeout(fin,ms)})}
  const KEYS={JUDGE:'J',PROSECUTOR:'P',LAWYER:'L'};

  /* ---------- 최후의 변론 이벤트: 게이지 LAST_STAND_AT(70%) 이상 → 판사가 법봉을 슬로모션으로 내려친다. 그 전에 버튼을 누르면 변론 기회 ---------- */
  let lsResult=null;
  function lsEvent(){return new Promise(res=>{const s=S(),d=D(),run=ST.run,avail=!run.ls_used,evT=[];d.clearCombo();const later=(f,ms)=>evT.push(setTimeout(f,ms));let picked=false,btn=null;
    d.look('JGAV');s.stageEl.classList.add('slowmo');const v=G.$('vig');v.style.transition='opacity 1.2s';v.style.opacity=.55;
    dl().setName(G.data.cast.JUDGE.name);d.setExpr('JUDGE','angry');d.talk('JUDGE',true);
    dl().type(avail?'…더 들을 필요가 없겠군요. 이만 판결을 내리겠습니다.':'이미 충분히 들었습니다. 판결을 내리겠습니다.',{m:1.2,p:1.1}).then(()=>d.talk('JUDGE',false));
    A.sfx('rumble');const gh=Object.assign({},HD_POSES.JUDGE.gavHit);delete gh.burst;s.figs.JUDGE.pose('gavUp',{rate:2.4});
    const T0=2300,FALL=4800;later(()=>s.figs.JUDGE.pose(gh,{rate:.6}),T0);
    if(avail){later(()=>{btn=G.el('button','ls-btn','🔥 최후의 변론!',G.$('stage'));btn.onclick=e=>{e.stopPropagation();pick()};A.beep(880,.12,.07);setTimeout(()=>A.beep(1175,.16,.07),120)},T0-500);
      for(let k=0;k<9;k++)later(()=>{if(!picked)A.beep(110,.1,.08)},T0+k*520)}
    later(()=>{if(picked)return;if(btn)btn.remove();s.figs.JUDGE.pose('gavHit',{rate:60});d.hit();v.style.opacity=0;s.stageEl.classList.remove('slowmo');later(()=>{lsResult='cut';res('stop')},1600)},T0+FALL);
    async function pick(){if(picked)return;picked=true;evT.forEach(clearTimeout);if(btn)btn.remove();s.stageEl.classList.remove('slowmo');v.style.opacity=0;dl().skip();
      s.figs.JUDGE.pose('gavUp',{rate:6});A.beep(1320,.12,.07);await G.sleep(500);
      d.look('L');d.setExpr('LAWYER','panic');dl().setName(G.data.cast.LAWYER.name);dl().clear();await d.shout('S');
      d.talk('LAWYER',true);await dl().type('재판장님, 잠깐만요!! 최후의 변론 기회를 주십시오! 이 사건, 아직 끝나지 않았습니다!',{m:.9,p:1});d.talk('LAWYER',false);await G.sleep(1500);
      lsResult='ls';res('stop')}})}
  async function lastStand(p2){const run=ST.run;run.ls_used=true;gg.set(p2.ls_g,true);run.guilt=p2.ls_g;run.g0=p2.ls_g;
    await D().play(LS_OPEN,{mode:'debate',stopAtEnd:true});if(!alive)return;D().push('J');
    const r=await excuseSheet({title:'🔥 최후의 변론',ph:'🔥 진심 어린 호소나 기적의 논리를 적으세요 (최대 400자)',max:400,stances:false,timer:false,hint:'기회는 단 한 번! 시간 제한 없이 마음껏 쓰세요'});
    run.ls_text=r.text;return {text:r.text,stance:null,timeout:false}}

  /* ---------- 판결: 탕·탕·탕 → 판결문 카드 ---------- */
  async function verdictScene(v,res){const s=S(),d=D();G.ui.hud(null);
    const card=cardData(v);
    setTimeout(()=>{if(alive){G.ui.hud(hud);tm.hide();gg.set(v.gauge[0],true);setTimeout(()=>{if(alive)gg.set(v.gauge[1])},2500)}},0);
    const r=await d.play(v.steps,{mode:'verdict',card:{ruling:card.ruling},stopAtEnd:true,keepVig:false});if(!alive||r==='aborted')return;
    d.look('J');await G.sleep(900);
    for(const t of [0,750,1500]){await G.sleep(t===0?0:750);s.figs.JUDGE.pose('gavUp',{rate:30});await G.sleep(170);s.figs.JUDGE.pose('gavHit',{rate:55});d.hit()}
    await G.sleep(1400);dl().hide();
    G.scene.verdict.show(card,res,{live:true});}
  const cardData=v=>({title:v.title,name:ST.run.case_name,crime:v.crime,sentence:v.sentence,badge:v.badge,ruling:C.RULING_LABEL[v.ruling]});
  T.cardData=cardData;
  T.exit=function(){try{const r=ST.run;if(alive&&r&&r.stage&&r.stage!=='done')G.tm.log('trial_abort',r.stage)}catch(e){}alive=false;G.scene.wait.stop();D().abort();tm&&tm.stop();G.paused=false;G.ui.closeModal();G.ui.hud(null);dl().hide();G.$('shout').className='';setCaption('');G.$('vig').style.opacity=0;S().stageEl.classList.remove('rv','slowmo','night');ST.resetRun();G.scene.lobby.show()};
  T.abortSilently=()=>{alive=false;D().abort()};
  return T})();
