# 🎬 ふるさと（まいづる・みやづ・たかはま・とかち・くしろ・れいなん）の かいせつ どうが と こたえの え を つくる
# つかいかた：python3 make_videos.py [videos|images|preview] [keys] [langs] [stages]
#   keys：takahama,takahamajr,pytakahama   langs：ja,en   stages：1,2,…（なし＝ぜんぶ）
import sys, os, json, subprocess, shutil, wave
import numpy as np
from pathlib import Path
from towns_test import page, ROOT
from playwright.sync_api import sync_playwright

MODE = sys.argv[1] if len(sys.argv) > 1 else 'videos'
KEYS = (sys.argv[2] if len(sys.argv) > 2 else 'takahama,takahamajr,pytakahama').split(',')
LANGS = (sys.argv[3] if len(sys.argv) > 3 else 'ja,en').split(',')
ONLY = [int(x) for x in sys.argv[4].split(',')] if len(sys.argv) > 4 else None
FILE = {'maizuru': 'maizuru.html', 'maizurujr': 'maizuru-junior.html', 'pymaizuru': 'python-maizuru.html',
        'miyazu': 'miyazu.html', 'miyazujr': 'miyazu-junior.html', 'pymiyazu': 'python-miyazu.html',
        'takahama': 'takahama.html', 'takahamajr': 'takahama-junior.html', 'pytakahama': 'python-takahama.html',
        'tokachi': 'tokachi.html', 'tokachijr': 'tokachi-junior.html', 'pytokachi': 'python-tokachi.html',
        'kushiro': 'kushiro.html', 'kushirojr': 'kushiro-junior.html', 'pykushiro': 'python-kushiro.html',
        'reinan': 'reinan.html', 'reinanjr': 'reinan-junior.html', 'pyreinan': 'python-reinan.html'}
VK = Path(__file__).with_name('vidkit.js').read_text()
G = json.loads((ROOT / 'guide-data.js').read_text().split('window.GUIDE = ', 1)[1].strip().rstrip(';'))
APP = {a['key']: a for a in G['apps']}
WORK = Path(f'/tmp/vidwork-{os.getpid()}'); WORK.mkdir(exist_ok=True)
SR = 44100

# ---- こうかおん ----
def tone(f1, f2, ln, kind='square', vol=0.5):
    n = int(SR * ln); tt = np.arange(n) / SR
    f = f1 * (f2 / f1) ** (tt / ln) if f1 != f2 else np.full(n, f1)
    ph = 2 * np.pi * np.cumsum(f) / SR
    w = np.sign(np.sin(ph)) if kind == 'square' else (2 / np.pi) * np.arcsin(np.sin(ph)) if kind == 'tri' else np.sin(ph)
    return w * vol * np.exp(-4 * tt / ln)
def noise(ln, vol=0.5):
    n = int(SR * ln); tt = np.arange(n) / SR
    x = np.random.uniform(-1, 1, n); x = np.convolve(x, np.ones(6) / 6, 'same')
    return x * vol * np.exp(-6 * tt / ln)
def seq(parts):
    out = np.zeros(int(SR * (max(a + len(w) / SR for a, w in parts) + 0.05)))
    for a, w in parts: i = int(a * SR); out[i:i + len(w)] += w
    return out
