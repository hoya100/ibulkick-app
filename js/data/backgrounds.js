/* 배경 데이터: 테마(색)와 앵커(자리 위치). 배경이 바뀌어도 카메라는 앵커로 자동 프레이밍된다(12-4, 12-6). */
G.data.backgrounds={
  /* 직접 그린 고해상도 붉은 법정. 자리는 사진 배경과 같은 좌표라 카메라 샷이 그대로 맞는다. */
  hd:{id:'hd',name:'붉은 법정',hd:true,
    theme:{wallA:'#8a5a34',wallB:'#6b4223',panel:'#a06a3c',trim:'#3d2412',floor:'#2a1a10',light:'#ffe2a8',sky:'#d8ecff',bench:'#2c1c12',desk:'#7a4a26',deskTop:'#b97c44',deskEdge:'#e1a468',deskDark:'#4a2a14'},
    seats:{PROSECUTOR:{x:294,bottom:566,k:.61},JUDGE:{x:640,bottom:441,k:.52},LAWYER:{x:986,bottom:566,k:.61}},
    deskTopY:543,deskW:384,deskH:177},
  /* 예전 웹판의 붉은 법정 사진 배경. 좌표는 핵심 장면(1280×720) 기준: 사진을 가로 1280으로 맞추고 위로 40px 올려 배치.
     seats: x=가로 중심, bottom=허리 아랫선(난간·법대에 가려지는 선), k=캐릭터 크기 배율(멀리 있는 판사가 더 작게) */
  photo:{id:'photo',name:'붉은 법정(사진)',photo:true,
    theme:{wallA:'#8a5a34',wallB:'#6b4223',panel:'#a06a3c',trim:'#3d2412',floor:'#2a1a10',light:'#ffe2a8',sky:'#d8ecff',bench:'#2c1c12',desk:'#7a4a26',deskTop:'#b97c44',deskEdge:'#e1a468',deskDark:'#4a2a14'},
    seats:{PROSECUTOR:{x:294,bottom:566,k:.61},JUDGE:{x:640,bottom:441,k:.52},LAWYER:{x:986,bottom:566,k:.61}},
    deskTopY:543,deskW:384,deskH:177},
  classic:{id:'classic',name:'기본 법정',
    theme:{wallA:'#8a5a34',wallB:'#6b4223',panel:'#a06a3c',trim:'#3d2412',floor:'#2a1a10',light:'#ffe2a8',sky:'#d8ecff',bench:'#2c1c12',desk:'#7a4a26',deskTop:'#b97c44',deskEdge:'#e1a468',deskDark:'#4a2a14'},
    /* 핵심 장면 크기 1280×720 기준 좌표. x=자리 중심, floorY=캐릭터 허리 아래가 책상에 가려지는 선(책상 윗면) */
    seats:{PROSECUTOR:{x:250},JUDGE:{x:640},LAWYER:{x:1030}},
    deskTopY:533, deskW:384, deskH:187},
  night:{id:'night',name:'야간 법정',
    theme:{wallA:'#3a3f66',wallB:'#262a4a',panel:'#4a507f',trim:'#14172b',floor:'#10121f',light:'#9fb4ff',sky:'#1b2150',bench:'#14162a',desk:'#3a3560',deskTop:'#6a64a0',deskEdge:'#9a94d8',deskDark:'#211f3d'},
    seats:{PROSECUTOR:{x:250},JUDGE:{x:640},LAWYER:{x:1030}},
    deskTopY:533, deskW:384, deskH:187}
};
/* 캐릭터 스프라이트(348×400 캔버스, 논리 200×232)를 월드에 놓을 때의 규격 */
G.data.sprite={slotW:365,slotH:420,unit:1.826,headY:58,bodyTopY:100,logicalH:232};
