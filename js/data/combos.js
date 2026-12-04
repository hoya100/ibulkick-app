/* 연계 연출 데이터 (Streamlit 판 COMBO/TEMPO 이식). 대사에 맞춰 자세(pose)·표정(expr)·카메라(look)·진동·효과음을 박자(beat)로 이어 붙인다.
   d = 시작 후 ms, pose = HD_POSES 자세, rate = 속도, look = 카메라 이름(director.js LOOK), flinch = 흔들림 세기. 한 줄 추가하면 새 연계 동작이 생긴다. */
G.data.combos={
 l_smug:[{d:0,pose:'smug',rate:6}],
 l_cross:[{d:0,pose:'smug',rate:6},{d:380,pose:'lean',rate:5,look:'LCROSS',sfx:'sparkle'}],
 l_lean:[{d:0,pose:'smug',rate:6},{d:420,pose:'lean2',rate:4}],
 l_chin:[{d:0,pose:'chin',rate:5}],
 l_flip:[{d:0,pose:'flip',rate:7,expr:'smirk',sfx:'sparkle'},{d:1500,pose:'smug',rate:5}],
 l_shrug:[{d:0,pose:'shrug',rate:9},{d:1400,pose:'smug',rate:5}],
 l_point:[{d:0,pose:'point',rate:9,expr:'smirk'}],
 l_wave:[{d:0,pose:'wave',rate:8,expr:'smirk'},{d:1400,jit:0}],
 l_plead:[{d:0,pose:'plead',rate:12,expr:'aggrieved'}],
 l_despair:[{d:0,pose:'despair',rate:3,expr:'tears'}],
 l_stand:[{d:0,pose:'stand',rate:5}],
 j_write:[{d:0,pose:'write',rate:5},{d:700,jit:.3}],
 p_still:[{d:0,pose:'ask',rate:3}],
 l_panic:[{d:0,pose:'panic',rate:16,expr:'panic',flinch:.12,sfx:'gasp',icon:'drop'},{d:500,jit:.9},{d:1300,jit:0}],
 p_main:[{d:0,pose:'main',rate:6}],
 p_cross:[{d:0,pose:'cross',rate:6}],
 p_chin:[{d:0,pose:'chin',rate:5}],
 p_point:[{d:0,pose:'point',rate:12,sfx:'whoosh',expr:'angry'}],
 p_fist:[{d:0,pose:'fist',rate:10,expr:'angry'},{d:900,jit:0}],
 p_slap:[{d:0,pose:'windup',rate:15,sfx:'whoosh'},{d:200,pose:'slap',rate:40,flinch:.3,thud:1,expr:'angry'}],
 p_adjust:[{d:0,pose:'adjust',rate:6}],
 p_away:[{d:0,pose:'away',rate:5}],
 p_ask:[{d:0,pose:'ask',rate:9}],
 p_slam:[{d:0,pose:'windup',rate:15,sfx:'whoosh'},{d:170,pose:'slam',rate:44,look:'PSLAM',fast:1,flinch:.55,thud:1,expr:'angry'},{d:860,rapid:1}],
 p_panic:[{d:0,pose:'panic',rate:14,expr:'panic',sfx:'gasp'},{d:250,jit:.5},{d:750,jit:0}],
 j_main:[{d:0,pose:'main',rate:5}],
 l_fluster:[{d:0,pose:'stand',rate:14,expr:'panic'},{d:380,jit:.12}],
 l_recover:[{d:0,pose:'flip',rate:9,expr:'smirk',sfx:'sparkle',jit:0},{d:1400,pose:'smug',rate:5}],
 l_block:[{d:0,pose:'stand',rate:7,expr:'blocked'}],
 j_absorb:[{d:0,pose:'immerse',rate:3,expr:'absorbed'},{d:1400,pose:'immerse2',rate:3}],
 j_aware:[{d:0,pose:'main',rate:16,expr:'aware',sfx:'gasp'}],
 j_awk:[{d:0,pose:'sip',rate:6,expr:'awkward'},{d:1900,pose:'main',rate:5}],
 j_sigh:[{d:0,pose:'sigh',rate:6,sfx:'sigh'}],
 j_sleep:[{d:0,pose:'sigh',rate:6,sfx:'sigh'},{d:850,pose:'sleep',rate:10,expr:'asleep',look:'JSLEEP',thud:1,flinch:.3}],
 p_rush:[{d:0,pose:'ask',rate:5}],
 p_calm:[{d:0,expr:'steady',jit:0},{d:260,pose:'adjust',rate:6,sfx:'sigh'}],
 p_cough:[{d:0,pose:'adjust',rate:6,expr:'impatient'}],
 p_csip:[{d:0,pose:'sip',rate:7,expr:'impatient'}],
 p_front:[{d:0,pose:'front',rate:5,expr:'stare'}],
 p_sip:[{d:0,pose:'sip',rate:6,expr:'stare'},{d:2300,pose:'front',rate:5,expr:'stare'}],
 p_tap:[{d:0,pose:'tap',rate:9,expr:'impatient'},{d:380,pose:'tap',rate:30,expr:'impatient',over:{ly:126}},{d:560,pose:'tap',rate:30,expr:'impatient',over:{ly:137}},{d:740,pose:'tap',rate:30,expr:'impatient',over:{ly:126}},{d:920,pose:'tap',rate:30,expr:'impatient',over:{ly:137}},{d:1100,pose:'tap',rate:30,expr:'impatient',over:{ly:126}},{d:1280,pose:'tap',rate:30,expr:'impatient',over:{ly:137}},{d:2200,pose:'front',rate:5,expr:'stare'}],
 j_watch:[{d:0,pose:'watch',rate:7,expr:'glance'},{d:1900,pose:'main',rate:5,expr:'neutral'}],
 j_yawn:[{d:0,pose:'sigh',rate:7,expr:'yawn',sfx:'sigh'},{d:1700,expr:'neutral'}],
 j_rub:[{d:0,pose:'rub',rate:8,expr:'asleep'},{d:1500,pose:'main',rate:5,expr:'neutral'}],
 j_sip:[{d:0,pose:'sip',rate:6},{d:1900,pose:'main',rate:5}],
 j_stretch:[{d:0,pose:'stretch',rate:5,expr:'yawn'},{d:1800,pose:'main',rate:5,expr:'neutral'}],
 j_gavel:[{d:0,pose:'gavUp',rate:9,look:'JGAV',sfx:'rumble'},{d:520,pose:'gavHit',rate:55,look:'JGHIT',flinch:.6,thud:1,expr:'angry'},{d:1150,pose:'main',rate:5,look:'J'}]
};
/* 말하는 속도: 검사=빠르고 날카롭게 / 변호사=여유 / 판사=느리고 무겁게. m=글자 간격 배수, p=쉼표·마침표 뒤 멈춤 배수, gap=말 시작 전 뜸(ms) */
G.data.tempo={
 base:{P:{m:.85,p:.6,gap:90},L:{m:1,p:1,gap:200},J:{m:1.3,p:1.5,gap:380}},
 combo:{l_despair:{m:1.8,gap:0},j_write:{m:1.35,p:1.5,gap:0},p_slam:{m:.5,p:.25,gap:50},p_ask:{m:.95,p:1.1,gap:140},p_rush:{m:1,p:.25,gap:140},p_panic:{m:1.15,p:1.4,gap:220},l_cross:{m:1.12,p:1.2,gap:260},l_panic:{m:1.2,p:1.5,gap:240},j_sleep:{m:1.7,p:1.8,gap:520},j_sigh:{m:1.5,p:1.7,gap:460},j_gavel:{m:.95,p:1,gap:160}}
};