SFX = {
    'place': lambda: tone(900, 900, 0.05, vol=0.25),
    'move': lambda: noise(0.08, 0.5), 'step': lambda: noise(0.08, 0.5),
    'turn': lambda: tone(520, 880, 0.12, 'tri', 0.5),
    'pray': lambda: seq([(0, noise(0.05, 0.5)), (0.05, tone(660, 660, 0.12, vol=0.35)), (0.15, tone(990, 990, 0.2, 'sine', 0.35))]),
    'pick': lambda: seq([(0, tone(784, 784, 0.07, vol=0.35)), (0.07, tone(1175, 1175, 0.16, vol=0.35))]),
    'herb': lambda: seq([(0, tone(784, 784, 0.07, vol=0.35)), (0.07, tone(1175, 1175, 0.16, vol=0.35))]),
    'weed': lambda: seq([(0, tone(988, 988, 0.07, 'sine', 0.5)), (0.07, tone(1319, 1319, 0.14, 'sine', 0.5))]),
    'climb': lambda: seq([(0, noise(0.06, 0.4)), (0.04, tone(500, 760, 0.12, 'tri', 0.4))]),
    'clear': lambda: seq([(0.0, tone(523, 523, 0.12, vol=.3)), (0.12, tone(659, 659, 0.12, vol=.3)), (0.24, tone(784, 784, 0.12, vol=.3)), (0.36, tone(1047, 1047, 0.5, vol=.3)), (0.36, tone(659, 659, 0.5, 'tri', .3))]),
    'title': lambda: seq([(0, tone(784, 784, 0.15, 'sine', 0.4)), (0.15, tone(1047, 1047, 0.35, 'sine', 0.4))]),
    'test': lambda: seq([(k * 0.05, tone(1200 + k * 40, 1200 + k * 40, 0.04, vol=0.15)) for k in range(10)]),
}

def build_audio(events, total, out):
    buf = np.zeros(int(SR * (total + 1)))
    for at, kind in events:
        if kind not in SFX: continue
        w = SFX[kind](); i = int(at * SR); buf[i:i + len(w)] += w[:len(buf) - i]
    buf = buf[:int(SR * total)]
    m = np.max(np.abs(buf)) or 1; buf = (buf / m * 0.6 * 32767).astype(np.int16)
    with wave.open(str(out), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(buf.tobytes())

def encode(shots, events, out):
    lst = WORK / 'list.txt'
    with open(lst, 'w') as f:
        for p, d in shots: f.write(f"file '{p}'\nduration {d:.3f}\n")
        f.write(f"file '{shots[-1][0]}'\n")
    total = sum(d for _, d in shots)
    wav = WORK / 'a.wav'; build_audio(events, total, wav)
    tmp = out.with_name(out.stem + '.tmp.mp4')
    r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(lst), '-i', str(wav),
                        '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-c:a', 'aac', '-b:a', '96k',
                        '-shortest', '-movflags', '+faststart', str(tmp)])
    if r.returncode == 0: tmp.rename(out)
    return total

