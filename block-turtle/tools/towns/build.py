# ふるさと（まいづる・みやづ・たかはま・とかち・くしろ・れいなん）の ページを つくる
# つかいかた：python3 tools/towns/build.py
#   maizuru.html / maizuru-junior.html / python-maizuru.html / miyazu.html / miyazu-junior.html / python-miyazu.html
#   takahama.html / takahama-junior.html / python-takahama.html
# なかみ（ステージ・ことば）は maizuru.js・miyazu.js・takahama.js、うごきは town-world.js・town-block.js・town-python.js に ある
import os
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))

THEME = {
    'maizuru': dict(icon='🚢', title_ja='ふねで めぐろう まいづるこう', title_en='Maizuru Port Boat Tour',
                    css="""    --page-bg: #1d4f7a repeating-linear-gradient(170deg, rgba(255,255,255,.05) 0 14px, transparent 14px 28px);
    --hdr-bg: linear-gradient(#c96a4f 0 10px, #8e2f22 10px);
    --hdr-border: #4d140c; --title-shadow: #3a0f08; --link: #ffe08a;
    --btn: #2f7fc1; --btn-light: #8cc3ee; --btn-dark: #164a75; --fn: #3c5aa6;
    --board-ring: #3b2a1a;"""),
    'miyazu': dict(icon='🌉', title_ja='あるいて わたろう あまのはしだて', title_en='Walk Across Amanohashidate',
                   css="""    --page-bg: #1f5a63 repeating-linear-gradient(90deg, rgba(0,0,0,.05) 0 16px, transparent 16px 32px);
    --hdr-bg: linear-gradient(#8fd36a 0 10px, #2f5d34 10px);
    --hdr-border: #173019; --title-shadow: #10220f; --link: #ffe7a3;
    --btn: #3f8a3a; --btn-light: #9bd38f; --btn-dark: #1f4d1c; --fn: #3c5aa6;
    --board-ring: #3b3220;"""),
    'takahama': dict(icon='⛰️', title_ja='たかはま ぐるっと たんけん', title_en='Takahama Explorer',
                     css="""    --page-bg: #173c5e repeating-linear-gradient(135deg, rgba(255,255,255,.04) 0 14px, transparent 14px 28px);
    --hdr-bg: linear-gradient(#8fd36a 0 10px, #1d5a8c 10px);
    --hdr-border: #0e2c47; --title-shadow: #0b2238; --link: #ffe7a3;
    --btn: #3f8a3a; --btn-light: #9bd38f; --btn-dark: #1f4d1c; --fn: #3c5aa6;
    --board-ring: #3b3220;"""),
    'tokachi': dict(icon='🌾', title_ja='とかち ひろびろ たんけん', title_en='Wide Tokachi Explorer',
                    css="""    --page-bg: #1f4466 repeating-linear-gradient(90deg, rgba(255,255,255,.04) 0 18px, transparent 18px 36px);
    --hdr-bg: linear-gradient(#d9c46a 0 10px, #2f5d8a 10px);
    --hdr-border: #173554; --title-shadow: #0b2238; --link: #ffe7a3;
    --btn: #3f8a3a; --btn-light: #9bd38f; --btn-dark: #1f4d1c; --fn: #3c5aa6;
    --board-ring: #3b3220;"""),
    'kushiro': dict(icon='🌫️', title_ja='くしろ きりの なかの たんけん', title_en='Kushiro Through the Fog',
                    css="""    --page-bg: #1d3e4a repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 10px, transparent 10px 30px);
    --hdr-bg: linear-gradient(#c8d2da 0 10px, #2f6b6b 10px);
    --hdr-border: #143434; --title-shadow: #0b2238; --link: #ffe7a3;
    --btn: #2f7d6b; --btn-light: #8fd0bf; --btn-dark: #164a3f; --fn: #3c5aa6;
    --board-ring: #33404a;"""),
    'reinan': dict(icon='⛩️', title_ja='れいなん みずうみと みちの たび', title_en='Reinan: Lakes and Old Roads',
                   css="""    --page-bg: #173a5e repeating-linear-gradient(170deg, rgba(255,255,255,.05) 0 12px, transparent 12px 30px);
    --hdr-bg: linear-gradient(#e0533a 0 10px, #24507a 10px);
    --hdr-border: #0e2338; --title-shadow: #0b1c2c; --link: #ffe7a3;
    --btn: #3f8a3a; --btn-light: #9bd38f; --btn-dark: #1f4d1c; --fn: #3c5aa6;
    --board-ring: #3b3220;"""),
}
COMMON_CSS = """  .board { box-shadow: 0 0 0 4px var(--board-ring), 0 0 0 6px #000; }
  #townCount { font-size: 18px; color: #ffe08a; text-shadow: 2px 2px 0 #000; text-align: center; max-width: 400px; line-height: 1.5; }
  #townCount.done { color: #b5f07a; }
  #factBox { display: none; max-width: 384px; padding: 10px 12px; background: #fffbea; color: #2b2b2b; border: 3px solid #c9a227; line-height: 1.6; font-size: 15px; }
  #factBox .factHead { font-weight: bold; color: #7a5a00; margin-bottom: 4px; }"""

