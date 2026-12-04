/* 스토리(프롤로그 이후 1인칭 이야기): 이불 속 → 명함 → 법원 계단 → 문 → 법정(세 사람 소개) → 다짐. 앞부분은 그림 장면(cine), 문이 열린 뒤엔 실제 법정 무대로 이어진다. 데이터는 data/story.js */
G.scene.story=(function(){
  const X={},A=G.audio,D=()=>G.engine.Director,S=()=>G.engine.Stage,dl=()=>G.engine.dialog;
  /* ---- 그림 장면(CSS 일러스트) ---- */
  const SV=(vb,body,extra,par)=>'<svg viewBox="'+vb+'" preserveAspectRatio="'+(par||'xMidYMid slice')+'" style="position:absolute;inset:0;width:100%;height:100%;'+(extra||'')+'">'+body+'</svg>';
  /* 침실: 새벽 3시 7분, 이불 속에서 뒤척이는 장면 */
  const BED=SV('0 0 400 260',
   '<defs><linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a4a"/><stop offset="1" stop-color="#2b2a62"/></linearGradient>'
   +'<linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1240"/><stop offset="1" stop-color="#2c3f96"/></linearGradient>'
   +'<linearGradient id="bf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3326"/><stop offset="1" stop-color="#26180f"/></linearGradient>'
   +'<linearGradient id="bq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b86e8"/><stop offset="1" stop-color="#3a4fb4"/></linearGradient>'
   +'<radialGradient id="bg1" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient>'
   +'<radialGradient id="bg2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff5a5a" stop-opacity=".5"/><stop offset="1" stop-color="#ff5a5a" stop-opacity="0"/></radialGradient>'
   +'<radialGradient id="bvg" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>'
   +'<rect width="400" height="260" fill="url(#bw)"/>'
   +'<g stroke="#ffffff10" stroke-width="1">'+[40,80,120,160,200,240,280,320,360].map(x=>'<line x1="'+x+'" y1="0" x2="'+x+'" y2="170"/>').join('')+'</g>'
   +'<rect x="238" y="22" width="120" height="96" rx="3" fill="#0b0f2e" stroke="#46507f" stroke-width="6"/><rect x="244" y="28" width="108" height="84" fill="url(#bs)"/>'
   +'<g fill="#fff">'+[[252,36],[270,50],[300,34],[330,44],[340,70],[262,74],[318,60],[286,66]].map(q=>'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="1"/>').join('')+'</g>'
   +'<circle cx="326" cy="52" r="12" fill="#fff3b0"/><circle cx="331" cy="49" r="11" fill="#2a3a9a"/><circle cx="326" cy="52" r="34" fill="url(#bg1)"/>'
   +'<path d="M244 112V92h10V80h8V96h8V70h12V100h10V84h8V104h10V88h14V112z" fill="#0a0e2a"/><g fill="#ffd36e">'+[[250,98],[270,80],[284,92],[300,88],[318,96],[332,98]].map(q=>'<rect x="'+q[0]+'" y="'+q[1]+'" width="3" height="3"/>').join('')+'</g>'
   +'<line x1="298" y1="28" x2="298" y2="112" stroke="#46507f" stroke-width="4"/><line x1="244" y1="70" x2="352" y2="70" stroke="#46507f" stroke-width="3"/>'
   +'<path d="M228 18Q246 60 236 122L222 122Q232 60 216 18Z" fill="#5a2f6e" opacity=".9"/><path d="M368 18Q352 60 362 122L376 122Q366 60 380 18Z" fill="#5a2f6e" opacity=".9"/>'
   +'<rect x="40" y="38" width="46" height="60" fill="#20254f" stroke="#3a4278" stroke-width="3"/><rect x="46" y="44" width="34" height="30" fill="#3d4a8e"/><path d="M46 74L58 58L66 66L72 56L80 74Z" fill="#2c3770"/><circle cx="70" cy="52" r="4" fill="#ffd36e"/><rect x="48" y="80" width="30" height="3" fill="#5a63a0"/><rect x="48" y="86" width="22" height="3" fill="#5a63a0"/>'
   +'<rect x="0" y="168" width="400" height="92" fill="url(#bf)"/><rect x="0" y="164" width="400" height="6" fill="#1a1020"/>'
   +'<g stroke="#00000030" stroke-width="1">'+[190,210,232].map(y=>'<line x1="0" y1="'+y+'" x2="400" y2="'+y+'"/>').join('')+'</g>'
   +'<rect x="318" y="136" width="62" height="40" rx="3" fill="#2a1d3a" stroke="#0d0b1c" stroke-width="3"/><rect x="326" y="140" width="46" height="20" fill="#050510" stroke="#3a3f5c" stroke-width="2"/><text x="349" y="156" font-family="monospace" font-weight="900" font-size="15" text-anchor="middle" fill="#ff4d4d">3:07</text><circle cx="349" cy="150" r="46" fill="url(#bg2)"/>'
   +'<rect x="326" y="176" width="46" height="34" fill="#2a1d3a" stroke="#0d0b1c" stroke-width="3"/>'
   +'<rect x="20" y="130" width="12" height="44" fill="#1a1230"/><path d="M12 128L40 128L34 108L18 108Z" fill="#3a2c5c"/>'
   +'<rect x="30" y="150" width="300" height="70" rx="6" fill="#3b2418" stroke="#0d0b1c" stroke-width="4"/><rect x="30" y="118" width="26" height="102" rx="4" fill="#4b2e1e" stroke="#0d0b1c" stroke-width="4"/>'
   +'<rect x="52" y="140" width="84" height="32" rx="14" fill="#f4f1ff" stroke="#0d0b1c" stroke-width="4"/><path d="M60 146Q94 142 128 146" stroke="#cfd6ee" stroke-width="3" fill="none"/>'
   +'<path d="M62 142Q70 118 94 120Q104 128 100 142Z" fill="#6b4a36" stroke="#0d0b1c" stroke-width="3"/>'
   +'<g id="blanket" style="transform-box:fill-box;transform-origin:50% 100%"><path d="M96 150Q104 124 150 130Q200 120 250 128Q300 124 336 152L338 214Q200 226 92 214Z" fill="url(#bq)" stroke="#0d0b1c" stroke-width="4"/>'
   +'<path d="M120 150Q160 144 200 150Q250 146 300 152" stroke="#9fb4ff" stroke-width="3" fill="none" opacity=".6"/><path d="M110 176Q140 168 176 178M214 170Q252 160 296 174M126 198Q170 190 220 200" stroke="#2e3f98" stroke-width="3" fill="none" opacity=".7"/>'
   +'<ellipse cx="170" cy="138" rx="26" ry="14" fill="#7a96f0" opacity=".7"/><ellipse cx="256" cy="140" rx="22" ry="12" fill="#7a96f0" opacity=".6"/></g>'
   +'<rect width="400" height="260" fill="url(#bvg)"/>','','xMidYMid meet');
  const BED_HTML='<div class="bd" style="background:linear-gradient(#141a4a 0 52%,#3a281c 52% 100%)"></div>'+BED+'<div id="fcard" style="position:absolute;left:79%;top:57%;width:11%;aspect-ratio:1.75;background:linear-gradient(135deg,#fffaf0,#f1e6c8);border:2px solid #b18a3c;border-radius:3px;opacity:0;box-shadow:0 6px 10px #0008"></div><div id="think" class="pop" style="font-size:clamp(18px,5vw,28px);top:14%;transition:opacity .4s;text-shadow:0 2px 0 #000">💭 …그 글, 왜 올렸지…</div>';
  /* 명함: 책상 위 스탠드 불빛 아래. 앞면/뒷면을 따로 만들어 뒤집어도 글씨가 거울상이 되지 않게 한다 */
  const CARD_HTML='<div class="bd" style="background:radial-gradient(ellipse at 50% 38%,#4d3a2a 0,#2a1d14 55%,#120b08 100%)"></div>'
   +SV('0 0 400 260','<defs><radialGradient id="lg" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>'
     +'<g stroke="#00000028" stroke-width="2">'+[40,80,120,160,200,240].map(y=>'<line x1="0" y1="'+y+'" x2="400" y2="'+y+'"/>').join('')+'</g><ellipse cx="200" cy="110" rx="190" ry="120" fill="url(#lg)"/>'
     +'<rect x="290" y="150" width="70" height="44" rx="4" fill="#2c3a66" stroke="#0d0b1c" stroke-width="3" transform="rotate(8 325 172)"/><rect x="300" y="160" width="44" height="3" fill="#7a8ac8" transform="rotate(8 325 172)"/><rect x="40" y="170" width="46" height="46" rx="6" fill="#b3402e" stroke="#0d0b1c" stroke-width="3" transform="rotate(-10 62 192)"/><rect x="48" y="180" width="30" height="5" fill="#f6d1c8" transform="rotate(-10 62 192)"/><path d="M330 214L388 190" stroke="#e8c14a" stroke-width="5" stroke-linecap="round"/>')
   +'<div style="position:absolute;left:0;right:0;top:12%;bottom:30%;display:flex;align-items:center;justify-content:center;perspective:900px"><div id="bcard" style="position:relative;width:min(74%,360px);aspect-ratio:1.75;transform-style:preserve-3d;transition:transform .9s cubic-bezier(.3,.1,.2,1);transform:rotate(-3deg);">'
   +'<div style="position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:8px;background:linear-gradient(135deg,#fffaf0,#f1e6c8);border:3px solid #b18a3c;box-shadow:0 14px 14px #0008,inset 0 0 0 5px #fffaf0,inset 0 0 0 7px #d8b45c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#2c1d0a;text-align:center;font-weight:800">'
   +'<div style="font-size:clamp(22px,7vw,36px);line-height:1">⚖️</div><div style="font-size:clamp(15px,4.6vw,24px);letter-spacing:5px;font-weight:900">이불킥 법정</div><div style="width:46%;height:2px;background:linear-gradient(90deg,#0000,#b18a3c,#0000)"></div>'
   +'<div style="font-size:clamp(10px,2.8vw,14px);font-weight:600;color:#5a4426">당신의 흑역사, 무죄로 만들어 드립니다</div><div style="font-size:clamp(10px,2.8vw,14px);color:#8a1f1f">평판 방어 전문 · 변호사 <span id="nm_l"></span></div></div>'
   +'<div style="position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;transform:rotateY(180deg);border-radius:8px;background:repeating-linear-gradient(#f6efd8 0 22px,#e3d7b0 22px 23px);border:3px solid #b18a3c;display:flex;align-items:center;justify-content:center;text-align:center;color:#2a2a6a;font-weight:800;font-size:clamp(14px,4.2vw,22px);line-height:1.7;transform-origin:50% 50%">“오늘 새벽,<br>법원 정문 계단 위에서<br>기다리겠습니다.”<span style="position:absolute;right:12px;bottom:6px;font-size:.6em;color:#8a1f1f">— 한</span></div></div></div>';
  /* 법원: 서울중앙지법을 참고한 원본 일러스트(쌍둥이 줄무늬 탑 + 둥근 청색 상징 + 낮고 넓은 기단) */
  const WIN=(x,y,w,h,cols,rows,c)=>{let o='';for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)o+='<rect x="'+(x+i*(w/cols))+'" y="'+(y+j*(h/rows))+'" width="'+(w/cols*.55)+'" height="'+(h/rows*.62)+'" fill="'+c+'"/>';return o};
  const STRIPE=(x,y,w,h)=>{let o='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#d9dde4"/>';for(let i=0;i<w/6;i++)o+='<rect x="'+(x+2+i*6)+'" y="'+y+'" width="3" height="'+h+'" fill="#56668a"/>';for(let j=0;j<h/16;j++)o+='<rect x="'+x+'" y="'+(y+j*16+13)+'" width="'+w+'" height="2.5" fill="#eceff4"/>';return o+'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="none" stroke="#2c3550" stroke-width="2"/>'};
  const COURT=SV('0 0 400 260',
   '<defs><linearGradient id="cb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3e6ec"/><stop offset="1" stop-color="#b9bfcb"/></linearGradient><radialGradient id="ce" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#4f9be8"/><stop offset="1" stop-color="#1b4a96"/></radialGradient></defs>'
   +'<g fill="#2c3550" opacity=".35"><rect x="0" y="120" width="30" height="100"/><rect x="368" y="110" width="32" height="110"/></g>'
   +'<rect x="150" y="62" width="100" height="108" fill="#cdd2db" stroke="#2c3550" stroke-width="2"/>'+WIN(156,70,88,28,11,2,'#56668a')
   +'<circle cx="200" cy="116" r="25" fill="#e8c35a" stroke="#2c3550" stroke-width="2"/><circle cx="200" cy="116" r="20" fill="url(#ce)"/><text x="200" y="126"  font-family="serif" font-weight="900" text-anchor="middle" fill="#fff" style="font-size:34px">法</text>'
   +STRIPE(88,6,56,164)+STRIPE(256,6,56,164)
   +'<rect x="84" y="2" width="64" height="6" fill="#eef0f5" stroke="#2c3550" stroke-width="2"/><rect x="252" y="2" width="64" height="6" fill="#eef0f5" stroke="#2c3550" stroke-width="2"/>'
   +'<rect x="14" y="120" width="68" height="94" rx="3" fill="url(#cb)" stroke="#2c3550" stroke-width="2"/><rect x="318" y="120" width="68" height="94" rx="3" fill="url(#cb)" stroke="#2c3550" stroke-width="2"/>'
   +WIN(20,130,56,70,5,5,'#56668a')+WIN(324,130,56,70,5,5,'#56668a')
   +'<rect x="70" y="150" width="260" height="64" fill="#d6dae2" stroke="#2c3550" stroke-width="2"/>'+WIN(78,160,56,44,6,3,'#56668a')+WIN(266,160,56,44,6,3,'#56668a')
   +'<rect x="136" y="140" width="128" height="10" fill="#f0f2f6" stroke="#2c3550" stroke-width="2"/><rect x="132" y="150" width="136" height="6" fill="#a8aebb" stroke="#2c3550" stroke-width="1.5"/>'
   +[0,1,2,3,4,5,6,7].map(i=>'<rect x="'+(142+i*16)+'" y="156" width="8" height="58" fill="#f4f5f8" stroke="#2c3550" stroke-width="1.5"/>').join('')
   +'<rect x="178" y="170" width="44" height="44" fill="#1b1d33" stroke="#2c3550" stroke-width="2"/><rect x="198" y="170" width="3" height="44" fill="#6a6f8c"/><rect x="182" y="174" width="15" height="36" fill="#2e3350"/><rect x="203" y="174" width="15" height="36" fill="#2e3350"/>'
   +'<g fill="#e8c35a"><circle cx="100" cy="150" r="0"/></g>'
   +'<g fill="#2f7a3d" stroke="#16381e" stroke-width="1.5"><ellipse cx="46" cy="214" rx="26" ry="14"/><ellipse cx="352" cy="214" rx="26" ry="14"/><ellipse cx="108" cy="216" rx="14" ry="9"/><ellipse cx="292" cy="216" rx="14" ry="9"/></g>','', 'xMidYMax meet');
  const STAIR_HTML=(()=>{const N=9,xl=y=>26-26*y/100,pts=[];let o='';
    const yb=i=>100*Math.pow(i/N,1.55);
    for(let i=0;i<N;i++){const y0=yb(i),y1=yb(i+1),ym=y0+(y1-y0)*.4;
      /* 챌판(세로 면) = 어둡게, 디딤판(가로 면) = 밝게 */
      o+='<polygon points="'+xl(y0)+','+y0+' '+(100-xl(y0))+','+y0+' '+(100-xl(ym))+','+ym+' '+xl(ym)+','+ym+'" fill="'+(i%2?'#b9b09a':'#c4bba4')+'"/>'
        +'<polygon points="'+xl(ym)+','+ym+' '+(100-xl(ym))+','+ym+' '+(100-xl(y1))+','+y1+' '+xl(y1)+','+y1+'" fill="'+(i%2?'#f1eadb':'#ebe3d0')+'"/>'
        +'<line x1="'+xl(y0)+'" y1="'+y0+'" x2="'+(100-xl(y0))+'" y2="'+y0+'" stroke="#fffdf4" stroke-width=".7" vector-effect="non-scaling-stroke"/>'
        +'<line x1="'+xl(ym)+'" y1="'+ym+'" x2="'+(100-xl(ym))+'" y2="'+ym+'" stroke="#8a8068" stroke-width="1.2" vector-effect="non-scaling-stroke" opacity=".6"/>'}
    o='<polygon points="0,0 26,0 0,100" fill="#8e8a82"/><polygon points="100,0 74,0 100,100" fill="#8e8a82"/><polygon points="0,0 26,0 24,0 0,100" fill="#6e6a62"/>'+o
      +'<line x1="26" y1="0" x2="0" y2="100" stroke="#3a3a46" stroke-width="3" vector-effect="non-scaling-stroke"/><line x1="74" y1="0" x2="100" y2="100" stroke="#3a3a46" stroke-width="3" vector-effect="non-scaling-stroke"/>';
    return '<div id="stairs" class="bd" style="top:auto;height:36%;transition:transform .6s;overflow:hidden;background:#6e6a62"><svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%">'+o+'</svg><div class="bd" style="background:linear-gradient(#0000 60%,#0007)"></div></div>'})();
  const ART={
   bed:BED_HTML,
   card:CARD_HTML,
   get court(){return '<img class="bd" src="'+G.engine.courtExtURL()+'" style="object-fit:cover;object-position:50% 70%;inset:auto;top:0;left:50%;transform:translateX(-50%);width:max(100%,calc(100vh*.95));height:100%;max-width:none">'
     +'<div id="doorlight" class="bd" style="opacity:0;background:radial-gradient(circle at 50% 50%,#fff8d6,#ffd36e 55%,#c68b2a);transition:opacity 1.6s"></div>'}
  };

  /* ===== 법정 오리엔테이션 설명판 ===== */
  const RB=(t,b)=>'<div class="bd rdim"></div><div class="rb"><div class="rb-t">'+t+'</div><div class="rb-b">'+b+'</div></div>';
  const RC=(i,ic,h,sub,cls)=>'<div class="rc '+(cls||'')+'" data-i="'+i+'"><b class="rn">'+i+'</b><div class="ri">'+ic+'</div><h4>'+h+'</h4><p>'+sub+'</p></div>';
  const RULE={
   r_flow:RB('📋 재판은 이렇게 흘러요','<div class="rgrid">'+RC(1,'📝','소장 제출','흑역사를 적는다')+RC(2,'⚔️','1막 공방','검사의 공격')+RC(3,'💬','나의 변명','받아치기')+RC(4,'⚔️','2막 공방','더 센 공격')+RC(5,'🔥','최후의 변론','위기 탈출 카드')+RC(6,'🔨','판결','무죄·감형·유죄')+'</div>'),
   r_gauge:RB('🌡️ 유죄 게이지','<div class="gz"><div class="gz-l"><span style="width:30%">무죄 ≤30%</span><span style="width:45%">감형</span><span style="width:25%">유죄 ≥75%</span></div><div class="gz-bar"><i class="g1"></i><i class="g2"></i><i class="g3"></i><div class="nd" style="left:50%"><u></u><em>50%</em></div></div><div class="gz-e"><span>0</span><span class="red">75% 넘으면 유죄</span></div><p class="gz-c">재판은 <b>50%</b>에서 시작해요</p></div>'),
   r_att:RB('🎭 태도 선택 · ⏱ 제한시간','<div class="rgrid g2">'+RC(1,'😏','당당함','통하면 크게 ↓, 허술하면 크게 ↑','hot')+RC(2,'😭','눈물','조금씩, 꾸준히 ↓')+RC(3,'🔍','논리','앞뒤가 맞을수록 효과 ↑')+'<div class="rc tm" data-i="4"><div class="ring"><b>1:30</b></div><h4>답변 제한시간</h4><p>다 지나면 게이지가 껑충!</p></div></div>'),
   r_last:RB('🔥 최후의 변론','<div class="gz"><div class="gz-bar"><i class="g1"></i><i class="g2"></i><i class="g3"></i><div class="nd" style="left:72%"><u></u><em>72%</em></div></div><div class="lastbtn" id="lb">🔥 최후의 변론<small>남은 횟수 1/1</small></div><p class="gz-c">게이지 <b>70%</b> 넘으면 등장 · 법봉이 내려오기 전에!</p></div>'),
   r_rank:RB('🏅 판결과 평판 · 랭크','<div class="rres"><div data-i="1" class="w"><b>⚖️ 무죄</b><em>평판 +30</em></div><div data-i="2" class="m"><b>🤝 감형</b><em>평판 +10</em></div><div data-i="3" class="l"><b>🔨 유죄</b><em>평판 −20</em></div></div><div class="lad" data-i="4"><div class="lad-b"><i style="width:0"></i></div>'+G.cfg.RANKS.map((r,i)=>'<div class="lad-n" data-r="'+i+'"><span>'+r[1]+'</span><small>'+r[2]+'</small><u>'+r[0]+'</u></div>').join('')+'</div><p class="gz-c" data-i="5">내 평판 <b id="repn">100</b> · 쌓이면 랭크가 올라요</p>'),
   r_fee:RB('🎫 선임비','<div class="tks">'+[1,2,3].map(i=>'<div class="tk" data-i="'+i+'">🎫</div>').join('')+'</div><div class="rgrid g2"><div class="rc" data-i="4"><div class="ri">⏳</div><h4>10분마다 +1장</h4><p>최대 3장까지 저절로 충전</p></div><div class="rc" data-i="5"><div class="ri">⚖️</div><h4>재판 1회 = 1장</h4><p>개시할 때 한 장 사용</p></div></div>'),
   r_cast:RB('🪑 법정 편성','<div class="rgrid">'+RC(1,'⚖️','판사','법정의 성격')+RC(2,'🗂️','검사','공격 스타일')+RC(3,'💼','변호사','방어 스타일')+'</div><p class="gz-c" data-i="4">세 자리를 직접 고르고, 모은 캐릭터가 늘수록 조합도 늘어요</p>')
  };
  RULE.r_goal=RB('🎯 오늘의 목표','<div class="rgrid">'+RC(1,'⚖️','무죄 받기','유죄 게이지를 30% 아래로')+RC(2,'🛡️','평판 지키기','판결마다 평판이 오르내려요')+RC(3,'👑','랭크 올리기','끝까지 오르면 이불킥 청정수')+'</div><p class="gz-c" data-i="4">흑역사를 판결로 끝내고, 이불킥에서 졸업하자!</p>');
  RULE.r_crown=RB('👑 최고 랭크','<div class="lad on" data-i="1"><div class="lad-b"><i style="width:0"></i></div>'+G.cfg.RANKS.map((r,i)=>'<div class="lad-n" data-r="'+i+'"><span>'+r[1]+'</span><small>'+r[2]+'</small><u>'+r[0]+'</u></div>').join('')+'</div><p class="gz-c" data-i="2">평판 <b>200</b> 이상이면 <b>이불킥 청정수</b>!</p>');
  Object.assign(ART,RULE);
  let host=null,popEl=null;
  function pop(t){if(!popEl)return;popEl.textContent=t;popEl.classList.remove('on');void popEl.offsetWidth;popEl.classList.add('on')}
  X.play=function(){return new Promise(async resolve=>{const s=S(),d=D(),steps=G.data.storySteps(),C=G.data.cast;let dead=false,sn=0,curV='',curB=null,lastSp='L',lastSh='',shown='';d.noLook=true;
    G.ui.hud(null);G.$('cover').style.opacity=0;
    const scr=G.$('cine');scr.innerHTML='';host=G.el('div','scr','',scr);host.style.cssText='position:absolute;inset:0;background:#000;pointer-events:auto';
    const story=G.el('div','story','',host);
    const art=G.el('div','','',story);art.style.cssText='position:absolute;inset:0';
    const fxl=G.el('div','sfxl','<div class="mote-w">'+Array.from({length:16},(_,i)=>'<i style="left:'+((i*37)%100)+'%;animation-delay:-'+(i*1.3)+'s;animation-duration:'+(9+i%5*2)+'s;width:'+(2+i%3)+'px;height:'+(2+i%3)+'px"></i>').join('')+'</div><div class="lbx t"></div><div class="lbx b"></div>',story);
    const brd=G.el('div','','',story);brd.style.cssText='position:absolute;inset:0;pointer-events:none';
    const fade=G.el('div','fadeb','',story);popEl=G.el('div','sfx','',story);
    const skip=G.el('button','btn sm ghost skipb','스킵 ▶▶',story);
    dl().show();dl().setName('나');
    const ALL=['JUDGE','PROSECUTOR','LAWYER'],RL={J:'JUDGE',P:'PROSECUTOR',L:'LAWYER'};
    const hideStage=()=>{s.stageEl.classList.add('rv');ALL.forEach(r=>s.slots[r].style.opacity=0)};
    const finish=()=>{if(dead)return;dead=true;d.noLook=false;d.abort();host.remove();s.stageEl.classList.remove('rv');ALL.forEach(r=>{s.slots[r].style.transition='';s.slots[r].style.opacity=1});s.shot('WIDE',{dur:'cut'});G.$('cover').style.opacity=0;G.$('vig').style.opacity=0;dl().hide();G.ui.hud(null);resolve()};
    skip.onclick=e=>{e.stopPropagation();finish()};
    let tap=null;const next=()=>new Promise(r=>{tap=r;dl().arrow(true)});
    const onTap=()=>{if(G.paused)return;if(dl().isTyping()){dl().skip();return}if(tap){const r=tap;tap=null;r()}};
    host.addEventListener('click',onTap);dl().node().addEventListener('click',onTap);
    const spk={};spk[C.LAWYER.display]='L';spk[C.PROSECUTOR.display]='P';spk[C.JUDGE.display]='J';
    /* ---- 컷신 그림(art) 장면 ---- */
    function setArt(v){curV=v;host.style.background='#000';hideStage();fxl.classList.add('art');
      art.style.display='block';art.innerHTML='<div id="acam" style="position:absolute;inset:0;transform-origin:50% 50%;transition:transform 2s cubic-bezier(.35,.05,.2,1)">'+ART[v]+'</div>';
      const n=art.querySelector('#nm_l');if(n)n.textContent=C.LAWYER.name;fade.classList.remove('on');void fade.offsetWidth;fade.classList.add('on')}
    function dust(){const w=G.el('div','dustw',Array.from({length:7},(_,i)=>'<i style="left:'+(18+i*11)+'%;animation-delay:'+(i%3)*60+'ms"></i>').join(''),fxl);setTimeout(()=>w.remove(),1100)}
    function cam(a){const el=art.querySelector('#acam');if(!el||!a)return;el.style.transitionDuration=(a[3]||0)+'ms';el.style.transform='scale('+a[2]+') translate('+(50-a[0])+'%,'+(50-a[1])+'%)'}
    /* ---- 무대(진짜 법정) 장면 ---- */
    function enterStage(){curV='st';host.style.background='transparent';art.innerHTML='';art.style.display='none';fxl.classList.remove('art');s.stageEl.classList.remove('rv');
      ALL.forEach(r=>{s.slots[r].style.transition='opacity .6s';s.slots[r].style.opacity=0});shown='';fade.classList.remove('on');void fade.offsetWidth;fade.classList.add('on')}
    const K={J:'JUDGE',P:'PROSECUTOR',L:'LAWYER'};
    function boxOf(spec){const [t,r]=spec.split(':'),asp=s.vw/s.vh;
      if(t==='wide')return s.shots.WIDE();
      if(t==='f')return s.shots[K[r]]();
      if(t==='c')return s.shots[K[r]+'_CLOSE']();
      if(t==='d')return s.shots['DUO_'+r]();
      if(t==='side'){const a=s.anchor(K[r]),mx=s.maxS||2;let w=880*a.k,h=w*.5625,cx,cy=a.head.y+70*a.k;
        if(asp>=1){const wv=Math.max(w,s.vw/mx);cx=a.head.x-wv*.24}
        else{w=700*a.k;const P=s.pad(),eh=s.vh-P.top-P.bottom,se=Math.min(s.vw/w,mx);w=s.vw/se;h=eh/se;cx=a.head.x;cy=a.head.y-(.69*s.vh-(P.top+eh/2))/se}return {cx,cy,w,h}}
      return s.shots.WIDE()}
    function cine(spec,o){o=o||{};const b=boxOf(spec),k=o.k||1.1;
      if(o.glide){s.shot(b,{dur:o.dur||1800,ease:'inOut',angle:o.ang||0});return}
      s.shot(Object.assign({},b,{w:b.w*k,h:b.h*k}),{dur:'cut',angle:o.ang||0});
      s.shot(b,{dur:o.dur||7500,ease:'out',angle:o.ang||0})}
    function showRoles(str){if(str===shown)return;shown=str;ALL.forEach(r=>{s.slots[r].style.opacity=str.indexOf(r[0])>=0?1:0})}
    const DEF={L:'smirk',P:'neutral',J:'neutral'};
    function stageStep(e){const sp=e.w&&spk[e.w]?spk[e.w]:(e.sp||lastSp);if(e.w&&spk[e.w])lastSp=sp;
      showRoles(e.show!=null?e.show:(shown||sp));
      if(e.b!==undefined&&e.b!==curB){curB=e.b;brd.innerHTML=e.b?ART[e.b]:'';brd.style.pointerEvents='none'}
      const spec=e.sh||(curB?'side:'+sp:'f:'+sp),key=spec+(e.ang||0);
      if(key!==lastSh){lastSh=key;cine(spec,{ang:e.ang,k:e.k2,dur:e.dur,glide:e.glide})}
      if(e.show==null||e.show.indexOf(sp)>=0){d.setExpr(RL[sp],e.ex||DEF[sp]);}
      if(e.rx)for(const k in e.rx)d.setExpr(RL[k],e.rx[k]);
      if(e.pose)s.pose(RL[e.pose[0]],e.pose[1]);
      if(e.cmb)d.runCombo(RL[sp],e.cmb);
      return sp}
    function fxdo(x){
      if(/^hl:/.test(x)){const n=+x.slice(3);brd.querySelectorAll('[data-i]').forEach(el=>{const i=+el.dataset.i;el.classList.toggle('on',i<=n);el.classList.toggle('cur',i===n)});A.beep(660+n*60,.07,.05);
        const lb=brd.querySelector('.lad-b i');if(lb&&n>=4){lb.style.width='50%';brd.querySelectorAll('.lad-n').forEach(el=>{if(+el.dataset.r<=2)el.classList.add('hit')});const m=brd.querySelector('.lad-n[data-r="2"]');if(m)m.classList.add('me')}return}
      if(x==='crown'){brd.querySelectorAll('.lad-n').forEach(el=>el.classList.add('hit'));const m=brd.querySelector('.lad-n[data-r="4"]');if(m)m.classList.add('me');const lb=brd.querySelector('.lad-b i');if(lb)lb.style.width='100%';return}
      if(/^needle:/.test(x)){const n=+x.slice(7),nd=brd.querySelector('.nd');if(nd){nd.style.left=n+'%';nd.querySelector('em').textContent=n+'%';nd.className='nd '+(n<=G.cfg.NOT_GUILTY_MAX?'ok':n>=G.cfg.GUILTY_MIN?'bad':'mid')}A.beep(300+n*4,.12,.05);if(n>=G.cfg.GUILTY_MIN){s.shakeIt(6,300);A.sfx('step',0)}return}
      if(x==='pulse'){const b=brd.querySelector('#lb');if(b)b.classList.add('on');A.beep(880,.12,.06);return}
      if(x==='spend'){const t=brd.querySelectorAll('.tk');if(t.length)t[t.length-1].classList.add('used');A.sfx('paper');return}
      if(x==='beep'){A.beep(1200,.08,.05);setTimeout(()=>A.beep(1200,.08,.05),400);return}
      const bl=art.querySelector('#blanket'),th=art.querySelector('#think'),bc=art.querySelector('#bcard');
      if(x==='think'&&th){th.classList.add('on');th.style.opacity=1;A.beep(520,.1,.05);setTimeout(()=>A.beep(390,.14,.05),120)}
      else if(x==='kick'&&bl){const ac=art.querySelector('#acam');if(ac)ac.animate([{translate:'0 0'},{translate:'-6px 5px'},{translate:'7px -4px'},{translate:'-5px -3px'},{translate:'0 0'}],{duration:260,iterations:6});bl.animate([{transform:'translateY(0)'},{transform:'translateY(-14px) rotate(-2deg)'},{transform:'translateY(4px) rotate(2deg)'},{transform:'translateY(-10px)'},{transform:'none'}],{duration:420,iterations:4});[0,420,840,1260].forEach((t,j)=>setTimeout(()=>{A.sfx('step',j);pop(j%2?'퍽퍽!':'퍽!')},t))}
      else if(x==='drop'){A.sfx('paper');const fc=art.querySelector('#fcard');if(fc)fc.animate([{opacity:0,transform:'translate(0,-30%) rotate(0)'},{opacity:1,transform:'translate(2%,10%) rotate(18deg)',offset:.25},{opacity:1,transform:'translate(5%,150%) rotate(-24deg)',offset:.8},{opacity:1,transform:'translate(4%,170%) rotate(-12deg)'}],{duration:1300,fill:'forwards',easing:'ease-in'})}
      else if(x==='paper'){A.sfx('paper');if(bc)bc.animate([{transform:'rotate(-3deg) scale(.55) translateY(40%)',opacity:0},{transform:'rotate(-3deg) scale(1.04)',opacity:1,offset:.7},{transform:'rotate(-3deg) scale(1)',opacity:1}],{duration:700,easing:'cubic-bezier(.2,.9,.3,1)'})}
      else if(x==='flip'&&bc){bc.style.transform='rotate(-3deg) rotateY(180deg)';A.sfx('paper')}}
    setArt(steps[0].v);
    for(let i=0;i<steps.length&&!dead;i++){const e=steps[i];
      dl().setName(e.w||(e.k==='g'?'다짐':'나'),false);dl().clear();let wait=250,role=null;
      if(e.v&&e.v!==curV){if(e.v==='st')enterStage();else setArt(e.v);wait=700}
      if(e.v==='st'){const sp=stageStep(e);if(e.w&&spk[e.w])role=RL[sp]}
      else{if(e.cam)cam(e.cam);if(e.cam2)setTimeout(()=>{if(!dead)cam(e.cam2)},120)}
      if(e.k==='s'){sn++;const b=art.querySelector('#bldg'),st=art.querySelector('#stairs');if(!b)cam([50,62-sn*1.2,1.1+sn*.06,900]);else{b.style.transform='scale('+(1+sn*.05)+') translateY('+(sn*1.5)+'%)';if(st)st.style.transform='translateY('+(sn*1.1)+'%)'}
        cam([50,58-sn*1.6,1.04+sn*.025,700]);dust();A.sfx('step',sn);wait=Math.max(wait,700);const ac=art.querySelector('#acam');if(ac)ac.animate([{translate:'0 0'},{translate:'0 6px'},{translate:'0 -3px'},{translate:'0 0'}],{duration:300})}
      else if(e.k==='d'){const l=art.querySelector('#doorlight');if(l)l.style.opacity=1;A.beep(90,1.4,.05,'sawtooth');wait=1900;setTimeout(()=>{if(dead)return;const l2=art.querySelector('#doorlight');if(l2)l2.style.opacity=0},1700)}
      else if(e.k==='g'||e.k==='e'){const f=G.$('flashw');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');if(e.pp)pop(e.pp);A.fanfare();wait=Math.max(wait,800)}
      if(e.fx)String(e.fx).split(' ').forEach(fxdo);
      await G.sleep(wait);if(dead)break;
      if(role)d.talk(role,true);
      await dl().type(String(e.x).replace(/^(뚜벅|저벅)[…\.!]*\s*/,''),{m:1,p:1});if(role)d.talk(role,false);if(dead)break;
      if(i===steps.length-1){await G.sleep(500);break}
      await next()}
    finish()})};
  return X})();
