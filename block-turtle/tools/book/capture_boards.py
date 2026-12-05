"""本の「もんだい」ページに のせる 盤面の え（スタートの ようす）を アプリから とる。
開発環境用：Blockly を スタブに かえた ブラウザで 各ページを ひらき、キャンバスを PNG に する。
つかいかた: python3 tools/book/capture_boards.py [towns]  → tools/book/boards/{draw,space,craft,farm,pyspace,pycraft,pyfarm}-N.png
  towns だけ: {maizuru,maizurujr,pymaizuru,miyazu,miyazujr,pymiyazu}-N.png（ふるさとの ほん）
"""
import base64, sys
from pathlib import Path
sys.path.insert(0, '/tmp'); sys.path.insert(0, '/tmp/vid')
import harness
from harness import page, sync_playwright
import make_py_videos as MPV

OUT = Path(__file__).parent / 'boards'
DRAW_SHOT = """(i)=>{odaiSelect.value=i; selectChallenge(i);
  const c=document.createElement('canvas'); c.width=400; c.height=400; const x=c.getContext('2d');
  x.fillStyle='#fff'; x.fillRect(0,0,400,400); for (const id of ['guide','paper','turtle']) x.drawImage(document.getElementById(id),0,0);
  return c.toDataURL('image/png');}"""
GRID_SHOT = "(i)=>{setLevel(i); draw(); return document.getElementById('board').toDataURL('image/png');}"
PY_SHOT = "(i)=>{setMode('python', true); setLevel(i); draw(); return document.getElementById('board').toDataURL('image/png');}"

def save(name, url):
    (OUT / name).write_bytes(base64.b64decode(url.split(',', 1)[1]))

def towns(b):
    harness.STUB = open('/tmp/miniblockly2.js').read()
    for key, f in (('maizuru', 'maizuru.html'), ('maizurujr', 'maizuru-junior.html'), ('miyazu', 'miyazu.html'), ('miyazujr', 'miyazu-junior.html')):
        pg, errs = page(b, f)
        n = pg.evaluate("()=>LEVELS.length")
        for i in range(n): save(f'{key}-{i + 1}.png', pg.evaluate(GRID_SHOT, i))
        print(key, n, errs[:1]); pg.context.close()
    harness.STUB = open('/tmp/stub_py.js').read()
    for key, f in (('pymaizuru', 'python-maizuru.html'), ('pymiyazu', 'python-miyazu.html')):
        pg, errs = page(b, f + '?mode=python')
        n = pg.evaluate("()=>LEVELS.length")
        for i in range(n): save(f'{key}-{i + 1}.png', pg.evaluate(GRID_SHOT, i))
        print(key, n, errs[:1]); pg.context.close()


if sys.argv[1:] == ['towns']:
    with sync_playwright() as p:
        b = p.chromium.launch(); towns(b); b.close()
    sys.exit()

with sync_playwright() as p:
    b = p.chromium.launch()
    towns(b)
    pg, errs = page(b, 'index.html')
    for i in range(1, 10): save(f'draw-{i}.png', pg.evaluate(DRAW_SHOT, i))
    # ひょうしの え：⑤ はな と ⑨ ほしの うずまき を いろつきで かさねる
    save('draw-cover.png', pg.evaluate("""()=>{const c=document.createElement('canvas'); c.width=400; c.height=400; const x=c.getContext('2d');
      x.fillStyle='#fff'; x.fillRect(0,0,400,400);
      drawInstant(x, compile(CHALLENGES[9].answer), {color:'#fb8c00', width:2});
      drawInstant(x, compile(CHALLENGES[5].answer), {color:'#1e88e5', width:3});
      return c.toDataURL('image/png');}"""))
    for key, f in (('space', 'space.html'), ('craft', 'craft.html'), ('farm', 'farm.html')):
        if key == 'farm': harness.STUB = open('/tmp/stub_farm.js').read()   # はたけは JS で つくる ブロックが あるので べつの スタブ
        pg, errs = page(b, f)
        n = pg.evaluate("()=>LEVELS.filter(l=>l.mode!=='free').length")
        for i in range(n): save(f'{key}-{i + 1}.png', pg.evaluate(GRID_SHOT, i))
        print(key, n, errs[:1])
    for key, f in (('pyspace', 'python-space.html'), ('pycraft', 'python-craft.html'), ('pyfarm', 'python-farm.html')):
        pg, errs = MPV.page(b, f, 'ja')
        n = pg.evaluate("()=>LEVELS.length")
        for i in range(n): save(f'{key}-{i + 1}.png', pg.evaluate(PY_SHOT, i))
        print(key, n, errs[:1])
    b.close()