/* 지문 전용 표정(시선 내리기·하품) — 표정 표에 덧붙인다 */
if(G.data.expr){G.data.expr.stare={label:'정면',mouth:'flat',brow:1,lid:.05,gx:0,gy:0,fx:[]};G.data.expr.impatient={label:'재촉',mouth:'flat',brow:2,lid:.3,gx:0,gy:0,fx:[]};G.data.expr.glance={label:'힐끗',mouth:'flat',brow:0,lid:.45,gx:-3,gy:3,fx:[]};G.data.expr.suppress={label:'웃음 참기',mouth:'press',brow:2,lid:.55,gx:-4,gy:1,fx:['blush','sweat']};G.data.expr.absorbed={label:'몰입',mouth:'hmm',brow:2,lid:.25,gx:0,gy:3,fx:['tears']};G.data.expr.aware={label:'눈치챔',mouth:'hmm',brow:-2,lid:0,gx:0,gy:0,fx:['sweat']};G.data.expr.awkward={label:'뻘쭘',mouth:'flat',brow:1,lid:.1,gx:-3,gy:1,fx:['blush','sweat']};G.data.expr.blocked={label:'말 막힘',mouth:'open',brow:-2,lid:.1,gx:0,gy:2,fx:['sweat']};G.data.expr.attentive={label:'경청',mouth:'flat',brow:-1,lid:0,gx:0,gy:0,fx:[]};G.data.expr.content={label:'흡족',mouth:'smile',brow:0,lid:.25,gx:0,gy:0,fx:[]};G.data.expr.happy={label:'기쁨',mouth:'smile',brow:-1,lid:0,gx:0,gy:0,fx:['blush'],icon:'sparkle'};G.data.expr.delight={label:'환호',mouth:'grin',brow:-1,lid:0,gx:0,gy:0,fx:['arcs','blush'],icon:'sparkle'};G.data.expr.laugh={label:'웃음',mouth:'grin',brow:-1,lid:0,gx:0,gy:0,fx:['arcs','blush'],icon:'sparkle'};G.data.expr.bashful={label:'쑥스러움',mouth:'smile',brow:1,lid:0,gx:-3,gy:1,fx:['blush','sweat'],icon:'drop'};G.data.expr.flustered={label:'허둥',mouth:'wavy',brow:-2,lid:0,gx:-2,gy:1,fx:['blush','sweat'],icon:'drop'};G.data.expr.curious={label:'궁금',mouth:'hmm',brow:-2,lid:0,gx:2,gy:-1,fx:[],icon:'question'};G.data.expr.clueless={label:'멍함',mouth:'hmm',brow:-1,lid:0,gx:0,gy:0,fx:[],icon:'question'};G.data.expr.concern={label:'걱정',mouth:'frown',brow:2,lid:.15,gx:0,gy:1,fx:[],icon:'drop'};G.data.expr.pity={label:'안쓰러움',mouth:'frown',brow:2,lid:.3,gx:0,gy:1,fx:[],icon:'drop'};G.data.expr.moved={label:'뭉클',mouth:'wavy',brow:2,lid:.3,gx:0,gy:1,fx:['blush'],icon:'heart'};G.data.expr.determined={label:'결연',mouth:'flat',brow:3,lid:.2,gx:0,gy:0,fx:[]};G.data.expr.stern={label:'엄격',mouth:'flat',brow:2,lid:.25,gx:0,gy:0,fx:[]};G.data.expr.brave={label:'각오',mouth:'flat',brow:3,lid:0,gx:0,gy:0,fx:['sweat']};G.data.expr.displeased={label:'불쾌',mouth:'frown',brow:3,lid:.3,gx:0,gy:0,fx:[],icon:'anger'};G.data.expr.triumph={label:'의기양양',mouth:'grin',brow:-2,lid:.1,gx:0,gy:0,fx:[],icon:'sparkle'};G.data.expr.amused={label:'재미있음',mouth:'smile',brow:-1,lid:.3,gx:1,gy:0,fx:[]};G.data.expr.mischief={label:'장난기',mouth:'grin',brow:-1,lid:.35,gx:2,gy:0,fx:[]};G.data.expr.skeptical={label:'의심',mouth:'flat',brow:-2,lid:.35,gx:2,gy:0,fx:[],icon:'dots'};G.data.expr.bored={label:'지루함',mouth:'flat',brow:1,lid:.55,gx:0,gy:1,fx:[],icon:'dots'};G.data.expr.fond={label:'애틋',mouth:'smile',brow:1,lid:.4,gx:0,gy:1,fx:['blush'],icon:'heart'};G.data.expr.dreamy={label:'몽롱',mouth:'smile',brow:0,lid:.45,gx:0,gy:2,fx:[]};G.data.expr.steady={label:'숨 고르기',mouth:'flat',brow:2,lid:1,gx:0,gy:0,fx:[]};G.data.expr.yawn={label:'하품',mouth:'open',brow:2,lid:1,gx:0,gy:0,fx:[]}}
