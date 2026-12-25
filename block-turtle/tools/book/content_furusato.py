"""ふるさとの ほん（まいづる・みやづ）"""
import json
import subprocess
from pathlib import Path

from content_common import UI, AUTHOR, howto, ASSESS, usage  # noqa: F401

FILE = 'furusato-book'
TITLE = ('ふるさとで まなぶ プログラミング', 'Learn Programming in Our Hometowns')
SUBTITLE = ('まいづる・みやづ・たかはま・とかち・くしろ・れいなん ― ブロックから Python まで 114ステージ', 'Maizuru, Miyazu, Takahama, Tokachi, Kushiro & Reinan — 114 stages from blocks to Python')
COVER_TAG = ('こども と 先生の ための', 'For kids and teachers')
PART1 = ('だい1ぶ　こどもの ための ふるさとの ほん', 'Part 1　The hometown book for kids')
PART2 = ('だい2ぶ　先生・保護者の ための 指導編', 'Part 2　Guide for teachers and parents')
BOARD_LABEL = 'start'
COVER_IMG = 'miyazu-6'
SHRINK_LONG = 150   # もんだい＋ヒントが この もじすうより ながい ステージは、えを すこし ちいさく

HOWTO = howto('ふねで めぐろう まいづるこう」「あるいて わたろう あまのはしだて', 'Maizuru Port Boat Tour” and “Walk Across Amanohashidate')

APPS_TABLE = [
    (('やじるしで まいづるこう', 'Maizuru Port with Arrows'), 'maizuru-junior.html', 5, ('小1〜', 'Grade 1+')),
    (('ふねで めぐろう まいづるこう', 'Maizuru Port Boat Tour'), 'maizuru.html', 7, ('小3〜', 'Grade 3+')),
    (('Pythonで まいづるこう', 'Python Maizuru Port'), 'python-maizuru.html', 7, ('小5〜中学', 'Grade 5 – junior high')),
    (('やじるしで あまのはしだて', 'Amanohashidate with Arrows'), 'miyazu-junior.html', 5, ('小1〜', 'Grade 1+')),
    (('あるいて わたろう あまのはしだて', 'Walk Across Amanohashidate'), 'miyazu.html', 7, ('小4〜', 'Grade 4+')),
    (('Pythonで あまのはしだて', 'Python Amanohashidate'), 'python-miyazu.html', 7, ('小5〜中学', 'Grade 5 – junior high')),
    (('やじるしで たかはま', 'Takahama with Arrows'), 'takahama-junior.html', 5, ('小1〜', 'Grade 1+')),
    (('たかはま ぐるっと たんけん', 'Takahama Explorer'), 'takahama.html', 7, ('小5〜', 'Grade 5+')),
    (('Pythonで たかはま', 'Python Takahama'), 'python-takahama.html', 7, ('小6〜中学', 'Grade 6 – junior high')),
    (('やじるしで とかち', 'Tokachi with Arrows'), 'tokachi-junior.html', 5, ('小1〜', 'Grade 1+')),
    (('とかち ひろびろ たんけん', 'Wide Tokachi Explorer'), 'tokachi.html', 7, ('小5〜', 'Grade 5+')),
    (('Pythonで とかち', 'Python Tokachi'), 'python-tokachi.html', 7, ('小6〜中学', 'Grade 6 – junior high')),
    (('やじるしで くしろ', 'Kushiro with Arrows'), 'kushiro-junior.html', 5, ('小1〜', 'Grade 1+')),
    (('くしろ きりの なかの たんけん', 'Kushiro Through the Fog'), 'kushiro.html', 7, ('小5〜', 'Grade 5+')),
    (('Pythonで くしろ', 'Python Kushiro'), 'python-kushiro.html', 7, ('小6〜中学', 'Grade 6 – junior high')),
    (('やじるしで れいなん', 'Reinan with Arrows'), 'reinan-junior.html', 5, ('小1〜', 'Grade 1+')),
    (('れいなん みずうみと みちの たび', 'Reinan: Lakes and Old Roads'), 'reinan.html', 7, ('小5〜', 'Grade 5+')),
    (('Pythonで れいなん', 'Python Reinan'), 'python-reinan.html', 7, ('小6〜中学', 'Grade 6 – junior high')),
]

# まめちしき（アプリの データ maizuru.js / miyazu.js から よむ）
ROOT = Path(__file__).resolve().parents[2]
_JS = """global.LANG='ja'; global.GRADE='sr'; const fs=require('fs'); const out={};
for (const t of ['maizuru','miyazu','takahama','tokachi','kushiro','reinan']) { eval(fs.readFileSync(t+'.js','utf8').replace('const TOWN','global.TOWN')); out[t]=TOWN.facts; }
console.log(JSON.stringify(out));"""
FACTS = json.loads(subprocess.run(['node', '-e', _JS], cwd=ROOT, capture_output=True, text=True, check=True).stdout)


def facts_html(town):
    """まめちしきの ページ（にほんご・English の 2つ）"""
    out = []
    for L in (0, 1):
        rows = ''.join(
            f'<tr><td>{i + 1}</td><td><b>{f["title"] if L == 0 else f["en"]["title"]}</b></td><td>{f["text"] if L == 0 else f["en"]["text"]}</td></tr>'
            for i, f in enumerate(FACTS[town]))
        head = ('<tr><th>#</th><th>まめちしき</th><th>ないよう</th></tr>' if L == 0 else '<tr><th>#</th><th>Fact</th><th>What it says</th></tr>')
        lead = ('<p>ステージを クリアすると ひらく「まめちしき」です。きに なった ものを 1つ えらんで、本や 市の しりょうで しらべて みよう。</p>'
                if L == 0 else '<p>These facts open when you clear a stage. Pick one you like and find out more from books or the city’s materials.</p>')
        out.append(lead + f'<table class="t">{head}{rows}</table>')
    return tuple(out)