def run_stage(pg, key, lang, i, mode):
    py = key.startswith('py')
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
    info = J("""([i, py]) => { window.__instant = true; setLevel(i); if (py) setMode('python', true);
      document.getElementById('answerBtn').click(); if (!py) resetRobot(); else resetBoard();
      const lv = LEVELS[i];
      return { title: L(lv, 'title'), text: L(lv, 'text'), hint: L(lv, 'hint'), n: LEVELS.length, next: LEVELS[i + 1] ? L(LEVELS[i + 1], 'title') : null,
               app: py ? t('pyTitle') : t('appTitle'), test: !!lv.mode, fact: lv.fact, lines: py ? lv.answer.replace(/\\n+$/, '').split('\\n') : null }; }""", i, py)
    J("([a, s]) => VK.setApp(a, s)", info['app'], info['title'])
    # 1. タイトル
    J("([b, s]) => VK.card(true, b, s)", info['title'], ('🎯 めあて：' if lang == 'ja' else '🎯 Goal: ') + T(it['goal']))
    shot(3.2, 'title')
    J("() => VK.card(false)")
    # ブロック／コード の じゅんび
    if py:
        lines = info['lines']
        J("(l) => { VK.code(l, 0, 0); VK.board(); }", lines)
    else:
        J("""() => { const tops = workspace.getTopBlocks(); const isDef = (b) => b.type === 'tw_def' || b.type === 'tw_defp';
          window.__tops = [...tops.filter(isDef), ...tops.filter((b) => !isDef(b))]; window.__ids = VK.flatten(window.__tops);
          VK.blocks(window.__tops, [], null); VK.board(); }""")
    # 2. ばんめん と もんだい
    J("(c) => VK.cap(c)", info['text'])
    shot(2.6 + len(info['text']) / (16 if lang == 'ja' else 30))
    # 3. ヒント
    J("(c) => VK.cap(c)", '💡 ' + info['hint'])
    shot(2.4 + len(info['hint']) / (18 if lang == 'ja' else 32))
    # 4. こたえを ならべる
    J("(c) => VK.cap(c)", 'こたえの ブロックを ならべよう' if lang == 'ja' and not py else 'こたえの コードを かこう' if lang == 'ja' else ('Build the answer' if not py else 'Write the answer'))
    if py:
        for k in range(1, len(lines) + 1):
            J("([l, k]) => VK.code(l, k, 0)", lines, k); shot(0.55, 'place')
    else:
        ids = J("() => window.__ids")
        step = 1 if len(ids) <= 14 else 2
        for k in list(range(step, len(ids) + 1, step)) + ([len(ids)] if len(ids) % step else []):
            J("(k) => VK.blocks(window.__tops, window.__ids.slice(0, k), null)", k); shot(0.5, 'place')
    shot(0.6)
    # 5. じっこう
    frames = J("""(py) => { const code = py ? (pyLastLine = 0, compile(parse(document.getElementById('code').value).prog)) : workspaceCode();
       const out = simulate(code); window.__fr = out.frames; window.__res = out.result;
       return { n: out.frames.length, kind: out.result.kind, text: out.result.text, test: lastTest }; }""", py)
    J("(c) => VK.cap(c)", '▶ じっこう！' if lang == 'ja' else '▶ Run!')
    shot(0.8)
    nfr = frames['n']; dur = 0.42 if nfr <= 24 else 0.3
    for k in range(nfr):
        ev = J("""([k, py]) => { const f = window.__fr[k]; applyFrame(f, k ? window.__fr[k - 1].dir : START.dir); draw(); VK.board();
            if (py) VK.code(document.getElementById('code').value.replace(/\\n+$/, '').split('\\n'), 999, f.id || 0); else VK.blocks(window.__tops, null, f.id);
            return f.event; }""", [k, py])
        shot(dur, {'move': 'step', 'climb': 'climb', 'turn': 'turn', 'pray': 'pray', 'pick': 'pick', 'herb': 'herb', 'weed': 'weed',
                   'tree': 'pick', 'sow': 'herb', 'plant': 'pick', 'cow': 'weed', 'photo': 'weed', 'rest': 'turn', 'day': 'turn', 'var': 'place', 'fly': 'climb',
                   'put': 'pick', 'look': 'weed', 'report': 'pray', 'measure': 'weed', 'pose': 'herb',
                   'read': 'weed', 'salt': 'pick', 'shell': 'herb', 'swap': 'pray', 'cross': 'step', 'item': 'place', 'ivar': 'place'}.get(ev))
    if py: J("(l) => VK.code(l, 999, 0)", lines)
    else: J("() => VK.blocks(window.__tops, null, null)")
    assert frames['kind'] == 'ok', (key, lang, i, frames)
    # テストの ステージ
    if info['test']:
        J("(c) => VK.cap(c)", (f'🧪 ほかの ばあいでも テスト：20こ中 {frames["test"]}こ クリア！' if lang == 'ja' else f'🧪 Tested on other cases: {frames["test"]} of 20 passed!'))
        shot(2.6, 'test')
    # 6. クリア と ポイント・まめちしき
    J("([c, f]) => { VK.cap(c, 'ok'); VK.fact(TOWN.facts[f]); }", ('🎉 クリア！ ' if lang == 'ja' else '🎉 Clear! ') + T(it['point']), info['fact'])
    shot(4.2 + len(T(it['point'])) / (22 if lang == 'ja' else 40), 'clear')
    J("() => VK.fact(null)")
    # 7. つぎ
    if info['next']: J("([b, s]) => VK.card(true, b, s)", ('つぎは ' if lang == 'ja' else 'Next: ') + info['next'], '')
    else: J("([b, s]) => VK.card(true, b, s)", '🏆 ' + ('ぜんぶ クリア！ よく がんばったね' if lang == 'ja' else 'All stages cleared! Great job!'), '')
    shot(2.4)
    J("() => VK.card(false)")
    return shots, events

