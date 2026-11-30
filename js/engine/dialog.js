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
  D.type=function(text,tp,sfx){tp=tp||{m:1,p:1};if(!box)D.show();return new Promise(res=>{typing=true;full=text;resolve=res;let k=0;txt.textContent='';arrow.style.visibility='hidden';const base=D.speed*tp.m;
    const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');const step=()=>{k++;txt.innerHTML=esc(text.slice(0,k))+'<span class="rest">'+esc(text.slice(k))+'</span>';txt.scrollTop=txt.scrollHeight;if(k%2===0&&sfx!==false)G.audio.beep(480+Math.random()*140,.04);
      if(k>=text.length){finish();return}
      const ch=text[k-1];let d=base;if(ch===','||ch==='，')d+=base*3*tp.p;else if(ch==='.'||ch==='…')d+=base*5*tp.p;else if(ch==='?'||ch==='!')d+=base*4*tp.p;timer=setTimeout(step,d)};
    timer=setTimeout(step,base)})};
  function finish(){clearTimeout(timer);if(!typing)return;typing=false;txt.textContent=full;arrow.style.visibility='visible';const r=resolve;resolve=null;if(r)r()}
  D.skip=finish;
  D.stop=function(){clearTimeout(timer);typing=false;resolve=null};
  D.arrow=on=>{if(arrow)arrow.style.visibility=on?'visible':'hidden'};
  return D})();
