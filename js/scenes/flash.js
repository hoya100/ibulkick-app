/* 회상(플래시백) 재생: 보기만 하는 자동 진행. 세피아 + 비네팅 + 대각선 카메라. 데이터는 data/story.js 의 G.data.flash.
   단계 필드: ch/sub=챕터 카드, nite=밤 톤, cam/cam2/cam2d=카메라(+뒤이어 천천히 이동), s=화자(N=내레이션), t=대사, pose=연계 동작,
   also={L:'despair'}=다른 인물 자세, expr=표정, fx=['gavel','leave:L','hide:P','show:P','thud','flinch'], hold=대사 뒤 머무는 ms, setup=['reset','hide:J'] */
G.scene.flash=(function(){
  const F={},A=G.audio,D=()=>G.engine.Director,S=()=>G.engine.Stage,dl=()=>G.engine.dialog;
  const ROLE={J:'JUDGE',P:'PROSECUTOR',L:'LAWYER'},TEMPO0={P:.85,L:1,J:1.3};
  F.play=function(steps){return new Promise(async resolve=>{const s=S(),d=D();let dead=false,MOOD={},tmo=null,skipBtn=null,wake=null;const L0={};['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>L0[r]=s.slots[r].style.left);
    const cover=G.$('cover'),fc=G.$('fcard'),slot=c=>s.slots[ROLE[c]];
    const wait=ms=>new Promise(r=>{wake=r;tmo=setTimeout(()=>{wake=null;r()},ms)});
    s.stageEl.classList.add('rv');G.$('vig').style.transition='opacity 1.5s';G.$('vig').style.opacity=.34;G.ui.hud(null);dl().show();cover.style.transition='opacity .9s';
    skipBtn=G.el('button','btn sm ghost','건너뛰기 ▶▶',G.$('stage'));skipBtn.style.cssText='position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:75';
    const finish=async()=>{if(dead)return;dead=true;clearTimeout(tmo);d.abort();skipBtn.remove();cover.style.opacity=1;await G.sleep(1000);
      ['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>{const e=s.slots[r];e.style.transition='none';e.style.left=L0[r];e.style.opacity=1});G.$('nite').classList.remove('on');fc.classList.remove('on');
      s.stageEl.classList.remove('rv');G.$('vig').style.opacity=0;dl().hide();d.clearCombo();resolve()};
    skipBtn.onclick=e=>{e.stopPropagation();finish()};
    function fx(f){const [k,a]=f.split(':');
      if(k==='gavel'){A.sfx('rumble');s.figs.JUDGE.pose('gavUp',{rate:26});setTimeout(()=>{s.figs.JUDGE.pose('gavHit',{rate:55});d.hit()},380);setTimeout(()=>s.figs.JUDGE.pose('main',{rate:5}),1500)}
      else if(k==='thud'){A.thud();d.flinch(.3)}else if(k==='flinch')d.flinch(.25);
      else if(k==='hide'){const e=slot(a);e.style.transition='opacity .8s';e.style.opacity=0}
      else if(k==='show'){const e=slot(a);e.style.transition='opacity .8s';e.style.opacity=1}
      else if(k==='leave'){const e=slot(a);e.style.transition='left 4.2s ease-in-out,opacity 1.4s 2.8s';e.style.left=(parseFloat(e.style.left)+(a==='P'?-900:900))+'px';e.style.opacity=0;let n=0;const w=setInterval(()=>{if(dead||++n>7){clearInterval(w);return}A.beep(95,.1,.05)},520)}
      else if(k==='fadeout')cover.style.opacity=1;else if(k==='fadein')cover.style.opacity=0}
    async function body(st){if(dead)return;
      if(st.nite!=null)G.$('nite').classList.toggle('on',!!st.nite);
      if(st.s==='N'||st.nite){['JUDGE','PROSECUTOR'].forEach(r=>{d.setExpr(r,'neutral');MOOD[r[0]]='neutral'});if(st.nite&&!st.keepL){d.setExpr('LAWYER','neutral');MOOD.L='neutral'}}
      if(st.lx)for(const k in st.lx){d.setExpr(ROLE[k],st.lx[k]);MOOD[k]=st.lx[k]}
      const sp=st.s&&st.s!=='N'?ROLE[st.s]:null,key=st.s;
      if(st.cam){d.look(st.cam);if(st.cam2)setTimeout(()=>{if(!dead)d.look(st.cam2)},st.cam2d||1600)}
      (st.fx||[]).forEach(fx);
      if(st.also)for(const k in st.also){const F_=s.figs[ROLE[k]];if(F_)F_.pose(st.also[k],{rate:7})}
      if(sp){const ex=st.expr||st.e;/* 듣는 사람 표정: 말하는 쪽이 억울·눈물이면 안쓰럽게, 그 밖엔 평온하게. 변호사는 울상이면 판결 내내 유지(웃는 평상 표정 금지) */['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>{if(r===sp)return;if(r==='LAWYER'&&(MOOD.L==='tears'||MOOD.L==='aggrieved')&&!(st.lx&&st.lx.L))return;d.setExpr(r,(ex==='aggrieved'||ex==='tears')?'soft':'neutral');MOOD[r[0]==='P'?'P':r[0]]='neutral'});if(ex){d.setExpr(sp,ex);MOOD[sp[0]]=ex}d.runCombo(sp,st.pose||({J:'j_main',P:'p_main',L:'l_smug'})[key])}
      dl().setName(sp?G.data.cast[sp].name:'—',!sp);dl().clear();
      const t=st.t,hold=st.hold!=null?st.hold:Math.min(3600,1300+(t||'').length*26);
      await wait(st.wait!=null?st.wait:700);if(dead)return;
      if(!t){await wait(st.hold||1800);return}
      if(sp)d.talk(sp,true);await dl().type(t,{m:(st.tempo||1.15)*(TEMPO0[key]||1),p:1.2});d.talk(sp,false);if(dead)return;await wait(hold)}
    for(let n=0;n<steps.length&&!dead;n++){const st=steps[n];
      if(st.ch||st.cut){cover.style.opacity=1;G.$('nite').classList.toggle('on',!!st.nite);dl().clear();
        document.querySelector('#fcard .t').textContent=st.ch||'';document.querySelector('#fcard .s').textContent=st.sub||'';fc.classList.remove('on');if(st.ch){void fc.offsetWidth;fc.classList.add('on')}
        if(st.cam0)s.shot(typeof st.cam0==='string'?(d.LOOK[st.cam0]||{shot:'JUDGE'}).shot:'WIDE',{dur:'cut'});
        (st.setup||[]).forEach(f=>{if(f==='reset'){['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>{const e=s.slots[r];e.style.transition='none';e.style.left=L0[r];e.style.opacity=1})}else fx(f)});
        await wait(st.ch?3000:1100);if(dead)break;fc.classList.remove('on');cover.style.opacity=0;await wait(900)}
      if(dead)break;await body(st)}
    if(!dead)finish()})};
  return F})();
