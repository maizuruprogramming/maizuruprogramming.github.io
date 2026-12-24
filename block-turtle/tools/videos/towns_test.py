# ふるさとの ページを オフラインで ためす（ブロック版・やじるし版・Python版、にほんご／English）
# つかいかた：python3 towns_test.py [town ...]
import sys, os, json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]   # block-turtle/
STUB = Path(__file__).with_name('miniblockly.js').read_text()
towns = sys.argv[1:] or ['reinan', 'kushiro', 'tokachi', 'takahama', 'maizuru', 'miyazu']

def page(b, url):
    ctx = b.new_context()
    pg = ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and 'net::' not in m.text and 'Failed to load' not in m.text and errs.append(m.text))
    def route(r):
        u = r.request.url
        if 'blockly_compressed' in u: return r.fulfill(body=STUB, content_type='text/javascript')
        if 'unpkg.com' in u or 'fonts.g' in u: return r.fulfill(body='', content_type='text/javascript')
        return r.continue_()
    pg.route('**/*', route)
    pg.goto(url)
    pg.wait_for_timeout(300)
    return pg, errs

bad = 0
if __name__ != "__main__": towns = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for town in towns:
        for lang in ['ja', 'en']:
            for f in [f'{town}.html', f'{town}-junior.html']:
                pg, errs = page(b, f'file://{ROOT}/{f}?sensei&lang={lang}')
                n = pg.evaluate('LEVELS.length')
                res = []
                for i in range(n):
                    r = pg.evaluate("""(i) => { window.__instant = true; setLevel(i); document.getElementById('answerBtn').click();
                        document.getElementById('run').click(); const R = window.__lastResult.result;
                        return [R.kind, R.text, document.getElementById('factBox').style.display, document.getElementById('townCount').textContent]; }""", i)
                    res.append(r)
                    if r[0] != 'ok' or r[2] != 'block': bad += 1; print('  NG', f, lang, i + 1, r)
                print(f, lang, n, 'stages', 'ok' if all(x[0] == 'ok' for x in res) else 'NG', errs[:3])
                if errs: bad += 1
                pg.context.close()
            f = f'python-{town}.html'
            for mode in ['python', 'blocks']:
                pg, errs = page(b, f'file://{ROOT}/{f}?sensei&lang={lang}')
                n = pg.evaluate('LEVELS.length')
                res = []
                for i in range(n):
                    r = pg.evaluate("""([i, mode]) => { window.__instant = true; setLevel(i); setMode(mode, true);
                        document.getElementById('answerBtn').click(); runCode(); const R = window.__lastResult.result;
                        return [R.kind, R.text, document.getElementById('factBox').style.display, document.getElementById('code').value]; }""", [i, mode])
                    res.append(r)
                    if r[0] != 'ok': bad += 1; print('  NG', f, lang, mode, i + 1, r[:2]); print(r[3])
                print(f, lang, mode, n, 'stages', 'ok' if all(x[0] == 'ok' for x in res) else 'NG', errs[:3])
                if errs: bad += 1
                pg.context.close()
    b.close()
print('BAD', bad)
