/* 판결문 카드: 카드가 주인공. 결과(평판·랭크) 버튼은 카드 밖 고정 영역(겹침 없음). 평판 결과는 버튼을 눌러야 보여서 연출 스포일러를 막는다. */
G.scene.verdict=(function(){
  const V={},A=G.audio;
  /* 판결문 카드를 그림(PNG)으로 만든다: 공유/저장용 */
  V.image=function(card,res){const W=1080,H=1440,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
    const SC={'무죄':'#1a9b5b','감형':'#d9822b','유죄':'#c1121f'},col=SC[card.ruling]||'#c1121f',F='"Noto Sans KR","Malgun Gothic",sans-serif';
    const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#2a1830');g.addColorStop(1,'#0e0a18');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='#fbf3df';x.fillRect(60,60,W-120,H-120);x.strokeStyle='#b8893a';x.lineWidth=8;x.strokeRect(80,80,W-160,H-160);x.lineWidth=2;x.strokeRect(100,100,W-200,H-200);
    const wrap=(t,mx,fs,y,lh,color,bold)=>{x.font=(bold?'700 ':'')+fs+'px '+F;x.fillStyle=color;x.textAlign='center';let line='',yy=y;for(const ch of String(t)){const tt=line+ch;if(x.measureText(tt).width>mx&&line){x.fillText(line,W/2,yy);yy+=lh;line=ch}else line=tt}x.fillText(line,W/2,yy);return yy+lh};
    wrap('― 이불킥 법정 ―',800,36,190,50,'#7a5a22');wrap('공 식 판 결 문',800,76,290,90,'#3a1f12',true);wrap(card.title||'',800,34,360,46,'#7a5a22');
    wrap('피 고 인',600,30,470,40,'#9a7a42');let y=wrap(card.name,800,52,530,64,'#2b1a10',true);
    wrap('죄 목',600,30,y+30,40,'#9a7a42');y=wrap(card.crime,820,46,y+95,60,'#2b1a10',true);
    wrap('선 고',600,30,y+30,40,'#9a7a42');y=wrap(card.sentence,820,54,y+100,70,'#8a1818',true);
    wrap('★ '+card.badge+' ★',820,44,Math.max(y+40,1040),60,'#7a5a22',true);
    x.save();x.translate(W-240,560);x.rotate(-.22);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=10;x.strokeRect(-110,-70,220,140);x.font='700 88px '+F;x.textAlign='center';x.globalAlpha=.85;x.fillText(card.ruling,0,30);x.restore();
    if(res){wrap('평판 '+(res.delta>=0?'+':'')+res.delta+'  ·  '+res.rank_after,820,38,1210,50,'#5a4a30',true)}
    wrap('나도 이불킥 법정에서 재판받기  ibulkick',820,30,1300,40,'#9a7a42');return c};
  V.share=async function(card,res){const c=V.image(card,res);const blob=await new Promise(r=>c.toBlob(r,'image/png'));
    try{const f=new File([blob],'ibulkick_verdict.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'이불킥 법정 판결문',text:'내 흑역사 재판 결과! '+G.cfg.SHARE_URL});return}}catch(e){if(e&&e.name==='AbortError')return}
    const url=c.toDataURL('image/png');const m=G.ui.modal('<h3>📤 판결문 저장</h3><div class="sub">이미지를 길게 눌러 저장하거나 아래 버튼으로 받으세요.</div><img src="'+url+'" style="width:100%;border-radius:8px;margin:8px 0"><div class="acts"><button class="btn" id="sh_x">닫기</button><a class="btn main" id="sh_dl" download="ibulkick_verdict.png" href="'+url+'">⬇ 저장</a></div>');m.querySelector('#sh_x').onclick=()=>G.ui.closeModal()};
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
    A.fanfare();A.bgm('verdict');setTimeout(()=>{if(!w.isConnected)return;A.thud();A.vib([60,30,100]);if(G.state.data.settings.shake!==false){w.classList.add('kshake');setTimeout(()=>w.classList.remove('kshake'),500)}},1150);
    const foot=G.el('div','vfoot','',w),vr=c.querySelector('.vres');
    function reveal(){if(!res)return;const up=res.delta>=0;vr.classList.add('on');const d=vr.querySelector('.d');d.textContent='평판 '+(up?'+':'')+res.delta;d.className='d '+(up?'up':'down');
      vr.querySelector('.r').textContent=res.dir>0?'🎉 랭크 상승! '+res.rank_after:res.dir<0?'😱 랭크 하락… '+res.rank_after:res.rank_after;
      if(res.favUp&&res.favUp.length)setTimeout(()=>G.ui.toast('💗 호감도 상승! '+res.favUp.join(', ')+' — 캐릭터 탭에서 확인하세요'),1900);
      if(res.reward)setTimeout(()=>G.ui.toast('🎁 '+res.reward),900);
      vr.querySelector('.s').textContent='평판 '+res.rep_before+' → '+res.rep_after+(res.streak>=2?'  ·  🔥 '+res.streak+'연승':'');
      if(res.dir>0&&/👑/.test(res.rank_after)){G.ui.toast('👑 최고 랭크 달성! 당신은 이제 [이불킥 청정수]입니다!');A.fanfare()}else if(res.dir>0){G.ui.toast('🎉 랭크 상승! 이제 '+res.rank_after+'입니다!');A.fanfare()}else if(res.dir<0)G.ui.toast('😱 랭크 하락… 다음 재판에서 무죄로 방어하세요!');
      sc.scrollTo&&sc.scrollTo({top:sc.scrollHeight,behavior:'smooth'})}
    const addRep=()=>{const s=G.el('button','btn sm ghost','🚩 신고',foot);s.onclick=()=>{A.sfx('tap');G.scene.lobby.help('[판결문] '+card.title+' / 죄목: '+card.crime+' / 선고: '+card.sentence)}};
    const addShare=()=>{const s=G.el('button','btn','📤 공유',foot);s.onclick=()=>{A.sfx('tap');V.share(card,res)}};
    const home=()=>{const go=()=>G.scene.trial.exit();if(!(o.live&&res&&G.tm.maybeAsk(go)))go()};
    if(o.live&&res){const b=G.el('button','btn main big','📊 평판 · 랭크 결과 확인',foot);b.onclick=()=>{reveal();foot.innerHTML='';addShare();addRep();const h=G.el('button','btn big','🏠 로비로',foot);h.onclick=home}}
    else if(res){reveal();addShare();addRep();const h=G.el('button','btn big','🏠 로비로',foot);h.onclick=()=>{G.scene.lobby.show()}}
    else{const h=G.el('button','btn big','🏠 로비로',foot);h.onclick=()=>{G.scene.lobby.show()}}
  };
  return V})();
