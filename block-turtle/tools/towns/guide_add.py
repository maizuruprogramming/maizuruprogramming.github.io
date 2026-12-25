# かいせつしょ（guide-data.js）に ふるさと（まいづる・みやづ・たかはま・とかち・くしろ）の 15の アプリを たす（なんど うごかしても おなじ けっか）
# つかいかた：python3 tools/towns/guide_add.py
# ステージの もんだい・ヒントは maizuru.js・miyazu.js から よみ、ねらい・ポイント・よくある まちがい は この ファイルに かく
import json, os, subprocess
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
GD = os.path.join(ROOT, 'guide-data.js')

NODE = r"""
const fs=require('fs'), vm=require('vm'); const out={};
for (const town of ['maizuru','miyazu','takahama','tokachi','kushiro','reinan']) for (const g of ['sr','jr']) for (const lang of ['ja','en']) {
  const sb={GRADE:g, LANG:lang}; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(process.argv[1]+'/'+town+'.js','utf8')+';this.TOWN=TOWN;', sb);
  out[town+'-'+g+(lang==='en'?'-en':'')]=sb.TOWN;
}
process.stdout.write(JSON.stringify(out));
"""
T = json.loads(subprocess.run(['node', '-e', NODE, ROOT], capture_output=True, text=True, check=True).stdout)

PY_CMD = {'f': 'forward()', 'r': 'turn_right()', 'l': 'turn_left()', 'stamp': 'stamp()', 'check': 'check()', 'pick': 'pick_up()',
          'wait': 'wait()', 'read': 'read_sign()', 'set0': 'count = 0', 'inc': 'count += 1',
          'pray': 'pray()', 'herb': 'pick_herb()', 'weed': 'pull_weed()', 'cu': 'climb_up()', 'cd': 'climb_down()'}
PY_COND = {'trash': 'is_trash()', 'herb': 'is_herb()', 'slope': 'is_slope()'}
PY_CMD.update(T['tokachi-sr']['pyCmd']); PY_COND.update(T['tokachi-sr']['pyCond'])
PY_CMD.update(T['kushiro-sr']['pyCmd']); PY_COND.update(T['kushiro-sr']['pyCond'])
PY_CMD.update(T['reinan-sr']['pyCmd'])
def spec_to_py(spec, d, name, D=None, cond=None):
    out = []
    COND = {**PY_COND, **(cond or {})}
    nest = bool(D and D.get('nestNames'))
    def walk(lst, pad):
        for x in lst:
            if isinstance(x, str): out.append(pad + (name + '()' if x == 'call' else 'break' if x == 'brk' else PY_CMD[x])); continue
            k = x[0]
            if k == 'rep': out.append(f"{pad}for {'ijk'[min(2, len(pad) // 4)] if nest else 'i'} in range({x[1]}):"); walk(x[2], pad + '    ')
            if k == 'each': out.append(f"{pad}for {D['lists'][x[1]]} in {x[1]}:"); walk(x[2], pad + '    ')
            if k == 'fori': out.append(f'{pad}for i in range(1, {x[1] + 1}):'); walk(x[2], pad + '    ')
            if k == 'repi': out.append(f'{pad}for j in range(i):'); walk(x[1], pad + '    ')
            if k == 'if': out.append(f'{pad}if is_trash():'); walk(x[1], pad + '    ')
            if k == 'while': out.append(f'{pad}while count < {x[1]}:'); walk(x[2], pad + '    ')
            if k == 'until': out.append(f'{pad}while not bridge_closed():'); walk(x[1], pad + '    ')
            if k == 'ifelse': out.append(f'{pad}if {COND[x[1]]}:'); walk(x[2], pad + '    '); out.append(f'{pad}else:'); walk(x[3], pad + '    ')
            if k == 'top': out.append(f'{pad}while not at_top():'); walk(x[1], pad + '    ')
            if k == 'callp': out.append(f'{pad}{name}({x[1]})')
            if k == 'repn': out.append(f'{pad}for i in range(n):'); walk(x[1], pad + '    ')
            if k == 'ifc':
                cur, kw = x, 'if'
                while True:
                    out.append(f'{pad}{kw} {COND[cur[1]]}:'); walk(cur[2], pad + '    ')
                    el = cur[3]
                    if len(el) == 1 and isinstance(el[0], list) and el[0][0] == 'ifc': cur, kw = el[0], 'elif'; continue
                    out.append(f'{pad}else:'); walk(el, pad + '    '); break
            if k == 'ifn': out.append(f'{pad}if {COND[x[1]]}:'); walk(x[2], pad + '    ')
            if k == 'untilc': out.append(f'{pad}while not {COND[x[1]]}:'); walk(x[2], pad + '    ')
            if k == 'wgt0': out.append(f'{pad}while count > 0:'); walk(x[1], pad + '    ')
    if d: out.append(f"def {name}({'n' if any(isinstance(x, list) and x[0] == 'repn' for x in d) else ''}):"); walk(d, '    '); out.append('')
    walk(spec, '')
    return '\n'.join(out)

# ブロックの こたえを ことばで ならべる（たかはま：こたえの え の かわり）
def spec_to_text(spec, d, S, en, defp):
    out = []
    one = {'f': 'bForward', 'r': 'bRight', 'l': 'bLeft', 'U': 'bUp', 'D': 'bDown', 'LT': 'bGoLeft', 'RT': 'bGoRight',
           'pray': 'bPray', 'pick': 'bPick', 'herb': 'bHerb', 'weed': 'bWeed', 'cu': 'bClimb', 'cd': 'bDescend'}
    base = {'bForward': ('まえに すすむ', 'move forward'), 'bRight': ('みぎを むく ↻', 'turn right ↻'), 'bLeft': ('ひだりを むく ↺', 'turn left ↺'),
            'bUp': ('うえへ ⬆', 'up ⬆'), 'bDown': ('したへ ⬇', 'down ⬇'), 'bGoLeft': ('ひだりへ ⬅', 'left ⬅'), 'bGoRight': ('みぎへ ➡', 'right ➡')}
    lab = lambda k: base[k][en] if k in base else S[k]
    cond = {'trash': 'bIfTrash', 'herb': 'bIfHerb', 'slope': 'bIfSlope'}
    def walk(lst, pad):
        for x in lst:
            if isinstance(x, str): out.append(pad + lab(one[x])); continue
            k = x[0]
            if k == 'rep': out.append(pad + (f'repeat {x[1]} times' if en else f'{x[1]}かい くりかえす')); walk(x[2], pad + '    ')
            if k == 'if': out.append(pad + S[cond['trash']]); walk(x[1], pad + '    ')
            if k == 'ifelse': out.append(pad + S[cond[x[1]]]); walk(x[2], pad + '    '); out.append(pad + S['bElse']); walk(x[3], pad + '    ')
            if k == 'top': out.append(pad + S['bTop']); walk(x[1], pad + '    ')
            if k == 'callp': out.append(pad + S['bCallP'].replace('%1', S['defName']).replace('%2', str(x[1])))
            if k == 'repn': out.append(pad + S['bRepN']); walk(x[1], pad + '    ')
    if d:
        out.append(S['bDefP' if defp else 'bDef'].replace('%1', S['defName'])); walk(d, '    '); out.append('')
    out.append('▶ ' + ('when Run is pressed' if en else 'じっこう したら'))
    walk(spec, '    ')
    return '\n'.join(out)

