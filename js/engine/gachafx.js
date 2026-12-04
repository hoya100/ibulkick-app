/* ===== 뽑기 연출 엔진: 워프 → 섬광 → 소환진 위 카드 뒷면 → 두근 → 뒤집기 → 공개 =====
   배경 효과는 캔버스, 카드·띠는 DOM(3D 뒤집기). 등급(1~3)에 따라 길이·색·강도가 달라진다. */
G.engine.gachaFx=(function(){
  const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ea=t=>1-Math.pow(1-cl(t),3),sm=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t;
  const mk=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
  const TCOL={1:'#8fd0ff',2:'#c9a0ff',3:'#ffd36a'},TM={1:{warp:.9,flash:.25,rise:.8,hold:.5,flip:.55},2:{warp:1.6,flash:.3,rise:1.1,hold:.8,flip:.65},3:{warp:1.6,flash:.3,rise:1.1,hold:1.7,flip:.8}};
  const KK={1:.45,2:.75,3:1};
  const PAL={1:{neb:['#1c3a68','#2a5a8a','#183050','#3a6aa8'],wc:t=>'#9fd8ff',conf:['#ffffff','#bfe4ff','#8fd0ff']},
    2:{neb:['#4a2090','#a02a80','#6a3ad0','#c04aa0'],wc:(t,tw)=>t<tw*.5?'#c9a0ff':'#ff9ad8',conf:['#ff9ad8','#c9a0ff','#ffd0f0','#9fe6ff']},
    3:{neb:['#4a2090','#a02a80','#6a3ad0','#c04aa0'],wc:(t,tw)=>t<tw*.5?'#c9a0ff':'#ff9ad8',conf:['#ffd36a','#fff3b0','#ff7aa8','#7ad8ff','#b890ff']}};
  const NEBG=['#a06a10','#c08a20','#6a3ad0','#ffd36a'];
  let COIN=null;function coin(){if(COIN)return COIN;const o=COIN=document.createElement('canvas');o.width=o.height=32;const g=o.getContext('2d'),r=g.createRadialGradient(13,13,1,16,16,14);r.addColorStop(0,'#fffbd0');r.addColorStop(.6,'#ffd36a');r.addColorStop(1,'#b87a14');g.fillStyle=r;g.strokeStyle='#8a5a10';g.lineWidth=2;g.beginPath();g.arc(16,16,13,0,7);g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.beginPath();g.arc(16,16,8,0,7);g.stroke();return o}
  const BACK='<svg viewBox="-70 -70 140 140" class="fc-em"><circle r="48" fill="none" stroke="#ffe58a" stroke-width="4"/><circle r="56" fill="none" stroke="#ffe58a" stroke-width="2"/>'+Array.from({length:24},(_,i)=>{const a=i/24*6.2832;return '<path d="M'+Math.cos(a)*56+' '+Math.sin(a)*56+'L'+Math.cos(a)*63+' '+Math.sin(a)*63+'" stroke="#ffe58a" stroke-width="2"/>'}).join('')+'<g stroke="#ffe58a" stroke-width="4" stroke-linecap="round" fill="#ffe58a"><path d="M0-30V28M-16 30H16M-28-18H28" fill="none"/><path d="M-28-18L-38 6M-28-18L-18 6M28-18L38 6M28-18L18 6" stroke-width="2" fill="none"/><path d="M-39 8a11 11 0 0022 0zM17 8a11 11 0 0022 0z" stroke="none"/><circle cy="-34" r="5" stroke="none"/></g></svg>';
  const STAR1='<svg class="fs" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.9 7.5.8-5.6 5.1 1.6 7.4L12 18.1 5.4 22l1.6-7.4L1.4 9.5l7.5-.8z" fill="currentColor" stroke="#6a3a04" stroke-width="1.2" stroke-linejoin="round"/></svg>';
  const STR=n=>STAR1.repeat(n);
  /* opts:{tier, name, kind, icon(문자열), isNew, onEnd(api), host}  */
  function play(opts){
    const tier=opts.tier||1,TT=TM[tier],col0=TCOL[tier],reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
    const tw=TT.warp,tf=tw,tr=tw+TT.flash,th=tr+TT.rise,tfl=th+TT.hold,te=tfl+TT.flip,tdone=te+1.0;
    const tg=tier===3?th+.85:0;let K=KK[tier],col=col0;
    const host=document.createElement('div');host.className='gfx t'+tier+(tier===3?' fake':'');if(opts.tint)host.style.setProperty('--tint',opts.tint);
    const SPK=['w1','w2','w3','w4','w5','w6'].map(c=>'<b class="tw '+c+'">✦</b>').join('');
    const CORN=[1,2,3,4].map(c=>'<i class="cn c'+c+'"></i>').join('');
    const LAUR=side=>'<svg class="bn-lr '+side+'" viewBox="0 0 60 40">'+Array.from({length:7},(_,i)=>'<ellipse cx="'+(8+i*7.4)+'" cy="'+(30-Math.sin(i/6*1.4)*20)+'" rx="7" ry="3" transform="rotate('+(-70+i*10)+' '+(8+i*7.4)+' '+(30-Math.sin(i/6*1.4)*20)+')" fill="currentColor"/>').join('')+'<path d="M2 36Q30 36 56 8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
    host.innerHTML='<canvas></canvas><div class="fc"><div class="fc-in"><i class="fc-e e1"></i><i class="fc-e e2"></i><i class="fc-e e3"></i>'
      +'<div class="fc-b"><div class="fr"><div class="pn bk-pn"><i class="bk-pat"></i><i class="bk-glow"></i><i class="bk-ring r1"></i><i class="bk-ring r2"></i>'+BACK+'<em class="bk-t">JUSTICE</em><em class="bk-b">이불킥 법정</em><i class="fc-foil"></i><i class="fc-sh"></i></div>'+CORN+'</div></div>'
      +'<div class="fc-f"><div class="fr"><div class="ft-st"><span>'+STR(tier)+'</span></div><div class="pn ft-art'+(opts.sub?' has-sub':'')+'"><i class="fc-rays"></i><i class="fc-halo"></i><i class="ft-floor"></i><i class="ft-ped"></i><i class="ft-orb"><b>✦</b><b>✦</b><b>✦</b><b>✦</b></i><div class="ft-med"><i class="ft-ring"></i><i class="ft-ring r2"></i><div class="fc-ic">'+opts.icon+'</div></div>'+SPK+(opts.sub?'<em class="ft-sub">'+opts.sub+'</em>':'')+'<i class="fc-foil"></i></div><div class="ft-nm"><span>'+(opts.kind||'')+'</span></div>'+CORN+'<i class="fc-holo"></i><i class="fc-sh"></i></div></div></div>'+(opts.isNew?'<b class="fc-new">NEW!</b>':'')+'<i class="fc-cr"></i></div>'
      +'<div class="gfx-ban">'+LAUR('l')+'<i class="bn-ln l"></i><div class="bn-plate"><div class="bn-in"><em>'+STR(tier)+'</em><span>'+opts.name+'</span></div></div><i class="bn-ln r"></i>'+LAUR('r')+'</div><div class="gfx-acts"></div><div class="gfx-skip">화면을 누르면 건너뛰기</div>';
    (opts.host||document.body).appendChild(host);
    const cv=host.querySelector('canvas'),x=cv.getContext('2d'),fc=host.querySelector('.fc'),fin=host.querySelector('.fc-in'),ban=host.querySelector('.gfx-ban'),acts=host.querySelector('.gfx-acts');
    const small=document.createElement('canvas'),sx=small.getContext('2d'),tiny=document.createElement('canvas'),tx=tiny.getContext('2d');
    let Wp=0,Hp=0,S=1,ox=0,oy=0,QM=Math.min(window.devicePixelRatio||1,1.5),lastN=0,slow=0,T0=performance.now(),raf=0,dead=false,done=false,fired={};
    function size(){const r=host.getBoundingClientRect(),q=QM;Wp=r.width;Hp=r.height;cv.width=Math.round(Wp*q);cv.height=Math.round(Hp*q);S=Math.min(Wp/360,Hp/640,2.2);ox=(Wp-360*S)/2;oy=(Hp-640*S)/2;small.width=Math.max(8,Math.round(cv.width/6));small.height=Math.max(8,Math.round(cv.height/6));tiny.width=Math.max(4,Math.round(cv.width/18));tiny.height=Math.max(4,Math.round(cv.height/18));
      host.style.setProperty('--s',S);fc.style.top=(oy+.42*640*S)+'px';ban.style.top=(oy+.745*640*S)+'px';cv.q=q}
    size();window.addEventListener('resize',size);
    /* --- 그리기 도구(논리 좌표 360×640) --- */
    const GS={};function gsp(c){let o=GS[c];if(!o){o=GS[c]=document.createElement('canvas');o.width=o.height=64;const g=o.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)}return o}
    function glow(cx,cy,r,c,a){a=cl(a);if(a<.01||r<.5)return;x.globalAlpha=a;x.globalCompositeOperation='lighter';x.drawImage(gsp(c),cx-r,cy-r,r*2,r*2);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
    function rays(cx,cy,len,c,n,rot,a,wid){x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=cl(a);x.globalCompositeOperation='lighter';for(let i=0;i<n;i++){x.rotate(6.2832/n);const g=x.createLinearGradient(0,0,len,0);g.addColorStop(0,c);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(len,-len*wid);x.lineTo(len,len*wid);x.fill()}x.restore()}
    function spark(cx,cy,r,c,a,rot){x.save();x.translate(cx,cy);x.rotate(rot||0);x.globalAlpha=cl(a);x.globalCompositeOperation='lighter';x.fillStyle=c;x.beginPath();for(let i=0;i<4;i++){x.rotate(1.5708);x.moveTo(0,0);x.quadraticCurveTo(r*.12,-r*.12,0,-r);x.quadraticCurveTo(-r*.12,-r*.12,0,0)}x.fill();x.restore();glow(cx,cy,r*.6,c,a*.7)}
    function ring(cx,cy,r,w,c,a,sy){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.globalCompositeOperation='lighter';x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.ellipse(cx,cy,Math.max(.1,r),Math.max(.1,r*sy),0,0,7);x.stroke();x.restore()}
    function vign(a){const g=x.createRadialGradient(180,320,160,180,320,470);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+a+')');x.fillStyle=g;x.fillRect(-200,-200,760,1040)}
    function bloom(a){sx.clearRect(0,0,small.width,small.height);sx.drawImage(cv,0,0,small.width,small.height);tx.clearRect(0,0,tiny.width,tiny.height);tx.drawImage(small,0,0,tiny.width,tiny.height);x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.imageSmoothingEnabled=true;x.globalAlpha=a;x.drawImage(small,0,0,cv.width,cv.height);x.globalAlpha=a*1.4;x.drawImage(tiny,0,0,cv.width,cv.height);x.restore()}
    const PL={};function pil(c){let o=PL[c];if(!o){o=PL[c]=document.createElement('canvas');o.width=48;o.height=96;const g=o.getContext('2d'),gh=g.createLinearGradient(0,0,48,0);gh.addColorStop(0,'rgba(0,0,0,0)');gh.addColorStop(.5,c);gh.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gh;g.fillRect(0,0,48,96);g.globalCompositeOperation='destination-in';const gv=g.createLinearGradient(0,0,0,96);gv.addColorStop(0,'rgba(0,0,0,0)');gv.addColorStop(1,'rgba(0,0,0,.34)');g.fillStyle=gv;g.fillRect(0,0,48,96)}return o}
    const GOLD=TCOL[3];
    function frame(t){const q=cv.q;const sk=Math.max((tier>1&&t>=te&&t<te+.5)?(tier===3?10:4)*Math.exp(-(t-te)*8):0,(tier===3&&t>=tg&&t<tfl)?1.6*sm(tg,tfl,t):0),sr=mk(Math.floor(t*60)+3);x.setTransform(q*S,0,0,q*S,q*ox+(sr()-.5)*2*sk*q*S,q*oy+(sr()-.5)*2*sk*q*S);x.clearRect(-ox/S-5,-oy/S-5,Wp/S+10,Hp/S+10);
      const pre=tier===3&&t<tg;col=pre?TCOL[2]:col0;K=pre?KK[2]:KK[tier];
      const cx=180,cy=.42*640,fy=.72*640,R=mk(11);
      const wc=t<tw*.3?'#9fd8ff':t<tw*.55?'#d6b0ff':'#ffe58a',fc0=PAL[tier].wc(t,tw);
      const flashA=sm(tf-.06,tf+.06,t)*(1-sm(tf+.06,tr+.3,t));
      // 배경
      x.fillStyle='#03030c';x.fillRect(-300,-300,960,1240);
      const post=t>=tf;const nc=post?col:fc0;
      x.save();x.translate(cx,cy);x.rotate(t*.35);for(let i=0;i<7;i++){const a=i/7*6.2832;glow(Math.cos(a)*120,Math.sin(a)*120,180,(tier===3&&t>=tg?NEBG:PAL[tier].neb)[i%4],(.2+.2*sm(0,tw,t))*(post?.9:1))}x.restore();
      for(let i=0;i<60;i++){const rx=R()*360,ry=R()*640;spark(rx,ry,1+R()*2,'#fff',.12+.5*Math.abs(Math.sin(t*3+i)),0)}
      // 워프
      if(t<tr){const p=cl(t/tw),sp=Math.pow(p,2.2),fade=1-sm(tf,tr,t);glow(cx,cy,300,fc0,(.25+.6*p)*fade);
        for(let i=0;i<50;i++){const a=R()*6.2832,d=30+((t*(40+R()*60)*(1+sp*6)+R()*400)%420);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.35*fade;x.strokeStyle=fc0;x.lineWidth=.8;x.beginPath();x.moveTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d);x.lineTo(cx+Math.cos(a)*(d+4+sp*40),cy+Math.sin(a)*(d+4+sp*40));x.stroke();x.restore()}
        const N=Math.round((tier===1?55:110)+110*K);x.save();x.globalCompositeOperation='lighter';x.lineCap='round';x.globalAlpha=fade*.5;x.strokeStyle=fc0;x.lineWidth=1.4+sp;x.beginPath();let hd=[];for(let i=0;i<N;i++){const a=R()*6.2832+Math.sin(t*3+i)*.01,r0=8+R()*60,v=60+R()*360,head=r0+v*sp*4.8*(1.1-R()*.2),len=cl(sp*260*R()+8,0,380),tail=Math.max(r0,head-len),ca=Math.cos(a),sa=Math.sin(a);x.moveTo(cx+ca*tail,cy+sa*tail);x.lineTo(cx+ca*head,cy+sa*head);hd.push(cx+ca*(head-len*.35),cy+sa*(head-len*.35),cx+ca*head,cy+sa*head)}x.stroke();x.globalAlpha=fade;x.strokeStyle='#fff';x.lineWidth=2.2+sp*1.6;x.beginPath();for(let i=0;i<hd.length;i+=4){if((i>>2)%3)continue;x.moveTo(hd[i],hd[i+1]);x.lineTo(hd[i+2],hd[i+3])}x.stroke();x.restore();
        for(let i=0;i<6;i++){const ph=(t*2.6+i/6)%1;ring(cx,cy,ph*350,2+sp*3,fc0,(1-ph)*.6*sm(.05,.35,t)*fade,1)}
        x.save();x.translate(cx,cy);x.rotate(t*9);x.globalCompositeOperation='lighter';x.globalAlpha=(tier>1?.5:0)*sm(.1,tw*.5,t)*fade;x.strokeStyle=fc0;x.lineWidth=3;for(let k=0;k<3;k++){x.rotate(6.2832/3);x.beginPath();for(let s=0;s<=40;s++){const rr=s*4+20*sp,aa=s*.16;x.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr)}x.stroke()}x.restore();
        glow(cx,cy,30+sp*130,'#fff',(.4+sp*.6)*fade)}
      // 소환진 + 기둥 (섬광 이후)
      if(post){const u=t-tf,gr=ea(u/.9),spin=u*(2+sm(0,2,u)*5);
        glow(cx,fy,300,col,(.35+.35*sm(0,1,u))*gr);
        x.save();const g=x.createRadialGradient(cx,fy,10,cx,fy,300);g.addColorStop(0,'rgba(60,40,130,.8)');g.addColorStop(1,'rgba(10,8,32,0)');x.globalAlpha=gr;x.fillStyle=g;x.fillRect(-200,fy-30,760,400);x.restore();
        const rr=[196,170,132,96,56];for(let i=(tier===1?2:0);i<5;i++){const rad=rr[i]*gr;ring(cx,fy,rad,i%2?2.5:4,col,.95,.34);ring(cx,fy,rad*1.015,9,col,.18,.34);
          x.save();x.translate(cx,fy);x.scale(1,.34);x.rotate(spin*(i%2?-1:1)*(.5+i*.22));x.globalCompositeOperation='lighter';x.strokeStyle=col;x.fillStyle=col;x.lineWidth=2;const n=[60,30,16,8,5][i];
          for(let k=0;k<n;k++){const a=k/n*6.2832;x.beginPath();x.moveTo(Math.cos(a)*(rad-7),Math.sin(a)*(rad-7));x.lineTo(Math.cos(a)*(rad+(k%2?2:9)),Math.sin(a)*(rad+(k%2?2:9)));x.stroke()}
          if(i===1){x.font='900 15px "Jua","Noto Sans CJK KR",sans-serif';x.textAlign='center';x.textBaseline='middle';const gl='判決法廷無罪有罪證據辯護';for(let k=0;k<12;k++){const a=k/12*6.2832;x.save();x.translate(Math.cos(a)*(rad-17),Math.sin(a)*(rad-17));x.rotate(a+1.5708);x.fillText(gl[k],0,0);x.restore()}}
          if(i===2){x.save();x.globalAlpha=.1;x.fillStyle=col;x.beginPath();for(let k=0;k<6;k++){const a=k*1.0472;x.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}x.fill();x.restore()}if(i===2||i===4){const m=i===2?6:5;x.beginPath();for(let k=0;k<=m;k++){const a=k*6.2832*(i===4?2:1)/m;x.lineTo(Math.cos(a)*rad,Math.sin(a)*rad)}x.stroke()}x.restore()}
        if(tier===3&&!pre){ring(cx,fy,214*gr,2.5,col,.9,.34);ring(cx,fy,228*gr,7,col,.22,.34);x.save();x.translate(cx,fy);x.scale(1,.34);x.rotate(-spin*.4);x.globalCompositeOperation='lighter';x.strokeStyle=col;x.globalAlpha=.7;x.lineWidth=2;x.beginPath();for(let k=0;k<=8;k++){const a=k*6.2832*3/8;x.lineTo(Math.cos(a)*205*gr,Math.sin(a)*205*gr)}x.stroke();x.restore()}
        // 기둥
        if(tier>1){const pl=sm(0,.7,u)*(1-.4*sm(te,te+.6,t));x.save();x.globalCompositeOperation='lighter';
          for(let k=0;k<3;k++){const pw=(20+k*22)+pl*(26+k*20)*K,wob=Math.sin(t*2+k)*6;x.globalAlpha=pl*(.9-.2*k);x.drawImage(pil(k?col:'#fff'),cx-pw+wob,0,pw*2,fy)}
          x.restore()}
        // 위에서 내려오는 은은한 빛줄기
        x.save();x.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const bx=40+i*70+Math.sin(t*.6+i)*25,g3=x.createLinearGradient(bx-30,0,bx+30,0);g3.addColorStop(0,'rgba(0,0,0,0)');g3.addColorStop(.5,col);g3.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g3;x.globalAlpha=.07*sm(0,1,u);x.save();x.translate(bx,0);x.rotate(-.35);x.translate(-bx,0);x.fillRect(bx-30,-100,60,820);x.restore()}x.restore();
        // 안개
        for(let i=0;i<6;i++)glow(((i*97+t*14)%460)-50,600+Math.sin(t+i)*20,130,col,.2*sm(0,1,u));
        for(let i=0;i<46;i++){const a=t*3.2+i*.34,yy=fy-((i*15+t*80)%520),rr=70+Math.sin(i*.5)*18;const vis=sm(0,.8,u)*cl(1-(fy-yy)/560);spark(cx+Math.cos(a)*rr,yy+Math.sin(a)*rr*.3,2.5+(i%3),col,vis*(.4+.5*Math.sin(a)*.5+.25),a)}
        x.save();x.font='900 16px "Jua","Noto Sans CJK KR",sans-serif';x.textAlign='center';x.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const a=R()*6.2832,rd=40+R()*130,py=fy-((t*50*(.5+R())+R()*300)%420);x.globalAlpha=.55*sm(0,.8,u)*cl(1-(fy-py)/420);x.fillStyle=col;x.fillText('判決法廷無罪有罪證據辯護'[i%12],cx+Math.cos(a)*rd,py)}x.restore();
        rays(cx,cy,400,col,14,spin*.15,(.2+.15*sm(th,tfl,t))*K,.03);
        // 상승 입자
        const PN=Math.round(40+50*K);for(let i=0;i<PN;i++){const a=R()*6.2832,rd=R()*150*gr,sp2=60+R()*220,ph=R(),py=fy+Math.sin(a)*rd*.34-((t*sp2*1.7+ph*400)%(fy+30));spark(cx+Math.cos(a)*rd+Math.sin(t*6+i)*6,py,2+R()*5,col,.3+.7*R()*gr,0)}
        // ★★★ 반전: 자수정이 금빛으로
        if(tier===3&&t>=tg){const gu=t-tg;for(let i=0;i<4;i++)ring(cx,fy,ea((gu-i*.08)/.7)*380,9-i*2,i%2?'#fff3a0':GOLD,cl(1-gu/.9)*.95,.34);glow(cx,cy,300+gu*120,GOLD,Math.exp(-gu*2.2)*.9);glow(cx,fy,260,'#fff',Math.exp(-gu*6)*.8);rays(cx,cy,460,GOLD,18,gu*1.2,(.35*Math.exp(-gu*1.2)+.12)*cl(gu*8),.03);const GR=mk(5);for(let i=0;i<40;i++){const a=GR()*6.2832,d=ea(gu/1.1)*(60+GR()*230);spark(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.9,3+GR()*7,i%2?'#fff3a0':GOLD,cl(1-gu*.9),gu*3+i)}}
        // 충격파(섬광 직후)
        for(let i=0;i<3;i++)ring(cx,fy,ea((u-i*.07)/.9)*340,6-i*1.5,col,cl(1-u/1.1)*.9,.34);
        // 두근두근: 카드 주위 맥박 + 가장자리 비네트
        if(t>th&&t<tfl){const pu=sm(th,tfl,t);ring(cx,cy,175+pu*30,3+pu*9,col,(.2+.5*pu)*Math.abs(Math.sin((t-th)*(8+pu*14))),1);ring(cx,cy,190+pu*60,2,col,.25*pu,1)}
        // 뒤집는 순간 빛
        if(t>=tfl&&t<te+.2){const f=cl((t-tfl)/TT.flip),fm=Math.exp(-Math.pow((f-.5)*7,2));glow(cx,cy,280,'#fff',fm*.9);rays(cx,cy,440,'#fff',16,t*3,fm*.6,.03)}
        // 공개 폭발
        if(t>=te){const w=t-te;for(let i=0;i<4;i++)ring(cx,cy,ea((w-i*.06)/.9)*360,8-i*1.6,'#fff3a0',cl(1-w/1.1),1);
          spark(cx,cy,300*cl(1.2-w*.9)*K,'#fff',cl(1-w*.8),0);spark(cx,cy,220*cl(1.2-w*.9)*K,col,cl(1-w*.7),.785);for(let i=0;i<10;i++){const a=i/10*6.2832+.3,L=ea(w/.5)*(120+R()*140);x.save();x.globalCompositeOperation='lighter';x.strokeStyle=col;x.globalAlpha=cl(1-w*.9);x.lineWidth=2.5;x.beginPath();let px=cx,py=fy;x.moveTo(px,py);for(let k=1;k<=5;k++){px=cx+Math.cos(a)*L*k/5+(R()-.5)*14;py=fy+Math.sin(a)*L*k/5*.34;x.lineTo(px,py)}x.stroke();x.restore()}
          rays(cx,cy,470,col,tier===3?22:14,w*.8,.42*K*cl(1.2-w*.25),.04);
          const BN=Math.round(30+60*K),R2=mk(77);for(let i=0;i<BN;i++){const a=R2()*6.2832,d=ea(w/1.2)*(70+R2()*250),yy=cy+Math.sin(a)*d*.95+Math.max(0,w-.6)*40*R2();spark(cx+Math.cos(a)*d,yy,3+R2()*9,['#fff','#ffe58a','#ff9ad0','#9fe6ff'][i%4],cl(1.1-w*.35)*(.5+.5*Math.abs(Math.sin(w*6+i))),w*4+i)}
          if(tier>1){const CF=mk(31),pal=PAL[tier].conf,mx=tier===3?5.5:4.5;for(let i=0;i<Math.round(90*K);i++){const px=CF()*360,py=w*(tier===2?(80+CF()*110):(120+CF()*180))-40-CF()*200,sw=Math.sin(w*5+i)*.9;if(py<-20||py>700||w>mx)continue;x.save();x.translate(px+Math.sin(w*2+i)*(tier===2?24:14),py);x.rotate(w*(tier===2?1.6:3)+i);x.globalAlpha=cl(1-w/mx);
            if(tier===3&&i%3===0){x.scale(1,Math.abs(sw)+.15);x.drawImage(coin(),-7,-7,14,14)}
            else if(tier===2){x.fillStyle=pal[i%pal.length];x.beginPath();x.ellipse(0,0,4,9,0,0,7);x.fill()}
            else{x.scale(1,sw);x.fillStyle=pal[i%pal.length];x.fillRect(-4,-6,8,12)}x.restore()}
          const fl=Math.exp(-w*2.2);x.save();x.globalCompositeOperation='lighter';x.globalAlpha=fl;x.fillStyle='#fff';x.fillRect(-200,cy-2,760,4);x.restore();for(let i=1;i<6;i++)glow(cx-(i-3)*70,cy+(i-3)*28,14+i*6,['#ff9ad0','#9fe6ff','#ffe58a'][i%3],fl*.8)}
          for(let i=0;i<24;i++){const a=R2()*6.2832,d=40+R2()*240;x.save();x.globalCompositeOperation='lighter';x.globalAlpha=.22*Math.abs(Math.sin(w*3+i))*K;x.fillStyle=['#ffe58a','#9fe6ff','#ff9ad0'][i%3];x.beginPath();x.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,8+R2()*16,0,7);x.fill();x.restore()}}}
      if(tier===3){const b=sm(tg,tg+.3,t)*(1-sm(te,te+.4,t))*44;if(b>0){x.fillStyle='#000';x.fillRect(-300,-300,960,300+b);x.fillRect(-300,640-b,960,300)}if(t>=te&&t<te+.28){x.fillStyle='rgba(255,246,210,'+(1-(t-te)/.28)*.75+')';x.fillRect(-300,-300,960,1240)}}
      let fa=flashA;if(tier===3&&t>=tg){const gu=t-tg;fa=Math.max(fa,Math.exp(-gu*9)*.75*cl(gu*30))}if(fa>0){x.fillStyle='rgba(255,'+(tier===3&&t>=tg?248:255)+','+(tier===3&&t>=tg?210:255)+','+fa+')';x.fillRect(-300,-300,960,1240)}
      vign(.6);bloom(.42)}
    /* --- 카드(DOM) 위치·뒤집기 --- */
    function cardUpdate(t){const post=t>=tf;if(!post){fc.style.opacity=0;return}
      const rk=ea((t-tr)/(TT.rise*.7)),f=cl((t-tfl)/TT.flip),ang=sm(0,1,f)*180,lift=Math.sin(f*3.1416)*(.4*30*S),zs=1+Math.sin(f*3.1416)*.18;
      const hov=t<tfl?Math.sin(t*5)*4*S*sm(0,.6,t-tr):0,wob=t<tfl?Math.sin((t-tr)*22)*2.3*sm(th,tfl,t):0;
      const startY=(.72*640-.42*640-50)*S,y=lerp(startY,0,rk)+hov-lift;
      fc.style.opacity=cl((t-tr)*4);fc.style.transform='translate(-50%,-50%) translateY('+y.toFixed(1)+'px) rotate('+wob.toFixed(2)+'deg) scale('+(lerp(.5,1,rk)*zs).toFixed(3)+')';
      fin.style.transform='rotateY('+ang.toFixed(1)+'deg)'}
    function tick(now){if(dead)return;let t=(now-T0)/1000;if(reduce)t=Math.max(t,te);
      frame(t);cardUpdate(t);{const w2=t-te;cv.style.transform=w2>0?'scale('+(1+.07*Math.exp(-w2*7)).toFixed(4)+')':'';fc.parentNode.style.setProperty('--pun',w2>0?(.045*Math.exp(-w2*7)).toFixed(4):0)}
      if(tier===3&&t>=tg&&!fired.gold){fired.gold=1;host.classList.remove('fake');try{G.audio.sfx('sparkle');G.audio.vib([20,30,40])}catch(e){}}
      if(!reduce&&t<te+1){if(lastN){const dt=now-lastN;slow=dt>24?slow+1:Math.max(0,slow-.25);if(slow>14&&QM>.8){QM=Math.max(.75,QM-.25);slow=0;size()}}lastN=now}
      if(t>=tr&&!fired.back){fired.back=1;G.audio&&0;try{G.audio.sfx('tap')}catch(e){}}
      if(t>=tfl&&!fired.flip){fired.flip=1;try{G.audio.sfx('whoosh')}catch(e){}}
      if(t>=te&&!fired.rev){fired.rev=1;try{G.audio.sfx(tier===3?'sparkle':'ok');tier===3&&G.audio.fanfare();G.audio.vib(tier===3?[40,30,80]:20)}catch(e){}host.classList.add('revealed');if(opts.dup){const d=document.createElement('div');d.className='fc-dup';d.innerHTML=G.pic('coin',0,opts.dup)+'<b>+'+opts.dup+'</b>';fc.appendChild(d)}}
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
