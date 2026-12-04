/* 상점 데이터: 가격·확률은 여기서만 바꾼다. 결제는 '테스트 구매'(더미). */
G.data.shop={
 /* 아이템: 전부 효과 메커니즘이 다르다. ph=쓸 수 있는 변명 차례(생략하면 1·2차 모두). 실제 규칙은 trial.js itemPlan */
 items:{coffee:{ic:'☕',n:'커피 한 잔',price:60,fx:'졸던 판사가 눈을 번쩍! · 태도와 상관없이 판사 읽기 적중 (−6)',use:'졸던 판사가 눈을 번쩍 떴다',tip:'판사 기분이 이미 맞으면 아껴 둬요'},
        hanky:{ic:'🤧',n:'손수건',price:70,fx:'눈물이 터진다 · 눈물 태도로 내면 −14 (다른 태도면 아껴 둠)',use:'훌쩍… 눈물이 멈추질 않는다',tip:'😭 눈물 태도로 제출해야 써요'},
        bomb:{ic:'💣',n:'서류 폭탄',price:80,fx:'검사가 서류에 파묻힌다 · 다음 반박 3번 무효 (1차 변명 전용)',use:'검사석에 서류 더미가 쏟아졌다',tip:'1차 변명에만 쓸 수 있어요',ph:[1]},
        band:{ic:'🩹',n:'반창고',price:40,fx:'아야! 그래도 버틴다 · 시간 초과·모순 페널티 1번 방어',use:'찰싹! 상처에 반창고를 붙였다',tip:'다음 페널티 1번을 막아 줘요'},
        sand:{ic:'⏳',n:'모래시계',price:65,fx:'째깍째깍… 멈춘다 · 이 변명의 제한시간 정지',use:'모래가 멈췄다. 시간도 멈췄다',tip:'제출할 때까지 제한시간이 멈춰요'},
        horn:{ic:'📢',n:'확성기',price:70,fx:'목소리가 법정을 울린다 · 변명 점수 +20 (시간 초과면 무효)',use:'확성기가 찌직— 법정을 울렸다',tip:'변명 점수에 가중이 붙어요'}},
 /* 예전 아이템 id → 지금 아이템 (저장 데이터 이관용) */
 itemMig:{tea:'sand',drink:'horn',letter:'bomb'},
 asst:{clerk:{ic:'📝',n:'서기',fx:'변명 제한시간 +10초'},guard:{ic:'💂',n:'경비원',fx:'재판 시작 게이지 −5'},intern:{ic:'🧑‍🎓',n:'인턴',fx:'재판 시작 때 커피 1개 지급'}},
 themes:{dusk:{ic:'🌇',n:'노을 조명',c:'rgba(255,150,70,.30)'},mint:{ic:'🌿',n:'민트 조명',c:'rgba(90,220,170,.26)'},rose:{ic:'🌸',n:'벚꽃 조명',c:'rgba(255,140,190,.28)'},
  moon:{ic:'🌙',n:'달빛 조명',c:'rgba(140,160,255,.28)'},flame:{ic:'🔥',n:'불꽃 조명',c:'rgba(255,90,60,.28)'},star:{ic:'🌟',n:'별빛 조명',c:'rgba(255,225,120,.28)'},party:{ic:'🎉',n:'파티 조명',c:'rgba(190,120,255,.28)'},spark:{ic:'✨',n:'반짝 조명',c:'rgba(120,220,255,.26)'},heart:{ic:'💗',n:'하트 조명',c:'rgba(255,110,150,.28)'}},
 feePrice:150,
 gold:[{n:10,won:1200},{n:35,won:3900},{n:80,won:8900}],
 /* 확률(가중치, 합 100). kind: item(해당 아이템)/randItem3(아이템 3개)/asst/theme/coin */
 pulls:{
  normal:{name:'일반 뽑기',sub:'매일 가볍게 · 합의금으로 뽑아요',cost:{coin:100},cost10:{coin:900},feat:['theme','dusk'],pity:0,pool:[['item','coffee',12],['item','band',12],['item','hanky',11],['item','bomb',10],['item','sand',10],['item','horn',9],['coin',50,8],['coin',80,6],['coin',200,2.5],['theme','dusk',1.5],['theme','mint',1.5],['theme','rose',1.5],['theme','moon',1.5],['theme','flame',1.5],['theme','star',1.5],['theme','party',1.5],['theme','spark',1.5],['theme','heart',1.5],['rand3','',3],['gold',1,1.8],['asst','clerk',0.4],['asst','guard',0.4],['asst','intern',0.4]]},
  premium:{name:'프리미엄 뽑기',sub:'조수·조명 신규 획득! · 천장 20회',cost:{gold:5},cost10:{gold:45},feat:['asst','clerk'],pity:20,pool:[['item','coffee',9],['item','band',9],['item','hanky',8.5],['item','bomb',8],['item','sand',8],['item','horn',7.5],['coin',150,4.6],['coin',300,4],['theme','dusk',2.2],['theme','mint',2.2],['theme','rose',2.2],['theme','moon',2.2],['theme','flame',2.2],['theme','star',2.2],['theme','party',2.2],['theme','spark',2.2],['theme','heart',2.2],['rand3','',8],['gold',1,3],['gold',2,1.5],['asst','clerk',1.7],['asst','guard',1.7],['asst','intern',1.7]]}},
 dupCoin:60
};