# ねらい（goal）・ポイント（point）・よくある まちがい（mistake）：[ja, en]
NOTES = {
 'maizuru': [
  (['じゅんばんに ならべよう', 'Put blocks in order'], ['すすむ を 4つ ならべて、さいごに スタンプ。', 'Four “move forward” blocks, then stamp.'], ['とちゅうで スタンプを おすと「ここには スタンプが ないよ」。', 'Stamping too early gives “There is no stamp here”.']),
  (['むきを かえて めぐろう', 'Turn and visit in order'], ['さんばしの あとで みぎを むくと、フェリーのりばが まえに くる。', 'After the pier, turn right and the ferry terminal is ahead.'], ['まがらずに すすむと りくに ぶつかる。', 'Going straight on runs into land.']),
  (['くりかえしで まとめよう', 'Use a loop'], ['「すすむ → しらべる」が 6かい。くりかえしの なかに 2つ いれる。', '“Forward → check” 6 times: put both inside the loop.'], ['くりかえしの そとに「しらべる」を おくと、さいごの 1つだけ しらべる。', 'Putting “check” outside the loop checks only the last raft.']),
  (['くりかえしの パターン', 'Loop patterns'], ['1れつ → あしばで ぐるっと まわる → 1れつ。まわる ところは すすむ・みぎ・すすむ・みぎ。', 'A row, around the walkway, another row. Turning is forward, right, forward, right.'], ['みぎを 1かいしか むかないと、あしばから うみに おちる。', 'Turning right only once walks you off the walkway into the sea.']),
  (['じぶんの ブロックを つかおう', 'Use your own block'], ['おなじ「1れつ みまわる」を 3かい つかう。つくる ブロックは 1つで いい。', 'Use the same “check a row” 3 times. You only make it once.'], ['2れつめと 3れつめで まわる むきが ぎゃく（みぎ・ひだり）。', 'The turns after row 2 go the other way (left, not right).']),
  (['もし〜なら で えらぼう', 'Choose with “if”'], ['ゴミが ある ときだけ ひろう。ない マスでは なにも しない。', 'Pick up only when there is trash. Do nothing on empty squares.'], ['「もし」を つかわずに ひろうと、ゴミの ない マスで しっぱい。', 'Picking up without “if” fails on an empty square.']),
  (['へんすうで かぞえて とめよう', 'Count with a variable and stop'], ['ひろう たびに「ひろった かず」を 1 ふやし、5 に なったら くりかえしが おわる。', 'Add 1 each time you pick up; the loop ends at 5.'], ['「くりかえす 7かい」だと ゴミが 6こ ある うみで ふくろが あふれる。', '“Repeat 7” overflows the bag when there are 6 pieces of trash.'])],
 'maizurujr': [
  (['やじるしを ならべよう', 'Line up arrows'], ['みぎへ ➡ を 3つ、そして スタンプ。', 'Three “right ➡”, then stamp.'], ['みぎへ が 2つだと、スタンプが ない ところで おして しまう。', 'With only two arrows you stamp in the wrong place.']),
  (['みぎ と した', 'Right and down'], ['赤れんがで スタンプ → したへ 2つ → さんばしで スタンプ。', 'Stamp at the bricks → down twice → stamp at the pier.'], ['スタンプを 1つ わすれると、まだ まわって いない ところが のこる。', 'Forgetting one stamp leaves a place unvisited.']),
  (['スタンプを 3つ', 'Three stamps'], ['すすむ ばしょと スタンプを こうごに。', 'Alternate moving and stamping.'], ['フェリーのりばは みぎの したの はし。', 'The ferry terminal is at the bottom right.']),
  (['くりかえしを つかおう', 'Use a loop'], ['「みぎへ → しらべる」を 4かい くりかえす。', 'Repeat “right → check” 4 times.'], ['くりかえす かずが 3 だと、さいごの いかだが のこる。いかだの ない ところへ すすむと うみに おちる。', 'Repeating 3 times leaves the last raft.']),
  (['くりかえしで ひろおう', 'Pick up with a loop'], ['「みぎへ → ひろう」を 4かい。', 'Repeat “right → pick up” 4 times.'], ['ひろう を わすれると、ゴミが のこる。', 'Forgetting “pick up” leaves the trash.'])],
 'miyazu': [
  (['じゅんばんに ならべよう', 'Put blocks in order'], ['うえに 2マス、みぎを むいて 3マス。', 'Two squares up, turn right, three squares.'], ['むきを かえないと うみに おちる。', 'Without turning you fall into the sea.']),
  (['「まつ」で じかんを すすめる', 'Use “wait” to pass time'], ['じかん 3 で はしが とじる。まつ を 3かい してから すすむ。', 'The bridge closes at time 3. Wait 3 times, then go.'], ['まつ が 2かい だと、はしが まだ まわっている。', 'With only 2 waits the bridge is still turned.']),
  (['おなじ うごきを みつけよう', 'Find what repeats'], ['「すすむ・すすむ・しらべる」が 3かい。さいごに すすむ で はたへ。', '“Forward, forward, read” 3 times, then forward to the flag.'], ['くりかえしの なかで しらべる ばしょが ずれると「ふだの ある まつが ないよ」。', 'If the read happens on the wrong square: “no named pine here”.']),
  (['パターンを みつけよう', 'Find the pattern'], ['すすむ・ひだり・すすむ・みぎ で 1だん。それが 4だん。', 'Forward, left, forward, right is one step. Four steps.'], ['さいごの「みぎを むく」を わすれても ゴールには つく。でも くりかえしでは ひつよう。', 'The last “turn right” matters inside the loop.']),
  (['じぶんの ブロックを つかおう', 'Use your own block'], ['ななめ 2だん → まっすぐ 2マス → ななめ 2だん。', 'Two diagonal steps → two straight → two diagonal.'], ['まっすぐの ところで「ななめに 1だん」を つかうと まつに ぶつかる。', 'Using “one step up” on the straight part hits a pine.']),
  (['〜まで くりかえす', 'Repeat until'], ['とじるまで「まつ」を くりかえすと、なんかい まてば いいか しらなくても わたれる。', 'Waiting until it closes works without knowing how long.'], ['「まつ」を かずで きめると、とじるのが おそい ときに しっぱい。', 'A fixed number of waits fails when the bridge closes late.']),
  (['ぎゃくに たどろう', 'Trace it backwards'], ['いきの プログラムを ぎゃくの じゅんばんに して、みぎ と ひだり を いれかえる。', 'Reverse the order and swap left and right.'], ['ステージ4 の こたえを そのまま つかうと うみに おちる。', 'Using the Stage 4 answer as it is falls into the sea.'])],
 'miyazujr': [
  (['やじるしを ならべよう', 'Line up arrows'], ['うえへ 2つ → みぎへ 3つ。', 'Up twice → right three times.'], ['うえへ が 1つだと、みぎへ すすむ ときに うみに おちる。', 'With only one “up” you fall into the sea going right.']),
  (['まって から すすもう', 'Wait, then go'], ['まつ ⏱ を 2つ。はしが とじてから みぎへ。', 'Wait ⏱ twice. Go right after the bridge closes.'], ['まつ を わすれると「はしが まわっていて わたれないよ」。', 'Forgetting to wait: “The bridge is turned”.']),
  (['くりかえしを つかおう', 'Use a loop'], ['「みぎへ・みぎへ・しらべる」が 2かい。', '“Right, right, read” twice.'], ['しらべる の ばしょが 1マス ずれると しっぱい。', 'Reading one square off fails.']),
  (['かいだんの くりかえし', 'Stairs with a loop'], ['「みぎへ → うえへ」を 4かい。', 'Repeat “right → up” 4 times.'], ['うえへ から はじめると うみに おちる。', 'Starting with “up” falls into the sea.']),
  (['ぎゃくに もどろう', 'Go back the other way'], ['のぼりが「みぎ → うえ」なら、くだりは「した → ひだり」。', 'If going up was “right → up”, coming down is “down → left”.'], ['「ひだり → した」の じゅんだと うみに おちる。', '“Left → down” in that order falls into the sea.'])],
 'pymaizuru': [
  (['stamp() を つかおう', 'Use stamp()'], ['forward() を 4ぎょう、さいごに stamp()。', 'Four forward() lines, then stamp().'], ['() を わすれると エラー。', 'Forgetting () gives an error.']),
  (['turn_right() で まがる', 'Turn with turn_right()'], ['さんばしの あとで turn_right()。', 'turn_right() after the pier.'], ['turn_left() だと りくに ぶつかる。', 'turn_left() runs into land.']),
  (['for で くりかえす', 'Repeat with for'], ['for の なかの 2ぎょうを スペース 4つで じさげ。', 'Indent both lines inside for by 4 spaces.'], ['check() を じさげ しないと 1かいしか しらべない。', 'Without indenting, check() runs only once.']),
  (['for を 2つ', 'Two for loops'], ['for → まわる 4ぎょう → for。', 'for → four turning lines → for.'], ['まわる ぎょうまで じさげ すると、まいかい まわって しまう。', 'Indenting the turning lines makes it turn every time.']),
  (['def で めいれいを つくろう', 'Make a command with def'], ['def check_row(): の なかに for を かく。つかう ときは check_row()。', 'Put the for loop inside def check_row(): and call check_row().'], ['def を つかう ところより したに かくと NameError。', 'Writing def below where you use it gives NameError.']),
  (['if で えらぼう', 'Choose with if'], ['if is_trash(): の なかに pick_up()。', 'pick_up() inside if is_trash():.'], ['if の さいごの : を わすれると SyntaxError。', 'Forgetting the colon gives SyntaxError.']),
  (['while と へんすう', 'while and a variable'], ['count = 0 → while count < 5: → ひろったら count += 1。', 'count = 0 → while count < 5: → count += 1 after picking.'], ['count += 1 を if の そとに かくと、ゴミが なくても ふえる。', 'Putting count += 1 outside if counts empty squares too.'])],
 'pymiyazu': [
  (['forward() と turn_right()', 'forward() and turn_right()'], ['forward() 2ぎょう → turn_right() → forward() 3ぎょう。', 'Two forward(), turn_right(), three forward().'], ['turn_right() の () を わすれると エラー。', 'Forgetting () gives an error.']),
  (['wait() で まつ', 'Wait with wait()'], ['wait() を 3ぎょう かいてから forward()。', 'Write wait() three times, then forward().'], ['wait() が 2ぎょうだと はしが まわっている。', 'With two wait() lines the bridge is still turned.']),
  (['for と read_sign()', 'for and read_sign()'], ['for の なかに forward() 2ぎょうと read_sign()。', 'Two forward() and read_sign() inside for.'], ['さいごの forward() を for の なかに いれると うみに おちる。', 'Putting the last forward() inside for walks into the sea.']),
  (['for で かいだん', 'Stairs with for'], ['for の なかに 4ぎょう：forward・turn_left・forward・turn_right。', 'Four lines inside for: forward, turn_left, forward, turn_right.'], ['turn_left と turn_right が ぎゃくだと うみに おちる。', 'Swapping turn_left and turn_right falls into the sea.']),
  (['def step_up():', 'def step_up():'], ['step_up() を 2かい → forward() 2かい → step_up() を 2かい。', 'step_up() twice → forward() twice → step_up() twice.'], ['def の なかを じさげ しないと SyntaxError。', 'Not indenting inside def gives SyntaxError.']),
  (['while not 〜():', 'while not …():'], ['while not bridge_closed(): の なかに wait()。とじたら つぎの ぎょうへ。', 'wait() inside while not bridge_closed():. When it closes, the next line runs.'], ['not を わすれると、はしが とじている あいだ まつ ことに なる。', 'Forgetting not waits while the bridge is closed.']),
  (['ぎゃくに たどろう', 'Trace it backwards'], ['いきの 4ぎょうを したから よんで、left と right を いれかえる。', 'Read the 4 lines bottom-up and swap left and right.'], ['いきと おなじ コードだと うみに おちる。', 'The same code as the way there falls into the sea.'])],
 'takahama': [
  (['じゅんばんに あるこう', 'Walk in order'], ['すすむ 3かい → ひだりを むく → すすむ 2かい → おまいり。', 'Forward ×3 → turn left → forward ×2 → pray.'], ['みぎを むくと いえに ぶつかる。', 'Turning right walks into a house.']),
  (['くりかえしで まとめよう', 'Use a loop'], ['「すすむ・すすむ・おまいり」が 3かい。さいごに すすむ で はたへ。', '“Forward, forward, pray” 3 times, then one more forward to the flag.'], ['さいごの すすむ を くりかえしの なかに いれると、おまいり する ところが ずれる。', 'Putting the last forward inside the loop shifts the praying spots.']),
  (['ゴミが ある ときだけ ひろう', 'Pick up only when there is trash'], ['くりかえしの なかで「すすむ」の あとに「もし ゴミが あったら［ひろう］」。', 'Inside the loop: forward, then “if there is trash: pick up”.'], ['「もし」を つかわず ひろう と、ゴミの ない マスで とまる。ばしょを きめうち すると テストで しっぱい。', 'Picking without “if” stops on an empty square; fixing the places fails the tests.']),
  (['もし 〜なら／でなければ', 'If … else'], ['どの マスも ハーブ か ざっそう。「でなければ」で かならず どちらかを する。', 'Every square is a herb or a weed, so “else” always does one of the two.'], ['「もし」だけ だと ざっそうが のこる。ぎゃくに すると ハーブを ぬいて しまう。', 'With only “if”, the weeds stay; swapping them pulls out the herbs.']),
  (['かずを わたす じぶんの ブロック', 'A block that takes a number'], ['「のぼる（だん）」の なかは「だん」の かずだけ くりかえす（のぼる）。つかう ときに 2 を いれる。', 'Inside “climb (steps)”: repeat “steps” times (climb up). Put 2 in when you use it.'], ['のぼる 3だん だと、たいらな ところで「のぼる」に なって とまる。', 'Climbing 3 steps tries to climb on flat ground and stops.']),
  (['かずを かえて つかう', 'Use it with different numbers'], ['のぼる 4だん → くだる → のぼる 1だん。おなじ ブロックを ちがう かずで つかう。', 'Climb 4 → climb down → climb 1: the same block with different numbers.'], ['西峰の あとで「すすむ」に すると「くだりざかだよ」と とまる。', 'Using “forward” after the West Peak stops with “the path goes down”.']),
  (['どんな やまでも のぼれる', 'Climb any mountain'], ['さんちょうに つくまで くりかえす（もし のぼりざか なら のぼる、でなければ すすむ）。', 'Repeat until the summit (if the path goes up: climb up, else: forward).'], ['「7かい くりかえす」に すると、さんちょうが ちかい やまで いきすぎて しっぱい する。', '“Repeat 7 times” overshoots when the summit is closer.'])],
 'takahamajr': [
  (['やじるしを ならべよう', 'Line up arrows'], ['みぎへ 2つ → うえへ 2つ → おまいり。', 'Right ×2 → up ×2 → pray.'], ['うえへ を さきに すると いえに ぶつかる。', 'Going up first walks into a house.']),
  (['くりかえしを つかおう', 'Use a loop'], ['「みぎへ・おまいり・みぎへ」が 2かい。', '“Right, pray, right” twice.'], ['おまいり の ばしょが 1マス ずれると しっぱい。', 'Praying one square off fails.']),
  (['ゴミひろいの くりかえし', 'Clean-up loop'], ['「みぎへ・ひろう・みぎへ」が 2かい。', '“Right, pick up, right” twice.'], ['ゴミの ない マスで ひろうと とまる。', 'Picking up on an empty square stops.']),
  (['ハーブつみの くりかえし', 'Herb-picking loop'], ['「みぎへ → つむ」を 4かい。', 'Repeat “right → pick” 4 times.'], ['つむ が くりかえしの そとだと 1つしか つめない。', 'With “pick” outside the loop you pick only one.']),
  (['やまに のぼろう', 'Climb the mountain'], ['のぼる を 3かい くりかえして、みぎへ。', 'Repeat “climb up” 3 times, then right.'], ['のぼる が 4かい だと、たいらな ところで とまる。', 'Climbing 4 times stops on flat ground.'])],
 'pytakahama': [
  (['pray() を つかおう', 'Use pray()'], ['forward() 3ぎょう → turn_left() → forward() 2ぎょう → pray()。', 'Three forward(), turn_left(), two forward(), pray().'], ['turn_right() だと いえに ぶつかる。', 'turn_right() walks into a house.']),
  (['for で くりかえす', 'Repeat with for'], ['for の なかに forward() 2ぎょうと pray()。さいごの forward() は じさげ しない。', 'Two forward() and pray() inside for; the last forward() is not indented.'], ['さいごの forward() を じさげ すると 3かい すすんで しまう。', 'Indenting the last forward() runs it 3 times.']),
  (['if is_trash():', 'if is_trash():'], ['for の なかで forward() の あとに if is_trash(): pick_up()。', 'Inside for: forward(), then if is_trash(): pick_up().'], ['pick_up() を if の なかに じさげ しないと、ゴミが ない マスで とまる。', 'If pick_up() is not indented inside if, it stops on an empty square.']),
  (['if と else', 'if and else'], ['if is_herb(): pick_herb() と else: pull_weed()。else は if と おなじ じさげ。', 'if is_herb(): pick_herb() and else: pull_weed(). else has the same indent as if.'], ['else の あとの : を わすれると SyntaxError。', 'Forgetting the colon after else gives SyntaxError.']),
  (['def climb(n):', 'def climb(n):'], ['def climb(n): の なかで for i in range(n): climb_up()。つかう ときは climb(2)。', 'Inside def climb(n): for i in range(n): climb_up(). Call it as climb(2).'], ['climb() の () に かずを わすれると TypeError。', 'Forgetting the number in climb() gives TypeError.']),
  (['ひきすうを かえて つかう', 'Change the argument'], ['climb(4) → climb_down() → climb(1)。', 'climb(4) → climb_down() → climb(1).'], ['climb(5) に すると がけで とまる。', 'climb(5) stops at a cliff.']),
  (['while not at_top():', 'while not at_top():'], ['while not at_top(): の なかで if is_slope(): climb_up() else: forward()。', 'Inside while not at_top(): if is_slope(): climb_up() else: forward().'], ['for i in range(7): だと、さんちょうが ちかい やまで いきすぎる。', 'for i in range(7): overshoots when the summit is closer.'])],
 'tokachi': [
  (['じゅんばんに すすもう', 'Move in order'], ['すすむ 3かい → ひだり → すすむ 2かい → みぎ → すすむ 2かい。', 'Forward ×3 → left → forward ×2 → right → forward ×2.'], ['みぎ と ひだりを まちがえると むぎばたけに はいって とまる。', 'Mixing up left and right drives into the wheat and stops.']),
  (['くりかえしで まとめよう', 'Use a loop'], ['「すすむ・うえる・すすむ」が 3かい。さいごに すすむ で はたへ。', '“Forward, plant, forward” 3 times, then forward to the flag.'], ['うえる を くりかえしの そとに おくと 1ぽんしか うえられない。', 'With “plant” outside the loop you plant only one.']),
  (['くりかえしの なかの くりかえし', 'A loop inside a loop'], ['なかの くりかえし（6かい：すすむ・まく）で 1れつ。そとの くりかえし（3かい）で 3れつ。Uターン は なかの くりかえしの あと。', 'The inner loop (6: forward, sow) does one row; the outer loop (3) does three rows. The U-turn comes after the inner loop.'], ['Uターン を なかの くりかえしに いれると、1マス ごとに まがって ぼうふうりんに ぶつかる。', 'Putting the U-turn inside the inner loop turns every square and hits the windbreak.']),
  (['いくつかに わかれる もし', 'Many branches'], ['きょねんが こむぎ・てんさい・まめ なら その つぎ、どれでも なければ（じゃがいも）こむぎ。「でなければ」の なかに また「もし」。', 'If last year was wheat, beet or beans, plant the next; otherwise (potatoes) plant wheat. Put another “if” inside “else”.'], ['いつも おなじ さくもつを うえると、きょねんと おなじ はたけで とまる。テストで ばしょが かわる。', 'Always planting the same crop stops at a field that grew it last year; the tests change the fields.']),
  (['へんすうを くらべよう', 'Compare a variable'], ['ちからが 2より すくない ときだけ やすむ。たいら 1、だん 2 つかう。', 'Rest only when power is less than 2. Flat uses 1, a step uses 2.'], ['やすまないと とちゅうで ながされる。まいかい やすむと「やすみ すぎ」。', 'Never resting gets washed back; resting every time is too many rests.']),
  (['かつ（2つの じょうけん）', 'And (two conditions)'], ['こおりが ある「かつ」はれ の ときだけ とる。どちらか 1つ では たりない。', 'Take a photo only when there is ice AND it is sunny. One of them is not enough.'], ['「もし こおりが ある なら」だけ だと、くもりの こおりで しっぱい。', 'With only “if there is ice”, a cloudy piece of ice fails.']),
  (['〜まで くりかえす と カウントダウン', 'Repeat until, and count down'], ['うちあげ するまで くりかえす。はれ かつ かぜ よわい 日に カウントを 5 に して、0 に なるまで 1 へらしてから うちあげ。でなければ つぎの 日へ。', 'Repeat until launched. On a sunny and calm day, set the count to 5, count down to 0, then launch; otherwise go to the next day.'], ['日にちを きめうち すると、てんきが かわる テストで しっぱい。カウントダウンを わすれると うちあげ できない。', 'Fixing the day fails when the weather changes. Forgetting the countdown means no launch.'])],
 'tokachijr': [
  (['やじるしを ならべよう', 'Line up arrows'], ['みぎへ 2つ → うえへ 2つ。', 'Right ×2 → up ×2.'], ['うえへ を さきに すると いえに ぶつかる。', 'Going up first hits a house.']),
  (['くりかえしで うえよう', 'Plant with a loop'], ['「みぎへ → うえる」を 3かい、さいごに みぎへ。', 'Repeat “right → plant” 3 times, then right.'], ['くりかえす かずが 2 だと、くいが 1つ のこる。', 'Repeating twice leaves one stake.']),
  (['おなじ うごきを みつけよう', 'Find what repeats'], ['「みぎへ・よぶ・みぎへ」が 2かい。', '“Right, call, right” twice.'], ['うしの いない マスで よぶと とまる。', 'Calling on a square with no cow stops.']),
  (['だんを のぼろう', 'Climb the steps'], ['「のぼる → みぎへ」を 2かい。', 'Repeat “climb → right” twice.'], ['みぎへ から はじめると だんに ぶつかる。', 'Starting with “right” bumps into the step.']),
  (['くりかえしで とろう', 'Photos with a loop'], ['「みぎへ → とる」を 4かい。', 'Repeat “right → photo” 4 times.'], ['とる が くりかえしの そとだと 1まいしか とれない。', 'With “photo” outside the loop you take only one.'])],
 'pytokachi': [
  (['forward() で すすむ', 'Move with forward()'], ['forward() 3ぎょう → turn_left() → forward() 2ぎょう → turn_right() → forward() 2ぎょう。', 'Three forward(), turn_left(), two forward(), turn_right(), two forward().'], ['() を わすれると エラー。', 'Forgetting () gives an error.']),
  (['for で くりかえす', 'Repeat with for'], ['for の なかに forward()・plant_tree()・forward()。さいごの forward() は じさげ しない。', 'forward(), plant_tree(), forward() inside for; the last forward() is not indented.'], ['plant_tree() を じさげ しないと 1かいしか うえない。', 'Without indenting, plant_tree() runs once.']),
  (['for の なかに for', 'for inside for'], ['なかの for は スペース 8つ、u_turn() は スペース 4つ。', 'The inner for body has 8 spaces; u_turn() has 4.'], ['u_turn() を 8つ じさげ すると まいかい Uターン する。', 'Indenting u_turn() by 8 makes it U-turn every square.']),
  (['if ・ elif ・ else', 'if / elif / else'], ["if last_year('wheat'): → elif … → else: plant('wheat')。elif は いくつでも つづけられる。", "if last_year('wheat'): → elif … → else: plant('wheat'). You can chain as many elif as you need."], ["plant('wheat') だけ だと、きょねん こむぎ の はたけで とまる。", "Only plant('wheat') stops at a field that grew wheat last year."]),
  (['くらべる（<）', 'Compare (<)'], ['if power() < 2: rest() の あとに swim()。swim() は if の そと。', 'if power() < 2: rest(), then swim() outside the if.'], ['swim() を if の なかに いれると、ちからが ある ときに すすまない。', 'Putting swim() inside the if means it doesn’t swim when it has power.']),
  (['and', 'and'], ['if is_ice() and is_sunny(): photo()。and は「どちらも ほんとう」。', 'if is_ice() and is_sunny(): photo(). and means both are true.'], ['or に すると、くもりの こおりでも とって しまう。', 'Using or takes a photo of cloudy ice too.']),
  (['while と へんすうを へらす', 'while and counting down'], ['count = 5 → while count > 0: count -= 1 → launch()。そとがわは while not launched():。', 'count = 5 → while count > 0: count -= 1 → launch(), inside while not launched():.'], ['count -= 1 を わすれると くりかえしが おわらない。', 'Forgetting count -= 1 makes the loop never end.'])],
 'kushiro': [
  (['じゅんばんに すすもう', 'Move in order'], ['すすむ 4かい → ひだりを むく → すすむ 3かい。', 'Forward ×4 → turn left → forward ×3.'], ['ひだり と みぎを まちがえると たてものに ぶつかる。', 'Mixing up left and right bumps into a building.']),
  (['くりかえしで まとめよう', 'Use a loop'], ['「すすむ・すすむ・のせる」が 3かい。さいごに すすむ で はたへ。', '“Forward, forward, add a topping” 3 times, then forward to the flag.'], ['すすむ が 1かい だと、おみせの ない マスで のせようと して とまる。', 'With only one forward you try to add a topping where there is no shop.']),
  (['まわりを しらべて すすむ', 'Move by sensing'], ['「もし まえが 木道 なら すすむ、でなければ もし みぎが 木道 なら みぎ、でなければ ひだり」を ゴールまで くりかえす。みちの かたちを しらなくても すすめる。', 'Repeat “if the boardwalk goes ahead, move; else if it goes right, turn right; else turn left” until the goal. You can move without knowing the shape of the path.'], ['ばんめんを みて すすむ かずを きめうち すると、木道が かわる テストで しつげんに はいる。', 'Fixing the moves by looking at the board walks into the marsh when the tests change the boardwalk.']),
  (['へんすうで かぞえる', 'Count with a variable'], ['さいしょに カウントを 0 に して、タンチョウが いた ときだけ 1 ふやす。さいごに ほうこく。', 'Set the count to 0 first, add 1 only when there is a crane, then report it at the end.'], ['0 に する を くりかえしの なかに いれると、まいかい 0 に もどって しまう。ほうこく を わすれると クリアに ならない。', 'Putting “set to 0” inside the loop resets it every time. Forgetting to report means no clear.']),
  (['または（どちらか 1つ）', 'Or (either one)'], ['まえが マリモ「または」あさせ なら よける。どちらか 1つ でも ほんとう なら よける。', 'Go around when there is marimo OR a shallow ahead. If either one is true, go around.'], ['「もし まえが マリモ なら」だけ だと、あさせに のりあげる。', 'With only “if there is marimo ahead”, the boat runs onto a shallow.']),
  (['いちばん おおきい あたいを さがす', 'Find the biggest value'], ['さいこうを 0 に して、はかった あたいが さいこうより おおきい ときだけ いれかえる。さいごに さいこうを ほうこく。', 'Set best to 0, and replace it only when the measured value is bigger. Report the best at the end.'], ['くらべずに いつも いれかえると、さいごに はかった あたいに なって しまう。', 'Replacing it every time without comparing leaves you with the last value measured.']),
  (['じぶんの ブロックを くみあわせる', 'Combine your own block'], ['「ジャンプ・はばたく・ジャンプ」を「ステップ」に まとめ、「おじぎ → ステップ」を 2かい くりかえす。', 'Put “jump, flap, jump” into “step”, then repeat “bow → step” twice.'], ['おじぎ と ステップの じゅんばんを ぎゃくに すると、1ばんめから おてほんと ちがう。', 'Swapping bow and step is different from the model from the very first move.'])],
 'kushirojr': [
  (['やじるしを ならべよう', 'Line up arrows'], ['みぎへ 2つ → うえへ 2つ。', 'Right ×2 → up ×2.'], ['うえへ を さきに すると たてものに ぶつかる。', 'Going up first hits a building.']),
  (['くりかえしで のせよう', 'Toppings with a loop'], ['「みぎへ → のせる」を 3かい、さいごに みぎへ。', 'Repeat “right → add a topping” 3 times, then right.'], ['くりかえす かずが 2 だと、おみせが 1つ のこる。', 'Repeating twice leaves one shop.']),
  (['木道を たどろう', 'Follow the boardwalk'], ['みぎへ → うえへ 2つ → みぎへ 2つ。', 'Right → up ×2 → right ×2.'], ['みぎへ を 2かい さきに すると しつげんに はいる。', 'Going right twice first steps into the marsh.']),
  (['くりかえしで みよう', 'Watch with a loop'], ['「みぎへ → みる」を 3かい。', 'Repeat “right → look” 3 times.'], ['みる が くりかえしの そとだと 1わしか みられない。', 'With “look” outside the loop you see only one crane.']),
  (['まわりみちを しよう', 'Go around'], ['みぎへ → うえへ → みぎへ 2つ → したへ → みぎへ。', 'Right → up → right ×2 → down → right.'], ['まっすぐ すすむと マリモに ぶつかる。', 'Going straight hits the marimo.'])],
 'reinan': [
  (['じゅんばんに すすもう', 'Move in order'], ['すすむ 5かい → ひだりを むく → すすむ 4かい。', 'Forward ×5 → turn left → forward ×4.'], ['すすむ が 4かい だと、まがった さきが たてもの。', 'With only 4 forwards, the turn faces a building.']),
  (['くりかえしで まとめよう', 'Use a loop'], ['「すすむ・すすむ・よむ」が 3かい。さいごに すすむ で ムゼウムへ。', '“Forward, forward, read” 3 times, then forward to the museum.'], ['すすむ が 1かい だと、あんないばんの ない ところで よもうと して とまる。', 'With only one forward you try to read where there is no sign.']),
  (['いちらんを じゅんばんに つかう', 'Use a list in order'], ['いちらんから 1つずつ とりだして「その みずうみへ いく → しらべる」。いちらんの じゅんばんが かわっても おなじ プログラムで できる。', 'Take the lakes out of the list one by one: go to that lake, then check. The same program works whatever the order of the list.'], ['ばんめんを みて いく ばしょを きめうち すると、いちらんの じゅんばんが かわる テストで しっぱい。', 'Fixing the places by looking at the board fails when the tests change the order of the list.']),
  (['みつけたら ぬける', 'Leave when you find it'], ['すすむ たびに ねんすうを 1 ふやし、火山灰の しま なら「くりかえしを ぬける」。ぬけたら ほうこく。', 'Add 1 to the years at each step, and leave the loop at the ash layer. Then report.'], ['ぬけないと 7ねん まで かぞえて しまう。ねんすうを ふやす まえに しらべると 1 たりない。', 'Without leaving, you count to 7. Checking before adding 1 gives one year too few.']),
  (['i で くりかえしの かいすうを かえる', 'Change the number of repeats with i'], ['そとの くりかえしで i が 1・2・3・4 に なり、なかの「i かい くりかえす」で 1こ・2こ・3こ・4こ おく。', 'The outer loop makes i = 1, 2, 3, 4, and the inner “repeat i times” puts 1, 2, 3, 4 shells.'], ['なかを「4かい くりかえす」に すると、1だんめから おきすぎる。「つぎの だんへ」を なかに いれると 1こずつで だんが かわる。', 'Using “repeat 4 times” inside puts too many shells in row 1. Putting “next row” inside the inner loop changes rows after every shell.']),
  (['となりと くらべて ならべかえる', 'Sort by comparing neighbours'], ['「みぎより おもければ いれかえる」を ならびに そって 4かい。それを はじめから 4かい くりかえすと かならず ならぶ（バブルソート）。', 'Do “swap if heavier than the right” 4 times along the row; doing the whole row 4 times always sorts it (bubble sort).'], ['1かい とおる だけ だと、かるい はこが まえまで こない ことが ある。はじめの はこへ もどるのを わすれると ちずの そとへ でる。', 'One pass may leave a light box near the end. Forgetting to go back to the first box walks off the map.']),
  (['いちらん ＋ もし', 'Lists with “if”'], ['とりだした ものが やま なら とうげを こえる、でなければ かわ なら わたる、でなければ すすむ。', 'If the item is a mountain, climb over the pass; else if it is a river, cross it; else move forward.'], ['「でなければ」の なかに 2つめの「もし」を いれないと、かわで すすもうと して とまる。', 'Without a second “if” inside “else”, you try to walk into the river.'])],
 'reinanjr': [
  (['やじるしを ならべよう', 'Line up arrows'], ['みぎへ 3つ → うえへ 2つ。', 'Right ×3 → up ×2.'], ['うえへ を さきに すると たてものに ぶつかる。', 'Going up first hits a building.']),
  (['くりかえしで よもう', 'Read with a loop'], ['「みぎへ → よむ」を 3かい、さいごに みぎへ。', 'Repeat “right → read” 3 times, then right.'], ['くりかえす かずが 2 だと、あんないばんが 1つ のこる。', 'Repeating twice leaves one sign.']),
  (['水路を たどろう', 'Follow the waterway'], ['みぎへ 2つ → うえへ 2つ → みぎへ 2つ。', 'Right ×2 → up ×2 → right ×2.'], ['みぎへ を 3かい つづけると りくに ぶつかる。', 'Going right three times hits the land.']),
  (['くりかえしで ほろう', 'Dig with a loop'], ['「したへ」を 4かい くりかえす。', 'Repeat “down” 4 times.'], ['3かい だと 火山灰の しまに とどかない。', 'Three times doesn’t reach the ash layer.']),
  (['もようの くりかえし', 'A repeating pattern'], ['「みぎへ → うえへ → おく」を 4かい。', 'Repeat “right → up → put a shell” 4 times.'], ['おく を さきに すると、もようで ない ところに おいて しまう。', 'Putting the shell first puts it where the pattern isn’t.'])],
 'pyreinan': [
  (['forward() で すすむ', 'Move with forward()'], ['forward() 5ぎょう → turn_left() → forward() 4ぎょう。', 'Five forward(), turn_left(), four forward().'], ['() を わすれると エラー。', 'Forgetting () gives an error.']),
  (['for で くりかえす', 'Repeat with for'], ['for の なかに forward()・forward()・read_sign()。さいごの forward() は じさげ しない。', 'forward(), forward(), read_sign() inside for; the last forward() is not indented.'], ['read_sign() を じさげ しないと 1かいしか よまない。', 'Without indenting, read_sign() runs once.']),
  (['for 〜 in リスト:', 'for … in a list:'], ['for lake in lakes: で lake に みずうみの なまえが 1つずつ はいる。go_to(lake) → check_salt()。', 'for lake in lakes: puts each lake name into lake. go_to(lake) → check_salt().'], ['go_to(lake) を for の そとに かくと NameError（lake が まだ ない）。', 'Writing go_to(lake) outside the for gives a NameError (lake doesn’t exist yet).']),
  (['break で ぬける', 'Leave with break'], ['if is_ash(): の なかに break。break は いちばん ちかい for を ぬける。さいごに report(years)。', 'Put break inside if is_ash():. break leaves the nearest for loop. Then report(years).'], ['report(years) を for の なかに じさげ すると、まいかい ほうこく して しまう。', 'Indenting report(years) inside for reports every time.']),
  (['range(1, 5) と range(i)', 'range(1, 5) and range(i)'], ['range(1, 5) は 1・2・3・4（5 は はいらない）。なかの for j in range(i): は i かい。next_row() は なかの for の そと。', 'range(1, 5) is 1, 2, 3, 4 (not 5). The inner for j in range(i): runs i times. next_row() is outside the inner for.'], ['range(1, 4) に すると 3だんめで おわる。range(5) だと i が 0 から はじまる。', 'range(1, 4) stops at row 3. range(5) starts i at 0.']),
  (['ならべかえ（バブルソート）', 'Sorting (bubble sort)'], ['for i in range(4): の なかで go_home() と、for j in range(4): の なかの if is_heavier(): swap() → forward()。', 'Inside for i in range(4): go_home(), then for j in range(4): if is_heavier(): swap() → forward().'], ['forward() を if の なかに じさげ すると、おもく ない ときに すすまない。', 'Indenting forward() inside the if means it doesn’t move when the box isn’t heavier.']),
  (['== で もじを くらべる', 'Compare words with =='], ["if part == 'やま': → elif part == 'かわ': → else:。= は いれる、== は くらべる。", "if part == 'mountain': → elif part == 'river': → else:. = puts a value in, == compares."], ["= を 1つに すると SyntaxError。'やま' の ' を わすれると NameError。", "A single = gives a SyntaxError. Forgetting the quotes around 'mountain' gives a NameError."])],
 'pykushiro': [
  (['forward() で すすむ', 'Move with forward()'], ['forward() 4ぎょう → turn_left() → forward() 3ぎょう。', 'Four forward(), turn_left(), three forward().'], ['() を わすれると エラー。', 'Forgetting () gives an error.']),
  (['for で くりかえす', 'Repeat with for'], ['for の なかに forward()・forward()・put()。さいごの forward() は じさげ しない。', 'forward(), forward(), put() inside for; the last forward() is not indented.'], ['put() を じさげ しないと 1かいしか のせない。', 'Without indenting, put() runs once.']),
  (['しらべる めいれい（センサー）', 'Sensor commands'], ['while not at_goal(): の なかで if is_path_ahead(): forward() → elif is_path_right(): turn_right() → else: turn_left()。', 'Inside while not at_goal(): if is_path_ahead(): forward() → elif is_path_right(): turn_right() → else: turn_left().'], ['elif を わすれて else: turn_left() だけ だと、みぎに まがる ところで ぐるぐる まわる。', 'Without the elif, only turning left spins around where the path turns right.']),
  (['count で かぞえる', 'Counting with count'], ['count = 0 → for の なかで if is_tancho(): count += 1 → さいごに report(count)。', 'count = 0 → inside for: if is_tancho(): count += 1 → report(count) at the end.'], ['report(count) を for の なかに じさげ すると、とちゅうの かずを ほうこく して しまう。', 'Indenting report(count) inside for reports the count before you finish.']),
  (['or（または）', 'or'], ['if is_marimo() or is_shallow(): go_around()  else: forward()。or は「どちらか 1つ でも ほんとう」。', 'if is_marimo() or is_shallow(): go_around()  else: forward(). or means at least one is true.'], ['and に すると、マリモと あさせが どうじに ない かぎり よけない。', 'With and, it never goes around unless both are there at once.']),
  (['あたいを かえす めいれい と さいだい', 'Commands that give back a value, and the maximum'], ['d = measure() で あたいを へんすうに いれ、if d > best: best = d。さいごに report(best)。', 'd = measure() puts the value in a variable; if d > best: best = d. Then report(best).'], ['best = 0 を for の なかに いれると、まいかい 0 に もどる。', 'Putting best = 0 inside for resets it every time.']),
  (['def で めいれいを つくる', 'Make a command with def'], ['def step(): の なかに jump()・flap()・jump()。for i in range(2): の なかで bow() → step()。', 'Inside def step(): jump(), flap(), jump(). Inside for i in range(2): bow() → step().'], ['def の なかみを じさげ しないと SyntaxError（IndentationError）。', 'Not indenting the body of def gives an IndentationError.'])]
}
TAGS = {
 'maizuru': [['seq'], ['seq', 'dir'], ['loop'], ['loop', 'pattern'], ['func', 'decomp'], ['if', 'loop'], ['var', 'until', 'if']],
 'maizurujr': [['seq'], ['seq', 'dir'], ['seq'], ['loop'], ['loop']],
 'miyazu': [['seq', 'dir'], ['seq', 'timing'], ['loop', 'pattern'], ['loop', 'pattern'], ['func', 'decomp'], ['until', 'timing'], ['rev', 'loop']],
 'miyazujr': [['seq'], ['seq', 'timing'], ['loop'], ['loop', 'pattern'], ['rev', 'loop']],
}
TAGS['takahama'] = [['seq', 'dir'], ['loop'], ['if', 'loop', 'algo'], ['if', 'loop', 'algo'], ['func', 'param', 'loop'], ['func', 'param'], ['until', 'if', 'algo']]
TAGS['takahamajr'] = [['seq'], ['loop'], ['loop'], ['loop'], ['loop']]
TAGS['pytakahama'] = [t + ['py'] for t in TAGS['takahama']]
TAGS['tokachi'] = [['seq', 'dir'], ['loop'], ['nest', 'loop'], ['elif', 'if', 'algo'], ['cmp', 'var', 'if'], ['and', 'if', 'algo'], ['until', 'var', 'count', 'algo']]
TAGS['tokachijr'] = [['seq'], ['loop'], ['loop', 'pattern'], ['loop'], ['loop']]
TAGS['pytokachi'] = [t + ['py'] for t in TAGS['tokachi']]
TAGS['kushiro'] = [['seq', 'dir'], ['loop'], ['sense', 'elif', 'until', 'algo'], ['var', 'count', 'if'], ['or', 'if', 'until'], ['max', 'var', 'cmp', 'algo'], ['func', 'decomp', 'pattern']]
TAGS['kushirojr'] = [['seq'], ['loop'], ['seq', 'dir'], ['loop'], ['seq', 'dir']]
TAGS['pykushiro'] = [t + ['py'] for t in TAGS['kushiro']]
TAGS['reinan'] = [['seq', 'dir'], ['loop', 'pattern'], ['list', 'loop'], ['brk', 'var', 'count', 'if'], ['nest', 'var', 'loop', 'pattern'], ['algo', 'cmp', 'if', 'nest'], ['list', 'elif', 'if', 'algo']]
TAGS['reinanjr'] = [['seq', 'dir'], ['loop'], ['seq', 'dir'], ['loop'], ['loop', 'pattern']]
TAGS['pyreinan'] = [t + ['py'] for t in TAGS['reinan']]
TAGS['pymaizuru'] = [t + ['py'] for t in TAGS['maizuru']]
TAGS['pymiyazu'] = [t + ['py'] for t in TAGS['miyazu']]

