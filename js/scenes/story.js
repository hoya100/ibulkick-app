/* 스토리(프롤로그 이후 1인칭 이야기): 이불 속 → 명함 → 법원 계단 → 문 → 법정(세 사람 소개) → 다짐. 앞부분은 그림 장면(cine), 문이 열린 뒤엔 실제 법정 무대로 이어진다. 데이터는 data/story.js */
G.scene.story=(function(){
  const X={},A=G.audio,D=()=>G.engine.Director,S=()=>G.engine.Stage,dl=()=>G.engine.dialog;
  /* ---- 그림 장면(CSS 일러스트) ---- */
  const ART={
   bed:'<div class="bd" style="background:linear-gradient(#0a0e2e,#1a1f4a 60%,#2a2350)"></div>'
     +'<div class="bd" style="left:62%;top:8%;width:26%;height:30%;right:auto;bottom:auto;border:6px solid #3a3f66;background:linear-gradient(#26306f,#0a0e2e);box-shadow:inset 0 0 30px #000"><div style="position:absolute;right:18%;top:18%;width:34%;aspect-ratio:1;border-radius:50%;background:#fff3b0;box-shadow:0 0 30px #fff3b0"></div></div>'
     +'<div class="bd" style="top:auto;height:46%;background:linear-gradient(#3a2a4a,#1c1426)"></div>'
     +'<div id="blanket" class="bd" style="left:10%;right:10%;top:auto;bottom:10%;height:34%;border-radius:50% 50% 12px 12px/80% 80% 12px 12px;background:radial-gradient(ellipse at 40% 30%,#8a78c8,#4a3d8a);box-shadow:0 12px 0 #1a1230"></div>'
     +'<div id="think" class="pop" style="font-size:clamp(18px,5vw,28px);top:20%;transition:opacity .4s">💭 …그 글…</div>',
   card:'<div class="bd" style="background:radial-gradient(#3a2a4a,#0e0a18)"></div>'
     +'<div id="bcard" class="bd" style="left:12%;right:12%;top:14%;bottom:36%;border-radius:10px;background:#fbf3d4;border:4px solid #7a5a1e;box-shadow:0 10px 0 #0006;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#3a2a0e;font-weight:800;text-align:center;padding:10px;transition:transform .7s"><div style="font-size:clamp(14px,4vw,22px);letter-spacing:3px">이불킥 법정</div><div style="font-size:clamp(11px,3vw,16px);font-weight:600">당신의 흑역사, 무죄로 만들어 드립니다</div><div style="font-size:clamp(11px,3vw,15px);color:#7a1f1f">평판 방어 전문 · 변호사 '+'<span id="nm_l"></span></div></div>',
   court:'<div class="bd" style="background:linear-gradient(#232766 0%,#7a58a8 38%,#ff9f78 64%,#ffd9a0 100%)"></div>'
     +'<div id="bldg" class="bd" style="bottom:30%;top:6%;left:-10%;right:-10%;transform-origin:50% 100%;transition:transform .8s"><svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet" style="width:100%;height:100%"><polygon points="20,70 200,10 380,70" fill="#c9bfae" stroke="#0d0f26" stroke-width="5"/><circle cx="200" cy="48" r="14" fill="#f1d77a" stroke="#0d0f26" stroke-width="4"/><rect x="30" y="70" width="340" height="14" fill="#a99d88" stroke="#0d0f26" stroke-width="4"/>'
     +[0,1,2,3,4,5,6].map(i=>'<rect x="'+(48+i*46)+'" y="84" width="26" height="130" fill="#e6dec8" stroke="#0d0f26" stroke-width="4"/>').join('')
     +'<rect x="174" y="150" width="52" height="64" fill="#3a2412" stroke="#0d0f26" stroke-width="4"/><rect x="20" y="214" width="360" height="30" fill="#bdb29a" stroke="#0d0f26" stroke-width="4"/></svg></div>'
     +'<div id="stairs" class="bd" style="top:auto;height:32%;background:linear-gradient(#e1dac8,#8f8774);transition:transform .6s;border-top:5px solid #0d0f26"></div>'
     +'<div id="doorlight" class="bd" style="opacity:0;background:radial-gradient(circle at 50% 45%,#fff8d6,#ffd36e 55%,#c68b2a);transition:opacity 1.6s"></div>'
  };
  let host=null,popEl=null;
  function pop(t){popEl.textContent=t;popEl.classList.remove('on');void popEl.offsetWidth;popEl.classList.add('on')}
  X.play=function(){return new Promise(async resolve=>{const s=S(),d=D(),steps=G.data.storySteps();let dead=false,sn=0,curV='';let cin=null;
    G.ui.hud(null);G.$('cover').style.opacity=0;
    const scr=G.$('cine');scr.innerHTML='';host=G.el('div','scr','',scr);host.style.cssText='position:absolute;inset:0;background:#000;pointer-events:auto';
    const story=G.el('div','story','',host);popEl=G.el('div','pop','',story);
    const art=G.el('div','','',story);art.style.cssText='position:absolute;inset:0';
    const skip=G.el('button','btn sm ghost skipb','스킵 ▶▶',story);
    dl().show();dl().setName('나');
    const hideStage=()=>{s.stageEl.classList.add('rv');['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>s.slots[r].style.opacity=0)};
    const finish=()=>{if(dead)return;dead=true;d.abort();host.remove();s.stageEl.classList.remove('rv');['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>{s.slots[r].style.transition='';s.slots[r].style.opacity=1});G.$('cover').style.opacity=0;G.$('vig').style.opacity=0;dl().hide();G.ui.hud(null);resolve()};
    skip.onclick=e=>{e.stopPropagation();finish()};
    let tap=null;const next=()=>new Promise(r=>{tap=r;dl().arrow(true)});
    const onTap=()=>{if(G.paused)return;if(dl().isTyping()){dl().skip();return}if(tap){const r=tap;tap=null;r()}};
    host.addEventListener('click',onTap);dl().node().addEventListener('click',onTap);
    function setScene(v){curV=v;if(ART[v]){art.style.display='block';art.innerHTML=ART[v];const n=art.querySelector('#nm_l');if(n)n.textContent=G.data.cast.LAWYER.name;host.style.background='#000'}
      else{art.style.display='none';art.innerHTML=''}
      const onStage=['hall','judge','pros','law','gauge','goal','crown','enter'].includes(v);host.style.background=onStage?'transparent':'#000';host.style.pointerEvents='auto';
      if(onStage){s.stageEl.classList.remove('rv');['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>{s.slots[r].style.transition='opacity .8s'});
        if(v==='hall'){['JUDGE','PROSECUTOR','LAWYER'].forEach(r=>s.slots[r].style.opacity=0);s.shot('WIDE',{dur:'cut'})}
        if(v==='judge'){s.slots.JUDGE.style.opacity=1;d.look('J');s.pose('JUDGE','main')}
        if(v==='pros'){s.slots.PROSECUTOR.style.opacity=1;d.look('P');s.shot('DUO_PJ',{dur:'normal'})}
        if(v==='law'){s.slots.LAWYER.style.opacity=1;s.shot('WIDE',{dur:'slow'});s.pose('LAWYER','smug');d.setExpr('LAWYER','smirk')}}
      else hideStage()}
    function fxdo(x){const bl=art.querySelector('#blanket'),th=art.querySelector('#think'),bc=art.querySelector('#bcard');
      if(x==='think'&&th){th.classList.add('on');th.style.opacity=1;A.beep(520,.1,.05);setTimeout(()=>A.beep(390,.14,.05),120)}
      else if(x==='kick'&&bl){bl.animate([{transform:'translateY(0)'},{transform:'translateY(-14px) rotate(-2deg)'},{transform:'translateY(4px) rotate(2deg)'},{transform:'translateY(-10px)'},{transform:'none'}],{duration:420,iterations:4});[0,420,840,1260].forEach((t,j)=>setTimeout(()=>{A.sfx('step',j);pop(j%2?'퍽퍽!':'퍽!')},t))}
      else if(x==='drop')A.sfx('paper');else if(x==='paper')A.sfx('paper');else if(x==='flip'&&bc){bc.style.transform='rotateY(180deg)';A.sfx('paper')}}
    setScene(steps[0].v);hideStage();
    for(let i=0;i<steps.length&&!dead;i++){const e=steps[i];
      dl().setName(e.w||(e.k==='g'?'다짐':'나'),false);dl().clear();let wait=250;
      if(e.v&&e.v!==curV){setScene(e.v);wait=800;
        if(e.v==='hall'){A.sfx('step',0)}
        if(e.v==='enter'){const f=G.$('flashw');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');A.fanfare()}
        if(e.v==='gauge'){const b=G.el('div','','<div style="font:800 14px var(--f-family);margin-bottom:4px">내 평판 <b class="n">100</b></div><div class="bar2"><i style="width:62%;transition:width 2.4s ease-in"></i></div>',story);b.id='repbar';b.style.cssText='position:absolute;left:50%;top:18%;width:min(78%,340px);transform:translateX(-50%);padding:12px;border:3px solid var(--c-line);border-radius:12px;background:rgba(20,16,30,.9)';
          setTimeout(()=>{b.querySelector('i').style.width='9%';let n=100;const iv=setInterval(()=>{n-=4;if(n<=12){n=12;clearInterval(iv)}b.querySelector('.n').textContent=n},100)},60)}
        if(curV!=='gauge'){const rb=G.$('repbar');if(rb)rb.remove()}}
      if(e.v!=='gauge'){const rb=G.$('repbar');if(rb)rb.remove()}
      if(e.k==='s'){sn++;const b=art.querySelector('#bldg'),st=art.querySelector('#stairs');if(b)b.style.transform='scale('+(1+sn*.05)+') translateY('+(sn*1.5)+'%)';if(st)st.style.transform='translateY('+(sn*1.1)+'%)';
        s.shakeIt(5,260);pop(sn%2?'뚜벅…':'뚜벅!');A.sfx('step',sn);wait=Math.max(wait,700)}
      else if(e.k==='d'){const l=art.querySelector('#doorlight');if(l)l.style.opacity=1;A.beep(90,1.4,.05,'sawtooth');wait=1900;setTimeout(()=>{if(dead)return;const l2=art.querySelector('#doorlight');if(l2)l2.style.opacity=0},1700)}
      else if(e.k==='g'){const f=G.$('flashw');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');pop(e.v==='goal'?'🎯 목표!':'👑 최고 랭크!');A.fanfare();wait=Math.max(wait,800)}
      if(e.fx)fxdo(e.fx);
      await G.sleep(wait);if(dead)break;
      await dl().type(String(e.x).replace(/^(뚜벅|저벅)[…\.!]*\s*/,''),{m:1,p:1});if(dead)break;
      if(i===steps.length-1){await G.sleep(500);break}
      await next()}
    finish()})};
  return X})();
