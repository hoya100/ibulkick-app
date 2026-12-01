/* 효과음(WebAudio 합성). 외부 파일 없음. 설정에서 끌 수 있다. */
G.audio=(function(){
  const A={muted:false};let AC=null;
  function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC}
  A.unlock=()=>{const a=ac();if(a&&a.state==='suspended')a.resume()};
  A.beep=function(f,d,v,type){if(A.muted)return;const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'square';o.frequency.value=f;g.gain.value=v||.04;o.connect(g);g.connect(a.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.stop(a.currentTime+d)};
  A.thud=function(){A.vib(60);if(A.muted)return;const a=ac();if(!a)return;const n=Math.floor(a.sampleRate*.25),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=380;const g=a.createGain();g.gain.value=.9;s.connect(f);f.connect(g);g.connect(a.destination);s.start();
    const o=a.createOscillator(),g2=a.createGain();o.frequency.setValueAtTime(130,a.currentTime);o.frequency.exponentialRampToValueAtTime(40,a.currentTime+.18);g2.gain.setValueAtTime(.7,a.currentTime);g2.gain.exponentialRampToValueAtTime(.001,a.currentTime+.2);o.connect(g2);g2.connect(a.destination);o.start();o.stop(a.currentTime+.22)};
  A.noise=function(len,hp,vol){if(A.muted)return;const a=ac();if(!a)return;const n=Math.floor(a.sampleRate*len),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.5);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=hp||1800;const g=a.createGain();g.gain.value=vol||.3;s.connect(f);f.connect(g);g.connect(a.destination);s.start()};
  A.fanfare=()=>{A.vib([30,40,80]);[660,880,1320].forEach((f,k)=>setTimeout(()=>A.beep(f,.25,.06),k*140))};
  const SFX={gasp:()=>{A.beep(420,.08,.06);setTimeout(()=>A.beep(900,.12,.06),70)},sparkle:()=>[1320,1760,2217].forEach((f,i)=>setTimeout(()=>A.beep(f,.1,.04),i*70)),
    cut:()=>A.beep(1300,.05,.06),whoosh:()=>A.beep(260,.16,.04),rumble:()=>A.beep(90,.45,.06),sigh:()=>A.beep(300,.4,.04),paper:()=>A.noise(.12,1800,.35),
    tap:()=>A.beep(700,.04,.04),ok:()=>{A.beep(660,.08,.05);setTimeout(()=>A.beep(990,.1,.05),70)},no:()=>A.beep(180,.14,.06),step:n=>A.beep(92+(n%2)*14,.08,.05)};
  /* 진동(설정에서 끌 수 있음) */
  const st=()=>(G.state&&G.state.data&&G.state.data.settings)||{};
  A.vib=pat=>{try{if(st().vib!==false&&navigator.vibrate)navigator.vibrate(pat)}catch(e){}};
  const VB={rumble:[40,30,70],no:25,ok:12,gasp:20,cut:8};
  A.sfx=(n,a)=>{const f=SFX[n];if(f)f(a);if(VB[n])A.vib(VB[n])};
  /* ===== 배경음악: 외부 파일 없이 WebAudio로 만든 짧은 루프 3곡(로비·재판·판결) ===== */
  const N=m=>440*Math.pow(2,(m-69)/12);
  const TR={
   lobby:{bpm:96,lead:'sine',pad:'triangle',steps:16,
     mel:[72,0,76,0,79,0,76,0,74,0,77,0,81,0,77,0, 72,0,76,0,79,0,84,0,83,0,79,0,76,0,0,0],bass:[48,0,0,0,53,0,0,0,55,0,0,0,53,0,0,0, 48,0,0,0,53,0,0,0,55,0,0,0,52,0,0,0],lv:.9},
   trial:{bpm:112,lead:'square',pad:'sawtooth',steps:16,
     mel:[69,0,0,72,0,0,76,0,75,0,0,72,0,0,69,0, 69,0,0,72,0,0,77,0,76,0,0,72,0,71,0,0],bass:[45,0,45,0,45,0,45,0,43,0,43,0,43,0,43,0, 45,0,45,0,45,0,45,0,41,0,41,0,43,0,43,0],lv:.55},
   verdict:{bpm:104,lead:'triangle',pad:'sine',steps:16,
     mel:[72,76,79,84,0,0,83,0,79,0,76,0,79,0,0,0, 74,77,81,86,0,0,84,0,81,0,77,0,72,0,0,0],bass:[48,0,0,0,55,0,0,0,53,0,0,0,55,0,0,0, 50,0,0,0,57,0,0,0,55,0,0,0,48,0,0,0],lv:.8},
   story:{bpm:72,lead:'sine',pad:'triangle',steps:16,
     mel:[69,0,0,0,72,0,0,0,76,0,0,0,72,0,0,0, 67,0,0,0,71,0,0,0,74,0,0,0,71,0,0,0],bass:[45,0,0,0,0,0,0,0,43,0,0,0,0,0,0,0, 41,0,0,0,0,0,0,0,43,0,0,0,0,0,0,0],lv:.7}};
  let cur=null,timer=null,nextT=0,stp=0,mg=null,wantBgm=null;
  const bgmOn=()=>st().bgm!==false&&!A.muted;
  function note(a,f,t,d,type,v){const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+.05)}
  function sched(){const a=ac();if(!a||!cur)return;const T=TR[cur],sp=60/T.bpm/2;while(nextT<a.currentTime+.4){const k=stp%(T.mel.length);
      const m=T.mel[k],b=T.bass[k];if(m)note(a,N(m),nextT,sp*1.8,T.lead,.05*T.lv);if(b)note(a,N(b),nextT,sp*3,T.pad,.06*T.lv);
      nextT+=sp;stp++}}
  A.bgm=function(name){wantBgm=name||null;if(!bgmOn()||!name){A.bgmStop();return}if(cur===name&&timer)return;const a=ac();if(!a)return;A.bgmStop(true);
    if(a.state==='suspended')a.resume();mg=a.createGain();mg.gain.value=0.0001;mg.connect(a.destination);mg.gain.linearRampToValueAtTime(.8,a.currentTime+1.2);cur=name;stp=0;nextT=a.currentTime+.1;timer=setInterval(sched,120);sched()};
  A.bgmStop=function(quick){if(timer){clearInterval(timer);timer=null}const a=ac();if(mg&&a){const g=mg;try{g.gain.cancelScheduledValues(a.currentTime);g.gain.setValueAtTime(g.gain.value,a.currentTime);g.gain.linearRampToValueAtTime(.0001,a.currentTime+(quick?.15:.6));setTimeout(()=>{try{g.disconnect()}catch(e){}},900)}catch(e){}}mg=null;if(!quick)cur=null};
  A.bgmRefresh=()=>A.bgm(wantBgm);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)A.bgmStop();else if(wantBgm)A.bgm(wantBgm)});
  A.sfx=(n,a)=>{const f=SFX[n];if(f)f(a);if(VB[n])A.vib(VB[n])};
  ['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,A.unlock));
  return A})();
