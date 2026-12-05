/* 대기 동작: 숨쉬기 · 눈 깜빡임 · 시선 이동. 캐릭터가 멈춰 있어도 살아 있게 보이게 한다. */
G.engine.idle=(function(){
  const I={};const PH={LAWYER:0,PROSECUTOR:1.7,JUDGE:3.1};let on=true;
  I.setEnabled=v=>{on=!!v};
  function blink(k,S){setTimeout(()=>{if(on){S.figs[k].setLid(1);S.figs[k].redraw();setTimeout(()=>{S.figs[k].setLid(0);S.figs[k].redraw();
    if(Math.random()<.25)setTimeout(()=>{S.figs[k].setLid(1);S.figs[k].redraw();setTimeout(()=>{S.figs[k].setLid(0);S.figs[k].redraw()},110)},170)},120)}blink(k,S)},2200+Math.random()*3200)}
  function gaze(k,S){setTimeout(()=>{if(on){S.figs[k].setGaze([-1,0,1][Math.floor(Math.random()*3)],[0,0,1][Math.floor(Math.random()*3)]);S.figs[k].redraw()}gaze(k,S)},1800+Math.random()*3000)}
  I.start=function(S){
    Object.keys(S.figs).forEach(k=>{blink(k,S);gaze(k,S)});
    let last=0;const t0=performance.now();(function loop(now){const t=(now-t0)/1000;
      if(now-last<33||document.hidden||G.ui.stageCovered()){requestAnimationFrame(loop);return}last=now;
      if(on)for(const k in S.slots){const s=Math.sin(t*1.6+PH[k]),el=S.slots[k];el.style.transform='translateY('+(-s*1.2).toFixed(2)+'px)'}
      requestAnimationFrame(loop)})(t0)};
  return I})();
