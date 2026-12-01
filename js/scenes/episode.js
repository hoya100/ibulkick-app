/* 에피소드 재생: 법정 무대에서 캐릭터끼리 짧은 대화를 연출한다(탭으로 진행). 끝나면 호감도 +3(처음 볼 때만). */
G.scene.episode=(function(){const X={};
 X.play=async function(id,ep,back){const ST=G.state,s=G.engine.Stage,D=G.engine.Director;G.scene.lobby.hide();G.ui.clearScreen();G.audio.bgm('story');
  s.pose('LAWYER','smug',{snap:true});s.pose('PROSECUTOR','main',{snap:true});s.pose('JUDGE','main',{snap:true});s.shot('WIDE',{dur:'cut'});
  const t=G.el('div','ep-title','<small>'+G.esc(G.data.chars[id.split(':')[0]].role)+' 에피소드</small><b>'+G.esc(ep.title)+'</b>',G.$('stage'));
  const sk=G.el('button','btn sm ghost','SKIP ▶',G.$('stage'));sk.style.cssText='position:absolute;right:12px;top:calc(12px + env(safe-area-inset-top,0px));z-index:75';
  let skipped=false;sk.onclick=e=>{e.stopPropagation();skipped=true;D.abort()};
  await G.sleep(1400);t.remove();
  const steps=ep.steps.map(x=>({s:x.s,t:x.t,c:'',e:x.e||'neutral',g:0}));
  if(!skipped)await D.play(steps,{mode:'debate',onGauge:()=>{}});
  sk.remove();D.abort();G.engine.dialog.hide();
  const first=ST.epDone(id);
  G.scene.lobby.chars(id.split(':')[0]);
  if(first)G.ui.toast('💗 에피소드 감상 완료! 호감도 +3')};
 return X})();
