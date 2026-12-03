/* 재판 대본: AI 응답(raw JSON)을 연출용 대사 목록(steps)으로 바꾸고, 유죄 게이지·반응·판결 규칙을 계산한다.
   AI 연결(2단계)이 없어도 '예비 대본'(fallbackRaw)이 같은 모양의 raw 를 만들어 주므로 끝까지 플레이된다. (Streamlit 판 fallback.py / llm_handler.py / utils.py 이식) */
G.script=(function(){
  const C=G.cfg,X={};
  const SPEAKERS=['JUDGE','PROSECUTOR','LAWYER'],ALIAS={'서판결':'JUDGE','판사':'JUDGE','재판장':'JUDGE','차냉정':'PROSECUTOR','검사':'PROSECUTOR','한유리':'LAWYER','변호사':'LAWYER'};
  const SHOUT_MAP={ORDER:['O','JUDGE'],FACT:['F','PROSECUTOR'],SHIELD:['S','LAWYER']};
  const toSpeaker=raw=>{const sp=String(raw||'').toUpperCase().trim();if(SPEAKERS.includes(sp))return sp;for(const k in ALIAS)if(String(raw||'').includes(k))return ALIAS[k];return 'JUDGE'};
  const num=v=>{const m=String(v==null?'':v).match(/-?\d+/);return m?parseInt(m[0],10):null};
  const score0=v=>{const m=String(v==null?'':v).match(/\d+/);return m?G.clamp(parseInt(m[0],10),0,100):null};

  X.parseScript=function(data){const steps=[];const items=data&&Array.isArray(data.script)?data.script:[];
    for(const it of items){if(!it||typeof it!=='object')continue;const text=String(it.dialogue||it.text||'').trim();if(!text)continue;
      const sp=toSpeaker(it.speaker),k=SHOUT_MAP[String(it.shout||'').toUpperCase().trim()];
      const st={s:sp,t:text,c:k&&k[1]===sp?k[0]:''};
      if(/^(true|1|yes)$/i.test(String(it.rival))&&(sp==='PROSECUTOR'||sp==='LAWYER')){st.rv=1;st.e=sp==='LAWYER'?'wistful':'soft'}
      const g=num(it.gauge);if(g!=null)st.g=G.clamp(g,-9,9);steps.push(st)}
    return steps};
  X.autoShouts=function(steps){if(steps.some(s=>s.c))return steps;const cnt={PROSECUTOR:0,LAWYER:0};
    for(let k=1;k<steps.length;k++){const cur=steps[k],prev=steps[k-1];if(cur.s in cnt&&prev.s in cnt&&prev.s!==cur.s){cnt[cur.s]++;if(cnt[cur.s]%2===1)cur.c=cur.s==='PROSECUTOR'?'F':'S'}}return steps};
  const normText=t=>String(t||'').replace(/\s+/g,'');
  X.normalizePhase1=function(data,history){const steps=X.autoShouts(X.parseScript(data));if(!steps.length)throw new Error('대사가 비어 있습니다');
    const src=normText(history);let facts=(data.facts||[]).map(f=>String(f).trim()).filter(f=>f&&src.includes(normText(f)));if(!facts.length)facts=[String(history).trim().slice(0,120)];
    const q=String(data.question||'').trim()||'피고인! 지금 적으신 그 행동, 당시에 말려 준 사람은 정말 단 한 명도 없었습니까?';
    steps.push({s:'PROSECUTOR',t:q,c:'',g:0});const T3=['사실','감정','드립'];let cards=(Array.isArray(data.cards)?data.cards:[]).map(c=>c&&typeof c==='object'?{type:T3.includes(c.type)?c.type:'사실',title:String(c.title||'').trim().slice(0,16),line:String(c.line||'').trim().slice(0,70)}:null).filter(c=>c&&c.title&&c.line).slice(0,3);
    return {steps,question:q,facts,cards:cards.length>=2?cards:null}};
  X.normalizePhase2=function(data){const steps=X.autoShouts(X.parseScript(data));if(!steps.length)throw new Error('대사가 비어 있습니다');
    const fq=data.final_question||{},text=String(fq.text||'').trim()||'마지막으로 묻겠습니다. 지금 돌아보면 그 선택을 어떻게 평가하십니까?';
    steps.push({s:'PROSECUTOR',t:text,c:'',g:0});return {steps,question:text,quality:score0(data.defense_quality)}};

  /* ---- 유죄 게이지 ---- */
  X.gaugeWalk=function(steps,start,lo,hi){let cur=start;for(const st of steps){let g=st.g;
    if(g==null){g=st.s==='PROSECUTOR'?4+(st.c==='F'?2:0):st.s==='LAWYER'?-4-(st.c==='S'?2:0):0}
    cur=G.clamp(cur+Math.trunc(g),lo,hi);st.gv=cur}return cur};
  X.fallbackQuality=text=>{const n=String(text).trim().length;return n<10?15:Math.min(70,40+Math.floor(n/5))};
  X.gaugeDelta=function(q,stance,timeout){if(timeout)return 12;q=q==null?40:q;
    if(stance==='bold')return q>=60?-Math.round(10+(q-60)*.4):Math.round(1.4*Math.max(6,(60-q)*.45));
    if(stance==='tears')return G.clamp(Math.round((50-q)*.22-3),-10,6);
    if(stance==='logic')return G.clamp(Math.round((50-q)*.35),-15,15);return 0};
  X.reactionSteps=function(stance,q,timeout){const L='LAWYER',P='PROSECUTOR',J='JUDGE';
    const stp=(s,t,pose,e,c)=>{const d={s,t,c:c||''};if(pose)d.pose=pose;if(e)d.e=e;return d};
    if(timeout)return [stp(L,'피, 피고인?! 지금 뭐라도 말씀하셔야죠…! 이러면 제가 변호를 못 해요…','l_panic','panic'),stp(P,'시간 초과입니다. 말을 더듬으셨다는 건, 인정한 것으로 보겠습니다!!','','smirk','F')];
    const ok=stance==='bold'?q>=60:q>=45;
    if(stance==='bold')return ok?[stp(L,'후훗, 이 정도로 당당하면 오히려 설득력이 생기는 법이죠. 검사님, 반박해 보시겠어요?','l_cross','smug','S'),stp(P,'…당당함만으로 넘어갈 사안이 아닙니다만… 크윽…','p_panic','panic')]:
      [stp(P,'뻔뻔함도 정도가 있습니다!! 방금 그 주장은 사실과 전혀 맞지 않아요!','','angry','F'),stp(L,'아, 아니 그건… 좀 무리수였네요… 식은땀이 나는데요…','l_panic','panic')];
    if(stance==='tears')return ok?[stp(L,'…피고인의 눈물에 진심이 느껴지네요. 재판장님도 마음이 흔들리실 거예요.','l_smug','aggrieved'),stp(J,'음… 솔직하게 말씀하시니, 조금 마음이 움직이긴 하네요.','j_main')]:
      [stp(P,'눈물로 사실이 바뀌지는 않습니다. 증거를 보십시오.','p_main','angry'),stp(L,'그래도 울면 조금은 봐주는 게 인지상정인데… 아쉽네요.','l_smug','aggrieved')];
    return ok?[stp(P,'으윽… 그, 그건 사실과 맞는 말이군요…','p_panic','panic'),stp(L,'봤죠? 논리는 배신하지 않아요. 훗.','l_cross','smug')]:
      [stp(P,'논리라고 하셨습니까? 앞뒤가 전혀 맞지 않습니다!!','','angry','F'),stp(J,'…듣는 제가 다 피곤하군요. 하아.','j_sigh')]};

  /* ---- 판결 ---- */
  const fixSentence=(s,ruling)=>{const starts=s.startsWith('무죄');if(ruling==='NOT_GUILTY'&&!starts)return '무죄. 단, '+s;
    if(ruling!=='NOT_GUILTY'&&starts){const rest=s.slice(2).replace(/^[ .,:·\-—]+/,'');return rest?(ruling==='MITIGATED'?'감형: ':'유죄: ')+rest:'유죄. 반성문 제출형'}return s};
  X.normalizeVerdict=function(data,ex1,ex2,ctx){ctx=ctx||{};const card=data.summary_card||{};const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
    let steps=(data.script||[]).filter(i=>i&&i.dialogue).map(i=>({s:'JUDGE',t:String(i.dialogue),c:''}));
    if(!steps.length)steps=[{s:'JUDGE',t:G.pick(['이 사건은 기록으로 남았습니다. 다만 피고인이 사실을 숨기지 않고 밝힌 점은 참작하겠습니다.','지나간 일이라도 말과 행동에는 책임이 따르는 법입니다. 이제 판결을 선고하겠습니다.']),c:''}];
    let score=score0(data.defense_score);if(score==null)score=({NOT_GUILTY:80,MITIGATED:60,GUILTY:30})[toRuling(data.ruling)]||ri(30,70);
    const n1=String(ex1||'').trim().length,n2=String(ex2||'').trim().length;
    if(n1<10&&n2<10)score=Math.min(score,40);else if(n1<10||n2<10)score=Math.min(score,70);
    const extra=[];const contr=String(data.contradiction).toLowerCase()==='true'||data.contradiction===true;
    const guilt0=parseInt(ctx.guilt!=null?ctx.guilt:50,10);let shift=Math.round((50-score)*.45);
    if(ctx.timeout2)shift+=12;
    if(contr){shift+=10;extra.push(['JUDGE','잠깐… 1차 변명과 지금 하신 말씀이 서로 맞지 않는군요. 듣다 보니 머리가 아파서 이마를 좀 박겠습니다…','j_sleep','asleep',''])}
    let lsOk=null;
    if(ctx.last_stand){let lss=score0(data.last_stand_score);lss=lss==null?50:lss;if(n2<15)lss=Math.min(lss,30);lsOk=lss>=60;
      if(lsOk){shift-=30+Math.floor((lss-60)*.3);extra.push(['LAWYER','이게 바로 최후의 한 방이죠! 판을 뒤집었어요, 피고인!','l_cross','smug','S'])}
      else{shift+=6;extra.push(['PROSECUTOR','최후의 변론이라기엔 너무 가볍습니다. 달라지는 건 없어요!','p_slam','angry','F'])}}
    const finalGuilt=ctx.cut?100:G.clamp(guilt0+shift,0,100);score=100-finalGuilt;
    const ruling=finalGuilt>=100?'GUILTY':(finalGuilt<=30?'NOT_GUILTY':'MITIGATED');
    extra.forEach(([sp,t,ps,ex,c])=>steps.unshift({s:sp,t,c,pose:ps,e:ex}));
    if(Math.random()<.6){const rv={NOT_GUILTY:[['LAWYER','…이겼네요. 그날 못 이긴 한 판, 조금은 갚은 기분이에요.','wistful'],['PROSECUTOR','…흥. 법정에서 감상에 젖는 건 규정 위반입니다. 오늘만 눈감아 드리죠.','soft']],
      MITIGATED:[['PROSECUTOR','…완승은 아니군요. 그날처럼은 안 되던가요, 변호사님.','soft'],['LAWYER','어머, 그날 일은 그만 꺼내요. 오늘은 반쯤 이겼으니까요.','wistful']],
      GUILTY:[['PROSECUTOR','증거가 이겼습니다. …그날과 똑같이요.','soft'],['LAWYER','…알아요. 그래도 저는 포기 안 해요. 이 분 다음 판에서 또 만나요.','wistful']]}[ruling];
      rv.forEach(([sp,t,ex])=>steps.push({s:sp,t,c:'',rv:1,e:ex}))}
    steps.push({s:'JUDGE',t:{NOT_GUILTY:'주문. 피고인은 무죄입니다.',MITIGATED:'주문. 피고인은 유죄이나 형을 감경합니다.',GUILTY:'주문. 피고인은 유죄입니다.'}[ruling],c:''});
    const fbS={GUILTY:G.pick(['자필 반성문 '+ri(3,30)+'장 공개 낭독형',ri(30,500)+'일간 감성 글 작성 금지형']),MITIGATED:G.pick(['가벼운 반성문 '+ri(1,5)+'장 제출형',ri(3,20)+'일간 새벽 감성 글 임시저장형']),NOT_GUILTY:'무죄. 단, 앞으로 새벽에는 감성 글을 임시저장만 할 것'}[ruling];
    const fbB={GUILTY:['🥀 새벽 감성 장인','🥇 알림음 파괴자','🎖️ 이불킥 생존자'],MITIGATED:['🩹 아슬아슬 감형러','🍀 운 좋은 피고인'],NOT_GUILTY:['🏅 변명의 달인','🌟 평판 방어왕']}[ruling];
    return {steps,title:data.verdict_title||G.pick(['서판결 법정 판결','이불킥 사건 판결']),crime:card.crime_summary||G.pick(['새벽 감성 급발진 및 알림 테러죄','공개 낭만 과다 분출 방조죄','과거 자아 과몰입죄']),
      sentence:fixSentence(String(card.final_sentence||'').trim()||fbS,ruling),badge:card.badge||G.pick(fbB),score,final_guilt:finalGuilt,ruling,contradiction:contr,last_stand_ok:lsOk,gauge:[guilt0,finalGuilt]}};
  function toRuling(raw){const r=String(raw||'').toUpperCase().replace(/[ \-]/g,'_');if(r.includes('NOT')||r.includes('무죄'))return 'NOT_GUILTY';if(r.includes('MITIG')||r.includes('감형'))return 'MITIGATED';if(r.includes('GUILTY')||r.includes('유죄'))return 'GUILTY';return null}

  /* ---- 예비 대본 (fallback.py 이식) ---- */
  const snip=(h,n)=>{h=String(h||'').split(/\s+/).join(' ');n=n||16;return h.length>n?h.slice(0,n)+'…':(h||'그 사건')};
  const P1=[['JUDGE','개정하겠습니다. 오늘의 피고인은 {name} 씨, 사건명은 “{h}”입니다. …방금 사건 개요를 읽다가 졸음이 싹 달아났습니다. 오늘은 눈이 번쩍 뜨이겠군요.',0],
   ['PROSECUTOR','피고인은 “{h}”라는 행동을 했다고 스스로 진술했습니다. 이건 단순 흑역사가 아닙니다. 사회적 사망 사건입니다. 본 검사는 이 한 줄에서 이미 사형… 아니, 이불킥형을 구형할 준비가 됐습니다.',6],
   ['LAWYER','이의 있어요! 흥분하지 마세요, 차 검사님~ 침 튀어요. 인간은 누구나 가끔 인생을 터뜨리는 법이라고요.',-5],
   ['PROSECUTOR','새벽이라는 시간대는 변명이 될 수 없습니다. 그 시간에 깨어 있던 책임은 피고인 본인에게 있습니다.',7],
   ['LAWYER','깨어 있던 것도 죄라면 야식집 사장님부터 구속하셔야죠. 제 의뢰인은 그저 감정이 앞섰을 뿐입니다.',-6],
   ['JUDGE','…잠깐, 방금 뭐라고 하셨습니까? 아닙니다, 못 들은 걸로 하겠습니다. 계속하세요.',0],
   ['PROSECUTOR','정리하겠습니다! 피고인은 “{h}” 이후에도 수습은커녕 불난 집에 부채질을 했습니다. 이건 역대급 참사입니다!',8],
   ['LAWYER','수습을 안 한 게 아니라 충전 중이었던 겁니다! 아직 배터리 3%인 사람한테 너무 가혹하시네요. 검사님은 일단 심호흡부터 하세요~',-5]];
  const P1Q=['피고인! “{h}” 그 행동을 하기 전에, 단 한 번이라도 ‘이거 올리면 이불킥이다’ 하고 멈칫한 순간이 있었습니까?','피고인! 그 일을 저지르던 순간, 말려 준 사람이 정말 단 한 명도 없었습니까? 아니면 말려도 안 들었던 겁니까?','피고인! 지금 이 법정에서 솔직하게 말해 보세요. 그 행동의 진짜 이유는 무엇이었습니까?'];
  const P2=[['PROSECUTOR','방금 변명, 너무 어이없어서 오히려 감동받을 뻔했습니다. 하지만 속지 않습니다. 빈틈이 있습니다. 바로 “왜 하필 그때”라는 부분이죠.',6],
   ['LAWYER','빈틈이 아니라 여백의 미입니다! 인간의 변명에는 약간의 여백이 필요해요. 꽉 찬 변명은 오히려 거짓말 같잖아요.',-6],
   ['JUDGE','여백의 미라… 재판부는 방금 그 말이 꽤 마음에 들었습니다. 하지만 마음에 든다고 무죄는 아닙니다.',0],
   ['PROSECUTOR','증거 제2호를 제출합니다. 피고인의 평소 행실입니다. 이번이 처음이 아니라는 합리적 의심이 듭니다.',8],
   ['LAWYER','이의 있습니다! 합리적 의심은 피고인이 아니라 검사님 쪽에서 하셔야죠. 과거는 과거고, 오늘의 피고인은 이미 충분히 이불을 걷어찼어요!',-7],
   ['PROSECUTOR','이불을 걷어찬다고 사실이 사라집니까? 사라지지 않습니다. 오히려 이불만 불쌍해질 뿐입니다.',7],
   ['JUDGE','정숙하세요. 이불 이야기는 기록에서 빼겠습니다. 다만 서판결은 지금 매우 졸립니다. 서둘러 마무리해 주세요.',0],
   ['LAWYER','마지막으로 말씀드리겠습니다. 부끄러워할 줄 안다는 것, 그것 자체가 이미 반성의 증거 아닙니까?',-6]];
  const P2Q=['마지막으로 묻겠습니다, 피고인. 시간을 되돌릴 수 있다면 “{h}” 그 순간으로 돌아가 무엇을 하시겠습니까?','마지막 질문입니다. 이 일로 가장 크게 깨달은 점이 있다면 한 문장으로 말씀해 보십시오.'];
  const VJ={good:['이 사건은 기록으로 남았습니다. 다만 피고인이 사실을 숨기지 않고 밝힌 점은 크게 참작하겠습니다.','변명이 앞뒤가 맞았고, 무엇보다 웃겼습니다. 재판부는 오랜만에 졸지 않았습니다.'],
   mid:['지나간 일이라도 말과 행동에는 책임이 따르는 법입니다. 다만 반성의 기미는 보였습니다.','완전히 면죄하기엔 아쉽고 중형을 내리기엔 안쓰럽군요. 적당히 선고하겠습니다.'],
   bad:['피고인의 변명은 성의가 부족했습니다. 재판부는 단호하게 판단합니다.','솔직히 말씀드리면 이번 변명은 제 졸음을 깨우지 못했습니다. 엄중히 선고합니다.']};
  const CRIMES=['새벽 감성 급발진 및 알림 테러죄','공개 낭만 과다 분출 방조죄','과거 자아 과몰입죄','무심코 손가락 선행(先行)죄'];
  const SENT={good:['무죄. 단, 앞으로 새벽에는 감성 글을 임시저장만 할 것','가벼운 반성문 {n}장 제출형'],mid:['가벼운 반성문 {n}장 제출형','{n}일간 새벽 감성 글 임시저장형'],bad:['자필 반성문 {n}장 공개 낭독형','{n}일간 감성 글 작성 금지형']};
  const BADGES={good:['🏅 변명의 달인','🌟 평판 방어왕'],mid:['🩹 아슬아슬 감형러','🍀 운 좋은 피고인'],bad:['🥀 새벽 감성 장인','🎖️ 이불킥 생존자']};
  const script=(rows,name,h)=>rows.map(([sp,t,g])=>({speaker:sp,dialogue:G.fmt(t,{name,h}),gauge:g}));
  X.fallbackRaw=function(kind,ctx){ctx=ctx||{};const name=(ctx.name||'피고인').trim(),h=snip(ctx.history);
    if(kind==='p1')return {script:script([P1[0]].concat(G.sample(P1.slice(1),5)),name,h),facts:[],question:G.fmt(G.pick(P1Q),{h})};
    if(kind==='p2')return {script:script(G.sample(P2,6),name,h),final_question:{text:G.fmt(G.pick(P2Q),{h})},defense_quality:null};
    const n=String(ctx.ex1||'').trim().length+String(ctx.ex2||'').trim().length,score=n<20?30:(n<70?55:70),tier=score<45?'bad':(score<65?'mid':'good');
    return {script:[{speaker:'JUDGE',dialogue:G.pick(VJ[tier])}],summary_card:{crime_summary:G.pick(CRIMES),final_sentence:G.fmt(G.pick(SENT[tier]),{n:2+Math.floor(Math.random()*19)}),badge:G.pick(BADGES[tier])},defense_score:score,verdict_title:'서판결 법정 판결',contradiction:false}};
  /* ---- 증거 카드: 확정 사실(facts)을 카드로. 종류는 사실/감정/드립 ---- */
  X.makeCards=function(facts,ai){
    if(ai&&ai.length)return ai.map((c,i)=>({id:i+1,fact:c.line,title:c.title,text:c.title,type:c.type,used:false}));
    /* AI 카드가 없으면 원문 조각으로 만든다: 첫 장은 사실, 감정 단어가 있으면 감정, 나머지는 드립 */
    const EM=/미안|부끄|눈물|울었|사랑|좋아|보고\s?싶|외로|후회|서운|그립|떨리|설레|창피|민망/;
    const cut=(f,n)=>{f=String(f).replace(/^["“”'\s]+|["“”'\s]+$/g,'');return f.length>n?f.slice(0,n-1)+'…':f};
    const l=(facts||[]).slice(0,3).map((f,i)=>({id:i+1,fact:String(f),title:'증거 제'+(i+1)+'호',text:cut(f,18),type:i===0?'사실':EM.test(f)?'감정':'드립',used:false}));
    return l};
  /* 판사 읽기: 이번 변명 때 판사의 기분(= 약한 태도)을 뽑는다 */
  X.rollMood=function(judge,wo){const w=wo||(C.JUDGE_PROFILE[judge||'JUDGE']||{}).weights||{bold:.34,tears:.33,logic:.33};let r=Math.random(),acc=0;for(const k in w){acc+=w[k];if(r<=acc)return k}return 'bold'};
  X.CARD_ICON={'사실':'📜','감정':'💗','드립':'🤡'};
  /* 카드를 내밀었을 때 이어지는 세 줄(변호사 제시 → 판사 반응 → 검사 반응). 판사 줄의 g 가 게이지를 움직인다 */
  X.cardSteps=function(card,judge){const eff=C.CARD_EFFECT[judge||'JUDGE']||{},d=eff[card.type]!=null?eff[card.type]:-5,grade=d<=-10?'great':(d<=-6?'ok':'weak'),q=card.fact.length>34?card.fact.slice(0,33)+'…':card.fact;
    const J={great:'푸흡… 실례했습니다. 졸음이 확 깼네요. 이건 참작하겠습니다.',ok:'음… 일리는 있군요. 기록에 남기겠습니다.',weak:'그건 이미 아는 얘기라서요. 크게 도움은 안 되겠네요. 하…'};
    const P={great:'크윽… 증거가 오히려 저쪽 편이라니…!',ok:'…그 정도로 뒤집히진 않습니다.',weak:'그 증거는 오히려 제 주장을 뒷받침하는군요.'};
    return [{s:'LAWYER',t:(card.title&&!/^증거 제/.test(card.title)?'(카드를 내밀며) 재판장님, 증거 제출합니다! 「'+card.title+'」입니다. '+q:'(카드를 내밀며) 재판장님, 증거 제출합니다! “'+q+'” — 이게 우리 의뢰인의 진짜 모습이에요.'),c:'S',pose:'l_flip',e:'smirk',g:0},
      {s:'JUDGE',t:J[grade],c:'',e:grade==='great'?'soft':'neutral',g:d},
      {s:'PROSECUTOR',t:P[grade],c:'',pose:grade==='great'?'p_panic':'p_main',e:grade==='great'?'panic':(grade==='weak'?'smirk':'angry'),g:0}]};
  /* 빠른 변명 예비 후보(AI 실패 시): 원문 사실 한 구절을 끼워 세 가지 태도로 만든다 */
  X.fallbackSuggest=function(ctx){ctx=ctx||{};let f=String((ctx.facts&&ctx.facts[0])||ctx.history||'그 일').replace(/\s+/g,' ').trim();if(f.length>24){f=f.slice(0,24);const k=f.lastIndexOf(' ');if(k>10)f=f.slice(0,k);f+='…'}
    return [{stance:'bold',text:'네, “'+f+'” 맞습니다. 그런데 그게 왜 죄죠? 그 순간만큼은 누구보다 진심이었습니다.'},
      {stance:'tears',text:'…솔직히 “'+f+'” 이후로 매일 이불을 걷어찼습니다. 정말 부끄럽고, 다시는 안 그러겠습니다.'},
      {stance:'logic',text:'“'+f+'”는 사실입니다. 하지만 고의는 아니었고 바로 후회했다는 점을 먼저 봐 주세요.'}]};
  return X})();

/* AI 호출 어댑터: AI_URL 이 있으면 중계 서버(2단계)로 요청하고, 없거나 실패하면 예비 대본을 돌려준다. 호출 쪽은 어느 쪽인지 신경 쓰지 않는다. */
G.ai={
  async call(kind,ctx){
    if(G.cfg.AI_URL){try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),G.cfg.AI_TIMEOUT||60000);
      const r=await fetch(G.cfg.AI_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,ctx}),signal:ctl.signal});clearTimeout(to);
      if(!r.ok)throw new Error('HTTP '+r.status);return {raw:await r.json(),fallback:false}}catch(e){}}
    return {raw:G.script.fallbackRaw(kind,ctx),fallback:true}},
  /* 빠른 변명 후보 3개: 실패하면 예비 후보. 절대 던지지 않는다 */
  async suggest(ctx){const fb=()=>G.script.fallbackSuggest(ctx);if(!G.cfg.AI_URL)return fb();
    try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),30000);
      const r=await fetch(G.cfg.AI_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'suggest',ctx}),signal:ctl.signal});clearTimeout(to);
      if(!r.ok)return fb();const j=await r.json(),ST=['bold','tears','logic'];
      const o=(j.options||[]).filter(x=>x&&String(x.text||'').trim().length>=12).map(x=>({stance:ST.includes(x.stance)?x.stance:null,text:String(x.text).trim().slice(0,200)}));
      if(o.length<3)return fb();ST.forEach((k,i)=>{if(!o[i].stance)o[i].stance=k});return o.slice(0,3)}catch(e){return fb()}},
  /* 연결 확인(설정 화면용): 'off'=주소 없음 · 'ok'=연결됨 · 'fail'=주소는 있는데 응답 없음 */
  async ping(){if(!G.cfg.AI_URL)return 'off';try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),8000);const r=await fetch(G.cfg.AI_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'ping',ctx:{}}),signal:ctl.signal});clearTimeout(to);const j=await r.json();return r.ok&&j.ok?'ok':'fail'}catch(e){return 'fail'}}};
