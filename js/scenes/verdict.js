/* 판결문 카드: 카드가 주인공. 결과(평판·랭크) 버튼은 카드 밖 고정 영역(겹침 없음). 평판 결과는 버튼을 눌러야 보여서 연출 스포일러를 막는다. */
G.scene.verdict=(function(){
  const V={},A=G.audio;
  V.show=function(card,res,o){o=o||{};const host=G.$('screen');host.innerHTML='';
    const w=G.el('div','vcard-wrap','',host);w.style.pointerEvents='auto';
    const SC={'무죄':'#1a9b5b','감형':'#d9822b','유죄':'#c1121f'};
    const sc=G.el('div','vcard-scroll','',w);
    const c=G.el('div','vcard','<div class="vcard-in"><div class="stamp" style="color:'+(SC[card.ruling]||'#c1121f')+';border-color:'+(SC[card.ruling]||'#c1121f')+'">'+G.esc(card.ruling)+'</div>'
     +'<div class="vc-title">― 이불킥 법정 ―</div><h2>공 식 판 결 문</h2><div class="vc-sub">'+G.esc(card.title)+'</div>'
     +'<div class="vrow"><b>피 고 인</b><span>'+G.esc(card.name)+'</span></div><div class="vrow"><b>죄 목</b><span>'+G.esc(card.crime)+'</span></div>'
     +'<div class="vrow big"><b>선 고</b><span>'+G.esc(card.sentence)+'</span></div><div class="vbadge">'+G.esc(card.badge)+'</div>'
     +'<div class="vres"><div class="d"></div><div class="r"></div><div class="s"></div></div></div>',sc);
    for(let k=0;k<18;k++){const s=G.el('span','spark','✦',w);s.style.left=(Math.random()*92)+'%';s.style.top=(Math.random()*80)+'%';s.style.fontSize=(10+Math.random()*18)+'px';s.style.animationDelay=(Math.random()*1.2)+'s'}
    A.fanfare();
    const foot=G.el('div','vfoot','',w),vr=c.querySelector('.vres');
    function reveal(){if(!res)return;const up=res.delta>=0;vr.classList.add('on');const d=vr.querySelector('.d');d.textContent='평판 '+(up?'+':'')+res.delta;d.className='d '+(up?'up':'down');
      vr.querySelector('.r').textContent=res.dir>0?'🎉 랭크 상승! '+res.rank_after:res.dir<0?'😱 랭크 하락… '+res.rank_after:res.rank_after;
      if(res.favUp&&res.favUp.length)setTimeout(()=>G.ui.toast('💗 호감도 상승! '+res.favUp.join(', ')+' — 캐릭터 탭에서 확인하세요'),1900);
      if(res.reward)setTimeout(()=>G.ui.toast('🎁 '+res.reward),900);
      vr.querySelector('.s').textContent='평판 '+res.rep_before+' → '+res.rep_after+(res.streak>=2?'  ·  🔥 '+res.streak+'연승':'');
      if(res.dir>0&&/👑/.test(res.rank_after)){G.ui.toast('👑 최고 랭크 달성! 당신은 이제 [이불킥 청정수]입니다!');A.fanfare()}else if(res.dir>0){G.ui.toast('🎉 랭크 상승! 이제 '+res.rank_after+'입니다!');A.fanfare()}else if(res.dir<0)G.ui.toast('😱 랭크 하락… 다음 재판에서 무죄로 방어하세요!');
      sc.scrollTo&&sc.scrollTo({top:sc.scrollHeight,behavior:'smooth'})}
    const home=()=>{G.scene.trial.exit()};
    if(o.live&&res){const b=G.el('button','btn main big','📊 평판 · 랭크 결과 확인',foot);b.onclick=()=>{reveal();foot.innerHTML='';const h=G.el('button','btn big','🏠 로비로 돌아가기',foot);h.onclick=home}}
    else if(res){reveal();const h=G.el('button','btn big','🏠 돌아가기',foot);h.onclick=()=>{G.scene.lobby.show()}}
    else{const h=G.el('button','btn big','🏠 돌아가기',foot);h.onclick=()=>{G.scene.lobby.show()}}
  };
  return V})();