def answer_image(pg, key, lang, i):
    out = ROOT / 'images' / 'answers' / ('' if lang == 'ja' else 'en') / f'{key}{i + 1}.png'
    pg.evaluate("""(i) => { window.__instant = true; setLevel(i); document.getElementById('answerBtn').click();
      const tops = workspace.getTopBlocks(); const isDef = (b) => b.type === 'tw_def' || b.type === 'tw_defp';
      VK.blocks([...tops.filter(isDef), ...tops.filter((b) => !isDef(b))], null, null);
      const ws = document.querySelector('#vk .ws'), inn = document.querySelector('#vk .wsin');
      document.getElementById('vk').style.height = '1400px'; ws.style.width = '1240px'; ws.style.height = '1300px'; ws.style.border = '0'; ws.style.left = '0'; ws.style.top = '0';
      inn.style.transform = 'none'; inn.style.left = '14px'; inn.style.top = '14px';
      document.querySelectorAll('#vk .hdr,#vk .bd,#vk .stat,#vk .cap').forEach((e) => e.style.display = 'none'); }""", i)
    bb = pg.evaluate("() => { const r = document.querySelector('#vk .wsin').getBoundingClientRect(); const k = [...document.querySelectorAll('#vk .wsin *')].reduce((a, e) => { const q = e.getBoundingClientRect(); return [Math.max(a[0], q.right), Math.max(a[1], q.bottom)]; }, [0, 0]); return [r.left, r.top, k[0], k[1]]; }")
    pg.set_viewport_size({'width': 1280, 'height': 1400})
    pg.screenshot(path=str(out), clip={'x': 0, 'y': 0, 'width': int(bb[2] + 14), 'height': int(bb[3] + 14)})
    pg.set_viewport_size({'width': 1280, 'height': 720})
    return out

if __name__ == '__main__':
    with sync_playwright() as p:
        b = p.chromium.launch()
        for key in KEYS:
            for lang in LANGS:
                pg, errs = page(b, f'file://{ROOT}/{FILE[key]}?sensei&lang={lang}')
                pg.set_viewport_size({'width': 1280, 'height': 720})
                pg.add_script_tag(content=VK)
                n = pg.evaluate('LEVELS.length')
                for i in range(n):
                    if ONLY and i + 1 not in ONLY: continue
                    if MODE == 'images':
                        if key.startswith('py'): continue
                        print('img', answer_image(pg, key, lang, i).name, lang)
                        pg.context.close(); pg, errs = page(b, f'file://{ROOT}/{FILE[key]}?sensei&lang={lang}'); pg.set_viewport_size({'width': 1280, 'height': 720}); pg.add_script_tag(content=VK)
                        continue
                    if MODE == 'videos' and os.environ.get('SKIP') and (ROOT / 'videos' / lang / f'{key}-{i + 1:02d}.mp4').exists(): continue
                    for f in WORK.glob('s*.jpg'): f.unlink()
                    shots, events = run_stage(pg, key, lang, i, MODE)
                    if MODE == 'preview':
                        keep = Path('/tmp/preview'); keep.mkdir(exist_ok=True)
                        for k in [0, 1, 3, len(shots) // 2, len(shots) - 3, len(shots) - 2]:
                            shutil.copy(shots[k][0], keep / f'{key}-{lang}-{i+1}-{k}.jpg')
                        print('preview', key, lang, i + 1, len(shots), round(sum(d for _, d in shots), 1))
                        continue
                    out = ROOT / 'videos' / lang / f'{key}-{i + 1:02d}.mp4'
                    out.parent.mkdir(parents=True, exist_ok=True)
                    total = encode(shots, events, out)
                    print('video', out.name, lang, round(total, 1), 's')
                print(key, lang, 'errors', errs[:3])
                pg.context.close()
        b.close()
