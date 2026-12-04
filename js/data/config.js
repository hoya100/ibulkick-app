/* 게임 규칙·문구 데이터 (Streamlit 판 config.py 이식). 숫자를 바꾸려면 여기만 고친다. */
G.cfg={
  FEE_MAX:3, REGEN_SEC:600, REP_START:100, STREAK_BONUS:10,
  RANKS:[[0,'🔴','인간 흑역사 박물관'],[20,'🟠','이불킥 장인'],[60,'🟡','새벽 감성러'],[120,'🟢','정상인'],[200,'👑','이불킥 청정수']],
  RULING_DELTA:{NOT_GUILTY:30,MITIGATED:10,GUILTY:-20},
  RULING_LABEL:{NOT_GUILTY:'무죄',MITIGATED:'감형',GUILTY:'유죄'},
  VERSION:'0.7.0', CONTACT_URL:'https://github.com/hoya100/ibulkick-app/issues', REMOTE_CFG:'config.json',
  SHARE_URL:'https://hoya100.github.io/ibulkick-app/', CASE_COIN:80,
  SPECIAL:{night:{icon:'🌙',name:'야간 법정',desc:'밤 10시~새벽 5시에만 열려요. 어두운 법정, 졸린 판사는 더 대담한 변명에 약해요. 합의금 🪙 60',coin:60,from:22,to:5,weights:{bold:.8,tears:.1,logic:.1}},
          chat:{icon:'⚡',name:'빠른 재판',desc:'변명은 80자, 시간은 45초! 짧고 빠르게 끝내는 속전속결 재판. 합의금 🪙 40',coin:40,max:80,sec:45}},
  VERDICT_K:1.2, P1_RANGE:[20,70], GUILT_START:50, NOT_GUILTY_MAX:30, GUILTY_MIN:75, LAST_STAND_AT:70, TIMER_SEC:90,   /* 게이지 판정: ≤NOT_GUILTY_MAX 무죄 · ≥GUILTY_MIN 유죄 · 그 사이 감형 · LAST_STAND_AT 를 넘으면 최후의 변론 */
  UNLOCK:{stance:1,dex:1,evidence:1,cast:2,shop:0,office:3,chars:1,daily:3},   /* 기능이 열리는 재판 횟수. 상점·뽑기는 처음부터, 나머지도 첫 세션(선임비 3개) 안에 */
  WELCOME:{coin:300,gold:5}, TRIAL_COIN:{NOT_GUILTY:40,MITIGATED:30,GUILTY:20},   /* 가입 선물 · 재판마다 받는 합의금 */
  UNLOCK_NAME:{stance:'태도 선택',dex:'도감',evidence:'증거 카드',cast:'법정 편성·판사 읽기',shop:'상점',office:'퀘스트',chars:'캐릭터 탭',daily:'오늘의 사건'},
  CARD_EFFECT:{JUDGE:{'드립':-12,'감정':-7,'사실':-4}},   /* 판사별 증거 카드 효과(게이지 변화). 졸린 서판결은 웃기면 관대 */
  /* 판사 읽기: 판사는 그때그때 기분(mood)이 바뀌고, 기분은 표정·행동 단서로 드러난다. 기분에 맞는 태도를 고르면 게이지가 더 내려간다(5판 이후) */
  JUDGE_PROFILE:{JUDGE:{type:'졸린형',bonus:-6,weights:{bold:.5,tears:.25,logic:.25},
    hint:'지루함에 약해서, 웃기면 관대해져요. 길고 따분한 설명은 싫어해요. 진심 어린 눈물 호소에는 의외로 약해요.',
    tells:{bold:'😴 하품을 참느라 눈이 반쯤 감겼다. 뭔가 웃기는 걸 기다리는 눈치…',tears:'🥲 눈가를 슬쩍 훔치며 코를 훌쩍인다. 오늘따라 감성적인 듯하다.',logic:'🧐 서류를 뒤적이며 안경을 고쳐 쓴다. 앞뒤를 따져 보고 싶은 눈치다.'}}},
  STANCES:{bold:'😏 뻔뻔하게 우기기',tears:'😭 눈물로 호소하기',logic:'🔍 논리적 팩트체크'},
  STANCE_NAME:{bold:'뻔뻔하게 우기기',tears:'눈물로 호소하기',logic:'논리적 팩트체크'},
  STUTTER:'어... 그게... 그러니까...',
  SPEED_MS:{'느리게':45,'보통':30,'빠르게':16},
  /* AI 중계 주소(2단계에서 Cloudflare Workers 주소를 넣는다). 비어 있으면 예비 대본으로 끝까지 플레이된다. */
  AI_URL:'https://ibulkick-ai.ibulkick-court.workers.dev',
  AI_TIMEOUT:100000,
  TIPS:[
    '흑역사를 구체적으로 적을수록 공방이 정확해집니다.','입력하신 내용만 사실로 취급됩니다. 없는 얘기는 법정도 지어내지 않아요.',
    '무죄를 연달아 받으면 연승 보너스! 3연승이면 👑 이불킥 청정수도 노려볼 수 있어요.',
    '유죄 게이지가 70%를 넘으면 [최후의 변론]이 떠요. 법봉이 내려오기 전에 누르세요! 재판당 1회뿐입니다.',
    '최후의 변론을 놓치면 그 자리에서 유죄 확정! 판결 때 75% 이상이면 유죄, 30% 이하면 무죄, 그 사이는 감형이에요.',
    '태도: 😏당당함은 변명이 좋으면 크게 깎이지만 허술하면 크게 오릅니다. 승부수예요.','태도: 😭눈물은 조금씩 안정적으로 깎여요. 큰 한 방은 없어요.',
    '태도: 🔍논리는 변명의 앞뒤가 맞을수록 효과가 커요.','답변 제한시간은 1분 30초! 시간이 다 되면 유죄 게이지가 껑충 올라가요.',
    '1차 변명과 2차 변명이 어긋나면 판사가 이마를 박고 모순 페널티가 붙어요.','변명이 너무 짧으면 검사가 가차 없이 몰아붙입니다.',
    '판사님은 지루한 변명을 들으면 슬슬 졸아요. 핵심부터 말해 보세요.','연출 중 화면을 탭하면 대사가 한 번에 넘어가요.',
    '재판 1회에 선임비 1개! 10분마다 자동으로 +1 충전돼요.']
};
G.cfg.ruling=g=>g<=G.cfg.NOT_GUILTY_MAX?'NOT_GUILTY':(g>=G.cfg.GUILTY_MIN?'GUILTY':'MITIGATED');
G.cfg.rankInfo=function(rep){const R=G.cfg.RANKS;let idx=0;R.forEach((r,i)=>{if(rep>=r[0])idx=i});return {idx,icon:R[idx][1],name:R[idx][2],cur:R[idx][0],next:idx+1<R.length?R[idx+1][0]:null}};
G.cfg.rankLabel=rep=>{const r=G.cfg.rankInfo(rep);return r.icon+' '+r.name};
