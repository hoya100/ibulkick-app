/* 상점 데이터: 가격·확률은 여기서만 바꾼다. 결제는 '테스트 구매'(더미). */
G.data.shop={
 items:{coffee:{ic:'☕',n:'커피 한 잔',price:60,fx:'졸린 판사를 깨워요 · 게이지 −6',g:-6},
        hanky:{ic:'🤧',n:'손수건',price:70,fx:'게이지 −4 · 눈물 태도로 제출하면 −12 더',g:-4,tears:-12},
        bomb:{ic:'💣',n:'서류 폭탄',price:80,fx:'검사의 공격을 지연시켜요 · 게이지 −10',g:-10},
        tea:{ic:'🍵',n:'녹차 한 잔',price:55,fx:'마음이 차분해져요 · 게이지 −5',g:-5},
        band:{ic:'🩹',n:'반창고',price:40,fx:'작은 위로 · 게이지 −3',g:-3},
        drink:{ic:'⚡',n:'에너지 드링크',price:75,fx:'정신이 번쩍! · 게이지 −8',g:-8},
        horn:{ic:'📢',n:'확성기',price:70,fx:'목소리가 커져요 · 게이지 −7',g:-7},
        letter:{ic:'📜',n:'반성문',price:95,fx:'진심 어린 반성문 · 게이지 −12',g:-12},
        sand:{ic:'⏳',n:'모래시계',price:65,fx:'시간을 벌어요 · 게이지 −6',g:-6}},
 asst:{clerk:{ic:'📝',n:'서기',fx:'변명 제한시간 +10초'},guard:{ic:'💂',n:'경비원',fx:'재판 시작 게이지 −5'},intern:{ic:'🧑‍🎓',n:'인턴',fx:'재판 시작 때 커피 1개 지급'}},
 themes:{dusk:{ic:'🌇',n:'노을 조명',c:'rgba(255,150,70,.30)'},mint:{ic:'🌿',n:'민트 조명',c:'rgba(90,220,170,.26)'},rose:{ic:'🌸',n:'벚꽃 조명',c:'rgba(255,140,190,.28)'},
  moon:{ic:'🌙',n:'달빛 조명',c:'rgba(140,160,255,.28)'},flame:{ic:'🔥',n:'불꽃 조명',c:'rgba(255,90,60,.28)'},star:{ic:'🌟',n:'별빛 조명',c:'rgba(255,225,120,.28)'},party:{ic:'🎉',n:'파티 조명',c:'rgba(190,120,255,.28)'},spark:{ic:'✨',n:'반짝 조명',c:'rgba(120,220,255,.26)'},heart:{ic:'💗',n:'하트 조명',c:'rgba(255,110,150,.28)'}},
 feePrice:150,
 gold:[{n:10,won:1200},{n:35,won:3900},{n:80,won:8900}],
 /* 확률(가중치, 합 100). kind: item(해당 아이템)/randItem3(아이템 3개)/asst/theme/coin */
 pulls:{
  normal:{name:'일반 뽑기',sub:'매일 가볍게 · 합의금으로 뽑아요',cost:{coin:100},cost10:{coin:900},feat:['theme','dusk'],pity:0,pool:[['item','coffee',9],['item','tea',9],['item','band',9],['item','hanky',8],['item','bomb',7],['item','drink',7],['item','horn',6],['item','sand',5],['item','letter',4],['coin',50,8],['coin',80,6],['coin',200,2.5],['theme','dusk',1.5],['theme','mint',1.5],['theme','rose',1.5],['theme','moon',1.5],['theme','flame',1.5],['theme','star',1.5],['theme','party',1.5],['theme','spark',1.5],['theme','heart',1.5],['rand3','',3],['gold',1,1.8],['asst','clerk',0.4],['asst','guard',0.4],['asst','intern',0.4]]},
  premium:{name:'프리미엄 뽑기',sub:'조수·조명 신규 획득! · 천장 20회',cost:{gold:5},cost10:{gold:45},feat:['asst','clerk'],pity:20,pool:[['item','coffee',6.5],['item','tea',6.5],['item','band',6.5],['item','hanky',6],['item','bomb',5.5],['item','drink',5.5],['item','horn',5],['item','sand',4.5],['item','letter',4],['coin',150,4.6],['coin',300,4],['theme','dusk',2.2],['theme','mint',2.2],['theme','rose',2.2],['theme','moon',2.2],['theme','flame',2.2],['theme','star',2.2],['theme','party',2.2],['theme','spark',2.2],['theme','heart',2.2],['rand3','',8],['gold',1,3],['gold',2,1.5],['asst','clerk',1.7],['asst','guard',1.7],['asst','intern',1.7]]}},
 dupCoin:60
};
