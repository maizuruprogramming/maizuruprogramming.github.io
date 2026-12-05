"""ふるさとの ほん（まいづる・みやづ）"""
import json
import subprocess
from pathlib import Path

from content_common import UI, AUTHOR, howto, ASSESS, usage  # noqa: F401

FILE = 'furusato-book'
TITLE = ('ふるさとで まなぶ プログラミング', 'Learn Programming in Our Hometowns')
SUBTITLE = ('まいづる・みやづ ― ブロックから Python まで 38ステージ', 'Maizuru & Miyazu — 38 stages from blocks to Python')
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
]

# まめちしき（アプリの データ maizuru.js / miyazu.js から よむ）
ROOT = Path(__file__).resolve().parents[2]
_JS = """global.LANG='ja'; global.GRADE='sr'; const fs=require('fs'); const out={};
for (const t of ['maizuru','miyazu']) { eval(fs.readFileSync(t+'.js','utf8').replace('const TOWN','global.TOWN')); out[t]=TOWN.facts; }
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
<p>京都府の 北に ある 舞鶴市と 宮津市を ぶたいに した アプリです。🚢 ふねで 舞鶴湾を めぐったり、🚶 あるいて 天橋立を わたったり します。ステージを クリアすると、その まちの「📖 まめちしき」が ひらきます。</p>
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
<tr><td>🔢 ひろった かず</td><td>ひろった かずを おぼえて おく「へんすう」（まいづる）</td></tr></table>
<h3>この ほんの だいじな かんがえかた</h3>
<p>まいづるでは「<b>じゅんばん → くりかえし → じぶんの ブロック → もし → へんすう</b>」。みやづでは「<b>じかん（まつ） → くりかえし → じぶんの ブロック → 〜まで くりかえす → ぎゃくに たどる</b>」を つかいます。ブロックを 1つ うごかすと じかんが 1 すすみます。</p>
<h3>うまく いかない ときは</h3>
<ul><li>ふねや ひとが どこで とまったか、どの マスが のこって いるかを みよう。🏞 りくや 🌊 うみには すすめないよ。</li>
<li>ワークシート⑩（まいづる）・⑪（みやづ）に、1つ うごく たびの ようすを かいて みよう。</li></ul>''',
    '''<h2>Programming around our hometowns</h2>
<p>These apps take place in Maizuru and Miyazu, two cities in northern Kyoto. 🚢 Tour Maizuru Bay by boat, and 🚶 walk across Amanohashidate. Each time you clear a stage, a “📖 fact” about the town opens.</p>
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
<tr><td>🔢 picked</td><td>A variable that remembers how many you picked up (Maizuru)</td></tr></table>
<h3>The big ideas in this book</h3>
<p>Maizuru: <b>order → loops → your own blocks → if → variables</b>. Miyazu: <b>time (wait) → loops → your own blocks → repeat until → retracing steps backwards</b>. Every block you run moves time forward by 1.</p>
<h3>When it doesn’t work</h3>
<ul><li>Look where the boat or walker stopped and which squares are left. You can’t go onto 🏞 land or into the 🌊 sea.</li>
<li>On Worksheet 10 (Maizuru) or 11 (Miyazu), write what happens after each move.</li></ul>''')

_MF = facts_html('maizuru')
_YF = facts_html('miyazu')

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
]
SAME_NOTE = ('ブロック版（ふつう）の ステージ{n}と おなじ もんだい', 'Same task as regular block stage {n}')

OUTRO = (
    '''<h2>おわりに</h2>
<p>さいごまで よく がんばりました！ この ほんで つかった かんがえかたを ふりかえって みよう。</p>
<table class="sum"><tr><th>かんがえかた</th><th>どこで でてきた？</th></tr>
<tr><td>じゅんばん</td><td>めいしょを じゅんに まわる（まいづる 1・2）、入口まで あるく（みやづ 1）</td></tr>
<tr><td>じかん（まつ）</td><td>廻旋橋が とじるまで まつ（みやづ 2）</td></tr>
<tr><td>くりかえし・パターン</td><td>かきいかだの みまわり（まいづる 3・4）、松の みち・かいだん（みやづ 3・4）</td></tr>
<tr><td>じぶんの ブロック（かんすう）</td><td>「1れつ みまわる」（まいづる 5）、「ななめに 1だん」（みやづ 5）</td></tr>
<tr><td>もし（じょうけん）</td><td>ゴミが あったら ひろう（まいづる 6）</td></tr>
<tr><td>〜まで くりかえす・へんすう</td><td>5こに なるまで ひろう（まいづる 7）、はしが とじるまで まつ（みやづ 6）</td></tr>
<tr><td>ぎゃくに たどる</td><td>股のぞきで かえりみち（みやづ 7）</td></tr>
<tr><td>Python</td><td>おなじ ことを ことば（コード）で かく。def・if・while</td></tr></table>
<p>まめちしきで きに なった ことを しらべて、「ふるさと しょうかい カード」に まとめて みよう。ぜんぶの ステージを クリアしたら、「⚙ きのう」→「📜 しゅうりょうしょう」で しゅうりょうしょうが もらえます。</p>''',
    '''<h2>Well done!</h2>
<p>You worked hard to the end! Let’s look back at the ideas you used.</p>
<table class="sum"><tr><th>Idea</th><th>Where did it appear?</th></tr>
<tr><td>Order</td><td>Visit landmarks in order (Maizuru 1–2), walk to the entrance (Miyazu 1)</td></tr>
<tr><td>Time (waiting)</td><td>Wait until the swing bridge closes (Miyazu 2)</td></tr>
<tr><td>Loops & patterns</td><td>Checking oyster rafts (Maizuru 3–4), the pine path and steps (Miyazu 3–4)</td></tr>
<tr><td>Your own blocks (functions)</td><td>“check a row” (Maizuru 5), “one step up” (Miyazu 5)</td></tr>
<tr><td>If (conditions)</td><td>Pick up trash if there is some (Maizuru 6)</td></tr>
<tr><td>Repeat until & variables</td><td>Pick up until you have 5 (Maizuru 7), wait until the bridge closes (Miyazu 6)</td></tr>
<tr><td>Retracing backwards</td><td>The way back, upside down (Miyazu 7)</td></tr>
<tr><td>Python</td><td>Write the same thing in words (code): def, if, while</td></tr></table>
<p>Find out more about a fact you liked and make a “hometown card”. When you clear every stage, get your certificate from “⚙ Settings” → “📜 Certificate”.</p>''')

TEACHER = [
    (('指導編について', 'About this guide'),
     '''<p>本書は、京都府舞鶴市・宮津市を題材にした6つのアプリ（やじるし版・ふつう版・Python版 × 2市、計38ステージ）をまとめたものです。第1部は児童・生徒が自分で読み進められるよう、ひらがな・わかち書きで書いています。</p>
<p>プログラミングの体験と地域の学習を結び付けることをねらい、ステージをクリアすると、その場所にちなんだ「まめちしき」が表示されます。まめちしきは、舞鶴市・宮津市・京都府、舞鶴引揚記念館、天橋立観光協会などが公開している資料をもとに、子ども向けにまとめたものです。授業で扱う前に、最新の資料で確認してください。</p>
<h3>本教材のねらい</h3>
<ul><li>順序・反復・条件分岐に加え、手順のまとまりに名前を付けて使う（関数）、数を覚えておく（変数）、条件が成り立つまで待つ、手順を逆にたどる、といった考え方を、地域の題材の中で体験する。</li>
<li>まめちしきをきっかけに、ふるさとの歴史・産業・自然・環境について問いをもち、調べて伝える探究的な学習につなげる。</li>
<li>Python版で、def・if・while（not）など、ブロックと同じ考え方を言葉で書く方法を知る。</li></ul>
<h3>やじるし版とふつう版</h3>
<p>やじるし版は「みぎへ・うえへ」のように画面上の方向で動くため、向きを考える必要がなく、低学年や導入に向いています。ふつう版は「まえに すすむ・みぎを むく」で、自分（ふね・ひと）から見た向きを考えます。Python版はふつう版と同じ問題です。</p>''',
     '''<p>This book covers six apps set in Maizuru and Miyazu, Kyoto (arrow, regular and Python versions for each city; 38 stages in all). Part 1 is written in simple language for students.</p>
<p>To link programming with learning about the local area, each cleared stage shows a short fact about the place. The facts are summaries for children based on materials published by Maizuru City, Miyazu City, Kyoto Prefecture, the Maizuru Repatriation Memorial Museum and the Amanohashidate tourist association. Please check them against current materials before class.</p>
<h3>Aims</h3>
<ul><li>Besides sequence, loops and conditions, experience naming groups of steps (functions), remembering a number (variables), waiting until a condition holds, and retracing steps backwards, all in a local setting.</li>
<li>Use the facts as a starting point for inquiry: ask questions about the town’s history, industry, nature and environment, then research and share.</li>
<li>In Python, write the same ideas in words with def, if and while (not).</li></ul>
<h3>Arrow and regular versions</h3>
<p>The arrow version moves in screen directions (“right”, “up”), so there is no need to think about facing. It suits younger children and introductions. The regular version uses “move forward / turn right”, seen from the boat or walker. The Python version has the same tasks as the regular version.</p>'''),
    (('学習の全体像', 'Overview of the stages'), '{MAP}', '{MAP}'),
    (('進め方と指導のポイント', 'Suggested order and teaching points'),
     '''<table class="t"><tr><th>対象</th><th>扱うアプリ・ステージ</th><th>時数の目安</th><th>中心となる考え方</th></tr>
<tr><td>小1〜2</td><td>やじるし版 1〜5（まいづる・みやづ）</td><td>各1〜2時間</td><td>順序、反復、待つ、帰り道（逆順）</td></tr>
<tr><td>小3〜4</td><td>まいづる 1〜7</td><td>3〜4時間</td><td>順序、反復、関数、条件分岐、変数</td></tr>
<tr><td>小4〜6</td><td>みやづ 1〜7</td><td>3〜4時間</td><td>時間と待つ、反復、関数、条件まで反復、逆順</td></tr>
<tr><td>小6〜中学</td><td>Python版 1〜7（2市）</td><td>各2〜3時間</td><td>def、if、while、not</td></tr></table>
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
<p>学習指導案は「lesson-plans/lp-maizuru.pdf」「lesson-plans/lp-miyazu.pdf」（かいせつしょの各アプリから開けます）にあります。</p>''',
     '''<table class="t"><tr><th>Students</th><th>Apps and stages</th><th>Lessons</th><th>Key ideas</th></tr>
<tr><td>Grades 1–2</td><td>Arrow versions 1–5 (both cities)</td><td>1–2 each</td><td>Order, loops, waiting, the way back (reverse order)</td></tr>
<tr><td>Grades 3–4</td><td>Maizuru 1–7</td><td>3–4</td><td>Order, loops, functions, conditions, variables</td></tr>
<tr><td>Grades 4–6</td><td>Miyazu 1–7</td><td>3–4</td><td>Time and waiting, loops, functions, repeat until, reverse order</td></tr>
<tr><td>Grade 6 – junior high</td><td>Python 1–7 (both cities)</td><td>2–3 each</td><td>def, if, while, not</td></tr></table>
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
<p>Lesson plans are in lesson-plans/lp-maizuru.pdf and lesson-plans/lp-miyazu.pdf (open them from each app in the guide).</p>'''),
    ASSESS,
    usage('（ふるさとのスライドは準備中です）', '(Hometown slides are in preparation)', '⑩まいづる（くり返し・もし・変数）、⑪みやづ（待つ・〜まで・逆順）、⑦Python', '10 Maizuru (loops, if, variables), 11 Miyazu (waiting, until, reverse), 7 Python'),
]
