/* 분위기 효과: 창문 빛줄기 일렁임, 먼지 입자, 따뜻한 색감(soft-light). 핵심 장면 영역 위에 얹는다. */
G.engine.fx=(function(){
  const F={};let cv,cx,B,motes=[];
  F.init=function(world,bg){const Wd=G.engine.WORLD;B=bg;
    cv=document.createElement('canvas');cv.width=Wd.CW;cv.height=Wd.CH;cv.className='layer';cv.style.cssText='left:'+Wd.OX+'px;top:'+Wd.OY+'px;pointer-events:none';
    world.appendChild(cv);cx=cv.getContext('2d');
    motes=Array.from({length:18},()=>({x:Math.random()*Wd.CW,y:Math.random()*Wd.CH*.7,r:1+Math.random()*2.2,v:4+Math.random()*9,p:Math.random()*6}));
    let last=0;const t0=performance.now();(function loop(now){if(now-last<45||document.hidden||cv.offsetParent===null||G.ui.stageCovered()){requestAnimationFrame(loop);return}last=now;const t=(now-t0)/1000,W=Wd.CW,H=Wd.CH,L=B.theme.light;
      cx.clearRect(0,0,W,H);const fl=.07+.03*Math.sin(t*.9);
      ((B.photo||B.hd)?[]:[[W*.135,W*.12],[W*.865,W*.12]]).forEach(([x,w])=>{cx.fillStyle='rgba('+rgb(L)+','+fl+')';cx.beginPath();cx.moveTo(x-w/2,H*.14);cx.lineTo(x+w/2,H*.14);cx.lineTo(x+w*1.6,H*.9);cx.lineTo(x-w*1.6,H*.9);cx.fill()});
      for(const m of motes){const y=(m.y+t*m.v)%(H*.75),x=m.x+Math.sin(t*.6+m.p)*14;cx.fillStyle='rgba(255,236,190,'+(.25+.25*Math.sin(t*1.3+m.p))+')';cx.beginPath();cx.arc(x,y,m.r,0,7);cx.fill()}
      requestAnimationFrame(loop)})(t0)};
  F.setBackground=function(bg){B=bg};
  function rgb(h){h=h.replace('#','');return parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)}
  return F})();
