/* 운영 기반: 원격 설정(공지·점검·최소 버전) + 오류 기록. 서버 비용 0: 정적 config.json 을 GitHub Pages 에서 읽는다. */
G.ops=(function(){const O={},C=G.cfg,K='ibk_err_v1';
  const ver=v=>String(v||'0').split('.').map(n=>parseInt(n,10)||0);
  const older=(a,b)=>{const x=ver(a),y=ver(b);for(let i=0;i<3;i++){if((x[i]||0)<(y[i]||0))return true;if((x[i]||0)>(y[i]||0))return false}return false};
  /* 오류 기록(최근 20개, 문의할 때 복사 가능) */
  O.log=function(m){try{const a=JSON.parse(localStorage.getItem(K)||'[]');a.push(new Date().toISOString().slice(5,16)+' '+String(m).slice(0,200));localStorage.setItem(K,JSON.stringify(a.slice(-20)))}catch(e){}};
  O.logs=()=>{try{return JSON.parse(localStorage.getItem(K)||'[]')}catch(e){return[]}};
  window.addEventListener('error',e=>O.log('E '+e.message+' @'+(e.filename||'').split('/').pop()+':'+e.lineno));
  window.addEventListener('unhandledrejection',e=>O.log('P '+(e.reason&&e.reason.message||e.reason)));
  /* 원격 설정: {minVersion, maintenance:{on,msg}, notice:{id,title,body}} */
  O.fetchCfg=async function(){if(!/^https?:/.test(C.SHARE_URL)||location.protocol==='file:')return null;
    try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),4000);const r=await fetch(C.SHARE_URL+C.REMOTE_CFG+'?t='+Date.now(),{signal:ctl.signal,cache:'no-store'});clearTimeout(t);if(!r.ok)return null;return await r.json()}catch(e){return null}};
  O.apply=async function(){const c=await O.fetchCfg();if(!c)return;const ST=G.state,S=ST.data;
    if(c.minVersion&&older(C.VERSION,c.minVersion)){G.ui.modal('<h3>🔄 업데이트가 필요해요</h3><div class="sub">새 버전이 나왔어요. 앱을 업데이트해 주세요.</div>');return}
    if(c.maintenance&&c.maintenance.on){G.ui.modal('<h3>🛠️ 점검 중이에요</h3><div class="sub">'+G.esc(c.maintenance.msg||'잠시 후 다시 만나요!')+'</div><div class="acts"><button class="btn" id="mt_ok">닫기</button></div>').querySelector('#mt_ok').onclick=()=>G.ui.closeModal();return}
    const n=c.notice;if(n&&n.id&&S.notice_seen!==n.id){const m=G.ui.modal('<h3>📢 '+G.esc(n.title||'공지')+'</h3><div class="sub" style="white-space:pre-line">'+G.esc(n.body||'')+'</div><div class="acts"><button class="btn main" id="nt_ok">확인</button></div>');m.querySelector('#nt_ok').onclick=()=>{S.notice_seen=n.id;ST.save();G.ui.closeModal()}}};
  return O})();
