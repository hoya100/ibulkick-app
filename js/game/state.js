/* 게임 상태와 저장: 선임비(시간 충전)·평판·랭크·연승·칭호·기록·설정. 폰 안에 저장(G.store)되며 새로고침해도 남는다. (utils.py 이식) */
G.state=(function(){
  const C=G.cfg,KEY='ibk_save_v1',X={};
  const fresh=()=>({v:1,user_name:'익명의 피고인',fee:C.FEE_MAX,fee_ts:null,daily:'',att:{n:0,last:''},coin:0,story_seen:false,story_asked:false,
    profile:{rep:C.REP_START,trials:0,wins:0,streak:0,records:[],badges:[]},
    settings:{sound:true,bgm:true,vib:true,speed:'보통',shake:true,telemetry:true}});
  let S=Object.assign(fresh(),G.store.get(KEY,{}));S.profile=Object.assign(fresh().profile,S.profile||{});S.att=Object.assign({n:0,last:''},S.att||{});S.coin=S.coin||0;S.settings=Object.assign(fresh().settings,S.settings||{});
  if(!S.welcome){S.welcome=1;if(!S.profile.trials&&!S.coin&&!S.gold){S.coin=C.WELCOME.coin;S.gold=C.WELCOME.gold;S.gift=1}G.store.set(KEY,S)}   /* 가입 선물(새 저장 데이터만): 상점·뽑기를 바로 써 보게 */
  X.data=S;X.run={};            /* run: 한 판 동안만 쓰는 값(변명·대본·게이지…) */
  X.save=()=>G.store.set(KEY,S);
  /* ---- 점진 해금: 재판 횟수(trials)로 기능이 열린다 ---- */
  X.unlocked=k=>!!S.dev||S.profile.trials>=(C.UNLOCK[k]||0);
  X.unlockNeed=k=>S.dev?0:Math.max(0,(C.UNLOCK[k]||0)-S.profile.trials);
  X.lockMsg=k=>{const n=C.UNLOCK_NAME[k],c=n.charCodeAt(n.length-1)-0xAC00;return '🔒 '+n+((c>=0&&c<11172&&c%28===0)?'는':'은')+' 재판을 '+X.unlockNeed(k)+'판 더 받으면 열려요!'};
  X.readHit=function(st){S.jr=S.jr||{};S.jr[st]=(S.jr[st]||0)+1;X.bump('read')};X.readHits=()=>S.jr||{};
  X.newUnlocks=function(){S.ul=S.ul||{};const keys=Object.keys(C.UNLOCK);
    if(!S.ul_init){keys.forEach(k=>{if(X.unlocked(k))S.ul[k]=1});S.ul_init=1;X.save();return []}
    const out=keys.filter(k=>X.unlocked(k)&&!S.ul[k]);out.forEach(k=>S.ul[k]=1);if(out.length)X.save();return out};
  let tipAt=0;X.tip=function(key,msg){S.tips=S.tips||{};if(S.tips[key])return;S.tips[key]=1;X.save();const now=Date.now(),at=Math.max(now,tipAt);tipAt=at+2800;setTimeout(()=>{try{G.ui.toast(msg,true)}catch(e){}},at-now+400)};
  X.resetRun=()=>{X.run={}};
  X.resetAll=()=>{const keep=S.story_seen;S=Object.assign(fresh(),{story_seen:keep,welcome:1});X.data=S;X.save()};

  /* ---- 선임비: 10분마다 +1 (앱을 꺼 둔 시간도 계산) ---- */
  X.regen=function(){if(S.fee>=C.FEE_MAX){S.fee_ts=null;return}
    if(S.fee_ts==null){S.fee_ts=Date.now();X.save();return}
    const gained=Math.floor((Date.now()-S.fee_ts)/1000/C.REGEN_SEC);
    if(gained>0){S.fee=Math.min(C.FEE_MAX,S.fee+gained);S.fee_ts=S.fee>=C.FEE_MAX?null:S.fee_ts+gained*C.REGEN_SEC*1000;X.save()}};
  X.feeEta=()=>{if(S.fee>=C.FEE_MAX||S.fee_ts==null)return null;return Math.max(0,Math.round(C.REGEN_SEC-(Date.now()-S.fee_ts)/1000))};
  X.spendFee=()=>{S.fee=Math.max(0,S.fee-1);if(S.fee_ts==null)S.fee_ts=Date.now();X.save()};
  X.addFee=(n)=>{S.fee=Math.min(C.FEE_MAX,S.fee+(n||1));if(S.fee>=C.FEE_MAX)S.fee_ts=null;X.save()};
  const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
  X.dailyClaimed=()=>S.daily===today();
  X.claimDaily=()=>{if(X.dailyClaimed()||S.fee>=C.FEE_MAX)return false;S.daily=today();X.addFee(1);X.save();return true};

  /* ---- 출석(7일 주기): 하루에 한 번 받을 수 있고, 건너뛴 날이 있어도 이어서 받는다. 7일째까지 받으면 다음 날부터 새 주기 ---- */
  C.ATT_REWARDS=[{fee:1},{coin:50},{fee:1},{coin:100},{fee:2},{coin:150},{fee:2,coin:300}];
  X.attDone=()=>S.att.n>=7?7:S.att.n;                        /* 이번 주기에 받은 날 수 */
  X.attToday=()=>S.att.last===today();                       /* 오늘 이미 받았나 */
  X.attCanClaim=()=>!X.attToday();
  X.claimAtt=function(){if(!X.attCanClaim())return null;if(S.att.n>=7)S.att.n=0;const r=C.ATT_REWARDS[S.att.n];
    if(r.fee){S.fee+=r.fee}if(r.coin){S.coin=(S.coin||0)+r.coin}S.att.n++;S.att.last=today();X.save();return r};
  /* ---- 판결 확정 → 평판·연승·랭크·칭호·기록 ---- */
  X.fav=k=>((S.fav||{})[k]||0);
  X.favLv=k=>{const p=X.fav(k),L=G.data.favLv;let n=1;L.forEach((v,i)=>{if(p>=v)n=i+1});return n};
  X.favNext=k=>{const p=X.fav(k),L=G.data.favLv,i=L.findIndex(v=>p<v);return i<0?null:L[i]};
  X.addFav=(k,n)=>{S.fav=S.fav||{};const b=X.favLv(k);S.fav[k]=(S.fav[k]||0)+n;return X.favLv(k)>b};
  X.epSeen=id=>!!(S.ep||{})[id];
  X.epDone=id=>{S.ep=S.ep||{};if(S.ep[id])return false;S.ep[id]=1;X.bump('ep');X.addFav(id.split(':')[0],3);X.save();return true};
  /* 재화·가방·조수·테마 */
  const SH=()=>G.data.shop;
  X.coin=()=>S.coin||0;X.gold=()=>S.gold||0;
  X.addCoin=n=>{S.coin=(S.coin||0)+n;X.save()};
  X.pay=cost=>{if(cost.coin){if(X.coin()<cost.coin)return false;S.coin-=cost.coin}if(cost.gold){if(X.gold()<cost.gold)return false;S.gold-=cost.gold}X.save();return true};
  X.canPay=cost=>(!cost.coin||X.coin()>=cost.coin)&&(!cost.gold||X.gold()>=cost.gold);
  X.addGold=n=>{S.gold=(S.gold||0)+n;X.save()};
  X.items=()=>{const I=S.items=S.items||{},M=SH().itemMig||{};for(const o in M)if(o in I){if(I[o]>0)I[M[o]]=(I[M[o]]||0)+I[o];delete I[o]}return I};X.itemN=k=>X.items()[k]||0;
  X.addItem=(k,n)=>{X.items()[k]=X.itemN(k)+(n||1);X.save()};X.useItem=k=>{if(X.itemN(k)<1)return false;S.items[k]--;X.save();return true};
  X.own=(kind,k)=>!!((S[kind]||{}).own||{})[k];
  X.grant=(kind,k)=>{S[kind]=S[kind]||{own:{},eq:''};S[kind].own=S[kind].own||{};const dup=!!S[kind].own[k];S[kind].own[k]=1;if(!dup&&!S[kind].eq)S[kind].eq=k;X.save();return !dup};
  X.equip=(kind,k)=>{S[kind]=S[kind]||{own:{},eq:''};S[kind].eq=(S[kind].eq===k?'':k);X.save()};
  X.eq=kind=>(S[kind]||{}).eq||'';
  /* 뽑기: 결과 {type,key,dup,coin,items} 를 돌려준다 */
  const roll=function(id){const P=SH().pulls[id];let pool=P.pool;
    X.bump('pull');try{G.tm.log('gacha',id)}catch(e){}if(P.pity){S.pity=S.pity||{};const miss=S.pity[id]||0;if(miss>=P.pity-1){const un=pool.filter(e=>(e[0]==='asst'&&!X.own('asst',e[1]))||(e[0]==='theme'&&!X.own('themes',e[1])));if(un.length)pool=un}}
    const tot=pool.reduce((a,e)=>a+e[2],0);let r=Math.random()*tot,e=pool[pool.length-1];for(const x of pool){r-=x[2];if(r<=0){e=x;break}}
    const out={type:e[0],key:e[1]};
    if(e[0]==='item'){X.addItem(e[1],1)}
    else if(e[0]==='rand3'){const ks=Object.keys(SH().items);out.type='item3';out.key=G.pick(ks);X.addItem(out.key,3)}
    else if(e[0]==='coin'){out.coin=e[1];X.addCoin(e[1])}
    else if(e[0]==='gold'){out.gold=e[1];X.addGold(e[1])}
    else{const kind=e[0]==='asst'?'asst':'themes';const nw=X.grant(kind,e[1]);out.dup=!nw;if(!nw){out.coin=SH().dupCoin;X.addCoin(SH().dupCoin)}}
    if(P.pity){const fresh=(out.type==='asst'||out.type==='theme')&&!out.dup;S.pity[id]=fresh?0:(S.pity[id]||0)+1;X.save()}
    return out};
  X.pull=function(id){const P=SH().pulls[id];if(!X.pay(P.cost))return null;return roll(id)};
  /* 10연: P.cost10 을 한 번에 내고 10번 굴린다(천장 카운트도 10번 다 반영) */
  X.pull10=function(id){const P=SH().pulls[id];if(!P.cost10||!X.pay(P.cost10))return null;const out=[];for(let i=0;i<10;i++)out.push(roll(id));return out};
  /* 카운터·퀘스트·업적 */
  const seed=()=>{const d=new Date();return d.getFullYear()*372+d.getMonth()*31+d.getDate()};
  X.quests=()=>{if(!S.q||S.q.d!==today())S.q={d:today(),prog:{},got:{}};const Q=G.data.quests,k=seed(),n=Q.length;return [0,2,4].map(i=>Q[(k+i)%n])};
  X.bump=(key,n)=>{n=n||1;S.cnt=S.cnt||{};S.cnt[key]=(S.cnt[key]||0)+n;X.quests();S.q.prog[key]=(S.q.prog[key]||0)+n;X.save()};
  X.qProg=q=>Math.min(q.max,((S.q&&S.q.d===today()?S.q.prog:{})[q.k])||0);
  X.qClaim=q=>{X.quests();if(X.qProg(q)<q.max||S.q.got[q.k])return false;S.q.got[q.k]=1;X.addCoin(q.coin);return true};
  X.qGot=q=>!!(S.q&&S.q.d===today()&&S.q.got[q.k]);
  X.achProg=a=>Math.min(a.max,a.cur(S,S.profile,X)||0);
  X.achClaim=a=>{S.ach=S.ach||{};if(S.ach[a.id]||X.achProg(a)<a.max)return false;S.ach[a.id]=1;X.addCoin(a.coin);return true};
  X.achGot=a=>!!(S.ach||{})[a.id];
  X.achReady=()=>G.data.achv.filter(a=>!X.achGot(a)&&X.achProg(a)>=a.max).length;
  X.caseDone=()=>S.case_done===today();
  X.finishTrial=function(){const p=S.profile,R=X.run,v=R.verdict,repB=p.rep,rb=C.rankInfo(repB).idx;let bonus=0;
    if(v.ruling==='NOT_GUILTY'){p.streak=(p.streak||0)+1;p.wins++;bonus=Math.min(Math.max(p.streak-1,0)*C.STREAK_BONUS,30)}else p.streak=0;
    p.rep=Math.max(0,repB+C.RULING_DELTA[v.ruling]+Math.floor(v.score/20)+bonus);p.trials++;
    if(!p.badges.includes(v.badge))p.badges.push(v.badge);
    const ra=C.rankInfo(p.rep).idx;
    const res={delta:p.rep-repB,rep_before:repB,rep_after:p.rep,rank_before:C.rankLabel(repB),rank_after:C.rankLabel(p.rep),dir:(ra>rb)-(ra<rb),streak:p.streak,score:v.score,ruling:C.RULING_LABEL[v.ruling]};
    const d=new Date(),pad=n=>String(n).padStart(2,'0');
    p.records.push({ts:pad(d.getMonth()+1)+'/'+pad(d.getDate())+' '+pad(d.getHours())+':'+pad(d.getMinutes()),name:R.case_name,history:R.history,ex1:R.ex1||'',ex2:R.ex2||'',verdict:v,res});
    p.records=p.records.slice(-20);
    p.best=Math.max(p.best||0,p.streak||0);X.bump('trial');if(v.ruling==='NOT_GUILTY')X.bump('win');
    S.typ=S.typ||{};const tys=G.data.classify(R.history||'');tys.forEach(k=>S.typ[k]=(S.typ[k]||0)+1);res.types=tys;
    if(R.opts){const kd=R.opts.kind;if(kd==='chat')X.bump('fast');else if(kd==='daily'||kd==='night')X.bump(kd)}
    res.fav={};const gv=v.ruling,ups=[];['JUDGE','PROSECUTOR','LAWYER'].forEach(k=>{let n=1;if(k==='LAWYER'&&gv==='NOT_GUILTY')n++;if(k==='PROSECUTOR'&&gv==='GUILTY')n++;if(k==='JUDGE'&&gv==='MITIGATED')n++;if(X.addFav(k,n))ups.push(G.data.names[k].name)});res.favUp=ups;
    const op=R.opts;let c=0,note='';if(op){if(op.kind==='daily'){if(!X.caseDone()){c=C.CASE_COIN;S.case_done=today()}else note='오늘의 사건 보상은 이미 받았어요'}else if(op.kind==='night'||op.kind==='chat')c=C.SPECIAL[op.kind].coin}
    c+=C.TRIAL_COIN[v.ruling]||0;   /* 일반 재판도 합의금을 준다: 상점·뽑기가 처음부터 열려 있으니 재화가 막히지 않게 */
    if(c){S.coin=(S.coin||0)+c;res.reward='🪙 합의금 +'+c}if(note)res.reward=(res.reward?res.reward+' · ':'')+note
    R.result=res;X.save();return res};
  return X})();
