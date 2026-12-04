/* 반응 수집: 익명 이용 기록(재판 시작/끝/중도 이탈 등)과 한 줄 의견을 Worker 로 보낸다.
   기기별 임의 번호만 쓰고 입력한 흑역사 내용·개인정보는 절대 보내지 않는다. 설정에서 끌 수 있다. 실패하면 조용히 다음에 다시 보낸다. */
G.tm=(function(){
  const T={},QK='ibk_tmq',UK='ibk_uid';let timer=0,busy=false;
  const uid=()=>{let u=G.store.get(UK,'');if(!u){u=Math.random().toString(36).slice(2,10)+Date.now().toString(36);G.store.set(UK,u)}return u};
  const on=()=>!(G.state&&G.state.data&&G.state.data.settings&&G.state.data.settings.telemetry===false);
  const url=()=>G.cfg.AI_URL;
  const post=async b=>{const r=await fetch(url(),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),keepalive:true});if(!r.ok)throw 0};
  T.flush=async function(){if(busy||!url())return;let q=G.store.get(QK,[]);if(!q.length)return;busy=true;
    try{const ev=q.filter(x=>x.k==='e'),fb=q.filter(x=>x.k==='f');
      if(ev.length)await post({kind:'event',uid:uid(),ver:G.cfg.VERSION,events:ev.slice(0,20).map(x=>({ev:x.ev,sub:x.sub}))});
      for(const f of fb.slice(0,3))await post(Object.assign({kind:'feedback',uid:uid(),ver:G.cfg.VERSION},f.d));
      let nE=Math.min(ev.length,20),nF=Math.min(fb.length,3);q=G.store.get(QK,[]).filter(x=>x.k==='e'?(nE>0?(nE--,false):true):(nF>0?(nF--,false):true));
      G.store.set(QK,q)}catch(e){}busy=false;};
  const later=()=>{clearTimeout(timer);timer=setTimeout(T.flush,1500)};
  /* 이용 기록: sub 는 'GUILTY' 같은 짧은 분류값만 */
  T.log=function(ev,sub){if(!on())return;const q=G.store.get(QK,[]);q.push({k:'e',ev,sub:sub||''});G.store.set(QK,q.slice(-80));later()};
  T.feedback=function(rate,text){const q=G.store.get(QK,[]);q.push({k:'f',d:{rate,text:String(text||'').slice(0,300),trials:G.state.data.profile.trials||0}});G.store.set(QK,q.slice(-80));later()};
  /* 한 줄 의견 창: 😆/😐/😖 한 번 + 선택 입력 */
  T.ask=function(after){let rate='';
    const m=G.ui.modal('<h3>💬 한 줄 의견</h3><div class="sub">재판은 어땠나요? 솔직하게 알려 주세요. 앞으로 게임을 고치는 데 그대로 쓰여요.</div>'
      +'<div class="fbrate"><button class="btn" data-r="good">😆<small>재밌어요</small></button><button class="btn" data-r="ok">😐<small>그저 그래요</small></button><button class="btn" data-r="bad">😖<small>별로예요</small></button></div>'
      +'<textarea id="fb_t" rows="3" maxlength="300" placeholder="좋았던 점, 불편했던 점, 바라는 점 (비워도 돼요)"></textarea>'
      +'<div class="row" style="margin-top:8px;gap:8px"><button class="btn ghost" id="fb_x">나중에</button><button class="btn main" id="fb_ok" disabled>보내기</button></div>');
    const ok=m.querySelector('#fb_ok'),ta=m.querySelector('#fb_t'),upd=()=>{ok.disabled=!(rate||ta.value.trim())};
    m.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{rate=b.dataset.r;m.querySelectorAll('[data-r]').forEach(x=>x.classList.toggle('on',x===b));upd()});ta.oninput=upd;
    m.querySelector('#fb_x').onclick=()=>{G.ui.closeModal();after&&after()};
    ok.onclick=()=>{T.feedback(rate,ta.value.trim());G.ui.closeModal();G.ui.toast('💌 고마워요! 의견이 전달됐어요');after&&after()};T.log('feedback_open')};
  /* 판결 직후 로비로 갈 때: 1판째, 이후 5판마다 한 번만 묻는다 */
  T.maybeAsk=function(after){const n=G.state.data.profile.trials||0,last=G.store.get('ibk_fbask',0);
    if(n&&(n===1||n%5===0)&&last!==n){G.store.set('ibk_fbask',n);T.ask(after);return true}return false};
  addEventListener('online',()=>T.flush());document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')T.flush()});
  return T})();
