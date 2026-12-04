"""web_src → dist/index.html (한 파일로 합치기). 사용: python build.py   (JS 파일 순서는 아래 ORDER 가 곧 실행 순서)"""
import os
R=os.path.dirname(os.path.abspath(__file__))
def rd(p): return open(os.path.join(R,p),encoding='utf-8').read()
css=rd('css/tokens.css')+'\n'+rd('css/base.css')+'\n'+rd('css/ui.css')+'\n'+rd('css/noir.css')+'\n'+rd('css/gilded.css')
ORDER=['js/core.js','js/engine/icons.js','js/data/cast.js','js/data/backgrounds.js','js/data/config.js','js/data/cases.js','js/data/chars.js','js/data/shop.js','js/data/pics.js','js/data/meta.js','js/data/legal.js','js/data/story.js','js/data/combos.js',
 'js/engine/sprites.js','js/engine/keyhead.js','js/engine/background.js','js/engine/hdcourt.js','js/engine/fx.js','js/engine/stage.js','js/engine/idle.js','js/engine/audio.js','js/engine/dialog.js','js/engine/director.js',
 'js/game/script.js','js/game/state.js','js/game/telemetry.js','js/ui.js','js/ops.js',
 'js/scenes/wait.js','js/scenes/trial.js','js/scenes/verdict.js','js/scenes/flash.js','js/scenes/story.js','js/engine/officebg.js','js/engine/gachafx.js','js/scenes/office.js','js/scenes/episode.js','js/scenes/lobby.js','js/scenes/title.js','js/app.js']
js='\n'.join(rd(p) for p in ORDER).replace('</script','<\\/script')+'\nG.icons.start();G.app.init();\n'
html=rd('index.src.html').replace('/*__CSS__*/',css).replace('/*__JS__*/',js)
os.makedirs(os.path.join(R,'dist'),exist_ok=True)
open(os.path.join(R,'dist','index.html'),'w',encoding='utf-8').write(html)
open(os.path.join(R,'index.html'),'w',encoding='utf-8').write(html)  # 루트 index.html = GitHub Pages·APK 빌드가 쓰는 파일. dist 와 항상 같게 유지
print('dist/index.html + index.html',len(html),'bytes')
