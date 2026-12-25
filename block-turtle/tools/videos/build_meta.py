# 🎬 どうがの ながさ（videos/videos-meta.js）と サムネイル（videos/thumbs/ja|en/〜.jpg）を つくる
# つかいかた：python3 tools/videos/build_meta.py   （どうがを つくりなおしたら もういちど うごかす）
import json, subprocess
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
V = ROOT / 'videos'
meta = {}
for lang in ['ja', 'en']:
    meta[lang] = {}
    (V / 'thumbs' / lang).mkdir(parents=True, exist_ok=True)
    for f in sorted((V / lang).glob('*.mp4')):
        if f.name.endswith('.tmp.mp4'): continue
        d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)], capture_output=True, text=True).stdout.strip()
        if not d: continue
        meta[lang][f.stem] = round(float(d), 1)
        th = V / 'thumbs' / lang / (f.stem + '.jpg')
        if not th.exists() or th.stat().st_mtime < f.stat().st_mtime:
            at = '5.5' if float(d) > 8 else '1'   # タイトルの つぎ（ばんめんと もんだい）
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', at, '-i', str(f), '-frames:v', '1', '-vf', 'scale=384:216', '-q:v', '5', str(th)])
(V / 'videos-meta.js').write_text('// どうがの ながさ（びょう）。tools/videos/build_meta.py で つくる\nwindow.VIDEO_META = ' + json.dumps(meta, ensure_ascii=False, sort_keys=True) + ';\n')
print({k: len(v) for k, v in meta.items()})

# VIDEOS.md（いちらん）も つくりなおす
G = json.loads((ROOT / 'guide-data.js').read_text().split('window.GUIDE = ', 1)[1].strip().rstrip(';'))
vk = lambda k: 'pymaze' if k == 'python' else k
blk = [a for a in G['apps'] if not (a['key'].startswith('py') or a['key'] == 'python')]
py = [a for a in G['apps'] if a['key'].startswith('py') or a['key'] == 'python']
nst = lambda apps: sum(len(a['items']) for a in apps)
sec = lambda s: f'{round(s)}秒' if s else '—'
out = ['# 🎬 かいせつ どうが ／ Explanation Videos', '',
       'ステージごとの解説動画です（1280×720、30fps、字幕＋効果音、1本 20〜60秒）。日本語版と英語版があります。',
       'ブラウザでは [videos.html](videos.html) からまとめて見られます（さがす・テーマで とぶ・つづけて みる。言語は ⚙ きのう で切り替え）。', '',
       'Short explanation videos for every stage (1280×720, 30 fps, captions + sound effects). Watch them all at [videos.html](videos.html) (search, jump by theme, play next).', '',
       '**動画の流れ / Structure**：タイトル（めあて）→ 盤面と問題 → ヒント → 解答ブロック（Python版はコード）を1つずつ並べる → 実行（いま動いているブロック・行が光る）→ クリア！とポイント → 次のステージの予告', '',
       f'ブロック版 {len(blk)}アプリ {nst(blk)}ステージ ＋ 🐍 Python版 {len(py)}アプリ {nst(py)}ステージ ＝ {nst(G["apps"])}ステージ × 日英 {nst(G["apps"]) * 2}本（ほかに あそびかた・システムの しょうかい 各日英）。',
       '動画を作り直したら `python3 tools/videos/build_meta.py` で、ながさ（videos/videos-meta.js）・サムネイル（videos/thumbs/）・この一覧を更新します。', '',
       '## 🎮 はじめに ／ Start here', '', '| 内容 | 日本語 | English | 長さ |', '|---|---|---|---|',
       f"| 1分で わかる あそびかた | [あそびかた](videos/ja/howto.mp4) | [How to play](videos/en/howto.mp4) | {sec(meta['ja'].get('howto'))} |",
       f"| この システムの しょうかい（先生・保護者向け） | [しょうかい](videos/ja/intro.mp4) | [System overview](videos/en/intro.mp4) | {sec(meta['ja'].get('intro'))}／{sec(meta['en'].get('intro'))} |", '']
for a in blk + py:
    out += [f"## {a['icon']} {a['name']['ja']} ／ {a['name']['en']}", '', '| ステージ | 日本語 | English | 長さ |', '|---|---|---|---|']
    for it in a['items']:
        n = it['n']; name = f"{vk(a['key'])}-{n:02d}"
        ja = it['title']['ja'].split('　', 1)[-1]; en = it['title']['en'].split(': ', 1)[-1]
        out.append(f"| {n} | [{ja}](videos/ja/{name}.mp4) | [{en}](videos/en/{name}.mp4) | {sec(meta['ja'].get(name))} |")
    out.append('')
(ROOT / 'VIDEOS.md').write_text('\n'.join(out))
missing = [f"{l}/{vk(a['key'])}-{it['n']:02d}" for l in ['ja', 'en'] for a in G['apps'] for it in a['items'] if f"{vk(a['key'])}-{it['n']:02d}" not in meta[l]]
print('missing', len(missing), missing[:12])
