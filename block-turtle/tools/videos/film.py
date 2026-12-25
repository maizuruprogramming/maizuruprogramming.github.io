# 🎬 ふるさと いがいの アプリ（おえかき・めいろ・うちゅう・はたけ・マイクラ・Python版）の かいせつ どうがを つくる
# ほんものの ページを ひらき、とけい（setTimeout / requestAnimationFrame）を じぶんで すすめながら がめんを とる
# つかいかた：python3 film.py videos|preview KEYS LANGS [STAGES]
import sys, json, subprocess, shutil
from pathlib import Path
sys.argv, ARGV = sys.argv[:1], sys.argv
from towns_test import page, ROOT
from playwright.sync_api import sync_playwright
import make_videos as MV   # こうかおん・エンコード（make_videos は import だけでは うごかない）

MODE = ARGV[1] if len(ARGV) > 1 else 'preview'
KEYS = ARGV[2].split(',') if len(ARGV) > 2 else ['maze']
LANGS = (ARGV[3] if len(ARGV) > 3 else 'ja,en').split(',')
ONLY = [int(x) for x in ARGV[4].split(',')] if len(ARGV) > 4 else None

APPS = {
  'draw': ('index.html', 'draw'), 'maze': ('maze.html', 'b'), 'mazejr': ('maze-junior.html', 'b'), 'mazekey': ('maze-key.html', 'b'),
  'mazeenemy': ('maze-enemy.html', 'b'), 'space': ('space.html', 'b'), 'farm': ('farm.html', 'b'), 'craft': ('craft.html', 'b'),
  'pydraw': ('python-draw.html', 'py'), 'python': ('python.html', 'py'), 'pyspace': ('python-space.html', 'py'), 'pyfarm': ('python-farm.html', 'py'),
  'pycraft': ('python-craft.html', 'py'), 'pymazejr': ('python-maze-junior.html', 'py'), 'pymazekey': ('python-maze-key.html', 'py'),
  'pymazeenemy': ('python-maze-enemy.html', 'py'),
}
G = MV.G; APP = MV.APP; import os
WORK = Path(f'/tmp/filmwork-{os.getpid()}'); WORK.mkdir(exist_ok=True)
VK = MV.VK
SND = [('crash', None), ('fail', None), ('grand', 'clear'), ('clear', 'clear'), ('step', 'step'), ('move', 'step'), ('turn', 'turn'),
       ('pick', 'pick'), ('get', 'pick'), ('star', 'pick'), ('key', 'pick'), ('door', 'pray'), ('mine', 'climb'), ('break', 'climb'),
       ('place', 'place'), ('plant', 'herb'), ('water', 'weed'), ('harvest', 'pick'), ('wait', 'turn'), ('', 'place')]

CLOCK = r"""() => {
  if (window.__clk) return;
  window.__clk = true; window.__now = 0; window.__q = []; window.__id = 0; window.__snd = []; window.__hl = null;
  window.setTimeout = (f, ms, ...a) => { const id = ++window.__id; window.__q.push({ id, t: window.__now + Math.max(0, ms || 0), f, a }); return id; };
  window.clearTimeout = (id) => { window.__q = window.__q.filter((x) => x.id !== id); };
  window.requestAnimationFrame = (f) => window.setTimeout(() => f(window.__now), 16);
  window.cancelAnimationFrame = window.clearTimeout;
  window.setInterval = (f, ms) => { const id = ++window.__id; const go = () => { f(); window.__q.push({ id, t: window.__now + ms, f: go, a: [] }); }; window.__q.push({ id, t: window.__now + ms, f: go, a: [] }); return id; };
  window.clearInterval = window.clearTimeout;
  window.__step = () => { if (!window.__q.length) return false; window.__q.sort((a, b) => a.t - b.t || a.id - b.id); const x = window.__q.shift(); window.__now = x.t; try { x.f(...x.a); } catch (e) { console.log('tick', e.message); } return true; };
  window.__next = () => window.__q.length ? Math.min(...window.__q.map((x) => x.t)) : null;
  try { for (const k of Object.keys(Sound)) if (typeof Sound[k] === 'function' && !/unlock|toggle|init/.test(k)) { const f = Sound[k]; Sound[k] = (...a) => { window.__snd.push([window.__now, k]); return f.apply(Sound, a); }; } } catch (e) {}
  try { const h = workspace.highlightBlock; workspace.highlightBlock = (id) => { window.__hl = id; }; } catch (e) {}
}"""

