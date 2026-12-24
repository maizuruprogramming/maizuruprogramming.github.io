# 🎮「1ぷんで わかる あそびかた」どうが（videos/ja|en/howto.mp4）
# めいろの ステージ2 を つかって：えらぶ → ならべる → じっこう（ぶつかる）→ なおす → クリア → Python → コツ → しゅうりょうしょう
import sys, os, copy
from pathlib import Path
sys.argv, ARGV = sys.argv[:1], sys.argv
from towns_test import page, ROOT
from playwright.sync_api import sync_playwright
import make_videos as MV
import film as F
LANGS = (ARGV[1] if len(ARGV) > 1 else 'ja,en').split(',')
WORK = Path(f'/tmp/howto-{os.getpid()}'); WORK.mkdir(exist_ok=True)

def make(b, lang):
    S = lambda ja, en: ja if lang == 'ja' else en
    pg, errs = page(b, f'file://{ROOT}/maze.html?sensei&lang={lang}')
    pg.set_viewport_size({'width': 1280, 'height': 720}); pg.add_script_tag(content=MV.VK)
    J = lambda s, *a: pg.evaluate(s, (a[0] if len(a) == 1 else list(a)) if a else None)
    shots, events, now, cnt = [], [], [0.0], [0]
    def shot(dur, ev=None):
        cnt[0] += 1; p = WORK / f's{cnt[0]:04d}.jpg'
        pg.screenshot(path=str(p), type='jpeg', quality=92, clip={'x': 0, 'y': 0, 'width': 1280, 'height': 720})
        shots.append((p, dur))
        if ev: events.append((now[0], ev))
        now[0] += dur
    board = lambda: J("() => VK.boardOf(['board'], '')")
    J("([a, s]) => VK.setApp(a, s)", S('🎮 1ぷんで わかる あそびかた', '🎮 How to play in 1 minute'), S('ブロックで めいろ', 'Block Maze'))
    J("([b, s]) => VK.card(true, b, s)", S('1ぷんで わかる あそびかた', 'How to play in 1 minute'), S('ブロックを ならべて、▶ じっこう！', 'Line up blocks and press ▶ Run!'))
    shot(3.4, 'title')
    J("([b, s]) => VK.card(true, b, s)", S('① アプリを えらぼう', '① Choose an app'),
      S('おえかき・めいろ・うちゅう・はたけ・こわす・おく・ふるさと… ていがくねんは 🧭 やじるし版から', 'Drawing, mazes, space, farm, break & build, hometown… Younger kids start with the 🧭 arrow versions'))
    shot(4.0, 'place')
    J("() => { window.__instant = false; setLevel(1); document.getElementById('answerBtn').click(); const tops = workspace.getTopBlocks(); window.__tops = tops; window.__ids = VK.flatten(tops); VK.blocks(tops, [], null); VK.card(false); }")
    J("() => { const m = document.getElementById('msg'); m.textContent = ''; m.className = ''; }")
    board()
    J("(c) => VK.cap(c)", S('② ステージを えらんで、もんだいを よもう', '② Pick a stage and read the task')); shot(3.4)
    J("(c) => VK.cap(c)", S('③ ブロックを 1つずつ ならべよう', '③ Line up the blocks one by one'))
    ids = J("() => window.__ids")
    # まちがった じゅんばん：まがる ブロックを ぬく
    wrong = [x for x in ids]
    for k in range(1, len(ids) + 1):
        J("(k) => VK.blocks(window.__tops, window.__ids.slice(0, k), null)", k); shot(0.5, 'place')
    shot(0.6)
    # わざと 1つ ぬいて じっこう → ぶつかる
    J("""() => { const j = Blockly.serialization.workspaces.save(); window.__good = JSON.parse(JSON.stringify(j));
      const drop = (b) => { for (let x = b, prev = null; x; prev = x, x = x.next && x.next.block) { if (/right|left/.test(x.type)) { if (prev) prev.next = x.next; else return x.next && x.next.block; return b; } } return b; };
      j.blocks.blocks[0] = drop(j.blocks.blocks[0]); Blockly.serialization.workspaces.load(j); window.__tops = workspace.getTopBlocks(); VK.blocks(window.__tops, null, null); }""")
    J("(c) => VK.cap(c)", S('④ ▶ じっこう！ …あれ？ ぶつかった！', '④ ▶ Run! …Oops, it crashed!'))
    def run_and_film():
        J(F.CLOCK)
        J("() => { window.__now = 0; window.__q = []; document.getElementById('run').click(); }")
        rs, last, g = [], -1e9, 0
        def snap():
            J("() => VK.blocks(window.__tops, null, window.__hl)"); board()
            cnt[0] += 1; p = WORK / f's{cnt[0]:04d}.jpg'
            pg.screenshot(path=str(p), type='jpeg', quality=92, clip={'x': 0, 'y': 0, 'width': 1280, 'height': 720})
            rs.append((p, J("() => window.__now")))
        snap()
        while g < 5000:
            g += 1
            if not J("() => window.__step()"): break
            tn = J("() => window.__now")
            if tn > 60000: break
            if tn - last >= 60: snap(); last = tn
        snap()
        snd = J("() => window.__snd"); base = now[0]
        for a, c in zip(rs, rs[1:] + [(None, rs[-1][1] + 900)]):
            d = max(1 / 30, (c[1] - a[1]) / 1000); shots.append((a[0], d)); now[0] += d
        for tt, name in snd:
            k2 = next((v for key2, v in F.SND if key2 in name.lower()), None)
            if k2: events.append((base + tt / 1000, k2))
        return J("() => document.getElementById('msg').className")
    run_and_film()
    J("(c) => VK.cap(c, 'ng')", S('⑤ どこが ちがうか かんがえて、ブロックを なおそう', '⑤ Think about what went wrong and fix the blocks')); shot(3.2)
    J("() => { Blockly.serialization.workspaces.load(window.__good); window.__tops = workspace.getTopBlocks(); VK.blocks(window.__tops, null, null); }")
    J("(c) => VK.cap(c)", S('まがる ブロックを たして、もういちど ▶ じっこう！', 'Add the turn block and press ▶ Run again!')); shot(2.4, 'place')
    run_and_film()
    J("(c) => VK.cap(c, 'ok')", S('🎉 クリア！ つぎの ステージへ すすもう', '🎉 Clear! Go on to the next stage')); shot(3.0, 'clear')
    # Python
    lines = ['forward()', 'forward()', 'turn_right()', 'forward()', 'forward()']
    J("(l) => VK.code(l, 999, 0)", lines)
    J("(c) => VK.cap(c)", S('⑥ なれたら 🐍 Python でも かいてみよう（⚙ きのう → Python に きりかえる）', '⑥ When you are ready, try 🐍 Python too (⚙ Settings → Switch to Python)')); shot(4.4, 'place')
    J("([b, s]) => VK.card(true, b, s)", S('💡 コツ', '💡 Tips'), S('すこしずつ ならべて ためそう。こまったら 💡ヒント、どうがと かいせつしょも あるよ', 'Build a little and test often. Stuck? Try 💡 Hint, the videos and the guide book'))
    shot(4.6, 'title')
    J("([b, s]) => VK.card(true, b, s)", S('🏆 ぜんぶ クリアで しゅうりょうしょう！', '🏆 Clear every stage to get a certificate!'), S('なまえを いれて いんさつ できるよ', 'Type your name and print it'))
    shot(3.6, 'clear')
    J("([b, s]) => VK.card(true, b, s)", S('さあ、はじめよう！', "Let's start!"), '')
    shot(2.6, 'title')
    out = ROOT / 'videos' / lang / 'howto.mp4'
    MV.WORK = WORK
    print(out, round(MV.encode(shots, events, out), 1), errs[:2])
    pg.context.close()

with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in LANGS: make(b, lang)
    b.close()
