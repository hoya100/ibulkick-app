/* 효과음(WebAudio 합성). 외부 파일 없음. 설정에서 끌 수 있다. */
G.audio=(function(){
  const A={muted:false};let AC=null;
  function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC}
  A.unlock=()=>{const a=ac();if(a&&a.state==='suspended')a.resume()};
  A.beep=function(f,d,v,type){if(A.muted)return;const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'square';o.frequency.value=f;g.gain.value=v||.04;o.connect(g);g.connect(a.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+d);o.stop(a.currentTime+d)};
  A.thud=function(){if(A.muted)return;const a=ac();if(!a)return;const n=Math.floor(a.sampleRate*.25),b=a.createBuffer(1,n,a.sampleRate),ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=380;const g=a.createGain();g.gain.value=.9;s.connect(f);f.connect(g);g.connect(a.destination);s.start();
    const o=a.createOscillator(),g2=a.createGain();o.frequency.setValueAtTime(130,a.currentTime);o.frequency.exponentialRampToValueAtTime(40,a.currentTime+.18);g2.gain.setValueAtTime(.7,a.currentTime);g2.gain.exponentialRampToValueAtTime(.001,a.currentTime+.2);o.connect(g2);g2.connect(a.destination);o.start();o.stop(a.currentTime+.22)};
  A.noise=function(len,hp,vol){if(A.muted)return;const a=ac();if(!a)return;const n=Math.floor(a.sampleRate*len),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=(Math.random()*2-1)*Math.pow(1-i/n,1.5);
    const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=hp||1800;const g=a.createGain();g.gain.value=vol||.3;s.connect(f);f.connect(g);g.connect(a.destination);s.start()};
  A.fanfare=()=>[660,880,1320].forEach((f,k)=>setTimeout(()=>A.beep(f,.25,.06),k*140));
  const SFX={gasp:()=>{A.beep(420,.08,.06);setTimeout(()=>A.beep(900,.12,.06),70)},sparkle:()=>[1320,1760,2217].forEach((f,i)=>setTimeout(()=>A.beep(f,.1,.04),i*70)),
    cut:()=>A.beep(1300,.05,.06),whoosh:()=>A.beep(260,.16,.04),rumble:()=>A.beep(90,.45,.06),sigh:()=>A.beep(300,.4,.04),paper:()=>A.noise(.12,1800,.35),
    tap:()=>A.beep(700,.04,.04),ok:()=>{A.beep(660,.08,.05);setTimeout(()=>A.beep(990,.1,.05),70)},no:()=>A.beep(180,.14,.06),step:n=>A.beep(92+(n%2)*14,.08,.05)};
  A.sfx=(n,a)=>{const f=SFX[n];if(f)f(a)};
  ['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,A.unlock));
  return A})();