BLOCK = """<!DOCTYPE html>
<html lang="ja">
<head>
<!-- {icon} {title_ja}：tools/towns/build.py で つくった ページ（なかみは {town}.js・town-world.js・town-block.js） -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title_ja} / {title_en}</title>
<script src="https://unpkg.com/blockly@11/blockly_compressed.js"></script>
<script src="https://unpkg.com/blockly@11/blocks_compressed.js"></script>
<script src="https://unpkg.com/blockly@11/javascript_compressed.js"></script>
<script src="i18n.js"></script>
<script src="certificate.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DotGothic16&display=swap" rel="stylesheet">
<link rel="stylesheet" href="common.css">
<link rel="stylesheet" href="mobile.css">
<style>
  :root {{
{css}
  }}
{common}
  #randomRow {{ display: none; }}
</style>
</head>
<body>
<header>
  <h1><span class="ico">{icon}</span><span class="lbl" id="appTitle"></span></h1>
  <nav class="nav" id="nav"></nav>
  <button id="run"></button>
  <button id="reset" class="sub"></button>
  <button id="answerBtn" class="sub" style="display:none;"></button>
  <button id="fnBtn" class="sub2"></button>
</header>
<main>
  <div id="blocklyDiv"></div>
  <div id="stage">
    <div id="lesson" class="panel">
      <select id="levelSelect"></select>
      <div id="lessonText" class="lessonText"></div>
      <div id="limitText"></div>
      <button id="hintBtn" data-i18n="hintBtn"></button>
      <div id="hintText"></div>
    </div>
    <div id="townCount"></div>
    <canvas id="board" class="board" width="400" height="400"></canvas>
    <div class="row">
      <label><span data-i18n="speed"></span> <input id="speed" type="range" min="1" max="10" value="4"></label>
    </div>
    <div id="msg"></div>
    <div id="factBox" role="status"></div>
    <div id="info"></div>
  </div>
</main>

<div id="clearDialog" role="dialog" aria-modal="true" aria-labelledby="dlgQuestion">
  <div class="panel box">
    <div class="title" data-i18n="dlgTitle"></div>
    <div class="question" id="dlgQuestion"></div>
    <div class="btns">
      <button id="dlgYes" data-i18n="yes"></button>
      <button id="dlgNo" data-i18n="no"></button>
    </div>
  </div>
</div>

<script>
const SAVE_KEY = '{save}';
const GRADE = '{grade}';   // sr＝ふつう（まえに すすむ・むきを かえる） jr＝やじるし（ていがくねん）
const store = {{
  get(k)    {{ try {{ return JSON.parse(localStorage.getItem(SAVE_KEY + k)); }} catch (_) {{ return null; }} }},
  set(k, v) {{ try {{ localStorage.setItem(SAVE_KEY + k, JSON.stringify(v)); }} catch (_) {{}} }}
}};
</script>
<script src="{town}.js"></script>        <!-- {icon} ステージ・ことば・まめちしき -->
<script src="town-world.js"></script>    <!-- 🗾 せかい（Python版と きょうつう） -->
<script src="town-block.js"></script>    <!-- 🧩 ブロック・じっこう・ステージの きりかえ -->
<script src="mobile.js"></script>
</body>
</html>
"""