CH1_TITLE = ('ふるさとを めぐる プログラミング', 'Programming around our hometowns')
CH1 = (
    '''<h2>ふるさとを めぐる プログラミング</h2>
<p>京都府の 北に ある 舞鶴市・宮津市と、福井県の 高浜町・嶺南地方、北海道の 十勝地方・釧路地方を ぶたいに した アプリです。🚢 ふねで 舞鶴湾を めぐったり、🚶 あるいて 天橋立を わたったり、⛰️ 青葉山に のぼったり、🌾 十勝の はたけを トラクターで はしったり、🌫️ きりの 釧路湿原を たんけん したり、⛩️ 三方五湖や 鯖街道を めぐったり します。ステージを クリアすると、その まちの「📖 まめちしき」が ひらきます。</p>
<table class="t"><tr><th>めいれい</th><th>うごき</th></tr>
<tr><td>まえに すすむ ／ みぎ・ひだりを むく</td><td>ふつう版。むいている ほうへ 1マス すすむ・その ばで むきを かえる</td></tr>
<tr><td>➡ みぎへ ／ ⬅ ひだりへ ／ ⬆ うえへ ／ ⬇ したへ</td><td>やじるし版。やじるしの ほうへ 1マス すすむ（むきは かんがえなくて よい）</td></tr>
<tr><td>📮 スタンプを おす</td><td>めいしょの マスで スタンプを おす（まいづる）</td></tr>
<tr><td>🦪 かきを しらべる ／ 🗑 ゴミを ひろう</td><td>ふねを とめて かきいかだに のぼり、いかだの うえを あるいて かきを しらべる・うみの ゴミを ひろう（まいづる）</td></tr>
<tr><td>⏱ まつ</td><td>その ばで 1つ まつ。じかんが 1 すすむ（みやづ）</td></tr>
<tr><td>🌲 まつの なまえを しらべる</td><td>なまえの ついた 松の ふだを よむ（みやづ）</td></tr>
<tr><td>🌉 はしが とじるまで くりかえす</td><td>廻旋橋が とじるまで、なかの めいれいを くりかえす（みやづ）</td></tr>
<tr><td>もし ここに 🗑 ゴミが あったら</td><td>ゴミが ある ときだけ なかの めいれいを する（まいづる）</td></tr>
<tr><td>⭐ じぶんの ブロック</td><td>ブロックの まとまりに なまえを つけて、なんども つかう</td></tr>
<tr><td>⛩️ おまいり する ／ 🌿 ハーブを つむ ／ 🍂 ざっそうを ぬく</td><td>じんじゃ・おたびしょで おまいり、はたけで ハーブを つむ・ざっそうを ぬく（たかはま）</td></tr>
<tr><td>もし 〜なら ／ でなければ</td><td>そう なら うえの めいれい、そう でなければ したの めいれいを する（たかはま）</td></tr>
<tr><td>⛰️ のぼる ／ くだる（1だん）</td><td>よこから みた やまで、みぎうえ・みぎしたへ 1だん うごく（たかはま）</td></tr>
<tr><td>⭐「のぼる」○ だん</td><td>じぶんの ブロックに かず（ひきすう）を わたして つかう（たかはま）</td></tr>
<tr><td>🚩 さんちょうに つくまで くりかえす</td><td>さんちょうに つくまで、なかの めいれいを くりかえす（たかはま）</td></tr>
<tr><td>↩ Uターン ／ 🌲 なえぎを うえる ／ 🌱 たねを まく</td><td>はたけの はしで まがって つぎの れつへ。なえぎを うえる・たねを まく（とかち）</td></tr>
<tr><td>🌾 うえる：○ ／ もし きょねんが ○ なら</td><td>りんさくの じゅんばんで つぎの さくもつを うえる（とかち）</td></tr>
<tr><td>🐟 およいで すすむ ／ 💤 プールで ひと いき ／ もし 💪 ちから ＜ 2 なら</td><td>サケが 魚道を のぼる。ちからを かずと くらべる（とかち）</td></tr>
<tr><td>📷 しゃしんを とる ／ もし 💎 こおりが ある かつ ☀ はれ なら</td><td>2つの じょうけんが どちらも ほんとう の ときだけ する（とかち）</td></tr>
<tr><td>🔢 カウント を ○ に する ／ 1 へらす ／ 🚀 うちあげ！</td><td>へんすうを へらして カウントダウン。はれ かつ かぜが よわい 日に うちあげ（とかち）</td></tr>
<tr><td>🔢 ひろった かず</td><td>ひろった かずを おぼえて おく「へんすう」（まいづる）</td></tr>
<tr><td>📋 いちらんから 1つずつ とりだして くりかえす</td><td>いちらん（リスト）の じゅんに 1つずつ とりだして、なかの めいれいを くりかえす（れいなん）</td></tr>
<tr><td>⏹ くりかえしを ぬける ／ 🔁 i かい くりかえす</td><td>みつけたら くりかえしを やめる。まわる たびに かわる i の かずだけ くりかえす（れいなん）</td></tr>
<tr><td>🔄 みぎの はこと いれかえる</td><td>となりと くらべて ならべかえる（れいなん）</td></tr></table>
<h3>この ほんの だいじな かんがえかた</h3>
<p>まいづるでは「<b>じゅんばん → くりかえし → じぶんの ブロック → もし → へんすう</b>」。みやづでは「<b>じかん（まつ） → くりかえし → じぶんの ブロック → 〜まで くりかえす → ぎゃくに たどる</b>」を つかいます。ブロックを 1つ うごかすと じかんが 1 すすみます。</p>
<h3>うまく いかない ときは</h3>
<ul><li>ふねや ひとが どこで とまったか、どの マスが のこって いるかを みよう。🏞 りくや 🌊 うみには すすめないよ。</li>
<li>ワークシート⑩（まいづる）・⑪（みやづ）に、1つ うごく たびの ようすを かいて みよう。</li></ul>''',
    '''<h2>Programming around our hometowns</h2>
<p>These apps take place in Maizuru and Miyazu in northern Kyoto, Takahama and the Reinan region of Fukui, and the Tokachi and Kushiro regions of Hokkaido. 🚢 Tour Maizuru Bay by boat, 🚶 walk across Amanohashidate, ⛰️ climb Mt. Aoba, 🌾 drive a tractor in Tokachi, 🌫️ explore the foggy Kushiro Marsh, and ⛩️ visit the Five Lakes and the Saba Kaidō. Each time you clear a stage, a “📖 fact” about the town opens.</p>
<table class="t"><tr><th>Command</th><th>What it does</th></tr>
<tr><td>move forward / turn right, left</td><td>Regular version. Moves one square the way it is facing, or turns on the spot</td></tr>
<tr><td>➡ right / ⬅ left / ⬆ up / ⬇ down</td><td>Arrow version. Moves one square in the arrow’s direction (no need to think about facing)</td></tr>
<tr><td>📮 stamp</td><td>Stamps at a landmark square (Maizuru)</td></tr>
<tr><td>🦪 check the oysters / 🗑 pick up trash</td><td>Tie up the boat, climb onto the oyster rafts and walk on them to check the oysters; or pick up trash in the sea (Maizuru)</td></tr>
<tr><td>⏱ wait</td><td>Waits on the spot. Time goes up by 1 (Miyazu)</td></tr>
<tr><td>🌲 read the pine’s name</td><td>Reads the sign of a named pine (Miyazu)</td></tr>
<tr><td>🌉 repeat until the bridge closes</td><td>Repeats the commands inside until the swing bridge closes (Miyazu)</td></tr>
<tr><td>if there is 🗑 trash here</td><td>Runs the commands inside only when there is trash (Maizuru)</td></tr>
<tr><td>⭐ my block</td><td>Gives a group of blocks a name so you can use it again and again</td></tr>
<tr><td>⛩️ pray / 🌿 pick the herb / 🍂 pull the weed</td><td>Pray at the shrine and resting places; pick herbs and pull weeds in the garden (Takahama)</td></tr>
<tr><td>if … / else</td><td>If it is true, run the top commands; else, run the bottom ones (Takahama)</td></tr>
<tr><td>⛰️ climb up / climb down (1 step)</td><td>On the mountain seen from the side, move one step up-right or down-right (Takahama)</td></tr>
<tr><td>⭐ “climb” ○ steps</td><td>Pass a number (a parameter) to your own block (Takahama)</td></tr>
<tr><td>🚩 repeat until the summit</td><td>Repeat the commands inside until you reach the summit (Takahama)</td></tr>
<tr><td>↩ U-turn / 🌲 plant a sapling / 🌱 sow seeds</td><td>Turn at the end of a row to the next row; plant saplings and sow seeds (Tokachi)</td></tr>
<tr><td>🌾 plant ○ / if last year was ○</td><td>Plant the next crop in the rotation (Tokachi)</td></tr>
<tr><td>🐟 swim forward / 💤 rest in a pool / if 💪 power &lt; 2</td><td>Help the salmon up the fish ladder by comparing its power with a number (Tokachi)</td></tr>
<tr><td>📷 take a photo / if there is 💎 ice and it is ☀ sunny</td><td>Do it only when both conditions are true (Tokachi)</td></tr>
<tr><td>🔢 set count to ○ / count down by 1 / 🚀 launch!</td><td>Count down with a variable; launch on a sunny and calm day (Tokachi)</td></tr>
<tr><td>🔢 picked</td><td>A variable that remembers how many you picked up (Maizuru)</td></tr>
<tr><td>📋 take each item from a list and repeat</td><td>Take the items of a list one by one in order and repeat the commands inside (Reinan)</td></tr>
<tr><td>⏹ leave the loop / 🔁 repeat i times</td><td>Stop the loop when you find something; repeat as many times as i, which changes each time round (Reinan)</td></tr>
<tr><td>🔄 swap with the box on the right</td><td>Sort by comparing neighbours (Reinan)</td></tr></table>
<h3>The big ideas in this book</h3>
<p>Maizuru: <b>order → loops → your own blocks → if → variables</b>. Miyazu: <b>time (wait) → loops → your own blocks → repeat until → retracing steps backwards</b>. Every block you run moves time forward by 1.</p>
<h3>When it doesn’t work</h3>
<ul><li>Look where the boat or walker stopped and which squares are left. You can’t go onto 🏞 land or into the 🌊 sea.</li>
<li>On Worksheet 10 (Maizuru) or 11 (Miyazu), write what happens after each move.</li></ul>''')

_MF = facts_html('maizuru')
_YF = facts_html('miyazu')
_TF = facts_html('takahama')
_KF = facts_html('tokachi')
_SF = facts_html('kushiro')
_RF = facts_html('reinan')

