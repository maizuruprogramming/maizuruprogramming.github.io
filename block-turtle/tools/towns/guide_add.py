# かいせつしょ（guide-data.js）に ふるさと（まいづる・みやづ・たかはま）の 9つの アプリを たす（なんど うごかしても おなじ けっか）
# つかいかた：python3 tools/towns/guide_add.py
# ステージの もんだい・ヒントは maizuru.js・miyazu.js から よみ、ねらい・ポイント・よくある まちがい は この ファイルに かく
import json, os, subprocess
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
GD = os.path.join(ROOT, 'guide-data.js')

NODE = r"""
const fs=require('fs'), vm=require('vm'); const out={};
for (const town of ['maizuru','miyazu','takahama']) for (const g of ['sr','jr']) {
  const sb={GRADE:g, LANG:'ja'}; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(process.argv[1]+'/'+town+'.js','utf8')+';this.TOWN=TOWN;', sb);
  out[town+'-'+g]=sb.TOWN;
}
process.stdout.write(JSON.stringify(out));
"""
T = json.loads(subprocess.run(['node', '-e', NODE, ROOT], capture_output=True, text=True, check=True).stdout)

PY_CMD = {'f': 'forward()', 'r': 'turn_right()', 'l': 'turn_left()', 'stamp': 'stamp()', 'check': 'check()', 'pick': 'pick_up()',
          'wait': 'wait()', 'read': 'read_sign()', 'set0': 'count = 0', 'inc': 'count += 1',
          'pray': 'pray()', 'herb': 'pick_herb()', 'weed': 'pull_weed()', 'cu': 'climb_up()', 'cd': 'climb_down()'}
PY_COND = {'trash': 'is_trash()', 'herb': 'is_herb()', 'slope': 'is_slope()'}
def spec_to_py(spec, d, name):
    out = []
    def walk(lst, pad):
        for x in lst:
            if isinstance(x, str): out.append(pad + (name + '()' if x == 'call' else PY_CMD[x])); continue
            k = x[0]
            if k == 'rep': out.append(f'{pad}for i in range({x[1]}):'); walk(x[2], pad + '    ')
            if k == 'if': out.append(f'{pad}if is_trash():'); walk(x[1], pad + '    ')
            if k == 'while': out.append(f'{pad}while count < {x[1]}:'); walk(x[2], pad + '    ')
            if k == 'until': out.append(f'{pad}while not bridge_closed():'); walk(x[1], pad + '    ')
            if k == 'ifelse': out.append(f'{pad}if {PY_COND[x[1]]}:'); walk(x[2], pad + '    '); out.append(f'{pad}else:'); walk(x[3], pad + '    ')
            if k == 'top': out.append(f'{pad}while not at_top():'); walk(x[1], pad + '    ')
            if k == 'callp': out.append(f'{pad}{name}({x[1]})')
            if k == 'repn': out.append(f'{pad}for i in range(n):'); walk(x[1], pad + '    ')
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
  (['ぎゃくに たどろう', 'Trace it backwards'], ['いきの 4ぎょうを したから よんで、left と right を いれかえる。', 'Read the 4 lines bottom-up and swap left and right.'], ['いきと おなじ コードだと うみに おちる。', 'The same code as the way there falls into the sea.'])]
,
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
]

g = json.loads(open(GD, encoding='utf-8').read().split('window.GUIDE = ', 1)[1].strip().rstrip(';'))
g['concepts']['rev'] = {'ja': 'ぎゃくに たどる', 'en': 'Reversing'}
g['concepts']['param'] = {'ja': 'ひきすう（ブロックに かずを わたす）', 'en': 'Parameters'}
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
            it['code'] = spec_to_py(sr['spec'], sr.get('def'), D['pyDef'])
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