PY = """<!DOCTYPE html>
<html lang="ja">
<head>
<!-- 🐍 Pythonで {title_ja}：tools/towns/build.py で つくった ページ（なかみは {town}.js・town-world.js・town-python.js・python-core.js） -->
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Python {title_ja} / Python {title_en}</title>
<script src="https://unpkg.com/blockly@11/blockly_compressed.js"></script>
<script src="https://unpkg.com/blockly@11/blocks_compressed.js"></script>
<script src="i18n.js"></script>
<script src="certificate.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DotGothic16&display=swap" rel="stylesheet">
<link rel="stylesheet" href="common.css">
<link rel="stylesheet" href="python.css">
<link rel="stylesheet" href="mobile.css">
<style>
  :root {{
{css}
  }}
{common}
</style>
</head>
<body>
<header>
  <h1><span class="ico">🐍</span><span class="lbl" id="appTitle"></span></h1>
  <nav class="nav" id="nav"></nav>
  <button id="run"></button>
  <button id="reset" class="sub"></button>
  <button id="answerBtn" class="sub" style="display:none;"></button>
  <button id="fnBtn" class="sub2"></button>
</header>
<main>
  <div id="codeSide">
    <div id="tabs"><button id="tabBlocks" class="on"></button><button id="tabPy" class="off"></button></div>
    <div id="blocklyDiv"></div>
    <div id="pyLabel"></div>
    <div id="editorBox"><div id="lineNo"></div><div id="codeWrap"><pre id="hl" aria-hidden="true"></pre><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea></div></div>
    <div id="palette"></div>
    <details id="mapBox"><summary id="mapTitle"></summary><table id="mapTable"></table></details>
    <div id="console"></div>
  </div>
  <div id="stage">
    <div id="lesson" class="panel">
      <select id="levelSelect"></select>
      <div id="lessonText" class="lessonText"></div>
      <button id="hintBtn"></button>
      <div id="hintText"></div>
    </div>
    <div id="townCount"></div>
    <canvas id="board" class="board" width="400" height="400"></canvas>
    <div class="row"><label><span id="speedLbl"></span> <input id="speed" type="range" min="1" max="10" value="5"></label></div>
    <div id="msg"></div>
    <div id="factBox" role="status"></div>
    <div id="info"></div>
  </div>
</main>
<div id="clearDialog" role="dialog" aria-modal="true" aria-labelledby="dlgQuestion">
  <div class="panel box">
    <div class="title" id="dlgTitle"></div>
    <div class="question" id="dlgQuestion"></div>
    <div class="btns"><button id="dlgYes"></button><button id="dlgNo"></button></div>
  </div>
</div>
<script>
const SAVE_KEY = '{save}';
const GRADE = 'sr';
const store = {{
  get(k) {{ let v = null; try {{ v = localStorage.getItem(SAVE_KEY + k); }} catch (_) {{ return null; }} if (v == null) return null; try {{ return JSON.parse(v); }} catch (_) {{ return v; }} }},
  set(k, v) {{ try {{ localStorage.setItem(SAVE_KEY + k, JSON.stringify(v)); }} catch (_) {{}} }}
}};
</script>
<script src="{town}.js"></script>
<script src="town-world.js"></script>
<script src="town-python.js"></script>
<script src="python-core.js"></script>
<script src="mobile.js"></script>
</body>
</html>
"""

PAGES = [
    ('maizuru', 'sr', 'maizuru.html', 'block-maizuru'),
    ('maizuru', 'jr', 'maizuru-junior.html', 'block-maizurujr'),
    ('maizuru', 'py', 'python-maizuru.html', 'block-pymaizuru'),
    ('miyazu', 'sr', 'miyazu.html', 'block-miyazu'),
    ('miyazu', 'jr', 'miyazu-junior.html', 'block-miyazujr'),
    ('miyazu', 'py', 'python-miyazu.html', 'block-pymiyazu'),
    ('takahama', 'sr', 'takahama.html', 'block-takahama'),
    ('takahama', 'jr', 'takahama-junior.html', 'block-takahamajr'),
    ('takahama', 'py', 'python-takahama.html', 'block-pytakahama'),
    ('tokachi', 'sr', 'tokachi.html', 'block-tokachi'),
    ('tokachi', 'jr', 'tokachi-junior.html', 'block-tokachijr'),
    ('tokachi', 'py', 'python-tokachi.html', 'block-pytokachi'),
    ('kushiro', 'sr', 'kushiro.html', 'block-kushiro'),
    ('kushiro', 'jr', 'kushiro-junior.html', 'block-kushirojr'),
    ('kushiro', 'py', 'python-kushiro.html', 'block-pykushiro'),
    ('reinan', 'sr', 'reinan.html', 'block-reinan'),
    ('reinan', 'jr', 'reinan-junior.html', 'block-reinanjr'),
    ('reinan', 'py', 'python-reinan.html', 'block-pyreinan'),
]
for town, grade, fname, save in PAGES:
    th = THEME[town]
    tpl = PY if grade == 'py' else BLOCK
    s = tpl.format(town=town, grade=grade, save=save, common=COMMON_CSS, **th)
    open(os.path.join(ROOT, fname), 'w', encoding='utf-8').write(s)
    print('wrote', fname, len(s))
