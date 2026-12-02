/* 대사창: 이름표 + 글자가 하나씩 나오는 대사 + 다음 화살표. 하단 영역(#dock)에 놓인다. 탭하면 한 번에 표시/다음으로. */
G.engine.dialog=(function(){
  const D={speed:30};let box,tag,txt,arrow,timer=null,typing=false,full='',resolve=null;
  D.build=function(){box=G.el('div','dlg');tag=G.el('div','tag','—',box);txt=G.el('div','txt','',box);arrow=G.el('i','arrow','▼',box);return box};
  D.show=function(){if(!box)D.build();G.ui.dock(box);return box};
  D.hide=function(){G.ui.dock(null)};
  D.node=()=>box;
  D.setName=function(n,narr){if(!box)return;tag.textContent=n||'—';box.classList.toggle('narr',!!narr)};
  D.clear=function(){if(!txt)return;txt.textContent='';arrow.style.visibility='hidden'};
  D.isTyping=()=>typing;
  /* tp={m,p} 말속도·쉼 배수. tp.rush={cut,hold,from,to,after,beats,onCut,onResume}: 천천히 시작해 점점 빨라지다가 cut 글자에서 hold(ms) 동안 멈추고(눈 감고 한숨),
     이후 한 톤 낮춘 속도(after배)로 재시작해 서서히 원래 속도로 돌아온다. */
  D.type=function(text,tp,sfx){tp=tp||{m:1,p:1};if(!box)D.show();return new Promise(res=>{typing=true;full=text;resolve=res;let k=0;txt.textContent='';arrow.style.visibility='hidden';const base=D.speed*tp.m,R=tp.rush||null;let cutDone=false;if(tp.wobble){txt.classList.add('wob');setTimeout(()=>txt.classList.remove('wob'),650)}
    const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
    const fac=()=>{if(!R)return 1;if(k<R.cut){const q=k/R.cut;return R.from+(R.to-R.from)*q*q}if(!cutDone)return R.to;const q=Math.min(1,(k-R.cut)/14);return R.after+(1-R.after)*q};
    const step=()=>{k++;txt.innerHTML=esc(text.slice(0,k))+'<span class="rest">'+esc(text.slice(k))+'</span>';txt.scrollTop=txt.scrollHeight;const f=fac();
      if(k%2===0&&sfx!==false)G.audio.beep(480+Math.random()*140+(R?Math.max(0,(R.from-f))*120:0),.04);
      if(k>=text.length){finish();return}
      if(R&&R.beats)R.beats.forEach(b=>{if(!b.done&&k>=b.k){b.done=true;try{b.fn()}catch(e){}}});
      if(R&&!cutDone&&k>=R.cut){cutDone=true;try{R.onCut&&R.onCut()}catch(e){}if(R.hint)txt.innerHTML=esc(text.slice(0,k))+'<span class="sfxt"> '+esc(R.hint)+'</span>';timer=setTimeout(()=>{try{R.onResume&&R.onResume()}catch(e){}step()},R.hold||1400);return}
      const ch=text[k-1];let d=base*f;if(ch===','||ch==='，')d+=d*3*tp.p;else if(ch==='.'||ch==='…')d+=d*5*tp.p;else if(ch==='?'||ch==='!')d+=d*4*tp.p;timer=setTimeout(step,d)};
    timer=setTimeout(step,base*(R?R.from:1))})};
  function finish(){clearTimeout(timer);if(!typing)return;typing=false;txt.textContent=full;arrow.style.visibility='visible';const r=resolve;resolve=null;if(r)r()}
  D.skip=finish;
  D.stop=function(){clearTimeout(timer);typing=false;resolve=null};
  D.arrow=on=>{if(arrow)arrow.style.visibility=on?'visible':'hidden'};
  return D})();
