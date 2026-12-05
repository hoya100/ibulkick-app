/* 시작점·화면 이동. 무대(Stage)는 항상 뒤에 깔려 있고, 화면(타이틀·로비·재판…)이 그 위에 얹힌다. */
G.app=(function(){
  const X={},ST=G.state;
  X.init=function(){G.engine.bg.preload().then(X.init2)};
  X.init2=function(){const q=new URLSearchParams(location.search);
    const S=G.engine.Stage.init(G.$('stage'),q.get('bg')||'hd');G.engine.idle.start(S);G.engine.Director.init(S);
    const s=ST.data.settings;G.audio.muted=!s.sound;G.engine.dialog.speed=G.cfg.SPEED_MS[s.speed]||30;
    S.pose('LAWYER','smug',{snap:true});S.pose('PROSECUTOR','main',{snap:true});S.pose('JUDGE','main',{snap:true});S.shot('WIDE',{dur:'cut'});
    if(q.has('dev'))X.devPanel(S);
    window.S=S;
    try{const so=G.scene.lobby.summonDecode(location.hash);if(so){G._summon=so;history.replaceState(null,'',location.pathname+location.search)}}catch(e){}
    setTimeout(()=>{try{G.ops.apply()}catch(e){}},2500);try{G.ui.watchCover()}catch(e){}try{G.tm.log('app_open',ST.data.profile.trials?'ret':'new')}catch(e){}
    const go=q.get('go');   /* 개발·시험용: ?go=lobby 처럼 바로 해당 화면으로 */
    if(go==='lobby')G.scene.lobby.show();else if(go==='story')X.story();else G.scene.title.show()};
  X.title=()=>{G.scene.lobby.hide();G.scene.title.show()};
  X.story=async function(){G.audio.bgm('story');G.scene.lobby.hide();G.ui.clearScreen();const s=G.engine.Stage;
    s.pose('LAWYER','smug',{snap:true});s.pose('PROSECUTOR','main',{snap:true});s.pose('JUDGE','main',{snap:true});
    await G.scene.flash.play(G.data.flash);await G.scene.story.play();ST.data.story_seen=true;ST.save();G.scene.lobby.show()};
  X.devPanel=function(S){document.body.classList.add('dev');const dev=G.$('dev'),info=G.$('info');
    ['WIDE','LAWYER','PROSECUTOR','JUDGE','LAWYER_CLOSE','PROSECUTOR_CLOSE','JUDGE_CLOSE','DUO_PJ','DUO_JL','DESKS'].forEach(n=>{const b=G.el('button','',n,dev);b.onclick=()=>S.shot(n,{dur:'normal'})});
    [['기울임',()=>S.shot('WIDE',{dur:'normal',angle:-4})],['흔들림',()=>S.shakeIt(10,350)],['배경',()=>S.setBackground(S.bgId==='hd'?'classic':'hd')]].forEach(([t,f])=>{const b=G.el('button','',t,dev);b.onclick=f});
    setInterval(()=>{info.textContent=S.vw+'×'+S.vh+' ('+(S.vw/S.vh).toFixed(2)+') '+S.shotName+' ×'+(S.scale||0).toFixed(2)},300)};
  return X})();