CHAPTERS = [
    {'key': 'maizurujr', 'boards': 'maizurujr', 'icon': '🧭',
     'title': ('やじるしで まいづるこう', 'Maizuru Port with Arrows'),
     'lead': ('やじるしの ブロックで ふねを うごかします。むきを かんがえなくて よいので、1・2ねんせいでも できます。<b>じゅんばん → くりかえし</b>。',
              'Move the boat with arrow blocks. You don’t need to think about facing, so first and second graders can do it too. <b>Order → loops</b>.'),
     'blocks': ('➡ みぎへ ／ ⬅ ひだりへ ／ ⬆ うえへ ／ ⬇ したへ ／ 📮 スタンプを おす ／ 🦪 かきを しらべる ／ 🗑 ゴミを ひろう ／ ○かい くりかえす',
                '➡ right / ⬅ left / ⬆ up / ⬇ down / 📮 stamp / 🦪 check the oysters / 🗑 pick up trash / repeat ○ times'),
     'column': ('みなとの まち まいづる',
                '<p>舞鶴湾は 入口が せまく、なかが ひろい しずかな うみです。むかしから ふねが あつまる みなとで、いまも 北海道へ いく フェリーや、かきの いかだが あります。アプリの ちずも、うみの まわりを りく（みどり）が かこんで います。じっさいの ちずと くらべて みよう。</p>',
                'Maizuru, a port town',
                '<p>Maizuru Bay has a narrow entrance and a wide, calm inside. It has long been a harbour for ships, and today there are ferries to Hokkaido and oyster rafts. In the app, too, land (green) surrounds the sea. Compare it with a real map.</p>')},
    {'key': 'maizuru', 'boards': 'maizuru', 'icon': '🚢',
     'title': ('ふねで めぐろう まいづるこう', 'Maizuru Port Boat Tour'),
     'lead': ('ふねで 舞鶴湾を めぐります。<b>じゅんばん → くりかえし → パターン → じぶんの ブロック → もし → へんすう</b> と すすみます。さいごの ステージは、ゴミの ばしょが ちがう うみ 20こで テストされます。',
              'Tour Maizuru Bay by boat. You will go from <b>order → loops → patterns → your own blocks → if → variables</b>. The last stage is tested on 20 seas where the trash is in different places.'),
     'blocks': ('まえに すすむ ／ みぎ・ひだりを むく ／ 📮 スタンプを おす ／ 🦪 かきを しらべる ／ 🗑 ゴミを ひろう ／ ○かい くりかえす ／ もし ここに 🗑 ゴミが あったら ／ ⭐ じぶんの ブロック「1れつ みまわる」 ／ 🔢 ひろった かず を ○ に する・1 ふやす・○ より すくない あいだ くりかえす',
                'move forward / turn right, left / 📮 stamp / 🦪 check the oysters / 🗑 pick up trash / repeat ○ times / if there is 🗑 trash here / ⭐ my block “check a row” / 🔢 set picked to ○, add 1, repeat while picked is less than ○'),
     'caps': {7: ('れい：テストでは、ゴミの ばしょが ちがう うみ 20こでも ためすよ', 'Example: the test also uses 20 seas with trash in different places')},
     'column': ('「もし」で うみを まもる',
                '<p>ステージ6で「くりかえす 7かい（すすむ・ひろう）」に すると、ゴミが ない マスで「ここには ゴミが ないよ」と とまります。じっさいの うみでも、ゴミが ある ところと ない ところが あります。「もし ゴミが あったら ひろう」と すれば、どんな うみでも だいじょうぶ。ばあいに よって する ことを かえるのが「じょうけん ぶんき」です。</p>',
                'Protect the sea with “if”',
                '<p>In stage 6, “repeat 7 (move, pick up)” stops with “There is no trash here” on an empty square. Real seas also have places with and without trash. With “if there is trash, pick it up”, the program works for any sea. Doing different things in different cases is called a “condition”.</p>'),
     'facts': _MF},
    {'key': 'pymaizuru', 'boards': 'pymaizuru', 'icon': '🐍', 'py': True,
     'title': ('Python で まいづるこう', 'Maizuru Port in Python'),
     'lead': ('まいづるこうを <b>Python</b>で かきます。<code>forward()</code>・<code>stamp()</code>・<code>check()</code>・<code>pick_up()</code>、しらべる ときは <code>if is_trash():</code>。<code>def check_row():</code> で じぶんの めいれいを つくり、へんすう <code>count</code> で かぞえます。',
              'Write Maizuru Port in <b>Python</b>: <code>forward()</code>, <code>stamp()</code>, <code>check()</code>, <code>pick_up()</code>; check with <code>if is_trash():</code>. Make your own command with <code>def check_row():</code> and count with <code>count</code>.'),
     'blocks': ('forward() ／ turn_right() ／ turn_left() ／ stamp() ／ check() ／ pick_up() ／ for i in range(3): ／ if is_trash(): ／ def check_row(): ／ count = 0 ／ count += 1 ／ while count &lt; 5:',
                'forward() / turn_right() / turn_left() / stamp() / check() / pick_up() / for i in range(3): / if is_trash(): / def check_row(): / count = 0 / count += 1 / while count &lt; 5:'),
     'caps': {7: ('れい：テストでは、ゴミの ばしょが ちがう うみ 20こでも ためすよ', 'Example: the test also uses 20 seas with trash in different places')},
     'column': ('while と if を くみあわせる',
                '<p>ステージ7は <code>while count &lt; 5:</code> の なかに <code>if is_trash():</code> を いれます。ゴミを ひろったら <code>count += 1</code>。if の なかに かくので、スペースは 8つ さがります。ブロック版の ステージ7と くらべて、おなじ かたちに なって いるか たしかめよう。</p>',
                'Combining while and if',
                '<p>In stage 7, put <code>if is_trash():</code> inside <code>while count &lt; 5:</code>. After picking up trash, do <code>count += 1</code>. It is inside the if, so indent it by 8 spaces. Compare it with block stage 7 and check that the shape is the same.</p>')},
    {'key': 'miyazujr', 'boards': 'miyazujr', 'icon': '🧭',
     'title': ('やじるしで あまのはしだて', 'Amanohashidate with Arrows'),
     'lead': ('やじるしの ブロックで 天橋立を あるきます。<b>じゅんばん → まつ → くりかえし → かえりみち</b>。',
              'Walk Amanohashidate with arrow blocks. <b>Order → waiting → loops → the way back</b>.'),
     'blocks': ('➡ みぎへ ／ ⬅ ひだりへ ／ ⬆ うえへ ／ ⬇ したへ ／ ⏱ まつ ／ 🌲 まつの なまえを しらべる ／ ○かい くりかえす',
                '➡ right / ⬅ left / ⬆ up / ⬇ down / ⏱ wait / 🌲 read the pine’s name / repeat ○ times'),
     'column': ('かえりみちは どう つくる？',
                '<p>いきに「➡ ⬆ ➡ ⬆」と すすんだら、かえりは どう する？ ぎゃくの じゅんばんに して、やじるしを はんたいに します。「⬇ ⬅ ⬇ ⬅」。くつを はく ときと ぬぐ ときも、じゅんばんが ぎゃくに なって いるね。</p>',
                'How do you make the way back?',
                '<p>If you went “➡ ⬆ ➡ ⬆”, how do you come back? Reverse the order and flip each arrow: “⬇ ⬅ ⬇ ⬅”. Putting on and taking off shoes also happen in reverse order.</p>')},
    {'key': 'miyazu', 'boards': 'miyazu', 'icon': '🌉',
     'title': ('あるいて わたろう あまのはしだて', 'Walk Across Amanohashidate'),
     'lead': ('天橋立を あるいて わたります。<b>じかん（まつ） → くりかえし → パターン → じぶんの ブロック → 〜まで くりかえす → ぎゃくに たどる</b>。ステージ6は、はしが とじる じかんが ちがう 8とおりで テストされます。',
              'Walk across Amanohashidate. <b>Time (waiting) → loops → patterns → your own blocks → repeat until → retracing backwards</b>. Stage 6 is tested with 8 different closing times for the bridge.'),
     'blocks': ('まえに すすむ ／ みぎ・ひだりを むく ／ ⏱ まつ ／ 🌲 まつの なまえを しらべる ／ ○かい くりかえす ／ 🌉 はしが とじるまで くりかえす ／ ⭐ じぶんの ブロック「ななめに 1だん」',
                'move forward / turn right, left / ⏱ wait / 🌲 read the pine’s name / repeat ○ times / 🌉 repeat until the bridge closes / ⭐ my block “one step up”'),
     'caps': {6: ('れい：はしが とじる じかんは じっこうする たびに かわるよ', 'Example: the bridge closes at a different time every run')},
     'column': ('「なんかい」か わからない ときは',
                '<p>ステージ2では、はしが とじるまで 3かい まてば よかったね。でも ステージ6は、とじる じかんが まいかい ちがいます。「まつ 3かい」では うまく いく ときと いかない ときが あります。そんな ときは「はしが とじるまで くりかえす（まつ）」。しんごうが あおに なるまで まつ のと おなじ かんがえかたです。</p>',
                'When you don’t know “how many times”',
                '<p>In stage 2, waiting 3 times was enough for the bridge to close. In stage 6 the closing time changes every run, so “wait 3 times” works only sometimes. Then use “repeat until the bridge closes (wait)”. It is the same idea as waiting until the traffic light turns green.</p>'),
     'facts': _YF},
    {'key': 'pymiyazu', 'boards': 'pymiyazu', 'icon': '🐍', 'py': True,
     'title': ('Python で あまのはしだて', 'Amanohashidate in Python'),
     'lead': ('天橋立を <b>Python</b>で かきます。<code>wait()</code> で まち、<code>read_sign()</code> で 松の なまえを よみ、<code>def step_up():</code> で じぶんの めいれいを つくります。<code>while not bridge_closed():</code> は「はしが とじて いない あいだ くりかえす」。',
              'Write Amanohashidate in <b>Python</b>. Wait with <code>wait()</code>, read pine names with <code>read_sign()</code>, and make <code>def step_up():</code>. <code>while not bridge_closed():</code> means “repeat while the bridge is not closed”.'),
     'blocks': ('forward() ／ turn_right() ／ turn_left() ／ wait() ／ read_sign() ／ for i in range(4): ／ def step_up(): ／ while not bridge_closed():',
                'forward() / turn_right() / turn_left() / wait() / read_sign() / for i in range(4): / def step_up(): / while not bridge_closed():'),
     'caps': {6: ('れい：はしが とじる じかんは じっこうする たびに かわるよ', 'Example: the bridge closes at a different time every run')},
     'column': ('not と「〜まで」',
                '<p>ブロックの「はしが とじるまで くりかえす」は、Python では <code>while not bridge_closed():</code> と かきます。<code>while</code> は「〜の あいだ」、<code>not</code> は「〜でない」。「とじて いない あいだ くりかえす」＝「とじるまで くりかえす」です。</p>',
                'not and “until”',
                '<p>The block “repeat until the bridge closes” is written <code>while not bridge_closed():</code> in Python. <code>while</code> means “as long as”, and <code>not</code> flips true and false. “Repeat as long as it is not closed” = “repeat until it closes”.</p>')},
    {'key': 'takahamajr', 'boards': 'takahamajr', 'icon': '🧭',
     'title': ('やじるしで たかはま', 'Takahama with Arrows'),
     'lead': ('やじるしの ブロックで 高浜町を めぐります。じんじゃで おまいり、はまべの ゴミひろい、ハーブつみ、さいごは やまのぼり。<b>じゅんばん → くりかえし</b>。',
              'Explore Takahama with arrow blocks: pray at the shrine, clean up the beach, pick herbs, and finally climb the mountain. <b>Order → loops</b>.'),
     'blocks': ('➡ みぎへ ／ ⬆ うえへ ／ ⛩️ おまいり する ／ 🗑 ゴミを ひろう ／ 🌿 ハーブを つむ ／ ⛰️ のぼる ／ ○かい くりかえす',
                '➡ right / ⬆ up / ⛩️ pray / 🗑 pick up trash / 🌿 pick the herb / ⛰️ climb up / repeat ○ times'),
     'column': ('よこから みた やま',
                '<p>ステージ5は、やまを よこから みた え です。「のぼる ⛰️」で みぎうえへ 1だん、「みぎへ ➡」で たいらな ところを すすみます。じっさいの 青葉山は 693m。どれくらい たかいか、がっこうの たかさと くらべて みよう。</p>',
                'A mountain seen from the side',
                '<p>Stage 5 shows the mountain from the side. “Climb up ⛰️” moves one step up and to the right, and “right ➡” moves along flat ground. The real Mt. Aoba is 693 m high. How does that compare with your school building?</p>')},
    {'key': 'takahama', 'boards': 'takahama', 'icon': '⛰️',
     'title': ('たかはま ぐるっと たんけん', 'Takahama Explorer'),
     'lead': ('福井県高浜町を めぐります。<b>じゅんばん → くりかえし → もし → もし〜でなければ → かずを わたす じぶんの ブロック → 〜まで くりかえす</b>。ステージ3・4・7 は ゴミ・ハーブ・やまの かたちが まいかい かわり、20とおりで テストされます。',
              'Explore Takahama in Fukui. <b>Order → loops → if → if … else → your own block that takes a number → repeat until</b>. In stages 3, 4 and 7 the trash, herbs and mountain change every run and are tested 20 ways.'),
     'blocks': ('まえに すすむ ／ みぎ・ひだりを むく ／ ⛩️ おまいり する ／ 🗑 ゴミを ひろう ／ 🌿 ハーブを つむ ／ 🍂 ざっそうを ぬく ／ ⛰️ のぼる・くだる ／ もし 〜なら・でなければ ／ ⭐ じぶんの ブロック「のぼる」（だん）／「だん」の かずだけ くりかえす ／ 🚩 さんちょうに つくまで くりかえす',
                'move forward / turn right, left / ⛩️ pray / 🗑 pick up trash / 🌿 pick the herb / 🍂 pull the weed / ⛰️ climb up, down / if … else / ⭐ my block “climb” (steps) / repeat “steps” times / 🚩 repeat until the summit'),
     'caps': {3: ('れい：テストでは、ゴミの ばしょが ちがう はま 20こでも ためすよ', 'Example: the test also uses 20 beaches with trash in different places'),
              4: ('れい：テストでは、ハーブと ざっそうの ならびが ちがう はたけ 20こでも ためすよ', 'Example: the test also uses 20 gardens with herbs and weeds in different orders'),
              7: ('れい：テストでは、かたちも さんちょうの ばしょも ちがう やま 20こでも ためすよ', 'Example: the test also uses 20 mountains with different shapes and summits')},
     'column': ('「でなければ」と「ひきすう」',
                '<p>ステージ4で「もし ハーブ なら つむ」だけに すると、ざっそうが のこります。「でなければ ぬく」を つけると、どの マスでも かならず どちらか 1つを します。ステージ5・6の「のぼる（だん）」は、つかう ときに かず（ひきすう）を わたします。おなじ ブロックで 2だんも 4だんも のぼれるね。</p>',
                '“else” and parameters',
                '<p>In stage 4, “if it is a herb, pick it” alone leaves the weeds. Adding “else, pull the weed” makes every square do exactly one of the two. In stages 5 and 6, you pass a number (a parameter) to “climb (steps)” when you use it, so the same block can climb 2 steps or 4.</p>'),
     'facts': _TF},
    {'key': 'pytakahama', 'boards': 'pytakahama', 'icon': '🐍', 'py': True,
     'title': ('Python で たかはま', 'Takahama in Python'),
     'lead': ('たかはまを <b>Python</b>で かきます。<code>if is_herb():</code> と <code>else:</code>、ひきすうの ある <code>def climb(n):</code> と <code>climb(2)</code>、<code>while not at_top():</code> を つかいます。',
              'Write Takahama in <b>Python</b>: <code>if is_herb():</code> and <code>else:</code>, <code>def climb(n):</code> with a parameter and <code>climb(2)</code>, and <code>while not at_top():</code>.'),
     'blocks': ('forward() ／ turn_left() ／ pray() ／ pick_up() ／ pick_herb() ／ pull_weed() ／ climb_up() ／ climb_down() ／ if is_trash(): ／ if is_herb(): … else: ／ def climb(n): ／ for i in range(n): ／ climb(2) ／ while not at_top(): ／ if is_slope():',
                'forward() / turn_left() / pray() / pick_up() / pick_herb() / pull_weed() / climb_up() / climb_down() / if is_trash(): / if is_herb(): … else: / def climb(n): / for i in range(n): / climb(2) / while not at_top(): / if is_slope():'),
     'caps': {3: ('れい：テストでは、ゴミの ばしょが ちがう はま 20こでも ためすよ', 'Example: the test also uses 20 beaches with trash in different places'),
              4: ('れい：テストでは、ハーブと ざっそうの ならびが ちがう はたけ 20こでも ためすよ', 'Example: the test also uses 20 gardens with herbs and weeds in different orders'),
              7: ('れい：テストでは、かたちも さんちょうの ばしょも ちがう やま 20こでも ためすよ', 'Example: the test also uses 20 mountains with different shapes and summits')},
     'column': ('def の ( ) に なまえを かく',
                '<p><code>def climb(n):</code> の <code>n</code> が ひきすうです。<code>climb(4)</code> と よぶと、なかの <code>for i in range(n):</code> の <code>n</code> が 4 に なります。<code>else:</code> は <code>if</code> と おなじ じさげで かこう。</p>',
                'The name inside def ( )',
                '<p>The <code>n</code> in <code>def climb(n):</code> is the parameter. When you call <code>climb(4)</code>, the <code>n</code> in <code>for i in range(n):</code> becomes 4. Write <code>else:</code> with the same indent as <code>if</code>.</p>')},
    {'key': 'tokachijr', 'boards': 'tokachijr', 'icon': '🧭',
     'title': ('やじるしで とかち', 'Tokachi with Arrows'),
     'lead': ('やじるしの ブロックで 北海道の 十勝を めぐります。はたけへ いき、なえぎを うえ、ぼくじょうの うしを よび、サケと いっしょに 魚道を のぼり、ジュエリーアイスを とります。<b>じゅんばん → くりかえし</b>。',
              'Explore Tokachi in Hokkaido with arrow blocks: go to the farm, plant saplings, call the cows, climb the fish ladder with a salmon and photograph Jewelry Ice. <b>Order → loops</b>.'),
     'blocks': ('➡ みぎへ ／ ⬆ うえへ ／ 🌲 なえぎを うえる ／ 🐄 うしを よぶ ／ ↗ だんを のぼる ／ 📷 しゃしんを とる ／ ○かい くりかえす',
                '➡ right / ⬆ up / 🌲 plant a sapling / 🐄 call the cow / ↗ climb a step / 📷 take a photo / repeat ○ times'),
     'column': ('ひろい ひろい 十勝',
                '<p>十勝の はたけは、1まいが とても おおきい。ステージ3の ナイタイ高原牧場は、ひろさ 1,700ヘクタール。がっこうの グラウンドが いくつ はいるか かんがえて みよう。</p>',
                'Wide, wide Tokachi',
                '<p>The fields in Tokachi are very large. Naitai Highland Ranch in stage 3 covers 1,700 hectares. How many school playgrounds would fit inside?</p>')},
    {'key': 'tokachi', 'boards': 'tokachi', 'icon': '🌾',
     'title': ('とかち ひろびろ たんけん', 'Wide Tokachi Explorer'),
     'lead': ('北海道の 十勝地方を めぐります。<b>じゅんばん → くりかえし → くりかえしの なかの くりかえし → もし … でなければ もし … → へんすうを くらべる → かつ → 〜まで くりかえす と カウントダウン</b>。ステージ4・6・7 は きょねんの さくもつ・そらと こおり・てんきが まいかい かわり、20とおりで テストされます。',
              'Explore the Tokachi region of Hokkaido. <b>Order → loops → loops inside loops → else if → comparing a variable → and → repeat until with a countdown</b>. In stages 4, 6 and 7, last year’s crops, the sky and ice, and the weather change every run and are tested 20 ways.'),
     'blocks': ('まえに すすむ ／ みぎ・ひだりを むく ／ ↩ Uターン ／ 🌲 なえぎを うえる ／ 🌱 たねを まく ／ 🌾 うえる：○ ／ もし きょねんが ○ なら・でなければ ／ 🐟 およいで すすむ ／ 💤 プールで ひと いき ／ もし ちから ＜ 2 なら ／ 📷 しゃしんを とる ／ もし こおりが ある かつ はれ なら ／ 🚀 うちあげ するまで くりかえす ／ もし はれ かつ かぜが よわい なら ／ 🔢 カウント を ○ に する・1 へらす・0 に なるまで くりかえす ／ 🚀 うちあげ！ ／ 📅 つぎの 日へ',
                'move forward / turn right, left / ↩ U-turn / 🌲 plant a sapling / 🌱 sow seeds / 🌾 plant ○ / if last year was ○ … else / 🐟 swim forward / 💤 rest in a pool / if power < 2 / 📷 take a photo / if there is ice and it is sunny / 🚀 repeat until launched / if sunny and calm / 🔢 set count to ○, count down by 1, repeat until count is 0 / 🚀 launch! / 📅 next day'),
     'caps': {4: ('れい：テストでは、きょねんの さくもつが ちがう はたけ 20こでも ためすよ', 'Example: the test also uses 20 farms with different crops last year'),
              6: ('れい：テストでは、そらと こおりの ばしょが ちがう はま 20こでも ためすよ', 'Example: the test also uses 20 beaches with different sky and ice'),
              7: ('れい：テストでは、てんきが ちがう 1しゅうかん 20こでも ためすよ', 'Example: the test also uses 20 weeks with different weather')},
     'column': ('「でなければ もし」と「かつ」',
                '<p>ステージ4は、きょねんの さくもつが 4しゅるい。「もし こむぎ なら … でなければ もし てんさい なら …」と つなげると、いくつにでも わけられる。さいごの「でなければ」は のこりの 1つ（じゃがいも）だね。ステージ6の「かつ」は、2つの じょうけんが どちらも ほんとう の ときだけ。こおりが あっても くもりなら とらない。</p>',
                '“Else if” and “and”',
                '<p>In stage 4 there are four crops. Chaining “if wheat … else if sugar beet …” lets you split into as many cases as you need; the last “else” is the one left over (potatoes). In stage 6, “and” means both conditions must be true. Even if there is ice, you don’t take a photo when it is cloudy.</p>'),
     'facts': _KF},
    {'key': 'pytokachi', 'boards': 'pytokachi', 'icon': '🐍', 'py': True,
     'title': ('Python で とかち', 'Tokachi in Python'),
     'lead': ('とかちを <b>Python</b>で かきます。for の なかの for、<code>if</code>・<code>elif</code>・<code>else</code>、<code>if power() &lt; 2:</code>、<code>and</code>、<code>count -= 1</code> と <code>while not launched():</code> を つかいます。',
              'Write Tokachi in <b>Python</b>: for inside for, <code>if</code> / <code>elif</code> / <code>else</code>, <code>if power() &lt; 2:</code>, <code>and</code>, <code>count -= 1</code> and <code>while not launched():</code>.'),
     'blocks': ('forward() ／ turn_left() ／ u_turn() ／ plant_tree() ／ sow() ／ plant(\'wheat\') ／ last_year(\'wheat\') ／ swim() ／ rest() ／ power() &lt; 2 ／ photo() ／ is_ice() and is_sunny() ／ is_sunny() and is_calm() ／ count = 5 ／ while count &gt; 0: ／ count -= 1 ／ launch() ／ next_day() ／ while not launched():',
                'forward() / turn_left() / u_turn() / plant_tree() / sow() / plant(\'wheat\') / last_year(\'wheat\') / swim() / rest() / power() &lt; 2 / photo() / is_ice() and is_sunny() / is_sunny() and is_calm() / count = 5 / while count &gt; 0: / count -= 1 / launch() / next_day() / while not launched():'),
     'caps': {4: ('れい：テストでは、きょねんの さくもつが ちがう はたけ 20こでも ためすよ', 'Example: the test also uses 20 farms with different crops last year'),
              6: ('れい：テストでは、そらと こおりの ばしょが ちがう はま 20こでも ためすよ', 'Example: the test also uses 20 beaches with different sky and ice'),
              7: ('れい：テストでは、てんきが ちがう 1しゅうかん 20こでも ためすよ', 'Example: the test also uses 20 weeks with different weather')},
     'column': ('elif と and',
                '<p><code>elif</code> は「でなければ もし」。<code>if</code> の あとに いくつでも つづけられる。<code>and</code> は「かつ」で、りょうほうが <code>True</code> の ときだけ <code>True</code>。<code>count -= 1</code> は <code>count = count - 1</code> と おなじ いみ だよ。</p>',
                'elif and and',
                '<p><code>elif</code> means “else if”, and you can chain as many as you like after <code>if</code>. <code>and</code> is <code>True</code> only when both sides are <code>True</code>. <code>count -= 1</code> means the same as <code>count = count - 1</code>.</p>')},
    {'key': 'kushirojr', 'boards': 'kushirojr', 'icon': '🧭',
     'title': ('やじるしで くしろ', 'Kushiro with Arrows'),
     'lead': ('やじるしの ブロックで 北海道の 釧路を めぐります。幣舞橋へ いき、勝手丼を つくり、湿原の 木道を あるき、タンチョウを みて、マリモを よけて ボートで すすみます。<b>じゅんばん → くりかえし</b>。',
              'Explore Kushiro in Hokkaido with arrow blocks: go to Nusamai Bridge, make a katte-don, walk the marsh boardwalk, watch the cranes and steer the boat around the marimo. <b>Order → loops</b>.'),
     'blocks': ('➡ みぎへ ／ ⬆ うえへ ／ ⬇ したへ ／ 🍣 ネタを のせる ／ 🔭 タンチョウを みる ／ ○かい くりかえす',
                '➡ right / ⬆ up / ⬇ down / 🍣 add a topping / 🔭 look at the crane / repeat ○ times'),
     'column': ('まわりみち',
                '<p>ステージ5の マリモは、さわっては いけない たからもの。まっすぐ いけない ときは、うえ → みぎ → みぎ → した と まわりみち するよ。みちを かんがえる ときは、ゆびで なぞって みよう。</p>',
                'Going around',
                '<p>The marimo in stage 5 are treasures you must not touch. When you can’t go straight, go up → right → right → down. Trace the way with your finger before you build it.</p>')},
    {'key': 'kushiro', 'boards': 'kushiro', 'icon': '🌫️',
     'title': ('くしろ きりの なかの たんけん', 'Kushiro Through the Fog'),
     'lead': ('北海道の 釧路地方を めぐります。<b>じゅんばん → くりかえし → まわりを しらべて すすむ → へんすうで かぞえる → または → いちばん おおきい あたい → じぶんの ブロックの くみあわせ</b>。ステージ3〜6 は 木道の かたち・とりの ならび・マリモの ばしょ・とうめいどが まいかい かわり、20とおりで テストされます。',
              'Explore the Kushiro region of Hokkaido. <b>Order → loops → moving by sensing → counting with a variable → or → the biggest value → combining your own block</b>. In stages 3–6, the boardwalk, the birds, the marimo and the clearness change every run and are tested 20 ways.'),
     'blocks': ('まえに すすむ ／ みぎ・ひだりを むく ／ 🍣 ネタを のせる ／ 🚩 ゴールに つくまで くりかえす ／ もし まえが・みぎが 木道 なら・でなければ ／ もし となりに タンチョウが いたら ／ 🔢 カウント を 0 に する・1 ふやす ／ 📣 ほうこく する ／ もし まえが マリモ または あさせ なら ／ ↪ よける ／ 🏆 さいこう を 0 に する ／ 📏 とうめいどを はかる ／ もし はかった あたい ＞ さいこう なら ／ 🙇 おじぎ・⤴ ジャンプ・🪶 はばたく ／ ⭐ じぶんの ブロック「ステップ」',
                'move forward / turn right, left / 🍣 add a topping / 🚩 repeat until the goal / if the boardwalk goes ahead, right … else / if a crane is next to you / 🔢 set count to 0, count up by 1 / 📣 report / if marimo or a shallow ahead / ↪ go around / 🏆 set best to 0 / 📏 measure / if measured > best / 🙇 bow, ⤴ jump, 🪶 flap / ⭐ my block “step”'),
     'caps': {3: ('れい：テストでは、木道の かたちが ちがう 湿原 20こでも ためすよ', 'Example: the test also uses 20 marshes with different boardwalks'),
              4: ('れい：テストでは、とりの ならびが ちがう はら 20こでも ためすよ', 'Example: the test also uses 20 fields with different birds'),
              5: ('れい：テストでは、マリモと あさせの ばしょが ちがう 湖 20こでも ためすよ', 'Example: the test also uses 20 lakes with marimo and shallows in different places'),
              6: ('れい：テストでは、とうめいどが ちがう 20にちでも ためすよ', 'Example: the test also uses 20 days with different values')},
     'column': ('きりの なかの センサー',
                '<p>ステージ3は、きりで まわりしか みえない。だから「まえは みちかな？ みぎは？」と しらべて すすむ。ロボットそうじきや じどう うんてんの くるまも、センサーで まわりを しらべて うごきを きめて いるよ。ステージ5の「または」は、どちらか 1つ でも ほんとう なら よける。とかちの「かつ」と くらべて みよう。</p>',
                'Sensors in the fog',
                '<p>In stage 3 you can only see around you because of the fog, so you check “is the path ahead? to the right?” as you go. Robot vacuums and self-driving cars also use sensors to decide how to move. In stage 5, “or” means you go around if either one is true. Compare it with “and” in Tokachi.</p>'),
     'facts': _SF},
    {'key': 'pykushiro', 'boards': 'pykushiro', 'icon': '🐍', 'py': True,
     'title': ('Python で くしろ', 'Kushiro in Python'),
     'lead': ('くしろを <b>Python</b>で かきます。<code>is_path_ahead()</code> などの しらべる めいれい、<code>count += 1</code> と <code>report(count)</code>、<code>or</code>、<code>d = measure()</code> と <code>if d &gt; best:</code>、<code>def step():</code> を つかいます。',
              'Write Kushiro in <b>Python</b>: sensor commands such as <code>is_path_ahead()</code>, <code>count += 1</code> and <code>report(count)</code>, <code>or</code>, <code>d = measure()</code> with <code>if d &gt; best:</code>, and <code>def step():</code>.'),
     'blocks': ('forward() ／ turn_right() ／ put() ／ while not at_goal(): ／ is_path_ahead() ／ is_path_right() ／ count = 0 ／ is_tancho() ／ count += 1 ／ report(count) ／ is_marimo() or is_shallow() ／ go_around() ／ best = 0 ／ d = measure() ／ if d &gt; best: ／ best = d ／ def step(): ／ bow() ／ jump() ／ flap()',
                'forward() / turn_right() / put() / while not at_goal(): / is_path_ahead() / is_path_right() / count = 0 / is_tancho() / count += 1 / report(count) / is_marimo() or is_shallow() / go_around() / best = 0 / d = measure() / if d &gt; best: / best = d / def step(): / bow() / jump() / flap()'),
     'caps': {3: ('れい：テストでは、木道の かたちが ちがう 湿原 20こでも ためすよ', 'Example: the test also uses 20 marshes with different boardwalks'),
              4: ('れい：テストでは、とりの ならびが ちがう はら 20こでも ためすよ', 'Example: the test also uses 20 fields with different birds'),
              5: ('れい：テストでは、マリモと あさせの ばしょが ちがう 湖 20こでも ためすよ', 'Example: the test also uses 20 lakes with marimo and shallows in different places'),
              6: ('れい：テストでは、とうめいどが ちがう 20にちでも ためすよ', 'Example: the test also uses 20 days with different values')},
     'column': ('あたいを かえす めいれい',
                '<p><code>measure()</code> は、はかった あたいを かえす めいれい。<code>d = measure()</code> と かくと、へんすう <code>d</code> に はいる。<code>if d &gt; best:</code> で くらべて、おおきい ときだけ <code>best = d</code>。<code>or</code> は「どちらか 1つ でも <code>True</code> なら <code>True</code>」だよ。</p>',
                'Commands that give back a value',
                '<p><code>measure()</code> gives back the measured value. Writing <code>d = measure()</code> puts it in the variable <code>d</code>. Compare with <code>if d &gt; best:</code> and set <code>best = d</code> only when it is bigger. <code>or</code> is <code>True</code> if at least one side is <code>True</code>.</p>')},
]
CHAPTERS += [
    {'key': 'reinanjr', 'boards': 'reinanjr', 'icon': '🧭',
     'title': ('やじるしで れいなん', 'Reinan with Arrows'),
     'lead': ('やじるしの ブロックで 福井県の 嶺南を めぐります。大鳥居へ いき、敦賀港の あんないばんを よみ、ボートで 水路を すすみ、年縞を ほって、貝がらで もようを つくります。<b>じゅんばん → くりかえし</b>。',
              'Explore Reinan in Fukui with arrow blocks: go to the great torii, read the signs at Tsuruga Port, take the boat along the waterway, dig into the varves and make a pattern with shells. <b>Order → loops</b>.'),
     'blocks': ('➡ みぎへ ／ ⬆ うえへ ／ ⬇ したへ ／ 📜 あんないばんを よむ ／ 🐚 貝がらを おく ／ ○かい くりかえす',
                '➡ right / ⬆ up / ⬇ down / 📜 read the sign / 🐚 put a shell / repeat ○ times'),
     'column': ('かいだんの もよう',
                '<p>ステージ5は「みぎへ → うえへ → おく」を 4かい くりかえすと、かいだんの もようが できます。若狭塗箸の もようも、貝がらや たまごの からを ならべて つくって います。おなじ うごきを くりかえすと、もようが うまれるね。</p>',
                'A staircase pattern',
                '<p>In stage 5, repeating “right → up → put a shell” 4 times makes a staircase pattern. The patterns on Wakasa chopsticks are also made by setting shells and eggshells side by side. Repeating the same move makes a pattern.</p>')},
    {'key': 'reinan', 'boards': 'reinan', 'icon': '⛩️',
     'title': ('れいなん みずうみと みちの たび', 'Reinan: Lakes and Old Roads'),
     'lead': ('福井県の 嶺南地方を めぐります。<b>じゅんばん → くりかえし → いちらん（リスト） → みつけたら ぬける → i で かわる くりかえし → ならべかえ → いちらん ＋ もし</b>。ステージ3・4・6・7 は いちらんの じゅんばん・火山灰の ばしょ・はこの おもさ・みちの ならびが まいかい かわり、20とおりで テストされます。',
              'Explore the Reinan region of Fukui. <b>Order → loops → lists → leaving a loop → loops that change with i → sorting → lists with if</b>. In stages 3, 4, 6 and 7, the order of the list, the ash layer, the weights of the boxes and the route change every run and are tested 20 ways.'),
     'blocks': ('まえに すすむ ／ みぎ・ひだりを むく ／ 📜 あんないばんを よむ ／ 📋 いちらんから 1つずつ とりだして くりかえす ／ 🚤 その みずうみへ いく ／ 🧪 しおからさを しらべる ／ 🔢 ねんすう を 0 に する・1 ふやす ／ もし 火山灰の しま なら ／ ⏹ くりかえしを ぬける ／ 📣 ほうこく する ／ 🔁 i を 1 から ○ まで かえて くりかえす ／ 🔁 i かい くりかえす ／ 🐚 貝がらを おく ／ ↩ つぎの だんへ ／ ⏮ はじめの はこへ もどる ／ もし みぎの はこより おもかったら ／ 🔄 いれかえる ／ もし やま なら・かわ なら・でなければ ／ ⛰ とうげを こえる ／ 🌉 かわを わたる',
                'move forward / turn right, left / 📜 read the sign / 📋 take each item from a list and repeat / 🚤 go to that lake / 🧪 check how salty / 🔢 set years to 0, years up by 1 / if this is an ash layer / ⏹ leave the loop / 📣 report / 🔁 repeat with i from 1 to ○ / 🔁 repeat i times / 🐚 put a shell / ↩ next row / ⏮ back to the first box / if heavier than the right / 🔄 swap / if mountain, if river … else / ⛰ climb over the pass / 🌉 cross the river'),
     'caps': {3: ('れい：テストでは、いちらんの じゅんばんが ちがう 20とおりでも ためすよ', 'Example: the test also uses 20 lists in different orders'),
              4: ('れい：テストでは、火山灰の ばしょが ちがう サンプル 20こでも ためすよ', 'Example: the test also uses 20 samples with the ash layer in different places'),
              6: ('れい：テストでは、はこの おもさが ちがう いちば 20こでも ためすよ', 'Example: the test also uses 20 markets with different box weights'),
              7: ('れい：テストでは、やま・かわ・みちの ならびが ちがう 20とおりでも ためすよ', 'Example: the test also uses 20 routes with mountains, rivers and roads in different orders')},
     'column': ('いちらんと ならべかえ',
                '<p>ステージ3の「いちらん」は、ものの なまえを じゅんばんに ならべた もの。1つずつ とりだして おなじ てじゅんを くりかえせば、じゅんばんが かわっても だいじょうぶ。ステージ6の ならべかえは「となりと くらべて、おもい ほうを うしろへ」を くりかえすと、いちばん おもい はこが どんどん うしろへ いきます。コンピュータが テストの てんすうや なまえを ならべる ときも、こんな てじゅんを つかって いるよ。</p>',
                'Lists and sorting',
                '<p>The “list” in stage 3 is a row of names in order. Take them out one by one and repeat the same steps, and it works whatever the order. In stage 6, repeating “compare with the next one and move the heavier one back” sends the heaviest box to the end, pass by pass. Computers use steps like these to sort test scores or names.</p>'),
     'facts': _RF},
    {'key': 'pyreinan', 'boards': 'pyreinan', 'icon': '🐍', 'py': True,
     'title': ('Python で れいなん', 'Reinan in Python'),
     'lead': ('れいなんを <b>Python</b>で かきます。<code>for lake in lakes:</code>（リスト）、<code>break</code>、<code>range(1, 5)</code> と <code>range(i)</code>、<code>is_heavier()</code> と <code>swap()</code> の ならべかえ、<code>part == \'やま\'</code> の もじの くらべ を つかいます。',
              'Write Reinan in <b>Python</b>: <code>for lake in lakes:</code> (lists), <code>break</code>, <code>range(1, 5)</code> and <code>range(i)</code>, sorting with <code>is_heavier()</code> and <code>swap()</code>, and comparing words with <code>part == \'mountain\'</code>.'),
     'blocks': ('forward() ／ turn_left() ／ read_sign() ／ for lake in lakes: ／ go_to(lake) ／ check_salt() ／ years = 0 ／ years += 1 ／ if is_ash(): ／ break ／ report(years) ／ for i in range(1, 5): ／ for j in range(i): ／ put_shell() ／ next_row() ／ go_home() ／ if is_heavier(): ／ swap() ／ for part in route: ／ if part == \'やま\': ／ elif ／ climb() ／ cross()',
                'forward() / turn_left() / read_sign() / for lake in lakes: / go_to(lake) / check_salt() / years = 0 / years += 1 / if is_ash(): / break / report(years) / for i in range(1, 5): / for j in range(i): / put_shell() / next_row() / go_home() / if is_heavier(): / swap() / for part in route: / if part == \'mountain\': / elif / climb() / cross()'),
     'caps': {3: ('れい：テストでは、いちらんの じゅんばんが ちがう 20とおりでも ためすよ', 'Example: the test also uses 20 lists in different orders'),
              4: ('れい：テストでは、火山灰の ばしょが ちがう サンプル 20こでも ためすよ', 'Example: the test also uses 20 samples with the ash layer in different places'),
              6: ('れい：テストでは、はこの おもさが ちがう いちば 20こでも ためすよ', 'Example: the test also uses 20 markets with different box weights'),
              7: ('れい：テストでは、やま・かわ・みちの ならびが ちがう 20とおりでも ためすよ', 'Example: the test also uses 20 routes with mountains, rivers and roads in different orders')},
     'column': ('= と ==',
                '<p><code>years = 0</code> の <code>=</code> は「いれる」、<code>part == \'やま\'</code> の <code>==</code> は「おなじ か くらべる」。<code>\'やま\'</code> のように <code>\'</code> で かこむと「もじ」に なります。<code>break</code> は いちばん ちかい <code>for</code> から ぬけるよ。</p>',
                '= and ==',
                '<p>The <code>=</code> in <code>years = 0</code> means “put in”; the <code>==</code> in <code>part == \'mountain\'</code> means “is it the same?”. Putting quotes around <code>\'mountain\'</code> makes it text. <code>break</code> leaves the nearest <code>for</code> loop.</p>')},
]
SAME_NOTE = ('ブロック版（ふつう）の ステージ{n}と おなじ もんだい', 'Same task as regular block stage {n}')

