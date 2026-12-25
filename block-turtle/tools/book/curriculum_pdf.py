"""📑 新しい学習指導要領（案）と 中教審答申の まとめ PDF を つくる（かいせつしょ の ボタンから ひらく）

  python3 tools/book/curriculum_pdf.py   → book/curriculum.pdf（にほんご）と book/en/curriculum.pdf（English）

中身は curriculum.py の 3つの 章（指導編と おなじ）：
  1. 学習指導要領とプログラミング教育（現行・審議まとめ・中教審答申・この教材との対応）
  2. 学年ごとに検討されている内容（小3〜高3）
  3. モデルカリキュラム
curriculum.py を なおしたら、本（build.py）と この PDF の 両方を つくりなおす。
"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

sys.path.insert(0, str(Path(__file__).parent))
import build  # noqa: E402  本と おなじ CSS・ページの つくりかた
import curriculum  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
TITLE = ('新しい学習指導要領（案）と中教審答申のまとめ ― 情報教育・プログラミング教育',
         'The next Course of Study and the Central Council for Education report — information and programming education')
SUB = ('2026年12月24日の中央教育審議会答申（中教審第266号）までを反映（2026年12月25日時点）',
       'Up to the Central Council for Education report of 24 December 2026 (as of 25 December 2026)')
CHAPTERS = [curriculum.CHAPTER, curriculum.GRADES_CHAPTER, curriculum.MODEL_CHAPTER]


def page_html(L):
    t = lambda pair: pair[L]
    toc = ''.join(f'<li>{t(c[0])}</li>' for c in CHAPTERS)
    head = f'''<section class="pg teach"><h1 style="font-size:19pt;color:#2f4f7f;line-height:1.4;margin:0 0 2mm">{t(TITLE)}</h1>
<p style="color:#555;margin:0 0 5mm">{t(SUB)}</p>
<ol style="font-size:11.5pt">{toc}</ol>
<p class="note">{"この PDF は「ブロックで プログラミング」の本（指導編）と同じ内容です。学習指導要領の告示（小学校・中学校は2026年度末、高等学校は2027年度内の予定）のあとに見直します。出典は各章の参考資料を見てください。" if L == 0 else "This PDF has the same content as the teacher chapters of the Block Programming books. It will be reviewed after the official notification (end of fiscal 2026 for elementary and junior high schools, within fiscal 2027 for high schools). See the references in each chapter."}</p></section>'''
    body = ''.join(f'<section class="pg teach"><h2>{t(c[0])}</h2>{c[1 + L]}</section>' for c in CHAPTERS)
    return f'<!DOCTYPE html><html lang="{["ja", "en"][L]}"><head><meta charset="utf-8"><style>{build.CSS}</style></head><body>{head}{body}</body></html>'


def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        for L, out in ((0, ROOT / 'book' / 'curriculum.pdf'), (1, ROOT / 'book' / 'en' / 'curriculum.pdf')):
            tmp = Path('/tmp/curriculum_body.pdf')
            build.render(pg, page_html(L), tmp, True)
            w = PdfWriter()
            for page in PdfReader(tmp).pages:
                w.add_page(page)
            w.add_metadata({'/Title': TITLE[L], '/Author': build.C_MAZE.AUTHOR[L]})
            with open(out, 'wb') as fh:
                w.write(fh)
            print(out.relative_to(ROOT), len(w.pages), 'pages')
        b.close()


if __name__ == '__main__':
    main()
