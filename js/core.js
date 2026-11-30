/* 전역 네임스페이스. 모든 모듈은 G 아래에 등록한다. (ES 모듈 대신 일반 스크립트: 파일 더블클릭·GitHub Pages·앱 포장 모두에서 동일하게 동작) */
const G={data:{},engine:{},ui:{},scene:{}};
G.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
G.lerp=(a,b,t)=>a+(b-a)*t;
G.ease={linear:t=>t,inOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,out:t=>1-Math.pow(1-t,3),inOutSine:t=>-(Math.cos(Math.PI*t)-1)/2};
G.sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* DOM 도우미 */
G.$=id=>document.getElementById(id);
G.el=(tag,cls,html,parent)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;if(parent)parent.appendChild(e);return e};
G.esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
G.pick=a=>a[Math.floor(Math.random()*a.length)];
G.sample=(a,n)=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b.slice(0,Math.min(n,b.length))};
G.fmt=(s,o)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>o[k]!=null?o[k]:m);
/* 저장소: 폰 안(localStorage). 막히면(사생활 모드 등) 메모리에만 저장하고 게임은 계속 돈다. 앱 포장 때 이 한 곳만 Capacitor Preferences로 바꾸면 된다. */
G.store=(function(){const mem={};return {
  get(k,d){try{const v=localStorage.getItem(k);return v==null?(k in mem?mem[k]:d):JSON.parse(v)}catch(e){return k in mem?mem[k]:d}},
  set(k,v){mem[k]=v;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},
  del(k){delete mem[k];try{localStorage.removeItem(k)}catch(e){}}}})();