APPS = [
 ('maizuru', 'maizuru-sr', 'maizuru.html', '🚢', 'sr',
  ['ふねで 舞鶴湾を めぐり、めいしょで スタンプを おしたり、かきいかだに のぼって あるいて かきを しらべたり、うみの ゴミを ひろったり します。クリアすると 舞鶴の「まめちしき」が ひらきます。', 'Tour Maizuru Bay by boat: stamp at landmarks, climb onto the oyster rafts and walk them to check the oysters, and pick up trash. Each clear opens a fact about Maizuru.']),
 ('maizurujr', 'maizuru-jr', 'maizuru-junior.html', '🧭', 'jr',
  ['やじるし（うえ・した・ひだり・みぎ）だけで ふねを うごかす、ていがくねん むけの まいづる。じゅんばん と くりかえし を まなびます。', 'Maizuru for younger kids: move the boat with arrows only (up, down, left, right). Learn order and loops.']),
 ('miyazu', 'miyazu-sr', 'miyazu.html', '🌉', 'sr',
  ['あるいて 天橋立を わたります。廻旋橋が とじるまで「まつ」、ふだの ある 松を しらべる、股のぞき に ちなんで みちを ぎゃくに たどる、を まなびます。', 'Walk across Amanohashidate. Wait for the swing bridge, read named pines, and — like looking between your legs — trace a path backwards.']),
 ('miyazujr', 'miyazu-jr', 'miyazu-junior.html', '🧭', 'jr',
  ['やじるしだけで あるく、ていがくねん むけの みやづ。まつ・くりかえし・かえりみち を まなびます。', 'Miyazu for younger kids, with arrows only. Learn waiting, loops and the way back.']),
 ('pymaizuru', 'maizuru-sr', 'python-maizuru.html', '🐍', 'py',
  ['まいづるこうを Python で。stamp()・check()・pick_up()・is_trash() に くわえて、def と へんすう count を つかいます。', 'Maizuru Port in Python: stamp(), check(), pick_up() and is_trash(), plus def and the variable count.']),
 ('pymiyazu', 'miyazu-sr', 'python-miyazu.html', '🐍', 'py',
  ['天橋立を Python で。wait()・read_sign() と、while not bridge_closed(): で「とじるまで まつ」を かきます。', 'Amanohashidate in Python: wait(), read_sign() and “wait until it closes” with while not bridge_closed():.']),
 ('takahama', 'takahama-sr', 'takahama.html', '⛰️', 'sr',
  ['福井県高浜町を めぐります。佐伎治神社で おまいり、和田海岸で ゴミひろい、ハーバルビレッジで ハーブつみ、そして 青葉山へ。「もし〜なら／でなければ」「かずを わたす じぶんの ブロック」「〜まで くりかえす ＋ もし」を まなびます。ステージ5〜7 は やまを よこから みた ばんめんです。', 'Explore Takahama in Fukui: pray at Sakichi Shrine, clean up Wada Beach, pick herbs at the Herbal Village, then climb Mt. Aoba. Learn “if … else”, blocks that take a number, and “repeat until” with “if”. Stages 5–7 show the mountain from the side.']),
 ('takahamajr', 'takahama-jr', 'takahama-junior.html', '🧭', 'jr',
  ['やじるしで あるく、ていがくねん むけの たかはま。じゅんばん と くりかえし、さいごは やまのぼり。', 'Takahama for younger kids, with arrows: order and loops, ending with a mountain climb.']),
 ('pytakahama', 'takahama-sr', 'python-takahama.html', '🐍', 'py',
  ['たかはまを Python で。if・else、ひきすう つきの def climb(n):、while not at_top(): を かきます。', 'Takahama in Python: if / else, def climb(n): with a parameter, and while not at_top():.']),
 ('tokachi', 'tokachi-sr', 'tokachi.html', '🌾', 'sr',
  ['北海道 十勝地方を めぐります。帯広から トラクターで はたけへ、ぼうふうりんを うえ、パッチワークの はたけに たねまき、りんさく、十勝川の 魚道を のぼる サケ、ジュエリーアイス、そして 大樹町から ロケットの うちあげ。「くりかえしの なかの くりかえし」「もし … でなければ もし …」「へんすうを くらべる」「かつ」「カウントダウン」を まなびます。', 'Explore the Tokachi region of Hokkaido: drive a tractor from Obihiro to the farm, plant a windbreak, sow a patchwork field, rotate crops, help salmon up the Tokachi River fish ladder, photograph Jewelry Ice, and launch a rocket from Taiki. Learn loops inside loops, “else if”, comparing a variable, “and”, and counting down.']),
 ('tokachijr', 'tokachi-jr', 'tokachi-junior.html', '🧭', 'jr',
  ['やじるしで うごく、ていがくねん むけの とかち。はたけ・なえぎ・ぼくじょうの うし・サケの 魚道・ジュエリーアイス。', 'Tokachi for younger kids, with arrows: the farm, saplings, cows at the ranch, the salmon fish ladder and Jewelry Ice.']),
 ('pytokachi', 'tokachi-sr', 'python-tokachi.html', '🐍', 'py',
  ['とかちを Python で。for の なかの for、if・elif・else、power() < 2、and、count -= 1 と while not launched(): を かきます。', 'Tokachi in Python: for inside for, if / elif / else, power() < 2, and, count -= 1, and while not launched():.']),
 ('kushiro', 'kushiro-sr', 'kushiro.html', '🌫️', 'sr',
  ['北海道 釧路地方を めぐります。えきから 幣舞橋へ、和商市場で 勝手丼、きりの 釧路湿原を 木道で たんけん、鶴居村で タンチョウを かぞえ、阿寒湖では マリモを よけて、摩周湖で とうめいどを はかり、さいごは タンチョウの ダンス。「まわりを しらべて すすむ（センサー）」「へんすうで かぞえる」「または」「いちばん おおきい あたいを さがす」「じぶんの ブロックを くみあわせる」を まなびます。', 'Explore the Kushiro region of Hokkaido: walk to Nusamai Bridge, build a katte-don at Washō Market, cross the foggy Kushiro Marsh on the boardwalk, count red-crowned cranes in Tsurui, steer around the marimo of Lake Akan, measure the clearness of Lake Mashū, and dance like a crane. Learn moving by sensing, counting with a variable, “or”, finding the biggest value, and combining your own blocks.']),
 ('kushirojr', 'kushiro-jr', 'kushiro-junior.html', '🧭', 'jr',
  ['やじるしで うごく、ていがくねん むけの くしろ。幣舞橋・勝手丼・湿原の 木道・タンチョウ・阿寒湖の マリモ。', 'Kushiro for younger kids, with arrows: Nusamai Bridge, katte-don, the marsh boardwalk, red-crowned cranes and the marimo of Lake Akan.']),
 ('reinan', 'reinan-sr', 'reinan.html', '⛩️', 'sr',
  ['福井県 嶺南地方を めぐります。新幹線で 敦賀へ ついて 氣比神宮の 大鳥居、敦賀港の 人道の港で あんないばんを よみ、三方五湖の しおからさを しらべ、水月湖の 年縞を かぞえ、小浜で 若狭塗箸の もようを つくり、いちばで はこを ならべかえ、さいごは 鯖街道で 京都へ。「いちらん（リスト）を じゅんばんに つかう」「みつけたら くりかえしを ぬける」「くりかえしの かいすうを へんすう i で かえる」「となりと くらべて ならべかえる」「いちらん ＋ もし」を まなびます。', 'Explore the Reinan region of Fukui: arrive at Tsuruga by Shinkansen and walk to the great torii of Kehi Shrine, read the signs at the Port of Humanity, check the saltiness of the Five Lakes of Mikata, count the varves of Lake Suigetsu, make a Wakasa chopstick pattern in Obama, sort boxes at the market, and travel the Saba Kaidō to Kyoto. Learn using a list in order, leaving a loop when you find something, changing how many times a loop runs with i, sorting by comparing neighbours, and lists with “if”.']),
 ('reinanjr', 'reinan-jr', 'reinan-junior.html', '🧭', 'jr',
  ['やじるしで うごく、ていがくねん むけの れいなん。大鳥居・あんないばん・三方五湖の 水路・年縞・貝がらの もよう。', 'Reinan for younger kids, with arrows: the great torii, the signs, the waterway of the Five Lakes, the varves and a pattern of shells.']),
 ('pyreinan', 'reinan-sr', 'python-reinan.html', '🐍', 'py',
  ["れいなんを Python で。for lake in lakes:（リスト）、break、range(1, 5) と range(i)、is_heavier() と swap() の ならべかえ、part == 'やま' の もじの くらべ を かきます。", "Reinan in Python: for lake in lakes: (lists), break, range(1, 5) and range(i), sorting with is_heavier() and swap(), and comparing words with part == 'mountain'."]),
 ('pykushiro', 'kushiro-sr', 'python-kushiro.html', '🐍', 'py',
  ['くしろを Python で。is_path_ahead() などの しらべる めいれい、count += 1 と report(count)、or、d = measure() と さいだい、def step(): を かきます。', 'Kushiro in Python: sensor commands such as is_path_ahead(), count += 1 and report(count), or, d = measure() and the maximum, and def step():.']),
]

