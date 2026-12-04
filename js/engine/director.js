/* 연출 감독: 대사 한 줄(step)마다 카메라·표정·자세·말투·외침·효과음을 맞춰 실행한다. (Streamlit 판 VN 엔진 이식 + 새 무대 연결)
   사용: await Director.play(steps,{mode:'debate'|'verdict', hook:async(i,step)=>'stop'|undefined, stopAtEnd:true})
   step 필드: s=화자(JUDGE/PROSECUTOR/LAWYER), t=대사, c=외침(F/S/O), e=표정, pose=연계 이름, rv=관계 장면, g=게이지 변화, gv=그 직후 게이지, k='act2' 막 전환 */
G.engine.Director=(function(){
  const D={},A=G.audio,CD=()=>G.data.combos,TD=()=>G.data.tempo;
  const ROLE={J:'JUDGE',P:'PROSECUTOR',L:'LAWYER'},KEY={JUDGE:'J',PROSECUTOR:'P',LAWYER:'L'};
  const BASEP={JUDGE:'main',PROSECUTOR:'main',LAWYER:'smug'};
  let S=null,token=0,tapRes=null,paused=false,CH=[],RAP=null,curRole='JUDGE',ctxMode='debate';
  D.init=function(stage){S=stage;
    G.$('world').addEventListener('click',()=>D.tap());document.addEventListener('keydown',e=>{if((e.code==='Space'||e.code==='Enter')&&!/TEXTAREA|INPUT/.test((e.target||{}).tagName||'')){e.preventDefault();D.tap()}})};
  D.setPaused=v=>{paused=!!v};
  D.abort=function(){token++;clearCH();G.engine.dialog.stop();if(tapRes){const r=tapRes;tapRes=null;r()}};
  D.tap=function(){if(paused)return;const dl=G.engine.dialog;if(dl.isTyping()){dl.skip();return}if(tapRes){const r=tapRes;tapRes=null;r()}};
  const waitTap=()=>new Promise(r=>{tapRes=r;G.engine.dialog.arrow(true)});

  /* ---- 카메라 이름표: 옛 연출 이름을 새 샷 라이브러리로 연결 ---- */
  const LOOK={WIDE:{shot:'WIDE',dur:'slow'},J:{shot:'JUDGE',dur:'normal'},P:{shot:'PROSECUTOR',dur:'fast'},L:{shot:'LAWYER',dur:'normal'},
    JPUSH:{shot:'JUDGE_CLOSE',dur:6000,ease:'out'},PPUSH:{shot:'PROSECUTOR_CLOSE',dur:6000,ease:'out'},LPUSH:{shot:'LAWYER_CLOSE',dur:6000,ease:'out'},
    PSLAM:{shot:'PROSECUTOR_CLOSE',dur:220,ease:'out'},LCROSS:{shot:'LAWYER',dur:1400},JSLEEP:{shot:'JUDGE_CLOSE',dur:1100,ease:'out',angle:2},
    JGAV:{shot:'JUDGE_CLOSE',dur:500},JGHIT:{shot:'JUDGE_CLOSE',dur:180,ease:'out'},
    LDIAG:{shot:'LAWYER',dur:'slow',angle:-2},LDIAG2:{shot:'LAWYER',dur:7000,ease:'out',angle:-3},LDESP:{shot:'LAWYER_CLOSE',dur:6000,ease:'out',angle:-3.5},LLEAVE:{shot:'LAWYER_EXIT',dur:4500}};
  D.LOOK=LOOK;
  D.look=function(name,over){const L=Object.assign({},LOOK[name]||LOOK.J,over||{});S.shot(L.shot,{dur:L.dur,ease:L.ease,angle:L.angle||0});return typeof L.dur==='number'?L.dur:({cut:0,fast:350,normal:700,slow:1400})[L.dur||'normal']};
  D.push=who=>D.look(who==='P'?'PPUSH':who==='L'?'LPUSH':'JPUSH');

  /* ---- 표정·감정 아이콘·타격감 ---- */
  const EXPR=()=>G.data.expr;
  const exprFor=st=>{if(st.e&&EXPR()[st.e])return st.e;const sh=({F:'smirk',S:'aggrieved',O:'angry'})[st.c];if(sh)return sh;if(st._x&&EXPR()[st._x])return st._x;return 'neutral'};
  /* ---- 대사·상황에 맞는 표정 자동 선택(표정 레퍼런스 기준). 대본이 e 를 직접 주면 그게 우선 ---- */
  const X={shock:/설마|세상에|맙소사|헉|뭐라고|말도 안|어떻게 그런|충격|깜짝/,laugh:/ㅋ|ㅎㅎ|하하|웃음|웃기|농담|웃겨/,shy:/죄송|미안|부끄|민망|창피|이불킥|쑥스/,sad:/눈물|울었|슬프|슬픔|안타깝|돌아가|그립|외로|서러|속상|아프/,
    accuse:/거짓|변명|모순|책임|잘못|고의|발뺌|핑계|인정하십|증거|기록|명백|분명|정확히/,ask:/\?|겠습니까|입니까|인가요|일까요|아닙니까|있습니까|맞습니까/,sure:/물론|당연|문제없|걱정 ?마|맡겨|보시죠|간단|뻔/,
    tired:/점심|졸|하품|보리차|피곤|퇴근|귀찮|지치|서류|시계|하아|하…/,think:/가능성|추정|아마|글쎄|흠|음…|생각해|보자/,thanks:/감사|고맙|좋습니다|훌륭|인정합니다|맞는 말/};
  const T=(re,t)=>re.test(t);
  function autoExpr(role,st,n,steps){if(st.e||st.c)return null;const t=String(st.t||'').replace(/^\([^)]*\)\s*/,''),g=st.g||0,odd=n%2===1,pick=a=>a[n%a.length];
    if(role==='LAWYER'){
      if(g<=-4)return 'delight';if(g<=-2)return odd?'triumph':'happy';if(g>=4)return 'flustered';if(g>=2)return odd?'concern':'bashful';
      if(T(X.shock,t))return 'shock';if(T(X.laugh,t))return 'laugh';if(T(X.shy,t))return 'bashful';if(T(X.sad,t))return 'moved';if(T(X.sure,t))return pick(['smug','mischief','triumph']);
      if(T(X.ask,t))return 'curious';if(T(X.think,t))return 'amused';if(T(X.thanks,t))return 'happy';
      return pick(['content','smug','amused','happy','content','mischief'])}
    if(role==='PROSECUTOR'){
      if(g>=3)return odd?'smug':'determined';if(g<=-3)return odd?'displeased':'skeptical';
      if(T(X.shock,t))return 'skeptical';if(T(X.laugh,t))return 'stern';if(T(X.sad,t))return 'stern';if(T(X.shy,t))return 'skeptical';
      if(T(X.accuse,t))return odd?'determined':'stern';if(T(X.ask,t))return odd?'skeptical':'determined';if(T(X.think,t))return 'skeptical';
      return pick(['neutral','stern','determined','neutral'])}
    if(T(X.tired,t))return /하품/.test(t)?'yawn':'bored';if(T(X.sad,t))return 'concern';if(T(X.laugh,t))return 'amused';if(T(X.shock,t))return 'attentive';if(T(X.ask,t))return 'curious';if(T(X.thanks,t))return 'content';if(T(X.accuse,t))return 'attentive';
    return pick(['neutral','bored','attentive','neutral'])}
  /* 듣는 사람의 반응: 말하는 사람·내용·게이지에 따라 표정이 달라진다 */
  function listenExpr(role,cur,st,n,steps){if(st.rv&&role!==cur)return (role!=='JUDGE'&&cur!=='JUDGE')?'soft':'neutral';if(role===cur)return 'neutral';
    const t=String(st.t||''),g=st.g||0,odd=n%2===1;
    if(role==='LAWYER'){if(cur==='PROSECUTOR'){if(g>=2)return odd?'concern':'flustered';if(g<=-2)return 'smug';if(T(X.sad,t))return 'pity';return odd?'attentive':'content'}
      return T(X.laugh,t)?'amused':'attentive'}
    if(role==='PROSECUTOR'){if(cur==='LAWYER'){if(T(X.laugh,t)||T(X.sure,t))return 'skeptical';if(g<=-2)return 'displeased';if(T(X.shy,t)||T(X.sad,t))return 'stern';return odd?'stern':'skeptical'}
      return 'neutral'}
    if(cur==='PROSECUTOR'||cur==='LAWYER'){if(T(X.sad,t)||T(X.shy,t))return 'attentive';if(T(X.laugh,t))return 'amused';return odd?'bored':'neutral'}
    return 'neutral'}
  D.setExpr=function(role,e){const F=S.figs[role];if(F&&F.setExpr){F.setExpr(e);F.redraw()}};
  function applyExpr(cur,st,n,steps){if(st._x===undefined)st._x=autoExpr(cur,st,n||0,steps||[])||null;for(const r in S.figs)D.setExpr(r,r===cur?exprFor(st):listenExpr(r,cur,st,n||0,steps||[]))}
  const ICON={anger:{c:{r:'#e23a3a',d:'#7a1010'},m:['.........','.r..r....','..r.r.r..','r..rr.r..','..r..r.r.','.r.r.r.r.','r.r..r...','.r.......','.........']},
   exclaim:{c:{r:'#ffd23f',d:'#a06a00'},m:['....rr...','...rrrr..','...rrrr..','...rrrr..','....rr...','....rr...','.........','....dd...','...dddd..']},
   drop:{c:{r:'#7ec8ff',d:'#2f7fc0',w:'#ffffff'},m:['....r....','....r....','...rrr...','...rwr...','..rrwrr..','..rrrrr..','..rrrrd..','...rdd...','.........']},
   question:{c:{r:'#ffffff',d:'#8aa0d0'},m:['..rrrr...','.rr..rr..','.....rr..','....rr...','...rr....','...rr....','.........','...dd....','...dd....']},
   heart:{c:{r:'#ff7aa8',d:'#b83a66'},m:['.........','.rr...rr.','rrrrrrrrr','rrrrrrrrr','rrrrrrrrr','.rrrrrrr.','..rrrrr..','...rrr...','....d....']},
   dots:{c:{r:'#d8d8ee',d:'#8a8aa8'},m:['.........','.........','.........','.........','rr.rr.rr.','rr.rr.rr.','.........','.........','.........']},
   sparkle:{c:{r:'#fff2a0',d:'#e0a82e'},m:['....r....','....r....','...rrr...','rrrrdrrrr','...rrr...','....r....','....r....','.........','.........']}};
  function iconCanvas(name){const d=ICON[name];if(!d)return null;const c=document.createElement('canvas');c.width=11;c.height=11;c.className='emo';const x=c.getContext('2d');
   [[0,1],[2,1],[1,0],[1,2]].forEach(o=>{x.fillStyle='#2a1020';d.m.forEach((row,y)=>{for(let i=0;i<9;i++)if(row[i]!=='.')x.fillRect(i+o[0],y+o[1],1,1)})});
   d.m.forEach((row,y)=>{for(let i=0;i<9;i++){const ch=row[i];if(ch!=='.'){x.fillStyle=d.c[ch];x.fillRect(i+1,y+1,1,1)}}});return c}
  D.emote=function(role,name){const el=S.slots[role];if(!el)return;const o=el.querySelector('.emo');if(o)o.remove();if(!name)return;const c=iconCanvas(name);if(!c)return;el.appendChild(c);void c.offsetWidth;c.classList.add('on')};
  /* ---- 말풍선 콜아웃: 캐릭터가 지금 뭘 하는지 글자로 알려 준다(푸흡…! / 과열!! / 과몰입 중… / 말이 꼬였다!) ---- */
  const CI={drop:'<svg viewBox="0 0 24 24"><path d="M12 2c4 6 7 9.5 7 13a7 7 0 01-14 0c0-3.5 3-7 7-13z" fill="#bfe8ff" stroke="#1a2a5a" stroke-width="2" stroke-linejoin="round"/><path d="M9 15a3.4 3.4 0 003 3.2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
    flame:'<svg viewBox="0 0 24 24"><path d="M12 2c1 5 7 7 7 13a7 7 0 01-14 0c0-4 2-5 3-8 1.5 1.5 2.5 2 4-5z" fill="#ff7a3a" stroke="#5a1a0a" stroke-width="2" stroke-linejoin="round"/><path d="M12 12c1 3 3 3.5 3 6a3 3 0 01-6 0c0-2 2-3 3-6z" fill="#ffe46a"/></svg>',
    cloud:'<svg viewBox="0 0 24 24"><path d="M7 18a4.5 4.5 0 01-.6-9A6 6 0 0118 9.5 4 4 0 0117 18z" fill="#e8dcff" stroke="#3a2a6a" stroke-width="2" stroke-linejoin="round"/><circle cx="5" cy="21" r="1.6" fill="#e8dcff" stroke="#3a2a6a" stroke-width="1.4"/></svg>',
    bang:'<svg viewBox="0 0 24 24"><path d="M12 2l3 12h-6zM12 17a2.4 2.4 0 110 4.8 2.4 2.4 0 010-4.8z" fill="#ffe46a" stroke="#5a3a0a" stroke-width="2" stroke-linejoin="round"/></svg>',
    swirl:'<svg viewBox="0 0 24 24"><path d="M12 12m-2 0a2 2 0 104 0 4 4 0 10-8 0 6 6 0 1012 0 8 8 0 10-16 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>'};
  D.callout=function(role,text,o){o=o||{};const el=S.slots[role];if(!el)return null;el.style.overflow='visible';if(!o.keep)el.querySelectorAll('.co').forEach(x=>x.remove());
    const c=document.createElement('div');c.className='co '+(o.cls||'');c.innerHTML=(o.ic?'<i>'+CI[o.ic]+'</i>':'')+'<b>'+G.esc(text)+'</b>';el.appendChild(c);
    if(o.ms!==0)setTimeout(()=>{c.classList.add('out');setTimeout(()=>c.remove(),320)},o.ms||1900);return c};
  D.calloutOff=function(role){const el=S.slots[role];if(!el)return;el.querySelectorAll('.co').forEach(c=>{c.classList.add('out');setTimeout(()=>c.remove(),300)})};
  /* 속마음: 대사창이 잠깐 "이름 · 속마음"으로 바뀌고 괄호 글이 이탤릭으로 나온다 */
  D.thought=async function(role,text,my,hold){const dl=G.engine.dialog,n=dl.node&&dl.node(),nm=G.data.cast[role].name;dl.setName(nm+' · 속마음');if(n)n.classList.add('thought');dl.clear();
    await dl.type('('+text+')',{m:1.15,p:1},false);if(my!==undefined&&my!==token)return false;await G.sleep(hold||700);if(my!==undefined&&my!==token)return false;
    if(n)n.classList.remove('thought');dl.setName(nm);return true};
  D.flinch=function(power){let p=power==null?1:power;if(!G.state.data.settings.shake)p*=.25;S.shakeIt(Math.max(2,p*26),420);
    const v=G.$('vig');if(v&&v.animate&&p>.1)v.animate([{opacity:0},{opacity:.95},{opacity:.35},{opacity:.8},{opacity:.2},{opacity:.55},{opacity:0}],{duration:760,easing:'linear'})};
  D.impact=k=>D.flinch(k==='F'?.5:k==='S'?.2:.32);
  D.hit=function(){A.thud();D.flinch(.7);const f=G.$('flashw');f.classList.remove('on');void f.offsetWidth;f.classList.add('on');
    const h=G.el('div','hitx','탕!',G.$('stage'));h.style.left=(14+Math.random()*40)+'%';h.style.top=(12+Math.random()*26)+'%';setTimeout(()=>h.remove(),850)};
  D.actTitle=function(big,sub){const a=G.$('actt');a.querySelector('b').textContent=big;a.querySelector('span').textContent=sub;a.classList.remove('on');void a.offsetWidth;a.classList.add('on')};
  D.shout=function(code){return new Promise(res=>{const e=G.$('shout'),T={F:G.data.cast.PROSECUTOR.shout.text,S:G.data.cast.LAWYER.shout.text,O:G.data.cast.JUDGE.shout.text};
    e.textContent=T[code]||'';e.className=code+' on';[520,780,1040].forEach((f,j)=>setTimeout(()=>A.beep(f,.16,.07),j*90));D.impact(code);setTimeout(()=>{e.className='';res()},950)})};
  D.talk=function(role,on){for(const r in S.figs)S.figs[r].setTalking(on&&r===role)};
  D.caption=function(text,ms){const c=G.$('caption');c.textContent=text||'';c.classList.toggle('on',!!text);if(text&&ms)setTimeout(()=>{if(c.textContent===text)c.classList.remove('on')},ms)};

  /* ---- 연계 동작 ---- */
  const HDXj=()=>(typeof HDX!=='undefined'?HDX:100);
  function clearCH(){CH.forEach(clearTimeout);CH=[];if(RAP){clearInterval(RAP);RAP=null}}
  D.clearCombo=clearCH;
  function beat(role,b){const F=S.figs[role];if(!F)return;
    if(b.pose)F.pose(b.pose,{rate:b.rate,snap:false,over:b.over});
    if(b.expr)D.setExpr(role,b.expr);
    if(b.look&&!D.noLook)D.look(b.look);
    if(b.flinch)D.flinch(b.flinch);if(b.thud)A.thud();if(b.sfx)A.sfx(b.sfx);if(b.jit!=null)F.setJit(b.jit);if(b.icon)D.emote(role,b.icon);
    if(b.rapid){let a=false;if(RAP)clearInterval(RAP);RAP=setInterval(()=>{if(!G.engine.dialog.isTyping()){clearInterval(RAP);RAP=null;return}a=!a;F.pose(a?{rx:HDXj()+40,ry:136}:{rx:HDXj()+36,ry:166},{rate:46});D.flinch(.05);A.sfx('cut')},260)}}
  D.runCombo=function(role,name){clearCH();(CD()[name]||[]).forEach(b=>{if(!b.d)beat(role,b);else CH.push(setTimeout(()=>beat(role,b),b.d))})};
  /* 변명칸이 뜨는 동안: 검사가 정면(유저)을 응시하고, 가끔 커피를 마시거나 손목시계를 톡톡 치며 재촉한다 */
  let IA=[],IAon=false;
  D.stopAsk=function(){IAon=false;IA.forEach(clearTimeout);IA=[]};
  D.idleAsk=function(){D.stopAsk();IAon=true;clearCH();try{D.look('P',{dur:'normal'})}catch(e){}
    D.runCombo('PROSECUTOR','p_front');let last='';
    const loop=()=>{if(!IAon)return;const o=['p_sip','p_tap'].filter(x=>x!==last);last=o[Math.floor(Math.random()*o.length)];D.runCombo('PROSECUTOR',last);IA.push(setTimeout(()=>{if(IAon)D.runCombo('PROSECUTOR','p_front')},last==='p_tap'?2600:2800));IA.push(setTimeout(loop,5200+Math.random()*2600))};
    IA.push(setTimeout(loop,3200))};
  D.basePose=function(except){for(const r in BASEP){if(r===except)continue;const F=S.figs[r];if(F&&!(r==='JUDGE'&&F.poseName==='sleep'))F.pose(BASEP[r],{rate:5})}};
  const heat=(steps,n)=>{let h=0;for(let k=Math.max(0,n-4);k<n;k++){const q=steps[k];if(q&&(q.c==='F'||q.c==='S'||q.c==='O'||/!/.test(q.t||'')))h++}return h};
  /* 같은 동작이 연달아 반복되지 않도록, 후보 중에서 직전과 다른 것을 무작위로 고른다 */
  const LASTC={};
  const vary=(role,list)=>{const o=list.filter(x=>x!==LASTC[role]&&CD()[x]),c=(o.length?o:list)[Math.floor(Math.random()*(o.length||list.length))];LASTC[role]=c;return c};
  /* 대사 속 괄호 지문 "(시계를 힐끗 보며)"를 읽어서 실제 동작으로 바꾼다. 말하는 사람에게 해당하는 동작만 인정. */
  const DIRS={J:[[/시계|손목/,'j_watch'],[/하품/,'j_yawn'],[/눈을?\s*비비|눈이 따가/,'j_rub'],[/기지개|어깨를 (돌|주무)|목을 (돌|풀)/,'j_stretch'],[/보리차|커피|차를|물을|한 모금|마시/,'j_sip'],[/서류|넘기|펜|메모|사각|적으며/,'j_write'],[/한숨|하아|하…|이마|머리를 짚/,'j_sigh']],
    P:[[/덮|탁/,'p_slap'],[/안경|넥타이|소매|단추|옷깃/,'p_adjust'],[/가리키|손가락|삿대/,'p_point'],[/주먹|부들|떨리/,'p_fist'],[/팔짱/,'p_cross'],[/시선을 피|고개를 돌|외면/,'p_away'],[/턱/,'p_chin']],
    L:[[/으쓱/,'l_shrug'],[/머리|머릿결|넘기/,'l_flip'],[/손을 (흔|휘)|손사래|휘휘/,'l_wave'],[/턱을 괴/,'l_chin'],[/검지|손가락/,'l_point'],[/팔짱|뒤로 기대|젖히/,'l_lean'],[/씩|웃으며|미소|윙크|찡긋/,'l_lean2']]};
  const dirCombo=(st,k)=>{const m=String(st.t||'').match(/[(（]([^)）]{1,24})[)）]/g);if(!m)return null;const list=DIRS[k]||[];for(const g of m)for(const [re,name] of list)if(re.test(g)&&CD()[name])return name;return null};
  D.chooseCombo=function(st,n,steps,mode,card){const r=D._choose(st,n,steps,mode,card),c=KEY[st.s]||'J';
    if(st.pose&&CD()[st.pose])return r;
    {const dc=dirCombo(st,c);if(dc){LASTC[c]=dc;return dc}}
    if(mode==='debate'||!mode){
      const t=String(st.t||''),acc=/당신|피고인|변명|거짓|모순|책임|잘못|고의|인정|증거|기록/.test(t),thk=/가능성|추정|아마|글쎄|흠|음…|생각/.test(t),sh=/어쩔|뭐 어때|그럴 수도|별일 아|괜찮|모르겠/.test(t);
      if(r==='p_slam')return acc?vary('P',['p_slam','p_point','p_slam']):'p_slam';
      if(r==='p_ask')return thk?vary('P',['p_chin','p_ask']):(acc?vary('P',['p_point','p_ask','p_ask']):'p_ask');
      if(r==='p_main')return thk?vary('P',['p_chin','p_main']):vary('P',['p_main','p_cross','p_main']);
      if(r==='l_smug')return thk?vary('L',['l_chin','l_smug']):(sh?'l_shrug':vary('L',['l_smug','l_lean','l_smug']));
      if(r==='l_cross')return thk?'l_chin':(sh?'l_shrug':vary('L',['l_cross','l_lean','l_cross']))}
    return r};
  D._choose=function(st,n,steps,mode,card){
    if(st.pose&&CD()[st.pose])return st.pose;
    const c=KEY[st.s]||'J',t=(st.t||'').trim(),h=heat(steps,n);
    const ask=/\?\s*$|\?[)"'”’\s]*$/.test(t)||/말해|대답|설명해|해명|변명|인정하|입니까|합니까|인가요|있습니까|맞습니까|겁니까/.test(t);
    const hes=/헉|윽|큭|으윽|그,?\s?그건|설마|말도 안|그럴 리|이럴 수|뜨끔|뭐…|어…|아…/.test(t);
    if(c==='P'){if(st.c==='F')return 'p_slam';if(hes&&!ask)return 'p_panic';if(ask&&!/!\s*!/.test(t))return 'p_ask';if((h>=2&&/!/.test(t))||/!.*!|[!?]{2}/.test(t))return 'p_slam';if(ask)return 'p_ask';return 'p_main'}
    if(c==='L'){if(mode==='verdict'&&card)return card.ruling==='유죄'?'l_panic':(card.ruling==='무죄'?'l_cross':'l_smug');
      if(/헉|당황|식은땀|그,?\s?그건|어…|아…|곤란|들켰|불리|큰일/.test(t))return 'l_panic';
      if(st.c==='S'||/허를|유리|당연|뻔|보시죠|정리하|논리|ㅋ|훗|흐음|입증|반박|사실은|아무리|명백/.test(t))return 'l_cross';return 'l_smug'}
    if(st.c==='O'||/정숙|조용히|선고|판결합니다|개정|휴정/.test(t))return 'j_gavel';
    const tired=/피곤|하품|퇴근|졸|하아|하…|귀찮|지치/.test(t);if(tired&&h>=2)return 'j_sleep';if(tired)return 'j_sigh';return 'j_main'};
  D.tempoFor=function(role,pk,st){const k=KEY[role]||'J',b=Object.assign({},TD().base[k]||TD().base.L,TD().combo[pk]||{}),t=st.t||'';
    if(!TD().combo[pk]){const ex=(t.match(/!/g)||[]).length,el=(t.match(/…|\.\.\./g)||[]).length;if(ex>=2)b.m*=.88;if(el>=2)b.m*=1.15}
    if(typeof st.tempo==='number')b.m*=st.tempo;if(st.rv)b.m*=1.3;return b};

  /* ---- 차냉정 말 가속 → 눈 질끈 → 한숨 → 진정 ---- */
  let RUSHN=-9;
  const pickCut=t=>{const L=t.length;if(L<38)return 0;let best=0;for(let i=Math.floor(L*.3);i<Math.floor(L*.75);i++){if(/[.!?…]/.test(t[i])&&!/[.!?…]/.test(t[i+1]||'')){best=i+1;break}}
    if(!best)for(let i=Math.floor(L*.35);i<Math.floor(L*.7);i++){if(/[,，]/.test(t[i])){best=i+1;break}}return best};
  D.rushFor=function(role,st,n,pk0,steps){if(role!=='PROSECUTOR'||st.rush===false||st.c)return null;
    if(st.pose&&CD()[st.pose])return null;if(dirCombo(st,'P'))return null;if(pk0==='p_panic'||pk0==='p_slam')return null;
    if(st.rush!==true&&(n-RUSHN<4||Math.random()>.55))return null;
    let T0=String(st.t||'');const L0=T0.length;if(L0<30)return null;let cut=0;for(let i=Math.floor(L0*.55);i<Math.floor(L0*.9);i++){if(/[.!?…,，]/.test(T0[i])&&!/[.!?…,，]/.test(T0[i+1]||'')){cut=i+1;break}}if(!cut)cut=Math.floor(L0*.72);
    RUSHN=n;const F=S.figs[role],sl=()=>S.slots[role],name=G.data.cast.PROSECUTOR.name;
    /* 열이 오르는 대목은 대사를 길게 늘려 넣는다: 글자 수가 늘어날수록 간격이 줄어 '점점 빨라지는' 느낌이 난다 */
    const RANT=['…아니 애초에 말이죠, 그게 한 번이면 실수라고 쳐 드릴 수 있습니다, 그런데 두 번이고 세 번이고, 심지어 그걸 변명이라고 들고 오시는 건, 아니 제가 지금 무슨 말을 듣고 있는 겁니까, 법정이 고해성사 하는 곳입니까, 그리고 또 하나, 아니 하나가 아니죠, 둘, 셋, ',
      '…잠깐만요, 하나씩 짚겠습니다, 첫째로 시간이 이상하고, 둘째로 앞뒤가 안 맞고, 셋째로 그걸 자꾸 진심이었다고 하시는데, 진심이면 다 됩니까, 진심이면 이 법정은 왜 있는 겁니까, 아니 제 말 아직 안 끝났는데, 넷째로, 아니 다섯째로, ',
      '…그러니까 제가 이해한 게 맞다면, 지금 그 상황에서, 그 시간에, 그걸, 그것도 굳이, 한 번 더 하셨다는 거죠, 아니 왜요, 대체 왜, 누가 시켰습니까, 아무도 안 시켰잖아요, 그런데도 하셨다는 거잖아요, 그게 말이 됩니까, 말이, 아니 지금 말이 문제가 아니라, '];
    const rant=RANT[Math.floor(Math.random()*RANT.length)];T0=T0.slice(0,cut)+rant+T0.slice(cut);cut+=rant.length;
    /* ① 평소 → ② 말이 점점 빨라지고 ③ 표정·자세가 굳어지며 ④ 터질 듯 떨리다가 ⑤ 뚝 멈추고 눈 감고 한숨 → ⑥ 한 톤 낮춰 재개 */
    return {text:T0,cut:cut,hold:2200,hint:'(…후우)',from:1.9,to:.3,after:1.5,
      beats:[
       {k:Math.max(2,Math.round(cut*.22)),fn:()=>{D.setExpr(role,'impatient');F.pose({lean:3,ty:4,turn:4},{rate:3})}},
       {k:Math.max(3,Math.round(cut*.5)),fn:()=>{D.setExpr(role,'angry');F.pose({lean:6,ty:5,turn:5},{rate:3});F.setJit(.06);G.engine.dialog.setName(name+' · 열이 오름')}},
       {k:Math.max(4,Math.round(cut*.78)),fn:()=>{F.pose({lean:10,ty:6,turn:6,tilt:2},{rate:4});F.setJit(.2);D.callout(role,'(발끈)',{cls:'heat',ms:0});const e=sl();if(e)e.classList.add('steam')}}],
      onCut:()=>{D.talk(role,false);F.setJit(0);D.calloutOff(role);D.setExpr(role,'steady');D.runCombo(role,'p_calm');D.callout(role,'(숨 고르는 중)',{cls:'calm',ms:3000});G.engine.dialog.setName(name);const e=sl();if(e)e.classList.remove('steam');setTimeout(()=>{try{D.setExpr(role,'bored')}catch(_){}},1300)},
      onResume:()=>{D.setExpr(role,exprFor(st));F.pose('main',{rate:3});D.talk(role,true)}}};
  /* ---- 차냉정 웃음 참기: 한유리의 어이없는 반박 직후, 말을 시작하기 전에 잠깐 ①멈춤 ②입꼬리 씰룩+시선 돌림 ③헛기침 등으로 수습 ④첫 글자가 살짝 떨리다 평소 톤 ---- */
  const HDX_P=100;
  let LAUGHN=-9,LASTCOV='';
  const COVERS=[{k:'cough',t:'…크흠.',combo:'p_cough'},{k:'sip',t:'(커피를 한 모금 마시며)',combo:'p_csip'},{k:'tie',t:'(넥타이를 고쳐 매며)',combo:'p_adjust'},{k:'papers',t:'(서류를 탁탁 정리하며)',combo:'p_adjust'}];
  D.laughFor=function(role,st,n,steps,pk,rush){if(role!=='PROSECUTOR'||st.laugh===false||rush||pk==='p_panic')return false;
    const pv=n>0?steps[n-1]:null;if(!pv||pv.s!=='LAWYER')return false;
    if(st.laugh===true)return true;
    const funny=pv.c==='S'||/ㅋ|웃|농담|터무니|말도 안|독창|기발|귀엽/.test(String(pv.t||''));
    if(!funny||n-LAUGHN<4||Math.random()>.55)return false;LAUGHN=n;return true};
  D.laughHold=async function(role,my){const F=S.figs[role],dl=G.engine.dialog;if(!F)return false;
    D.setExpr(role,'suppress');D.callout(role,'(웃음 참는 중)',{cls:'laugh',ms:4200});F.setJit(.22);F.pose({lean:5,ty:6,turn:-4,tilt:5,la:1,lx:HDX_P-31,ly:186,ra:1,rx:HDX_P-9,ry:86},{rate:6});
    let ci=0;const CY=['press','press','smile','press','press','flat','press','smile','press'],iv=setInterval(()=>{F.state.mouth=CY[ci++%CY.length];F.redraw()},130);
    await G.sleep(2000);clearInterval(iv);if(my!==token){F.setJit(0);return false}
    const TH=['(…웃으면 안 돼. 참자, 참자.)','(표정 관리… 표정 관리…)','(…이걸 지금 변명이라고 하는 건가.)'];F.setJit(.1);
    await D.thought(role,TH[Math.floor(Math.random()*TH.length)],my,1300);F.setJit(0);if(my!==token)return false;D.calloutOff(role);
    const o=COVERS.filter(c=>c.k!==LASTCOV),c=o[Math.floor(Math.random()*o.length)];LASTCOV=c.k;
    D.runCombo(role,c.combo);await dl.type(c.t,{m:1.5,p:1},false);if(my!==token)return false;await G.sleep(1200);if(my!==token)return false;
    F.pose('main',{rate:5});return true};
  /* ---- 한유리 말 꼬임: 검사가 정곡을 찌른 직후 ①팔이 풀리며 같은 말이 겹쳐 나옴 ②지우고 ③머리 쓸어 넘기며 허세 웃음으로 수습 ---- */
  let STUN=-9;
  D.stumbleFor=function(role,st,n,steps,pk){if(role!=='LAWYER'||st.stumble===false||st.block||st.pose||dirCombo(st,'L'))return false;
    const t=String(st.t||'');if(t.length<14)return false;if(st.stumble===true)return true;
    const pv=n>0?steps[n-1]:null;if(!pv||pv.s!=='PROSECUTOR'||n-STUN<5)return false;
    if(!(pv.c||/증거|기록|거짓|모순|인정|맞습니다|정확히/.test(String(pv.t||''))))return false;
    if(Math.random()>.5)return false;STUN=n;return true};
  D.stumbleRun=async function(role,st,my){const dl=G.engine.dialog,F=S.figs[role],t=String(st.t||'').replace(/^\(.*?\)\s*/,''),w=(t.split(/[\s,]/)[0]||'그').slice(0,3),junk=w+', '+w+'… '+w.slice(0,1)+'…';
    D.runCombo(role,'l_fluster');D.callout(role,'(말이 꼬임)',{cls:'stum',ms:3800});D.talk(role,true);await dl.type(junk,{m:.8,p:1},false);D.talk(role,false);if(my!==token)return false;
    await G.sleep(1100);if(my!==token)return false;
    const el=document.querySelector('.dlg .txt');for(let k=junk.length;k>0;k--){if(el)el.textContent=junk.slice(0,k-1);await G.sleep(60);if(my!==token)return false}
    await G.sleep(600);if(my!==token)return false;await D.thought(role,'(…큰일이다. 정곡을 찔렸어. 침착하자.)',my,1300);if(my!==token)return false;D.runCombo(role,'l_recover');D.callout(role,'(허세 수습)',{cls:'stum2',ms:2400});D.setExpr(role,exprFor(st));await G.sleep(1200);return my===token};
  /* ---- 서판결 과몰입: 감정적인 대목에서 ①핵심을 짚다가 ②말이 빨라지고 글자가 작고 흐려지는 혼잣말 ③고개·시선을 숙이고 서류에 몰두 ④문득 눈치채고 끊김 ⑤뻘쭘하게 수습 ---- */
  let IMMN=-9,LASTAWK=-1;
  const AWK=['(헛기침) …계속하세요.','…크흠. 계속하시죠.','(보리차를 한 모금 마시며) …못 들은 걸로 하세요.','…아무튼, 계속하세요.'];
  const EMO=/눈물|울었|울음|우는|억울|미안|속상|힘들|외로|혼자|서러|슬프|후회|부끄|떨리|펑펑/;
  D.immerseFor=function(role,st,n,steps,pk){return null;/* 과몰입 연출은 어색해서 삭제(2026-12) */if(role!=='JUDGE'||st.immerse===false||st.c||st.pose||dirCombo(st,'J'))return null;
    const t=String(st.t||''),L=t.length;if(L<44)return null;
    if(st.immerse!==true){const ctx=((steps[n-1]&&steps[n-1].t)||'')+t,emo=EMO.test(ctx);if(n-IMMN<5)return null;if(Math.random()>(emo?.65:.12))return null}
    let from=0;for(let i=Math.floor(L*.25);i<Math.floor(L*.65);i++){if(/[.!?…]/.test(t[i])&&!/[.!?…]/.test(t[i+1]||'')){from=i+1;break}}
    if(!from)for(let i=Math.floor(L*.3);i<Math.floor(L*.6);i++){if(/[,，]/.test(t[i])){from=i+1;break}}
    if(!from)from=Math.floor(L*.45);IMMN=n;
    return {from:from,fast:.6,hold:2800,onStart:()=>{D.runCombo(role,'j_absorb');D.callout(role,'(몰입 중)',{cls:'imm',ms:0});G.engine.dialog.setName(G.data.cast.JUDGE.name+' · 혼잣말')}}};
  D.immerseEnd=async function(role,st,my){const dl=G.engine.dialog;
    await G.sleep(1800);if(my!==token)return;D.calloutOff(role);D.callout(role,'(정신 차림)',{cls:'imm2',ms:3000});dl.setName(G.data.cast.JUDGE.name);D.runCombo(role,'j_aware');await G.sleep(1500);if(my!==token)return;
    await waitTap();if(my!==token)return;
    let k=Math.floor(Math.random()*AWK.length);if(k===LASTAWK)k=(k+1)%AWK.length;LASTAWK=k;
    dl.clear();D.runCombo(role,'j_awk');await dl.type(AWK[k],{m:1.5,p:1.4});if(my!==token)return;D.setExpr(role,exprFor(st))};
  /* ---- 한 줄 실행 ---- */
  async function showStep(st,n,steps,o){const my=token,role=st.s&&st.s!=='N'?st.s:null,dl=G.engine.dialog;
    dl.setName(role?G.data.cast[role].name:'—',!role);dl.clear();
    let lk=0,pk=null,rush=null,laugh=false,imm=null,stum=false;
    if(role){curRole=role;
      if(st.cam!==false)lk=D.look(st.cam||KEY[role]);
      applyExpr(role,st,n,steps);if(o.mode==='verdict'&&o.card){const gr=o.card.ruling==='유죄';if(S.figs.LAWYER&&role!=='LAWYER')D.setExpr('LAWYER',gr?'tears':(o.card.ruling==='무죄'?'smirk':'neutral'));if(gr&&role==='PROSECUTOR')D.setExpr('PROSECUTOR','neutral')}S.stageEl.classList.toggle('rv',!!st.rv);const v=G.$('vig');if(v&&!(o&&o.keepVig)){v.style.transition='opacity .9s';v.style.opacity=st.rv?.4:0}
      clearCH();D.basePose(role);pk=D.chooseCombo(st,n,steps,o.mode,o.card);rush=D.rushFor(role,st,n,pk,steps);if(rush)pk='p_rush';laugh=D.laughFor(role,st,n,steps,pk,rush);stum=D.stumbleFor(role,st,n,steps,pk);if(role==='LAWYER'&&st.block)pk='l_block';imm=D.immerseFor(role,st,n,steps,pk);
      if(st.k==='act2'){D.hit();D.actTitle('제 2 막','변명 공방 & 최후 심문')}}
    const tp=D.tempoFor(role||'JUDGE',pk,st);if(rush)tp.rush=rush;if(imm)tp.mut=imm;if(role==='LAWYER'&&st.block){tp.m*=2.4;tp.p=1.6}const prev=n>0?(steps[n-1].t||''):'',slow=/…\s*$/.test(prev)?1.5:1,gap=Math.round(tp.gap*slow);
    const changedCam=lk>0&&role!==o._last;o._last=role;
    await G.sleep(changedCam?Math.min(lk,900)+Math.round(gap*.6):gap);if(my!==token)return 'aborted';
    if(role&&laugh){const ok=await D.laughHold(role,my);if(my!==token)return 'aborted';if(ok){D.setExpr(role,exprFor(st));tp.wobble=true;tp.m*=1.1}}
    if(role&&stum){const ok=await D.stumbleRun(role,st,my);if(my!==token)return 'aborted';if(ok)tp.m*=.92}
    if(role){D.runCombo(role,pk);if(st.c&&G.data.cast[role].shout){await D.shout(st.c);if(my!==token)return 'aborted'}}
    if(st.gv!=null&&o.onGauge)o.onGauge(st.gv,st);
    if(role){D.talk(role,true);D.emote(role,(EXPR()[exprFor(st)]||{}).icon)}
    await dl.type((rush&&rush.text)||st.t,tp);D.talk(role,false);if(imm&&my===token){await D.immerseEnd(role,st,my);if(my!==token)return 'aborted'}if(rush&&my===token){const F=S.figs[role];D.setExpr(role,exprFor(st));if(F)F.setJit(0)}if(my!==token)return 'aborted';return 'ok'}
  D.showStep=showStep;

  /* ---- 대사 목록 재생 ---- */
  D.play=async function(steps,o){o=o||{};o.mode=o.mode||'debate';ctxMode=o.mode;const my=++token;G.engine.dialog.show();
    for(let i=0;i<steps.length;i++){const st=steps[i];if(o.onStep)o.onStep(i,st);
      const r=await showStep(st,i,steps,o);if(my!==token||r==='aborted')return 'aborted';
      if(o.hook){const h=await o.hook(i,st);if(my!==token)return 'aborted';if(h==='stop')return 'stopped'}
      if(i===steps.length-1&&o.stopAtEnd)return 'end';
      await waitTap();if(my!==token)return 'aborted'}
    return 'end'};
  D.cur=()=>curRole;
  return D})();
