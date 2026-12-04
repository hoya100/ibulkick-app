/* ===== 뽑기 연출 엔진: 워프 → 섬광 → 소환진 위 카드 뒷면 → 두근 → 뒤집기 → 공개 =====
   배경 효과는 캔버스, 카드·띠는 DOM(3D 뒤집기). 등급(1~3)에 따라 길이·색·강도가 달라진다. */
G.engine.gachaFx=(function(){
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ea=t=>1-Math.pow(1-cl(t),3),sm=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;
  const mk=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
  const TCOL={1:'#8fd0ff',2:'#c9a0ff',3:'#ffd36a'},TM={1:{warp:.9,flash:.25,rise:.8,hold:.5,flip:.55},2:{warp:1.6,flash:.3,rise:1.1,hold:.8,flip:.65},3:{warp:2.4,flash:.35,rise:1.5,hold:1.2,flip:.8}};
  const KK={1:.45,2:.75,3:1};
  const BACK='<svg viewBox="-70 -70 140 140" class="fc-em"><circle r="48" fill="none" stroke="#ffe58a" stroke-width="4"/><circle r="56" fill="none" stroke="#ffe58a" stroke-width="2"/>'+Array.from({length:24},(_,i)=>{const a=i/24*6.2832;return '<path d="M'+Math.cos(a)*56+' '+Math.sin(a)*56+'L'+Math.cos(a)*63+' '+Math.sin(a)*63+'" stroke="#ffe58a" stroke-width="2"/>'}).join('')+'<g stroke="#ffe58a" stroke-width="4" stroke-linecap="round" fill="#ffe58a"><path d="M0-30V28M-16 30H16M-28-18H28" fill="none"/><path d="M-28-18L-38 6M-28-18L-18 6M28-18L38 6M28-18L18 6" stroke-width="2" fill="none"/><path d="M-39 8a11 11 0 0022 0zM17 8a11 11 0 0022 0z" stroke="none"/><circle cy="-34" r="5" stroke="none"/></g></svg>';
  const STR=n=>'★'.repeat(n);
  /* opts:{tier, name, kind, icon(문자열), isNew, onEnd(api), host}  */
  function play(opts){
    const tier=opts.tier||1,TT=TM[tier],K=KK[tier],col=TCOL[tier],reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    const tw=TT.warp,tf=tw,tr=tw+TT.flash,th=tr+TT.rise,tfl=th+TT.hold,te=tfl+TT.flip,tdone=te+1.0;
    const host=document.createElement('div');host.className='gfx t'+tier;
    host.innerHTML='<canvas></canvas><div class="fc"><div class="fc-in"><div class="fc-b">'+BACK+'<i class="fc-sh"></i></div><div class="fc-f"><div class="fc-stars">'+STR(tier)+'</div><div class="fc-pan"><i class="fc-rays"></i><div class="fc-ic">'+opts.icon+'</div><i class="fc-sh"></i></div><div class="fc-nm">'+(opts.kind||'')+'</div></div></div>'+(opts.isNew?'<b class="fc-new">NEW!</b>':'')+'</div>'
      +'<div class="gfx-ban"><span>'+STR(tier)+'  '+opts.name+'</span></div><div class="gfx-acts"></div><div class="gfx-skip">화면을 누르면 건너뛰기</div>';
    (opts.host||document.body).appendChild(host);
    const cv=host.querySelector('canvas'),x=cv.getContext('2d'),fc=host.querySelector('.fc'),fin=host.querySelector('.fc-in'),ban=host.querySelector('.gfx-ban'),acts=host.querySelector('.gfx-acts');
    const small=document.createElement('canvas'),sx=small.getContext('2d');
    let Wp=0,Hp=0,S=1,ox=0,oy=0,T0=performance.now(),raf=0,dead=false,done=false,fired={};
    function size(){const r=host.getBoundingClientRect(),q=Math.min(window.devicePixelRatio||1,1.5);Wp=r.width;Hp=r.height;cv.width=Math.round(Wp*q);cv.height=Math.round(Hp*q);S=Math.min(Wp/360,Hp/640,2.2);ox=(Wp-360*S)/2;oy=(Hp-640*S)/2;small.width=Math.max(8,Math.round(cv.width/6));small.height=Math.max(8,Math.round(cv.height/6));
      host.style.setProperty('--s',S);fc.style.top=(oy+.42*640*S)+'px';ban.style.top=(oy+.7*640*S)+'px';cv.q=q}
    size();window.addEventListener('resize',size);
    /* --- 그리기 도구(논리 좌표 360×640) --- */
    function glow(cx,cy,r,c,a){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.save();x.globalAlpha=cl(a);x.globalCompositeOperation='lighter';x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2);x.restore()}
    function rays(cx,cy,len,c,n,rot,a,wid){x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=cl(a);x.globalCompositeOperation='lighter';for(let i=0;i<n;i++){x.rotate(6.2832/n);const g=x.createLinearGradient(0,0,len,0);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(len,-len*wid);x.lineTo(len,len*wid);x.fill()}x.restore()}
    function spark(cx,cy,r,c,a,rot){x.save();x.translate(cx,cy);x.rotate(rot||0);x.globalAlpha=cl(a);x.globalCompositeOperation='lighter';x.fillStyle=c;x.beginPath();for(let i=0;i<4;i++){x.rotate(1.5708);x.moveTo(0,0);x.quadraticCurveTo(r*.12,-r*.12,0,-r);x.quadraticCurveTo(-r*.12,-r*.12,0,0)}x.fill();x.restore();glow(cx,cy,r*.6,c,a*.7)}
    function ring(cx,cy,r,w,c,a,sy){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.globalCompositeOperation='lighter';x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.ellipse(cx,cy,Math.max(.1,r),Math.max(.1,r*sy),0,0,7);x.stroke();x.restore()}
    function vign(a){const g=x.createRadialGradient(180,320,160,180,320,470);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+a+')');x.fillStyle=g;x.fillRect(-200,-200,760,1040)}
    function bloom(a){sx.clearRect(0,0,small.width,small.height);sx.drawImage(cv,0,0,small.width,small.height);x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=a;x.imageSmoothingEnabled=true;x.drawImage(small,0,0,cv.width,cv.height);x.restore()}
    const GOLD=TCOL[3];
    function frame(t){const q=cv.q;x.setTransform(q*S,0,0,q*S,q*ox,q*oy);x.clearRect(-ox/S-5,-oy/S-5,Wp/S+10,Hp/S+10);
      const cx=180,cy=.42*640,fy=.72*640,R=mk(11);
      const wc=t<tw*.3?'#9fd8ff':t<tw*.55?'#d6b0ff':'#ffe58a',fc0=tier===3?wc:tier===2?(t<tw*.45?'#9fd8ff':'#d6b0ff'):'#9fd8ff';
      const flashA=sm(tf-.06,tf+.06,t)*(1-sm(tf+.06,tr+.3,t));
      // 배경
      x.fillStyle='#03030c';x.fillRect(-300,-300,960,1240);
      const post=t>=tf;const nc=post?col:fc0;
      x.save();x.translate(cx,cy);x.rotate(t*.35);for(let i=0;i<7;i++){const a=i/7*6.2832;glow(Math.cos(a)*120,Math.sin(a)*120,180,['#3a2aa0','#a02a80','#2a70c0','#7a3ad0'][i%4],(.2+.2*sm(0,tw,t))*(post?.9:1))}x.restore();
      for(let i=0;i<110;i++){const rx=R()*360,ry=R()*640;spark(rx,ry,1+R()*2,'#fff',.12+.5*Math.abs(Math.sin(t*3+i)),0)}
      // 워프
      if(t<tr){const p=cl(t/tw),sp=Math.pow(p,2.2),fade=1-sm(tf,tr,t);glow(cx,cy,300,fc0,(.25+.6*p)*fade);
        const N=Math.round(120+110*K);for(let i=0;i<N;i++){const a=R()*6.2832+Math.sin(t*3+i)*.01,r0=8+R()*60,v=60+R()*360,head=r0+v*sp*3.3*(1.1-R()*.2),len=cl(sp*200*R()+8,0,280),tail=Math.max(r0,head-len);
          const gg=x.createLinearGradient(cx+Math.cos(a)*tail,cy+Math.sin(a)*tail,cx+Math.cos(a)*head,cy+Math.sin(a)*head);gg.addColorStop(0,'rgba(255,255,255,0)');gg.addColorStop(1,i%5?fc0:'#fff');
          x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fade;x.lineCap='round';x.strokeStyle=gg;x.lineWidth=1+R()*2.4+sp*1.6;x.beginPath();x.moveTo(cx+Math.cos(a)*tail,cy+Math.sin(a)*tail);x.lineTo(cx+Math.cos(a)*head,cy+Math.sin(a)*head);x.stroke();x.restore()}
        for(let i=0;i<6;i++){const ph=(t*2.6+i/6)%1;ring(cx,cy,ph*350,2+sp*3,fc0,(1-ph)*.6*sm(.05,.35,t)*fade,1)}
        x.save();x.translate(cx,cy);x.rotate(t*9);x.globalCompositeOperation='lighter';x.globalAlpha=.5*sm(.1,tw*.5,t)*fade;x.strokeStyle=fc0;x.lineWidth=3;for(let k=0;k<3;k++){x.rotate(6.2832/3);x.beginPath();for(let s=0;s<=40;s++){const rr=s*4+20*sp,aa=s*.16;x.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}x.stroke()}x.restore();
        glow(cx,cy,30+sp*130,'#fff',(.4+sp*.6)*fade)}
      // 소환진 + 기둥 (섬광 이후)
      if(post){const u=t-tf,gr=ea(u/.9),spin=u*(2+sm(0,2,u)*5);
        glow(cx,fy,300,col,(.35+.35*sm(0,1,u))*gr);
        x.save();const g=x.createRadialGradient(cx,fy,10,cx,fy,300);g.addColorStop(0,'rgba(60,40,130,.8)');g.addColorStop(1,'rgba(10,8,32,0)');x.globalAlpha=gr;x.fillStyle=g;x.fillRect(-200,fy-30,760,400);x.globalAlpha=.18*gr;x.strokeStyle=col;x.lineWidth=1;for(let i=0;i<9;i++){x.beginPath();x.moveTo(-100,fy+i*i*3+8);x.lineTo(460,fy+i*i*3+8);x.stroke()}x.restore();
        const rr=[160,138,108,78,46];for(let i=0;i<5;i++){const rad=rr[i]*gr;ring(cx,fy,rad,i%2?2.5:4,col,.95,.34);ring(cx,fy,rad*1.015,9,col,.18,.34);
          x.save();x.translate(cx,fy);x.scale(1,.34);x.rotate(spin*(i%2?-1:1)*(.5+i*.22));x.globalCompositeOperation='lighter';x.strokeStyle=col;x.fillStyle=col;x.lineWidth=2;const n=[60,30,16,8,5][i];
          for(let k=0;k<n;k++){const a=k/n*6.2832;x.beginPath();x.moveTo(Math.cos(a)*(rad-7),Math.sin(a)*(rad-7));x.lineTo(Math.cos(a)*(rad+(k%2?2:9)),Math.sin(a)*(rad+(k%2?2:9)));x.stroke()}
          if(i===1){x.font='900 15px "Jua","Noto Sans CJK KR",sans-serif';x.textAlign='center';x.textBaseline='middle';const gl='判決法廷無罪有罪證據辯護';for(let k=0;k<12;k++){const a=k/12*6.2832;x.save();x.translate(Math.cos(a)*(rad-17),Math.sin(a)*(rad-17));x.rotate(a+1.5708);x.fillText(gl[k],0,0);x.restore()}}
          if(i===2||i===4){const m=i===2?6:5;x.beginPath();for(let k=0;k<=m;k++){const a=k*6.2832*(i===4?2:1)/m;x.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}x.stroke()}x.restore()}
        // 기둥
        if(tier>1){const pl=sm(0,.7,u)*(1-.5*sm(te,te+.6,t));x.save();x.globalCompositeOperation='lighter';const pw=50+pl*70*K;const g2=x.createLinearGradient(0,0,0,fy);g2.addColorStop(0,'rgba(0,0,0,0)');g2.addColorStop(.7,col);g2.addColorStop(1,'#fff');x.globalAlpha=.5*pl;x.fillStyle=g2;x.beginPath();x.moveTo(cx-pw,fy);x.lineTo(cx-pw*.2,-20);x.lineTo(cx+pw*.2,-20);x.lineTo(cx+pw,fy);x.fill();
          x.globalAlpha=.45*pl;x.strokeStyle='#fff';x.lineWidth=1.5;for(let i=0;i<14;i++){const ox2=(R()-.5)*pw*1.4,ph=(t*2+R())%1;x.beginPath();x.moveTo(cx+ox2,fy-ph*fy);x.lineTo(cx+ox2*.8,fy-ph*fy-60);x.stroke()}x.restore()}
        rays(cx,cy,400,col,14,spin*.15,(.2+.15*sm(th,tfl,t))*K,.03);
        // 상승 입자
        const PN=Math.round(40+50*K);for(let i=0;i<PN;i++){const a=R()*6.2832,rd=R()*150*gr,sp2=60+R()*220,ph=R(),py=fy+Math.sin(a)*rd*.34-((t*sp2*1.7+ph*400)%(fy+30));spark(cx+Math.cos(a)*rd+Math.sin(t*6+i)*6,py,2+R()*5,col,.3+.7*R()*gr,0)}
        // 충격파(섬광 직후)
        for(let i=0;i<3;i++)ring(cx,fy,ea((u-i*.07)/.9)*340,6-i*1.5,col,cl(1-u/1.1)*.9,.34);
        // 두근두근: 카드 주위 맥박 + 가장자리 비네트
        if(t>th&&t<tfl){const pu=sm(th,tfl,t);ring(cx,cy,175+pu*30,3+pu*9,col,(.2+.5*pu)*Math.abs(Math.sin((t-th)*(8+pu*14))),1);ring(cx,cy,190+pu*60,2,col,.25*pu,1)}
        // 뒤집는 순간 빛
        if(t>=tfl&&t<te+.2){const f=cl((t-tfl)/TT.flip),fm=Math.exp(-Math.pow((f-.5)*7,2));glow(cx,cy,280,'#fff',fm*.9);rays(cx,cy,440,'#fff',16,t*3,fm*.6,.03)}
        // 공개 폭발
        if(t>=te){const w=t-te;for(let i=0;i<4;i++)ring(cx,cy,ea((w-i*.06)/.9)*360,8-i*1.6,'#fff3a0',cl(1-w/1.1),1);
          rays(cx,cy,470,tier===3?GOLD:col,tier===3?22:14,w*.8,.42*K*cl(1.2-w*.25),.04);
          const BN=Math.round(30+60*K),R2=mk(77);for(let i=0;i<BN;i++){const a=R2()*6.2832,d=ea(w/1.2)*(70+R2()*250),yy=cy+Math.sin(a)*d*.95+Math.max(0,w-.6)*40*R2();spark(cx+Math.cos(a)*d,yy,3+R2()*9,['#fff','#ffe58a','#ff9ad0','#9fe6ff'][i%4],cl(1.1-w*.35)*(.5+.5*Math.abs(Math.sin(w*6+i))),w*4+i)}
          if(tier>1){const fl=Math.exp(-w*2.2);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fl;x.fillStyle='#fff';x.fillRect(-200,cy-2,760,4);x.restore();for(let i=1;i<6;i++)glow(cx-(i-3)*70,cy+(i-3)*28,14+i*6,['#ff9ad0','#9fe6ff','#ffe58a'][i%3],fl*.8)}
          for(let i=0;i<24;i++){const a=R2()*6.2832,d=40+R2()*240;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.22*Math.abs(Math.sin(w*3+i))*K;x.fillStyle=['#ffe58a','#9fe6ff','#ff9ad0'][i%3];x.beginPath();x.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,8+R2()*16,0,7);x.fill();x.restore()}}}
      if(flashA>0){x.fillStyle='rgba(255,255,255,'+flashA+')';x.fillRect(-300,-300,960,1240)}
      vign(.55);bloom(.32)}
    /* --- 카드(DOM) 위치·뒤집기 --- */
    function cardUpdate(t){const post=t>=tf;if(!post){fc.style.opacity=0;return}
      const rk=ea((t-tr)/(TT.rise*.7)),f=cl((t-tfl)/TT.flip),ang=sm(0,1,f)*180,lift=Math.sin(f*3.1416)*(.4*30*S),zs=1+Math.sin(f*3.1416)*.18;
      const hov=t<tfl?Math.sin(t*5)*4*S*sm(0,.6,t-tr):0,wob=t<tfl?Math.sin((t-tr)*22)*2.3*sm(th,tfl,t):0;
      const startY=(.72*640-.42*640-50)*S,y=lerp(startY,0,rk)+hov-lift;
      fc.style.opacity=cl((t-tr)*4);fc.style.transform='translate(-50%,-50%) translateY('+y.toFixed(1)+'px) rotate('+wob.toFixed(2)+'deg) scale('+(lerp(.5,1,rk)*zs).toFixed(3)+')';
      fin.style.transform='rotateY('+ang.toFixed(1)+'deg)'}
    function tick(now){if(dead)return;let t=(now-T0)/1000;if(reduce)t=Math.max(t,te);
      frame(t);cardUpdate(t);
      if(t>=tr&&!fired.back){fired.back=1;G.audio&&0;try{G.audio.sfx('tap')}catch(e){}}
      if(t>=tfl&&!fired.flip){fired.flip=1;try{G.audio.sfx('whoosh')}catch(e){}}
      if(t>=te&&!fired.rev){fired.rev=1;try{G.audio.sfx(tier===3?'sparkle':'ok');tier===3&&G.audio.fanfare();G.audio.vib(tier===3?[40,30,80]:20)}catch(e){}host.classList.add('revealed')}
      if(t>=te+.25&&!fired.ban){fired.ban=1;ban.classList.add('on')}
      if(t>=tdone&&!done){done=true;host.classList.add('done');opts.onEnd&&opts.onEnd(api)}
      raf=requestAnimationFrame(tick)}
    try{G.audio.sfx('whoosh');G.audio.vib(30)}catch(e){}
    raf=requestAnimationFrame(tick);
    host.addEventListener('click',e=>{if(e.target.closest('button'))return;const t=(performance.now()-T0)/1000;if(t<te-.05){T0-=(te-t)*1000}});
    const api={host,acts,stop(){dead=true;cancelAnimationFrame(raf);window.removeEventListener('resize',size)},remove(){api.stop();host.remove()},
      hideFx(){cv.style.display='none';fc.style.display='none';ban.style.display='none';host.classList.add('plain')}};
    return api}
  return{play}
})();