g = json.loads(open(GD, encoding='utf-8').read().split('window.GUIDE = ', 1)[1].strip().rstrip(';'))
g['concepts']['rev'] = {'ja': 'ぎゃくに たどる', 'en': 'Reversing'}
g['concepts']['param'] = {'ja': 'ひきすう（ブロックに かずを わたす）', 'en': 'Parameters'}
g['concepts']['elif'] = {'ja': 'いくつかに わかれる（もし … でなければ もし）', 'en': 'Many branches (else if)'}
g['concepts']['cmp'] = {'ja': 'くらべる（＜）', 'en': 'Comparing (<)'}
g['concepts']['sense'] = {'ja': 'まわりを しらべる（センサー）', 'en': 'Sensing'}
g['concepts']['or'] = {'ja': 'または', 'en': 'Or'}
g['concepts']['max'] = {'ja': 'いちばん おおきい ものを さがす', 'en': 'Finding the biggest'}
g['concepts']['and'] = {'ja': 'かつ（2つの じょうけん）', 'en': 'And (two conditions)'}
g['concepts']['list'] = {'ja': 'いちらん（リスト）', 'en': 'Lists'}
g['concepts']['brk'] = {'ja': 'くりかえしを ぬける（break）', 'en': 'Leaving a loop (break)'}
g['apps'] = [a for a in g['apps'] if a['key'] not in [x[0] for x in APPS]]
for key, src, file, icon, kind, intro in APPS:
    town = src.split('-')[0]
    D = T[src]
    if kind == 'py':
        name = D['str']['ja']['pyTitle'], D['str']['en']['pyTitle']
        lvls = [{**D['levels']['sr'][i], **p} for i, p in enumerate(D['py'])]
    else:
        name = D['str']['ja']['appTitle'], D['str']['en']['appTitle']
        lvls = D['levels'][kind]
    items = []
    for i, lv in enumerate(lvls):
        goal, point, mistake = NOTES[key][i]
        TK = False   # （たかはまも こたえの え と どうがが できた。spec_to_text は ことばで ならべたい ときよう）
        it = {'n': i + 1, 'tags': TAGS[key][i], 'limit': None if kind == 'py' else lv.get('limit'),
              'img': None if kind == 'py' or TK else {'ja': f'images/answers/{key}{i+1}.png', 'en': f'images/answers/en/{key}{i+1}.png'}}
        if kind == 'py':
            sr = D['levels']['sr'][i]
            if town == 'reinan':   # ステージ7は もじの くらべ（'やま' ／ 'mountain'）なので ことばごとに
                it['code'] = {'ja': spec_to_py(sr['spec'], sr.get('def'), D['pyDef'], D, D['pyCond']), 'en': spec_to_py(sr['spec'], sr.get('def'), D['pyDef'], D, T[src + '-en']['pyCond'])}
            else: it['code'] = spec_to_py(sr['spec'], sr.get('def'), D['pyDef'])
        elif TK:
            it['blocksText'] = {'ja': spec_to_text(lv['spec'], lv.get('def'), D['str']['ja'], 0, lv.get('defp')),
                                'en': spec_to_text(lv['spec'], lv.get('def'), D['str']['en'], 1, lv.get('defp'))}
        it.update({'title': {'ja': lv['title'], 'en': lv['en']['title']}, 'text': {'ja': lv['text'], 'en': lv['en']['text']},
                   'hint': {'ja': lv['hint'], 'en': lv['en']['hint']}, 'goal': {'ja': goal[0], 'en': goal[1]},
                   'point': {'ja': point[0], 'en': point[1]}, 'mistake': {'ja': mistake[0], 'en': mistake[1]},
                   'fact': {'ja': D['facts'][lv['fact']]['title'], 'en': D['facts'][lv['fact']]['en']['title']},
                   'video': None if TK else {'ja': f'videos/ja/{key}-{i+1:02d}.mp4', 'en': f'videos/en/{key}-{i+1:02d}.mp4'}})
        items.append(it)
    g['apps'].append({'key': key, 'file': file, 'icon': icon, 'name': {'ja': name[0], 'en': name[1]},
                      'intro': {'ja': intro[0], 'en': intro[1]}, 'items': items})
    print(key, len(items))
head = '/* かいせつしょ（guide.html）の データ：アプリの ステージ・おだいから じどうで つくった もの */\nwindow.GUIDE = '
open(GD, 'w', encoding='utf-8').write(head + json.dumps(g, ensure_ascii=False, indent=1) + ';\n')
