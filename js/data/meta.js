/* 7단계 데이터: 흑역사 유형 · 업적 · 일일 퀘스트. 항목만 추가하면 화면에 자동으로 나타난다. */
G.data.types=[
 {k:'dawn',ic:'🌙',n:'새벽 감성',re:/새벽|심야|감성|한밤|밤에/},
 {k:'chat',ic:'💬',n:'단톡·메시지',re:/단톡|카톡|메시지|문자|DM|메일|답장|읽씹|전송|채팅/},
 {k:'love',ic:'💘',n:'연애·고백',re:/고백|연애|짝사랑|데이트|연인|썸|좋아하/},
 {k:'sns',ic:'📱',n:'SNS',re:/SNS|인스타|페북|트위터|게시|프로필|좋아요|올렸|올려/},
 {k:'work',ic:'💼',n:'직장·면접',re:/회사|팀장|사장|직장|회의|면접|발표|출근|퇴근|상사|직원/},
 {k:'school',ic:'🏫',n:'학교·수업',re:/학교|수업|교실|시험|과제|선생|학원|동아리|강의/},
 {k:'drink',ic:'🍻',n:'술·회식',re:/술|취해|취한|회식|노래방|소주|맥주|숙취/},
 {k:'public',ic:'🚇',n:'공공장소',re:/지하철|엘리베이터|버스|길에서|카페|식당|도서관|공원|거리/},
 {k:'other',ic:'🌀',n:'기타',re:null}];
G.data.classify=h=>{const out=[];G.data.types.forEach(t=>{if(t.re&&t.re.test(h))out.push(t.k)});return out.length?out:['other']};
/* 업적: cur(S,P)=현재 값, max=목표, coin=보상 */
const _cn=(S,k)=>(S.cnt||{})[k]||0;
G.data.achv=[
 {id:'t1',ic:'⚖️',n:'첫 재판',d:'재판 1판 받기',max:1,coin:30,cur:(S,P)=>P.trials},
 {id:'t5',ic:'📜',n:'단골 피고인',d:'재판 5판 받기',max:5,coin:40,cur:(S,P)=>P.trials},
 {id:'t20',ic:'🏛️',n:'법정의 터줏대감',d:'재판 20판 받기',max:20,coin:100,cur:(S,P)=>P.trials},
 {id:'w1',ic:'🕊️',n:'첫 무죄',d:'무죄 받기',max:1,coin:30,cur:(S,P)=>P.wins},
 {id:'w10',ic:'👑',n:'무죄 단골',d:'무죄 10번 받기',max:10,coin:100,cur:(S,P)=>P.wins},
 {id:'s3',ic:'🔥',n:'3연승',d:'무죄 3연속',max:3,coin:60,cur:(S,P)=>P.best||P.streak||0},
 {id:'card3',ic:'📎',n:'증거 수집가',d:'증거 카드 3번 제시',max:3,coin:40,cur:S=>_cn(S,'card')},
 {id:'item3',ic:'🎒',n:'준비성 철저',d:'법정 아이템 3번 사용',max:3,coin:40,cur:S=>_cn(S,'item')},
 {id:'read5',ic:'🔎',n:'눈치 백단',d:'판사 읽기 5번 적중',max:5,coin:50,cur:S=>_cn(S,'read')},
 {id:'ep3',ic:'🎬',n:'덕질 입문',d:'에피소드 3개 보기',max:3,coin:60,cur:S=>Object.keys(S.ep||{}).length},
 {id:'fav3',ic:'💗',n:'절친 인증',d:'호감도 Lv.3 달성',max:3,coin:50,cur:(S,P,ST)=>Math.max(ST.favLv('JUDGE'),ST.favLv('PROSECUTOR'),ST.favLv('LAWYER'))},
 {id:'pull5',ic:'🎰',n:'뽑기 입문',d:'뽑기 5번 하기',max:5,coin:50,cur:S=>_cn(S,'pull')},
 {id:'sum1',ic:'📨',n:'소환 완료',d:'소환장 링크 만들기',max:1,coin:40,cur:S=>_cn(S,'summon')},
 {id:'day3',ic:'📰',n:'신문 구독자',d:'오늘의 사건 3번 재판',max:3,coin:60,cur:S=>_cn(S,'daily')},
 {id:'fast1',ic:'⚡',n:'속전속결',d:'빠른 재판 1번',max:1,coin:30,cur:S=>_cn(S,'fast')},
 {id:'night1',ic:'🌙',n:'올빼미',d:'야간 법정 1번',max:1,coin:50,cur:S=>_cn(S,'night')},
 {id:'type5',ic:'🗂️',n:'흑역사 수집가',d:'흑역사 유형 5종 모으기',max:5,coin:80,cur:S=>Object.keys(S.typ||{}).filter(k=>k!=='other').length}];
/* 일일 퀘스트: 날짜로 3개가 골라진다 */
G.data.quests=[
 {k:'trial',ic:'⚖️',d:'재판 2판 받기',max:2,coin:40},{k:'win',ic:'🕊️',d:'무죄 받기',max:1,coin:40},{k:'card',ic:'📎',d:'증거 카드 제시하기',max:1,coin:40},
 {k:'item',ic:'🎒',d:'법정 아이템 쓰기',max:1,coin:40},{k:'read',ic:'🔎',d:'판사 읽기 적중시키기',max:1,coin:40},{k:'fast',ic:'⚡',d:'빠른 재판 받기',max:1,coin:40},{k:'daily',ic:'📰',d:'오늘의 사건 재판',max:1,coin:40}];