OUTRO = (
    '''<h2>おわりに</h2>
<p>さいごまで よく がんばりました！ この ほんで つかった かんがえかたを ふりかえって みよう。</p>
<table class="sum tight"><tr><th>かんがえかた</th><th>どこで でてきた？</th></tr>
<tr><td>じゅんばん</td><td>めいしょを じゅんに まわる（まいづる 1・2）、入口まで あるく（みやづ 1）</td></tr>
<tr><td>じかん（まつ）</td><td>廻旋橋が とじるまで まつ（みやづ 2）</td></tr>
<tr><td>くりかえし・パターン</td><td>かきいかだの みまわり（まいづる 3・4）、松の みち・かいだん（みやづ 3・4）</td></tr>
<tr><td>じぶんの ブロック（かんすう）</td><td>「1れつ みまわる」（まいづる 5）、「ななめに 1だん」（みやづ 5）</td></tr>
<tr><td>もし（じょうけん）</td><td>ゴミが あったら ひろう（まいづる 6）</td></tr>
<tr><td>〜まで くりかえす・へんすう</td><td>5こに なるまで ひろう（まいづる 7）、はしが とじるまで まつ（みやづ 6）</td></tr>
<tr><td>ぎゃくに たどる</td><td>股のぞきで かえりみち（みやづ 7）</td></tr>
<tr><td>もし〜なら／でなければ</td><td>ハーブは つむ、ざっそうは ぬく（たかはま 4）、のぼりざか なら のぼる（たかはま 7）</td></tr>
<tr><td>ひきすう（かずを わたす）</td><td>じぶんの ブロック「のぼる（だん）」（たかはま 5・6）</td></tr>
<tr><td>くりかえしの なかの くりかえし</td><td>パッチワークの はたけに たねまき（とかち 3）</td></tr>
<tr><td>もし … でなければ もし …</td><td>りんさくで つぎの さくもつを うえる（とかち 4）</td></tr>
<tr><td>くらべる・かつ</td><td>ちから ＜ 2 なら やすむ（とかち 5）、こおり かつ はれ（とかち 6）</td></tr>
<tr><td>へんすうを へらす</td><td>5 から 0 まで カウントダウン（とかち 7）</td></tr>
<tr><td>まわりを しらべる（センサー）</td><td>きりの 湿原で 木道を たどる（くしろ 3）</td></tr>
<tr><td>へんすうで かぞえる・または</td><td>タンチョウを かぞえる（くしろ 4）、マリモ または あさせ（くしろ 5）</td></tr>
<tr><td>いちばん おおきい あたい</td><td>摩周湖の とうめいど（くしろ 6）</td></tr>
<tr><td>いちらん（リスト）</td><td>三方五湖を じゅんに しらべる（れいなん 3）、鯖街道の みち（れいなん 7）</td></tr>
<tr><td>くりかえしを ぬける・i で かわる くりかえし</td><td>年縞の 火山灰で ぬける（れいなん 4）、塗箸の もよう（れいなん 5）</td></tr>
<tr><td>ならべかえ</td><td>いちばの はこを かるい じゅんに（れいなん 6）</td></tr>
<tr><td>Python</td><td>おなじ ことを ことば（コード）で かく。def・if・elif・else・and・or・while・for 〜 in・break</td></tr></table>
<p>まめちしきで きに なった ことを しらべて、「ふるさと しょうかい カード」に まとめて みよう。ぜんぶの ステージを クリアしたら、「⚙ きのう」→「📜 しゅうりょうしょう」で しゅうりょうしょうが もらえます。</p>''',
    '''<h2>Well done!</h2>
<p>You worked hard to the end! Let’s look back at the ideas you used.</p>
<table class="sum tight"><tr><th>Idea</th><th>Where did it appear?</th></tr>
<tr><td>Order</td><td>Visit landmarks in order (Maizuru 1–2), walk to the entrance (Miyazu 1)</td></tr>
<tr><td>Time (waiting)</td><td>Wait until the swing bridge closes (Miyazu 2)</td></tr>
<tr><td>Loops & patterns</td><td>Checking oyster rafts (Maizuru 3–4), the pine path and steps (Miyazu 3–4)</td></tr>
<tr><td>Your own blocks (functions)</td><td>“check a row” (Maizuru 5), “one step up” (Miyazu 5)</td></tr>
<tr><td>If (conditions)</td><td>Pick up trash if there is some (Maizuru 6)</td></tr>
<tr><td>Repeat until & variables</td><td>Pick up until you have 5 (Maizuru 7), wait until the bridge closes (Miyazu 6)</td></tr>
<tr><td>Retracing backwards</td><td>The way back, upside down (Miyazu 7)</td></tr>
<tr><td>If … else</td><td>Pick herbs, pull weeds (Takahama 4); climb if the path goes up (Takahama 7)</td></tr>
<tr><td>Parameters</td><td>Your own block “climb (steps)” (Takahama 5–6)</td></tr>
<tr><td>Loops inside loops</td><td>Sowing the patchwork field (Tokachi 3)</td></tr>
<tr><td>Else if</td><td>Planting the next crop in the rotation (Tokachi 4)</td></tr>
<tr><td>Comparing, and</td><td>Rest if power &lt; 2 (Tokachi 5); ice and sunny (Tokachi 6)</td></tr>
<tr><td>Counting down</td><td>Count from 5 to 0 (Tokachi 7)</td></tr>
<tr><td>Sensing</td><td>Following the boardwalk in the fog (Kushiro 3)</td></tr>
<tr><td>Counting with a variable, or</td><td>Counting cranes (Kushiro 4); marimo or a shallow (Kushiro 5)</td></tr>
<tr><td>The biggest value</td><td>The clearness of Lake Mashū (Kushiro 6)</td></tr>
<tr><td>Lists</td><td>Checking the Five Lakes in order (Reinan 3); the Saba Kaidō route (Reinan 7)</td></tr>
<tr><td>Leaving a loop, loops that change with i</td><td>Leaving at the ash layer (Reinan 4); the chopstick pattern (Reinan 5)</td></tr>
<tr><td>Sorting</td><td>Boxes from light to heavy at the market (Reinan 6)</td></tr>
<tr><td>Python</td><td>Write the same thing in words (code): def, if, elif, else, and, or, while, for … in, break</td></tr></table>
<p>Find out more about a fact you liked and make a “hometown card”. When you clear every stage, get your certificate from “⚙ Settings” → “📜 Certificate”.</p>''')

