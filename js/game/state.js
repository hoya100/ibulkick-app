/* 게임 상태와 저장: 선임비(시간 충전)·평판·랭크·연승·칭호·기록·설정. 폰 안에 저장(G.store)되며 새로고침해도 남는다. (utils.py 이식) */
G.state=(function(){
  const C=G.cfg,KEY='ibk_save_v1',X={};
  const fresh=()=>({v:1,user_name:'익명의 피고인',fee:C.FEE_MAX,fee_ts:null,daily:'',story_seen:false,story_asked:false,
    profile:{rep:C.REP_START,trials:0,wins:0,streak:0,records:[],badges:[]},
    settings:{sound:true,speed:'보통',shake:true}});
  let S=Object.assign(fresh(),G.store.get(KEY,{}));S.profile=Object.assign(fresh().profile,S.profile||{});S.settings=Object.assign(fresh().settings,S.settings||{});
  X.data=S;X.run={};            /* run: 한 판 동안만 쓰는 값(변명·대본·게이지…) */
  X.save=()=>G.store.set(KEY,S);
  X.resetRun=()=>{X.run={}};
  X.resetAll=()=>{const keep=S.story_seen;S=Object.assign(fresh(),{story_seen:keep});X.data=S;X.save()};

  /* ---- 선임비: 10분마다 +1 (앱을 꺼 둔 시간도 계산) ---- */
  X.regen=function(){if(S.fee>=C.FEE_MAX){S.fee=C.FEE_MAX;S.fee_ts=null;return}
    if(S.fee_ts==null){S.fee_ts=Date.now();X.save();return}
    const gained=Math.floor((Date.now()-S.fee_ts)/1000/C.REGEN_SEC);
    if(gained>0){S.fee=Math.min(C.FEE_MAX,S.fee+gained);S.fee_ts=S.fee>=C.FEE_MAX?null:S.fee_ts+gained*C.REGEN_SEC*1000;X.save()}};
  X.feeEta=()=>{if(S.fee>=C.FEE_MAX||S.fee_ts==null)return null;return Math.max(0,Math.round(C.REGEN_SEC-(Date.now()-S.fee_ts)/1000))};
  X.spendFee=()=>{S.fee=Math.max(0,S.fee-1);if(S.fee_ts==null)S.fee_ts=Date.now();X.save()};
  X.addFee=(n)=>{S.fee=Math.min(C.FEE_MAX,S.fee+(n||1));if(S.fee>=C.FEE_MAX)S.fee_ts=null;X.save()};
  const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
  X.dailyClaimed=()=>S.daily===today();
  X.claimDaily=()=>{if(X.dailyClaimed()||S.fee>=C.FEE_MAX)return false;S.daily=today();X.addFee(1);X.save();return true};

  /* ---- 판결 확정 → 평판·연승·랭크·칭호·기록 ---- */
  X.finishTrial=function(){const p=S.profile,R=X.run,v=R.verdict,repB=p.rep,rb=C.rankInfo(repB).idx;let bonus=0;
    if(v.ruling==='NOT_GUILTY'){p.streak=(p.streak||0)+1;p.wins++;bonus=Math.min(Math.max(p.streak-1,0)*C.STREAK_BONUS,30)}else p.streak=0;
    p.rep=Math.max(0,repB+C.RULING_DELTA[v.ruling]+Math.floor(v.score/20)+bonus);p.trials++;
    if(!p.badges.includes(v.badge))p.badges.push(v.badge);
    const ra=C.rankInfo(p.rep).idx;
    const res={delta:p.rep-repB,rep_before:repB,rep_after:p.rep,rank_before:C.rankLabel(repB),rank_after:C.rankLabel(p.rep),dir:(ra>rb)-(ra<rb),streak:p.streak,score:v.score,ruling:C.RULING_LABEL[v.ruling]};
    const d=new Date(),pad=n=>String(n).padStart(2,'0');
    p.records.push({ts:pad(d.getMonth()+1)+'/'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes()),name:R.case_name,history:R.history,ex1:R.ex1||'',ex2:R.ex2||'',verdict:v,res});
    p.records=p.records.slice(-20);R.result=res;X.save();return res};
  return X})();
