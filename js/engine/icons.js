/* ===== 얇은 선 아이콘: 글자 이모지를 SVG로 자동 교체 + ▒ 가림 글씨 =====
   화면에 들어오는 모든 글자를 감시해서 아래 표에 있는 이모지를 선 아이콘으로 바꾼다. 표에 없는 글자는 그대로 둔다. */
(function(){
  const P={
    scale:'<path d="M12 4v16M6 20h12M5 7h14M5 7l-3 7a3.2 3.2 0 006 0zM19 7l-3 7a3.2 3.2 0 006 0z"/>',
    coin:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><path d="M12 9.5v5"/>',
    gavel:'<path d="M9 3l6 6-3 3-6-6z"/><path d="M12.5 9.5L20 17M3 21h9"/>',
    lock:'<rect x="5" y="11" width="14" height="9"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    unlock:'<rect x="5" y="11" width="14" height="9"/><path d="M8 11V8a4 4 0 017.5-2"/>',
    flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
    crown:'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
    bag:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2"/>',
    medal:'<circle cx="12" cy="14" r="5"/><path d="M8 3l4 6 4-6M12 11.5v5"/>',
    gift:'<rect x="4" y="9" width="16" height="11"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-5-1 .5 1.5 3 1 5 1zM12 9c2-4 6-4 5-1-.5 1.5-3 1-5 1z"/>',
    clip:'<rect x="5" y="4" width="14" height="17"/><path d="M9 2h6v4H9zM8 11h8M8 15h8"/>',
    news:'<path d="M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-2 2M7 9h7M7 12h7M7 15h4"/>',
    mail:'<rect x="3" y="6" width="18" height="13"/><path d="M3 7l9 7 9-7"/>',
    book:'<path d="M4 5h6a2 2 0 012 2v13a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v13a2 2 0 012-2h6z"/>',
    heart:'<path d="M12 20S4 15 4 9.5A4.3 4.3 0 0112 7a4.3 4.3 0 018 2.5C20 15 12 20 12 20z"/>',
    home:'<path d="M3 11l9-7 9 7M6 10v10h12V10M10 20v-6h4v6"/>',
    books:'<path d="M4 4h4v16H4zM10 4h4v16h-4zM16 6l4-1 3 15-4 1z"/>',
    moon:'<path d="M19 14.5A8 8 0 019.5 5 8 8 0 1019 14.5z"/>',
    folder:'<path d="M3 6h7l2 2h9v11H3z"/>',
    paperclip:'<path d="M16 8l-6.5 6.5a2 2 0 01-3-3L14 4a4 4 0 016 6l-8 8a6 6 0 01-9-9"/>',
    scroll:'<path d="M7 4h11v14a2 2 0 01-2 2H6a2 2 0 002-2V6a2 2 0 00-1-2zM11 8h4M11 12h4"/>',
    wrench:'<path d="M14 6a4 4 0 005 5l-9 9-4-4 9-9z"/><path d="M14 6l3 3"/>',
    party:'<path d="M4 20l4-12 8 8zM13 5l1 2M17 8l2-1M16 3l-1 2M19 12h2"/>',
    mask:'<path d="M4 5h16v7a8 8 0 01-16 0zM8 10h2M14 10h2M9 15c2 1.5 4 1.5 6 0"/>',
    check:'<circle cx="12" cy="12" r="9"/><path d="M7.5 12.5l3 3 6-6.5"/>',
    search:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6"/>',
    target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    bolt:'<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
    upload:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
    bars:'<path d="M5 20V10M12 20V4M19 20v-7M3 20h18"/>',
    cart:'<path d="M3 4h3l2 11h11l2-8H7M9 20h.01M18 20h.01"/>',
    gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    shield:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>',
    dice:'<rect x="4" y="4" width="16" height="16"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>',
    court:'<path d="M3 9l9-5 9 5zM5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/>',
    cup:'<path d="M5 8h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10h2a2 2 0 010 4h-2M9 3v2M12 3v2"/>',
    pencil:'<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>',
    chat:'<path d="M4 5h16v11H11l-5 4v-4H4z"/>',
    bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 11c.5.5.5 1 .5 2h6c0-1 0-1.5.5-2A6 6 0 0012 3z"/>',
    cal:'<rect x="4" y="5" width="16" height="15"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    ticket:'<path d="M3 8h18v3a2 2 0 000 4v3H3v-3a2 2 0 000-4zM14 8v10"/>',
    refresh:'<path d="M20 11a8 8 0 00-14-4M4 4v4h4M4 13a8 8 0 0014 4M20 20v-4h-4"/>',
    horn:'<path d="M4 10v4h3l8 4V6L7 10zM18 9a4 4 0 010 6"/>',
    spark:'<path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    trophy:'<path d="M7 4h10v5a5 5 0 01-10 0zM7 6H4v2a3 3 0 003 3M17 6h3v2a3 3 0 01-3 3M12 14v4M8 20h8"/>',
    link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7L12 6M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7L12 18"/>',
    tv:'<rect x="3" y="6" width="18" height="12"/><path d="M8 21h8M12 18v3"/>',
    note:'<path d="M9 18V6l10-2v12M9 18a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0zM19 16a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>',
    doc:'<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7"/>',
    warn:'<path d="M12 4l9 16H3zM12 10v5M12 17.5h.01"/>',
    timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
    hourglass:'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
    siren:'<path d="M6 18v-5a6 6 0 0112 0v5zM4 21h16M12 3v2M3 8l2 1M21 8l-2 1"/>',
    speaker:'<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11"/>',
    vib:'<rect x="8" y="3" width="8" height="18"/><path d="M4 8v8M20 8v8"/>',
    broom:'<path d="M14 3l4 4-6 6-4-4zM8 13l-4 7 7-4"/>',
    robot:'<rect x="5" y="8" width="14" height="11"/><path d="M12 8V4M9 13h.01M15 13h.01M9 16h6M3 12v3M21 12v3"/>',
    kbd:'<rect x="3" y="7" width="18" height="11"/><path d="M7 11h.01M11 11h.01M15 11h.01M7 15h10"/>',
    phone:'<rect x="7" y="3" width="10" height="18"/><path d="M11 18h2"/>',
    bomb:'<circle cx="11" cy="14" r="7"/><path d="M16 8l3-3M18 4l2 2"/>',
    dove:'<path d="M3 14c4 0 6-3 8-6 2 2 4 3 6 2l4-3c0 6-3 11-10 11a7 7 0 01-8-4z"/>',
    cap:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
    tag:'<path d="M3 12V4h8l10 10-8 8z M7.5 8h.01"/>',
    star:'<path d="M12 3l2.7 6 6.3.6-4.8 4.3 1.5 6.3L12 17l-5.7 3.2 1.5-6.3L3 9.6 9.3 9z"/>',
    smirk:'<circle cx="12" cy="12" r="9"/><path d="M8 10h2M14 10h2M8 15c3 2 6 1 8-1"/>',
    cry:'<circle cx="12" cy="12" r="9"/><path d="M8 10h2M14 10h2M9 16c2-2 4-2 6 0M8.5 12.5v4M15.5 12.5v4"/>',
    face:'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M8.5 14.5c2 2 5 2 7 0"/>',
    unk:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 2-2.5 2-2.5 4M12 17h.01"/>',
    dot:'<circle cx="12" cy="12" r="5"/>'
  };
  const M={'⚖':'scale','🪙':'coin','💸':'coin','🔨':'gavel','🔒':'lock','🔓':'unlock','🔥':'flame','👑':'crown','🎒':'bag','🏅':'medal','🎖':'medal','🥇':'medal','🎁':'gift','📋':'clip','📰':'news','📨':'mail','📮':'mail','📖':'book','💗':'heart','💓':'heart','💘':'heart','🏠':'home','📚':'books','🌙':'moon','🗂':'folder','📎':'paperclip','📜':'scroll','🛠':'wrench','🎉':'party','🎭':'mask','✅':'check','🔎':'search','🔍':'search','🎯':'target','⚡':'bolt','📤':'upload','📊':'bars','🛒':'cart','⚙':'gear','🛡':'shield','💂':'shield','🎰':'dice','🎲':'dice','🏛':'court','☕':'cup','🍵':'cup','📝':'pencil','✍':'pencil','💬':'chat','💭':'chat','💡':'bulb','📅':'cal','🎫':'ticket','🔄':'refresh','📢':'horn','✨':'spark','🌟':'star','★':'star','🚩':'flag','🏳':'flag','🏆':'trophy','🔗':'link','📺':'tv','🎵':'note','📄':'doc','⚠':'warn','⏱':'timer','⏳':'hourglass','🚨':'siren','🔊':'speaker','📳':'vib','🧹':'broom','🤖':'robot','⌨':'kbd','📱':'phone','💣':'bomb','🕊':'dove','🎓':'cap','🧑':'user','🏷':'tag','😏':'smirk','😭':'cry','😱':'face','😴':'face','🥲':'face','🙂':'face','🤔':'face','🧐':'face','🤡':'face','🙆':'face','👌':'check','👋':'face','❔':'unk','🩹':'heart','🥀':'heart','🍀':'star','🎬':'clip','📅':'cal','⚔':'shield','🗡':'shield','⚪':'dot','🟢':'dot','🟡':'dot','🟠':'dot','🔴':'dot','🎃':'face','🤧':'face','🌡':'timer','🪑':'court','🏫':'court','🌿':'star','🌸':'star','🌇':'moon','🍻':'cup','🚇':'phone','🤝':'link','🕰':'timer','🌀':'refresh'};
  G.icon=function(n,cls){return '<svg class="ico'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">'+(P[n]||P.dot)+'</svg>'};
  const keys=Object.keys(M).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
  const RX=new RegExp('('+keys.join('|')+')\\uFE0F?','g');
  const tmp=document.createElement('template');
  function conv(node){
    if(node.nodeType===3){const t=node.nodeValue;RX.lastIndex=0;if(!RX.test(t))return;
      RX.lastIndex=0;const p=node.parentNode;if(!p||/^(TEXTAREA|INPUT|SCRIPT|STYLE|OPTION)$/.test(p.nodeName)||p.closest&&p.closest('[data-noemo]'))return;
      tmp.innerHTML=t.replace(/[&<]/g,c=>c==='&'?'&amp;':'&lt;').replace(RX,(m,e)=>G.icon(M[e]));
      node.replaceWith(...tmp.content.childNodes);return}
    if(node.nodeType!==1||/^(TEXTAREA|INPUT|SCRIPT|STYLE|SVG|svg|CANVAS)$/.test(node.nodeName)||node.hasAttribute('data-noemo'))return;
    Array.from(node.childNodes).forEach(conv)}
  let busy=false;
  const mo=new MutationObserver(ms=>{if(busy)return;busy=true;try{ms.forEach(m=>{m.addedNodes.forEach(conv);if(m.type==='characterData')conv(m.target)})}finally{busy=false}});
  G.icons={start(){conv(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true})},conv};
  /* ▒ 가림 글씨: 잠긴 문장이 몇 글자인지는 보이게, 내용은 가린다 */
  G.redact=function(t,max){t=String(t||'').slice(0,max||26);return '<span class="rd">'+t.split(/\s+/).filter(Boolean).map(w=>'<i class="rdb" style="width:'+Math.max(1.1,w.length*.72).toFixed(1)+'em"></i>').join('')+'</span>'};
})();