def run_stage(pg, key, lang, i):
    f, kind = APPS[key]; py = kind == 'py'
    it = APP[key]['items'][i]
    T = lambda d: d[lang] if isinstance(d, dict) else d
    shots, events, now = [], [], 0.0
    cnt = [0]
    def shot(dur, ev=None):
        nonlocal now
        cnt[0] += 1
        p = WORK / f's{cnt[0]:04d}.jpg'
        pg.screenshot(path=str(p), type='jpeg', quality=92, clip={'x': 0, 'y': 0, 'width': 1280, 'height': 720})
        shots.append((p, dur))
        if ev: events.append((now, ev))
        now += dur
    J = lambda s, *a: pg.evaluate(s, (a[0] if len(a) == 1 else list(a)) if a else None)
    cv = J("() => ['guide', 'paper', 'turtle', 'board'].filter((id) => { const e = document.getElementById(id); return e && e.tagName === 'CANVAS' && e.offsetParent !== null; })")
    if not cv: cv = J("() => ['guide', 'paper', 'turtle', 'board'].filter((id) => document.getElementById(id))")
    # ステージを えらぶ ・ こたえを いれる
    lines = J("""([i, kind]) => { window.__instant = false;
      if (kind === 'draw') { selectChallenge(i + 1); document.getElementById('answerBtn').click(); return null; }
      setLevel(i); if (kind === 'py') setMode('python', true);
      document.getElementById('answerBtn').click();
      if (kind === 'py') return LEVELS[i].answer.replace(/\\n+$/, '').split('\\n'); return null; }""", [i, kind])
    nlev = len(APP[key]['items'])
    nxt = T(APP[key]['items'][i + 1]['title']) if i + 1 < nlev else None
    appname = T(APP[key]['name'])
    J("([a, s]) => VK.setApp(a, s)", appname, T(it['title']))
    stat = lambda: J("() => { const m = document.getElementById('msg'); return m ? m.textContent : ''; }")
    board = lambda: J("([ids, s]) => VK.boardOf(ids, s)", cv, stat())
    J("([b, s]) => VK.card(true, b, s)", T(it['title']), ('🎯 めあて：' if lang == 'ja' else '🎯 Goal: ') + T(it['goal']))
    shot(3.2, 'title')
    J("() => VK.card(false)")
    if py:
        J("(l) => VK.code(l, 0, 0)", lines)
    else:
        J("""() => { const tops = workspace.getTopBlocks(); const isDef = (b) => /_defp?$/.test(b.type);
          window.__tops = [...tops.filter(isDef), ...tops.filter((b) => !isDef(b))]; window.__ids = VK.flatten(window.__tops);
          VK.blocks(window.__tops, [], null); }""")
    J("() => { const m = document.getElementById('msg'); if (m) { m.textContent = ''; m.className = ''; } }")
    board()
    text = T(it['text']); hint = T(it['hint'])
    J("(c) => VK.cap(c)", text); shot(2.6 + len(text) / (16 if lang == 'ja' else 30))
    if hint:
        J("(c) => VK.cap(c)", '💡 ' + hint); shot(2.4 + len(hint) / (18 if lang == 'ja' else 32))
    J("(c) => VK.cap(c)", ('こたえの コードを かこう' if py else 'こたえの ブロックを ならべよう') if lang == 'ja' else ('Write the answer' if py else 'Build the answer'))
    if py:
        for k in range(1, len(lines) + 1):
            J("([l, k]) => VK.code(l, k, 0)", lines, k); shot(0.5 if len(lines) < 14 else 0.3, 'place')
    else:
        ids = J("() => window.__ids")
        step = 1 if len(ids) <= 14 else 2
        for k in list(range(step, len(ids) + 1, step)) + ([len(ids)] if len(ids) % step else []):
            J("(k) => VK.blocks(window.__tops, window.__ids.slice(0, k), null)", k); shot(0.5, 'place')
    shot(0.6)
    # じっこう：とけいを すすめながら とる
    J(CLOCK)
    J("(c) => VK.cap(c)", '▶ じっこう！' if lang == 'ja' else '▶ Run!')
    J("() => { window.__snd = []; window.__now = 0; window.__q = []; document.getElementById('run').click(); }")
    times, last, done_at, guard = [], -1e9, None, 0
    run_shots = []
    def snap():
        J("""([py, l]) => { if (py) VK.code(l, 999, typeof markLine !== 'undefined' ? markLine : 0); else VK.blocks(window.__tops, null, window.__hl); }""", [py, lines])
        board()
        cnt[0] += 1
        p = WORK / f's{cnt[0]:04d}.jpg'
        pg.screenshot(path=str(p), type='jpeg', quality=92, clip={'x': 0, 'y': 0, 'width': 1280, 'height': 720})
        run_shots.append((p, J("() => window.__now")))
    snap()
    while guard < 20000:
        guard += 1
        if not J("() => window.__step()"): break
        tnow = J("() => window.__now")
        nx = J("() => window.__next()")
        fin = J("() => { const m = document.getElementById('msg'); return !!(m && /\\b(ok|ng)\\b/.test(m.className)); }")
        if fin and done_at is None: done_at = tnow
        if done_at is not None and tnow - done_at > 300: break
        if tnow > 240000: break
        if nx is None or nx - tnow >= 60 or tnow - last >= 66:
            if tnow - last >= 30: snap(); last = tnow
    snap()
    res = J("() => { const m = document.getElementById('msg'); return [m ? m.className : '', m ? m.textContent : '']; }")
    snd = J("() => window.__snd")
    # じかんを ちぢめる（じっこうは 24びょう まで）
    t0 = run_shots[0][1]; span = max(1, run_shots[-1][1] - t0)
    k = min(1.0, 24000 / span)
    base = now
    for a, b in zip(run_shots, run_shots[1:] + [(None, run_shots[-1][1] + 900 / k)]):
        d = max(1 / 30, (b[1] - a[1]) * k / 1000)
        shots.append((a[0], d)); now += d
    for tt, name in snd:
        kind2 = next((v for key2, v in SND if key2 in name.lower()), None)
        if kind2: events.append((base + (tt - t0) * k / 1000, kind2))
    ok = 'ok' in res[0]
    # クリア と ポイント
    J("(c) => VK.cap(c, 'ok')", ('🎉 クリア！ ' if lang == 'ja' else '🎉 Clear! ') + T(it['point']))
    shot(4.2 + len(T(it['point'])) / (22 if lang == 'ja' else 40), 'clear')
    if nxt: J("([b, s]) => VK.card(true, b, s)", ('つぎは ' if lang == 'ja' else 'Next: ') + nxt, '')
    else: J("([b, s]) => VK.card(true, b, s)", '🏆 ' + ('ぜんぶ クリア！ よく がんばったね' if lang == 'ja' else 'All stages cleared! Great job!'), '')
    shot(2.4)
    J("() => VK.card(false)")
    return shots, events, ok, res