TEACHER = [
    (('指導編について', 'About this guide'),
     '''<p>本書は、京都府舞鶴市・宮津市、福井県高浜町、福井県嶺南地方、北海道十勝地方・釧路地方を題材にした18のアプリ（やじるし版・ふつう版・Python版 × 6地域、計114ステージ）をまとめたものです。第1部は児童・生徒が自分で読み進められるよう、ひらがな・わかち書きで書いています。</p>
<p>プログラミングの体験と地域の学習を結び付けることをねらい、ステージをクリアすると、その場所にちなんだ「まめちしき」が表示されます。まめちしきは、舞鶴市・宮津市・高浜町・京都府・福井県、舞鶴引揚記念館、天橋立観光協会、若狭高浜観光協会、北海道・北海道開発局帯広開発建設部・農畜産業振興機構・北海道観光振興機構、環境省・観光庁・釧路市・ILEC（国際湖沼環境委員会）、敦賀市・人道の港 敦賀ムゼウム・福井県年縞博物館・小浜市・若狭町・JR西日本などが公開している資料をもとに、子ども向けにまとめたものです。授業で扱う前に、最新の資料で確認してください。</p>
<h3>本教材のねらい</h3>
<ul><li>順序・反復・条件分岐に加え、手順のまとまりに名前を付けて使う（関数）、数を覚えておく（変数）、条件が成り立つまで待つ、手順を逆にたどる、といった考え方を、地域の題材の中で体験する。</li>
<li>まめちしきをきっかけに、ふるさとの歴史・産業・自然・環境について問いをもち、調べて伝える探究的な学習につなげる。</li>
<li>Python版で、def・if・while（not）など、ブロックと同じ考え方を言葉で書く方法を知る。</li></ul>
<h3>やじるし版とふつう版</h3>
<p>やじるし版は「みぎへ・うえへ」のように画面上の方向で動くため、向きを考える必要がなく、低学年や導入に向いています。ふつう版は「まえに すすむ・みぎを むく」で、自分（ふね・ひと）から見た向きを考えます。Python版はふつう版と同じ問題です。</p>''',
     '''<p>This book covers apps set in Maizuru and Miyazu (Kyoto), Takahama (Fukui), the Reinan region (Fukui) and the Tokachi and Kushiro regions (Hokkaido): eighteen apps — arrow, regular and Python versions for each of six areas, 114 stages in all. Part 1 is written in simple language for students.</p>
<p>To link programming with learning about the local area, each cleared stage shows a short fact about the place. The facts are summaries for children based on materials published by Maizuru City, Miyazu City, Takahama Town, Kyoto and Fukui Prefectures, the Maizuru Repatriation Memorial Museum, the Amanohashidate and Wakasa Takahama tourist associations, Hokkaido Prefecture, the Obihiro Development and Construction Department, ALIC, the Hokkaido Tourism Organization, the Ministry of the Environment, the Japan Tourism Agency, Kushiro City, ILEC, Tsuruga City, the Port of Humanity Tsuruga Museum, the Fukui Prefectural Varve Museum, Obama City, Wakasa Town and JR West. Please check them against current materials before class.</p>
<h3>Aims</h3>
<ul><li>Besides sequence, loops and conditions, experience naming groups of steps (functions), remembering a number (variables), waiting until a condition holds, and retracing steps backwards, all in a local setting.</li>
<li>Use the facts as a starting point for inquiry: ask questions about the town’s history, industry, nature and environment, then research and share.</li>
<li>In Python, write the same ideas in words with def, if and while (not).</li></ul>
<h3>Arrow and regular versions</h3>
<p>The arrow version moves in screen directions (“right”, “up”), so there is no need to think about facing. It suits younger children and introductions. The regular version uses “move forward / turn right”, seen from the boat or walker. The Python version has the same tasks as the regular version.</p>'''),
    (('学習の全体像', 'Overview of the stages'), '{MAP}', '{MAP}'),
    (('進め方と指導のポイント', 'Suggested order and teaching points'),
     '''<table class="t"><tr><th>対象</th><th>扱うアプリ・ステージ</th><th>時数の目安</th><th>中心となる考え方</th></tr>
<tr><td>小1〜2</td><td>やじるし版 1〜5（まいづる・みやづ・たかはま・とかち・くしろ・れいなん）</td><td>各1〜2時間</td><td>順序、反復、待つ、帰り道（逆順）</td></tr>
<tr><td>小3〜4</td><td>まいづる 1〜7</td><td>3〜4時間</td><td>順序、反復、関数、条件分岐、変数</td></tr>
<tr><td>小4〜6</td><td>みやづ 1〜7</td><td>3〜4時間</td><td>時間と待つ、反復、関数、条件まで反復、逆順</td></tr>
<tr><td>小5〜6</td><td>たかはま 1〜7</td><td>4時間</td><td>条件分岐（でなければ）、引数のある関数、条件まで反復と分岐</td></tr>
<tr><td>小5〜6</td><td>とかち 1〜7</td><td>4時間</td><td>入れ子の反復、多分岐、変数との比較、かつ、カウントダウン</td></tr>
<tr><td>小5〜6</td><td>くしろ 1〜7</td><td>4時間</td><td>センサー、変数で数える、または、最大値、関数の組み合わせ</td></tr>
<tr><td>小5〜6</td><td>れいなん 1〜7</td><td>4時間</td><td>リスト、繰り返しを抜ける、変数 i で変わる反復、並べかえ、リスト＋条件分岐</td></tr>
<tr><td>小6〜中学</td><td>Python版 1〜7（6地域）</td><td>各2〜3時間</td><td>def（引数）、if・elif・else、and・or、while、not、値を返す命令、for 〜 in リスト、break、==</td></tr></table>
<h3>つまずきと支援</h3>
<ul><li><b>陸・海に進めない：</b>ふねは陸（緑）に、人は海に進めない。盤面を指でなぞり、通れるマスを確かめてから組ませる。</li>
<li><b>まいづる ステージ5（関数）：</b>ステージ4の同じかたまりを丸で囲ませ、「1れつ みまわる」と名前を付ける。「つくる」ブロックはどこにもつながず置く。</li>
<li><b>まいづる ステージ6（条件分岐）：</b>まず「くり返す（すすむ・ひろう）」で試させ、ゴミのないマスで止まる体験から「もし」の必要感を引き出す。</li>
<li><b>まいづる ステージ7（変数）：</b>ふくろには5個までしか入らない。ワークシート⑩に1マスごとの「ひろった かず」を記録させる。</li>
<li><b>みやづ ステージ2・6（時間）：</b>ブロックを1つ動かすと時間が1進む。ステージ6は閉じる時間が毎回変わり、8通りでテストされる。「まつ 3かい」では一部しか成功しないことを確かめ、「〜まで くり返す」の必要感につなげる。</li>
<li><b>みやづ ステージ7（逆順）：</b>ステージ4の行きの手順を書き出し、順番を逆にして左右を入れかえる。ワークシート⑪の2を使う。</li>
<li><b>Python：</b>def は呼ぶ場所より上に書く。if の中の <code>count += 1</code> は字下げが8つ。<code>while not bridge_closed():</code> は「閉じていない間」と読む。</li></ul>
<h3>地域の学習とのつなぎ方</h3>
<ul><li>クリアごとに表示されるまめちしきを読み合い、「もっと知りたいこと」をワークシートに書かせる。</li>
<li>社会科（市の様子、県内の特色ある地域）や総合的な学習の時間の調べ学習につなげ、「ふるさと しょうかい カード」にまとめて発表する。</li>
<li>まいづるのステージ6・7（海のゴミ）は、海の環境を守る取り組みや自分にできることを考えるきっかけにする。</li>
<li>引揚記念館のまめちしきは戦争の歴史に関わるため、児童の発達段階に配慮して扱う。</li></ul>
<h3>たかはま の つまずきと支援</h3>
<ul><li><b>ステージ4（もし〜でなければ）：</b>まず「もし ハーブ なら［つむ］」だけで試させ、ざっそうが残る体験から「でなければ」の必要感を引き出す。ワークシート⑫の1で、マスごとに「ハーブ／ざっそう」と「すること」を表に書かせる。</li>
<li><b>ステージ5・6（ひきすう）：</b>横から見た山では、のぼる＝右上、くだる＝右下、すすむ＝右（平らなときだけ）。「のぼる（だん）」の中は「「だん」の かずだけ くりかえす」。使うときの数を変えるよさに気付かせる。</li>
<li><b>ステージ7：</b>山の形と山頂の位置が毎回変わる。「7かい くりかえす」では行き過ぎて失敗することを確かめ、「さんちょうに つくまで くりかえす」の必要感につなげる。</li>
<li>青葉山の植物（オオキンレイカなど）は採取が禁止されているものがあることにふれる。</li></ul>
<h3>とかち の つまずきと支援</h3>
<ul><li><b>ステージ3（入れ子の反復）：</b>1列だけまくプログラムを先に作らせ、それを「3かい くりかえす」で囲む。Uターンは内側の繰り返しの後（外側の中）に置く。ワークシート⑬の2で「6×3」を確かめる。</li>
<li><b>ステージ4（多分岐）：</b>「いつも てんさい」で試させ、去年と同じ作物の畑で止まる体験から場合分けの必要感を引き出す。「でなければ」の中に次の「もし」を入れ、最後の「でなければ」がじゃがいもの場合になることに気付かせる。</li>
<li><b>ステージ5（比較）：</b>たいら＝ちから1、段＝ちから2。休まないと流され、毎回休むと休みすぎになる。「ちから ＜ 2」のときだけ休む理由を説明させる。</li>
<li><b>ステージ6（かつ）：</b>「もし こおりが ある なら」だけで試すと、くもりの氷で失敗する。ワークシート⑬の3の表で、4つの組み合わせのうち撮るのは1つだけであることを確かめる。</li>
<li><b>ステージ7：</b>天気は毎回変わる。日にちを決め打ちせず「うちあげ するまで くりかえす」を使う。カウントダウンをしないと打ち上げられない。冬の海岸の見学は大人と行くよう伝える。</li></ul>
<h3>くしろ の つまずきと支援</h3>
<ul><li><b>ステージ3（センサー）：</b>霧で先が見えないので、盤面を見て決め打ちできない。「まえ → みぎ → ひだり」の順に調べる理由を話し合わせる。木道の形は毎回変わる。</li>
<li><b>ステージ4（変数で数える）：</b>「0に する」がない・報告がない・「0に する」が繰り返しの中にある、の失敗を比べさせる。ワークシート⑭の1でカウントの変わり方を記録する。</li>
<li><b>ステージ5（または）：</b>「もし マリモ なら」だけではあさせに乗り上げる。ワークシート⑭の3の表で、よけるのは4つのうち3つであることを「かつ」（とかち6）と比べる。</li>
<li><b>ステージ6（最大値）：</b>比べずに毎回入れ替えると、最後に測った値になる。ワークシート⑭の2で「さいこう」が変わるときを表に書かせる。</li>
<li><b>ステージ7：</b>お手本の1番めから順に照らし合わせ、くり返す部分（ジャンプ・はばたく・ジャンプ）を見つけさせる。タンチョウやマリモは特別天然記念物で、近づいたり触ったりしないことを伝える。</li></ul>
<h3>れいなん の つまずきと支援</h3>
<ul><li><b>ステージ3（リスト）：</b>盤面を見て行き先を決め打ちすると、いちらんの並びが変わるテストで失敗する。「いちらんから 1つずつ とりだす」と、湖の数が変わっても同じプログラムで動くことに気付かせる。ワークシート⑮の1に順番と結果を書く。</li>
<li><b>ステージ4（抜ける）：</b>抜けないと7まで数えてしまう。「ふやす → しらべる」の順番を入れかえると1つ足りなくなることも確かめる。</li>
<li><b>ステージ5（変数 i）：</b>内側を「4かい くりかえす」にすると1段目から置きすぎる。ワークシート⑮の3で、i と置く数の関係を表にする。</li>
<li><b>ステージ6（並べかえ）：</b>1回通すと一番重い箱が右端へ行く。ワークシート⑮の4で、通すたびの並びを書かせ、4回で必ずそろう理由を考えさせる。</li>
<li><b>ステージ7：</b>「でなければ」の中に2つめの「もし」を入れる（とかち4と同じ形）。</li>
<li>「人道の港」は迫害から逃れた人々の歴史に関わる。アプリでは案内板を読むだけにしており、資料館の展示などを通して落ち着いて扱う。三方五湖の水の種類は単純化していることにもふれる。</li></ul>
<p>学習指導案は「lesson-plans/lp-maizuru.pdf」「lesson-plans/lp-miyazu.pdf」「lesson-plans/lp-takahama.pdf」「lesson-plans/lp-tokachi.pdf」「lesson-plans/lp-kushiro.pdf」「lesson-plans/lp-reinan.pdf」（かいせつしょの各アプリから開けます）にあります。</p>''',
     '''<table class="t"><tr><th>Students</th><th>Apps and stages</th><th>Lessons</th><th>Key ideas</th></tr>
<tr><td>Grades 1–2</td><td>Arrow versions 1–5 (all six areas)</td><td>1–2 each</td><td>Order, loops, waiting, the way back (reverse order)</td></tr>
<tr><td>Grades 3–4</td><td>Maizuru 1–7</td><td>3–4</td><td>Order, loops, functions, conditions, variables</td></tr>
<tr><td>Grades 4–6</td><td>Miyazu 1–7</td><td>3–4</td><td>Time and waiting, loops, functions, repeat until, reverse order</td></tr>
<tr><td>Grades 5–6</td><td>Takahama 1–7</td><td>4</td><td>if … else, functions with a parameter, repeat until with if</td></tr>
<tr><td>Grades 5–6</td><td>Tokachi 1–7</td><td>4</td><td>nested loops, else if, comparing a variable, and, counting down</td></tr>
<tr><td>Grades 5–6</td><td>Kushiro 1–7</td><td>4</td><td>sensing, counting with a variable, or, the maximum, combining functions</td></tr>
<tr><td>Grades 5–6</td><td>Reinan 1–7</td><td>4</td><td>lists, leaving a loop, loops that change with i, sorting, lists with if</td></tr>
<tr><td>Grade 6 – junior high</td><td>Python 1–7 (all six areas)</td><td>2–3 each</td><td>def (parameters), if / elif / else, and / or, while, not, commands that give back a value, for … in a list, break, ==</td></tr></table>
<h3>Common difficulties and support</h3>
<ul><li><b>Land and sea:</b> the boat cannot go onto land (green) and the walker cannot go into the sea. Have students trace the passable squares before building.</li>
<li><b>Maizuru stage 5 (functions):</b> circle the repeated group from stage 4 and name it “check a row”. “Make my block” is placed on its own, not connected.</li>
<li><b>Maizuru stage 6 (conditions):</b> first try “repeat (move, pick up)”; stopping on an empty square shows why “if” is needed.</li>
<li><b>Maizuru stage 7 (variables):</b> the bag holds only 5. Record “picked” after each square on Worksheet 10.</li>
<li><b>Miyazu stages 2 and 6 (time):</b> each block moves time forward by 1. In stage 6 the closing time changes every run and is tested 8 ways; “wait 3 times” passes only some, which motivates “repeat until”.</li>
<li><b>Miyazu stage 7 (reverse):</b> write out the stage 4 route, reverse the order and swap left and right. Use part 2 of Worksheet 11.</li>
<li><b>Python:</b> write def above where it is called; <code>count += 1</code> inside the if is indented 8 spaces; read <code>while not bridge_closed():</code> as “while it is not closed”.</li></ul>
<h3>Linking with local studies</h3>
<ul><li>Read the facts together after each clear and have students note what they want to know more about.</li>
<li>Connect with social studies and integrated studies research, and have students make and present a “hometown card”.</li>
<li>Maizuru stages 6–7 (sea trash) can start a discussion about protecting the sea and what students can do.</li>
<li>The Repatriation Museum fact relates to wartime history; handle it with care for the students’ age.</li></ul>
<h3>Takahama: common difficulties and support</h3>
<ul><li><b>Stage 4 (if … else):</b> first try “if it is a herb: pick it” alone; the weeds that remain show why “else” is needed. Use part 1 of Worksheet 12 to record each square.</li>
<li><b>Stages 5–6 (parameters):</b> on the side view, climb up = up-right, climb down = down-right, forward = right (flat only). Inside “climb (steps)” is “repeat ‘steps’ times”. Help students see the value of changing the number.</li>
<li><b>Stage 7:</b> the mountain and its summit change every run, so “repeat 7 times” overshoots; this motivates “repeat until the summit”.</li>
<li>Mention that some plants on Mt. Aoba, such as Ōkinreika, must not be picked.</li></ul>
<h3>Tokachi: common difficulties and support</h3>
<ul><li><b>Stage 3 (nested loops):</b> first build one row, then wrap it in “repeat 3 times”. The U-turn goes after the inner loop (inside the outer one). Use part 2 of Worksheet 13 to check 6 × 3.</li>
<li><b>Stage 4 (else if):</b> try “always plant sugar beet” first; stopping at a field that grew beet last year shows why cases are needed. Put the next “if” inside “else”; the last “else” is the potato case.</li>
<li><b>Stage 5 (comparing):</b> flat costs 1 power, a step costs 2. Never resting gets washed back; resting every time is too many rests. Have students explain why they rest only when power &lt; 2.</li>
<li><b>Stage 6 (and):</b> with only “if there is ice”, cloudy ice fails. Use the table in part 3 of Worksheet 13: only one of the four cases takes a photo.</li>
<li><b>Stage 7:</b> the weather changes every run, so don’t fix the day; use “repeat until launched”. Without the countdown, the rocket cannot launch.</li></ul>
<h3>Kushiro: common difficulties and support</h3>
<ul><li><b>Stage 3 (sensing):</b> the fog hides the path, so the moves can’t be fixed in advance. Discuss why you check ahead → right → left in that order. The boardwalk changes every run.</li>
<li><b>Stage 4 (counting):</b> compare the mistakes: no “set to 0”, no report, or “set to 0” inside the loop. Record how the count changes in part 1 of Worksheet 14.</li>
<li><b>Stage 5 (or):</b> with only “if marimo”, the boat runs onto a shallow. In part 3 of Worksheet 14, three of the four cases go around; compare with “and” (Tokachi 6).</li>
<li><b>Stage 6 (maximum):</b> replacing the value every time without comparing leaves the last value. Use part 2 of Worksheet 14 to see when the best changes.</li>
<li><b>Stage 7:</b> match the model from the first move and find the part that repeats (jump, flap, jump). Cranes and marimo are Special Natural Monuments: don’t approach or touch them.</li></ul>
<h3>Reinan: common difficulties and support</h3>
<ul><li><b>Stage 3 (lists):</b> fixing the places by looking at the board fails when the tests change the order of the list. Taking items one by one works whatever the order. Record the order and results in part 1 of Worksheet 15.</li>
<li><b>Stage 4 (leaving a loop):</b> without leaving, you count to 7. Swapping “add 1” and “check” gives one year too few.</li>
<li><b>Stage 5 (i):</b> “repeat 4 times” inside puts too many shells in row 1. Use part 3 of Worksheet 15 to tabulate i and the shells.</li>
<li><b>Stage 6 (sorting):</b> one pass sends the heaviest box to the right end. Use part 4 of Worksheet 15 to record each pass and think about why 4 passes are always enough.</li>
<li><b>Stage 7:</b> put a second “if” inside “else” (the same shape as Tokachi 4).</li>
<li>The Port of Humanity relates to people fleeing persecution. In the app you only read the signs; handle it calmly, for example through the museum’s exhibits. Mention that the lake water types are simplified.</li></ul>
<p>Lesson plans are in lesson-plans/lp-maizuru.pdf, lp-miyazu.pdf, lp-takahama.pdf, lp-tokachi.pdf, lp-kushiro.pdf and lp-reinan.pdf (Japanese; open them from each app in the guide).</p>'''),
    ASSESS,
    usage('（ふるさとのスライドは準備中です）', '(Hometown slides are in preparation)', '⑩まいづる（くり返し・もし・変数）、⑪みやづ（待つ・〜まで・逆順）、⑫たかはま（もし〜でなければ・ひきすう）、⑬とかち（入れ子・多分岐・かつ）、⑭くしろ（センサー・数える・または・最大値）、⑮れいなん（リスト・抜ける・i・並べかえ）、⑦Python', '10 Maizuru (loops, if, variables), 11 Miyazu (waiting, until, reverse), 12 Takahama (if … else, parameters), 13 Tokachi (nested loops, else if, and), 14 Kushiro (sensing, counting, or, maximum), 15 Reinan (lists, break, i, sorting), 7 Python'),
]
