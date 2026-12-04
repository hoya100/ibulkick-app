/* 상점 데이터: 가격·확률은 여기서만 바꾼다. 결제는 '테스트 구매'(더미). */
G.data.shop={
 items:{coffee:{ic:'☕',n:'커피 한 잔',price:60,fx:'졸린 판사를 깨워요 · 게이지 −6',g:-6},
        hanky:{ic:'🤧',n:'손수건',price:70,fx:'게이지 −4 · 눈물 태도로 제출하면 −12 더',g:-4,tears:-12},
        bomb:{ic:'💣',n:'서류 폭탄',price:80,fx:'검사의 공격을 지연시켜요 · 게이지 −10',g:-10}},
 asst:{clerk:{ic:'📝',n:'서기',fx:'변명 제한시간 +10초'},guard:{ic:'💂',n:'경비원',fx:'재판 시작 게이지 −5'},intern:{ic:'🧑‍🎓',n:'인턴',fx:'재판 시작 때 커피 1개 지급'}},
 themes:{dusk:{ic:'🌇',n:'노을 조명',c:'rgba(255,150,70,.30)'},mint:{ic:'🌿',n:'민트 조명',c:'rgba(90,220,170,.26)'},rose:{ic:'🌸',n:'벚꽃 조명',c:'rgba(255,140,190,.28)'}},
 feePrice:150,
 gold:[{n:10,won:1200},{n:35,won:3900},{n:80,won:8900}],
 /* 확률(가중치, 합 100). kind: item(해당 아이템)/randItem3(아이템 3개)/asst/theme/coin */
 pulls:{
  normal:{name:'일반 뽑기',sub:'매일 가볍게 · 합의금으로 뽑아요',cost:{coin:100},cost10:{coin:900},feat:['theme','dusk'],pity:0,pool:[['item','coffee',20],['item','hanky',20],['item','bomb',15],['asst','clerk',8],['asst','guard',8],['asst','intern',9],['theme','dusk',5],['theme','mint',5],['theme','rose',5],['coin',130,5]]},
  premium:{name:'프리미엄 뽑기',sub:'조수·조명 신규 획득! · 천장 20회',cost:{gold:5},cost10:{gold:45},feat:['asst','clerk'],pity:20,pool:[['asst','clerk',15],['asst','guard',15],['asst','intern',15],['theme','dusk',12],['theme','mint',12],['theme','rose',12],['rand3','',19]]}},
 dupCoin:60
};