if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch()
        for key in KEYS:
            for lang in LANGS:
                n = len(APP[key]['items'])
                for i in range(n):
                    if ONLY and i + 1 not in ONLY: continue
                    vkey = 'pymaze' if key == 'python' else key
                    if MODE == 'videos' and os.environ.get('SKIP') and (ROOT / 'videos' / lang / f'{vkey}-{i + 1:02d}.mp4').exists(): continue
                    pg, errs = page(b, f'file://{ROOT}/{APPS[key][0]}?sensei&lang={lang}')
                    pg.set_viewport_size({'width': 1280, 'height': 720})
                    pg.add_script_tag(content=VK)
                    for f in WORK.glob('s*.jpg'): f.unlink()
                    shots, events, ok, res = run_stage(pg, key, lang, i)
                    if not ok: print('NOT OK', key, lang, i + 1, res)
                    if MODE == 'preview':
                        keep = Path('/tmp/preview'); keep.mkdir(exist_ok=True)
                        for k in [0, 1, 3, len(shots) // 2, len(shots) - 3, len(shots) - 2]:
                            shutil.copy(shots[k][0], keep / f'{key}-{lang}-{i+1}-{k}.jpg')
                        print('preview', key, lang, i + 1, len(shots), round(sum(d for _, d in shots), 1), errs[:2])
                    else:
                        vkey = 'pymaze' if key == 'python' else key
                        out = ROOT / 'videos' / lang / f'{vkey}-{i + 1:02d}.mp4'
                        MV.WORK = WORK
                        total = MV.encode(shots, events, out)
                        print('video', out.name, lang, round(total, 1), 's', 'ok' if ok else 'NG', errs[:2], flush=True)
                    pg.context.close()
        b.close()
