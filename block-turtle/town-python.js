/* =====================================================================
   🐍 ふるさとの Python版（まいづる・みやづ・たかはま で きょうつう）
   python-core.js の まえに よみこむ：WORLD（めいれい・しらべる・パレット）と LEVELS（ステージ）を TOWN から つくる
   ちずと こたえは ふつう版（TOWN.levels.sr）と おなじ。こたえの Python は specToPy で つくる
   ===================================================================== */
STR.ja.pyTitle = TOWN.str.ja.pyTitle; STR.en.pyTitle = TOWN.str.en.pyTitle;
const IS_M = TOWN.id === 'maizuru', IS_T = TOWN.id === 'takahama';
window.PY_TOWN = true;   // Python の へんすう count は Python の なかで かぞえる（ばんめんの うえには ふくろの かずだけ だす）
const WORLD_BASE = {
  load(lv) { loadTown(lv); const fb = document.getElementById('factBox'); if (fb) fb.style.display = 'none'; },
  onGoal() {
    const fb = document.getElementById('factBox'), f = TOWN.facts[LEVELS[level].fact];
    if (!fb || !f) return;
    fb.innerHTML = '';
    const h = document.createElement('div'); h.className = 'factHead'; h.textContent = t('factHead') + '：' + L(f, 'title');
    const p = document.createElement('div'); p.textContent = L(f, 'text');
    fb.append(h, p); fb.style.display = 'block';
  },
  resetView() { resetTownView(); draw(); },
  apply(f, i, frames) { applyFrame(f, i > 1 ? frames[i - 2].dir : START.dir); }
};
let WORLD = IS_T || ['tokachi', 'kushiro', 'reinan'].includes(TOWN.id) ? null : {
  icons: ['🐍', IS_M ? '🚢' : '🌉'], theme: townTheme, renderer: 'zelos', gridLength: 2, gridColour: '#3d5266', loopColour: COL.loop,
  cmds: [
    { py: 'forward', js: 'forward()', label: t('bForward'), colour: COL.move },
    { py: 'turn_right', js: 'turnRight()', label: t('bRight'), colour: COL.move },
    { py: 'turn_left', js: 'turnLeft()', label: t('bLeft'), colour: COL.move },
    ...(IS_M ? [
      { py: 'stamp', js: 'stamp()', label: t('bStamp'), colour: COL.town },
      { py: 'check', js: 'check()', label: t('bCheck'), colour: COL.town },
      { py: 'pick_up', js: 'pickUp()', label: t('bPick'), colour: COL.town }
    ] : [
      { py: 'wait', js: 'wait()', label: t('bWait'), colour: COL.time },
      { py: 'read_sign', js: 'readSign()', label: t('bRead'), colour: COL.town }
    ])
  ],
  conds: IS_M ? [{ py: 'is_trash', js: () => 'isTrash()', label: t('bIfTrash'), colour: COL.iff }] : [],
  until: IS_M ? null : { py: 'bridge_closed', js: 'bridgeClosed()', label: t('bUntil') },
  funcs: true, defName: TOWN.pyDef, funcColour: COL.func,
  assign: IS_M, varName: 'count', varColour: COL.vari,
  palette: IS_M
    ? ['forward()', 'turn_right()', 'turn_left()', 'stamp()', 'check()', 'pick_up()', 'for i in range(3):', 'if is_trash():', 'def check_row():', 'check_row()', 'count = 0', 'count += 1', 'while count < 5:']
    : ['forward()', 'turn_right()', 'turn_left()', 'wait()', 'read_sign()', 'for i in range(3):', 'while not bridge_closed():', 'def step_up():', 'step_up()'],
  mapRows: [
    [COL.move, t('bForward'), 'forward()'], [COL.move, t('bRight'), 'turn_right()'], [COL.move, t('bLeft'), 'turn_left()'],
    ...(IS_M ? [
      [COL.town, t('bStamp'), 'stamp()'], [COL.town, t('bCheck'), 'check()'], [COL.town, t('bPick'), 'pick_up()'],
      [COL.loop, LANG === 'en' ? 'repeat 〇 times' : '〇かい くりかえす', 'for i in range(〇):'],
      [COL.iff, t('bIfTrash'), 'if is_trash():'],
      [COL.func, t('bDef').replace('%1', t('defName')), 'def check_row():'], [COL.func, t('bCall').replace('%1', t('defName')), 'check_row()'],
      [COL.vari, t('bSet').replace('%1', '0'), 'count = 0'], [COL.vari, t('bInc'), 'count += 1'], [COL.loop, t('bWhile').replace('%1', '5'), 'while count < 5:']
    ] : [
      [COL.time, t('bWait'), 'wait()'], [COL.town, t('bRead'), 'read_sign()'],
      [COL.loop, LANG === 'en' ? 'repeat 〇 times' : '〇かい くりかえす', 'for i in range(〇):'],
      [COL.loop, t('bUntil'), 'while not bridge_closed():'],
      [COL.func, t('bDef').replace('%1', t('defName')), 'def step_up():'], [COL.func, t('bCall').replace('%1', t('defName')), 'step_up()']
    ])
  ],
  load(lv) { loadTown(lv); const fb = document.getElementById('factBox'); if (fb) fb.style.display = 'none'; },
  // クリアしたら まめちしきを だす（level は python-core.js の いまの ステージ）
  onGoal() {
    const fb = document.getElementById('factBox'), f = TOWN.facts[LEVELS[level].fact];
    if (!fb || !f) return;
    fb.innerHTML = '';
    const h = document.createElement('div'); h.className = 'factHead'; h.textContent = t('factHead') + '：' + L(f, 'title');
    const p = document.createElement('div'); p.textContent = L(f, 'text');
    fb.append(h, p); fb.style.display = 'block';
  },
  resetView() { resetTownView(); draw(); },
  apply(f, i, frames) { applyFrame(f, i > 1 ? frames[i - 2].dir : START.dir); }
};
// たかはま：if・else、def climb(n):（ひきすう）、while not at_top():
if (IS_T) {
  const REP = LANG === 'en' ? 'repeat 〇 times' : '〇かい くりかえす';
  WORLD = {
    icons: ['🐍', '⛰️'], theme: townTheme, renderer: 'zelos', gridLength: 2, gridColour: '#3d5266', loopColour: COL.loop,
    cmds: [
      { py: 'forward', js: 'forward()', label: t('bForward'), colour: COL.move },
      { py: 'turn_right', js: 'turnRight()', label: t('bRight'), colour: COL.move },
      { py: 'turn_left', js: 'turnLeft()', label: t('bLeft'), colour: COL.move },
      { py: 'pray', js: 'pray()', label: t('bPray'), colour: COL.town },
      { py: 'pick_up', js: 'pickUp()', label: t('bPick'), colour: COL.town },
      { py: 'pick_herb', js: 'pickHerb()', label: t('bHerb'), colour: COL.town },
      { py: 'pull_weed', js: 'pullWeed()', label: t('bWeed'), colour: COL.town },
      { py: 'climb_up', js: 'climbUp()', label: t('bClimb'), colour: COL.move },
      { py: 'climb_down', js: 'climbDown()', label: t('bDescend'), colour: COL.move }
    ],
    conds: [
      { py: 'is_trash', js: () => 'isTrash()', label: t('bIfTrash'), colour: COL.iff },
      { py: 'is_herb', js: () => 'isHerb()', label: t('bIfHerb'), colour: COL.iff },
      { py: 'is_slope', js: () => 'isSlope()', label: t('bIfSlope'), colour: COL.iff }
    ],
    until: { py: 'at_top', js: 'atTop()', label: t('bTop') },
    funcs: true, funcArg: true, defName: TOWN.pyDef, argName: 'n', funcColour: COL.func,
    palette: ['forward()', 'turn_right()', 'turn_left()', 'pray()', 'pick_up()', 'pick_herb()', 'pull_weed()', 'climb_up()', 'climb_down()',
      'for i in range(3):', 'if is_trash():', 'if is_herb():', 'else:', 'def climb(n):', 'for i in range(n):', 'climb(2)', 'while not at_top():', 'if is_slope():'],
    mapRows: [
      [COL.move, t('bForward'), 'forward()'], [COL.move, t('bRight'), 'turn_right()'], [COL.move, t('bLeft'), 'turn_left()'],
      [COL.town, t('bPray'), 'pray()'], [COL.town, t('bPick'), 'pick_up()'], [COL.town, t('bHerb'), 'pick_herb()'], [COL.town, t('bWeed'), 'pull_weed()'],
      [COL.move, t('bClimb'), 'climb_up()'], [COL.move, t('bDescend'), 'climb_down()'],
      [COL.loop, REP, 'for i in range(〇):'],
      [COL.iff, t('bIfTrash'), 'if is_trash():'], [COL.iff, t('bIfHerb'), 'if is_herb():'], [COL.iff, t('bIfSlope'), 'if is_slope():'], [COL.iff, t('bElse'), 'else:'],
      [COL.func, t('bDefP').replace('%1', t('defName')), 'def climb(n):'], [COL.loop, t('bRepN'), 'for i in range(n):'],
      [COL.func, t('bCallP').replace('%1', t('defName')).replace('%2', '2'), 'climb(2)'],
      [COL.loop, t('bTop'), 'while not at_top():']
    ],
    load: WORLD_BASE.load, onGoal: WORLD_BASE.onGoal, resetView: WORLD_BASE.resetView, apply: WORLD_BASE.apply
  };
}
// とかち：for の なかに for、if・elif・else、power() < 2、and、count -= 1、while not launched():
if (TOWN.id === 'tokachi') {
  const REP = LANG === 'en' ? 'repeat 〇 times' : '〇かい くりかえす';
  const cropOpts = TOWN.crops.map((c, i) => [t('crops')[i], c, `'${c}'`]);
  WORLD = {
    icons: ['🐍', '🌾'], theme: townTheme, renderer: 'zelos', gridLength: 2, gridColour: '#3d5266', loopColour: COL.loop,
    cmds: [
      { py: 'forward', js: 'forward()', label: t('bForward'), colour: COL.move },
      { py: 'turn_right', js: 'turnRight()', label: t('bRight'), colour: COL.move },
      { py: 'turn_left', js: 'turnLeft()', label: t('bLeft'), colour: COL.move },
      { py: 'u_turn', js: 'uTurn()', label: t('bUturn'), colour: COL.move },
      { py: 'plant_tree', js: 'plantTree()', label: t('bTree'), colour: COL.town },
      { py: 'sow', js: 'sow()', label: t('bSow'), colour: COL.town },
      { py: 'plant', js: (a) => `plant(${a})`, label: t('bPlant'), colour: COL.town, opts: cropOpts },
      { py: 'swim', js: 'swim()', label: t('bSwim'), colour: COL.move },
      { py: 'rest', js: 'rest()', label: t('bRest'), colour: COL.town },
      { py: 'photo', js: 'photo()', label: t('bPhoto'), colour: COL.town },
      { py: 'next_day', js: 'nextDay()', label: t('bNext'), colour: COL.time },
      { py: 'launch', js: 'launch()', label: t('bLaunch'), colour: COL.town }
    ],
    conds: [
      { py: 'last_year', js: (a) => `lastYear('${a}')`, label: t('bIfCrop'), colour: COL.iff, opts: TOWN.crops.map((c, i) => [t('crops')[i], c]) },
      { py: 'power_low', text: 'power() < 2', js: () => '(power() < 2)', label: t('bIfTired'), colour: COL.iff },
      { py: 'is_ice', js: () => 'isIce()', label: t('bIfIce'), colour: COL.iff },
      { py: 'is_sunny', js: () => 'isSunny()', label: t('bIfSunny'), colour: COL.iff },
      { py: 'ice_sunny', text: 'is_ice() and is_sunny()', js: () => '(isIce() && isSunny())', label: t('bIfIceSun'), colour: COL.iff },
      { py: 'sunny_calm', text: 'is_sunny() and is_calm()', js: () => '(isSunny() && isCalm())', label: t('bIfGo'), colour: COL.iff }
    ],
    until: { py: 'launched', js: 'launched()', label: t('bUntilLaunch') },
    assign: true, varName: 'count', varColour: COL.vari,
    palette: ['forward()', 'turn_right()', 'turn_left()', 'u_turn()', 'plant_tree()', 'sow()', "plant('wheat')", 'swim()', 'rest()', 'photo()', 'next_day()', 'launch()',
      'for i in range(3):', "if last_year('wheat'):", "elif last_year('beet'):", 'else:', 'if power() < 2:', 'if is_ice() and is_sunny():',
      'while not launched():', 'if is_sunny() and is_calm():', 'count = 5', 'while count > 0:', 'count -= 1'],
    mapRows: [
      [COL.move, t('bForward'), 'forward()'], [COL.move, t('bRight'), 'turn_right()'], [COL.move, t('bLeft'), 'turn_left()'], [COL.move, t('bUturn'), 'u_turn()'],
      [COL.town, t('bTree'), 'plant_tree()'], [COL.town, t('bSow'), 'sow()'], [COL.town, t('bPlant').replace('%1', t('crops')[1]), "plant('beet')"],
      [COL.loop, REP, 'for i in range(〇):'],
      [COL.iff, t('bIfCrop').replace('%1', t('crops')[0]), "if last_year('wheat'):"], [COL.iff, t('bElse') + ' ' + t('bIfCrop').replace('%1', t('crops')[1]), "elif last_year('beet'):"], [COL.iff, t('bElse'), 'else:'],
      [COL.move, t('bSwim'), 'swim()'], [COL.town, t('bRest'), 'rest()'], [COL.iff, t('bIfTired'), 'if power() < 2:'],
      [COL.town, t('bPhoto'), 'photo()'], [COL.iff, t('bIfIceSun'), 'if is_ice() and is_sunny():'],
      [COL.loop, t('bUntilLaunch'), 'while not launched():'], [COL.iff, t('bIfGo'), 'if is_sunny() and is_calm():'],
      [COL.vari, t('bCset').replace('%1', '5'), 'count = 5'], [COL.loop, t('bUntilZero'), 'while count > 0:'], [COL.vari, t('bDec'), 'count -= 1'],
      [COL.time, t('bNext'), 'next_day()'], [COL.town, t('bLaunch'), 'launch()']
    ],
    load: WORLD_BASE.load, onGoal: WORLD_BASE.onGoal, resetView: WORLD_BASE.resetView, apply: WORLD_BASE.apply
  };
}
// くしろ：センサー（is_path_ahead）・count で かぞえる・or・d = measure() と さいだい・def step():
if (TOWN.id === 'kushiro') {
  const REP = LANG === 'en' ? 'repeat 〇 times' : '〇かい くりかえす';
  WORLD = {
    icons: ['🐍', '🌫️'], theme: townTheme, renderer: 'zelos', gridLength: 2, gridColour: '#3d5266', loopColour: COL.loop,
    cmds: [
      { py: 'forward', js: 'forward()', label: t('bForward'), colour: COL.move },
      { py: 'turn_right', js: 'turnRight()', label: t('bRight'), colour: COL.move },
      { py: 'turn_left', js: 'turnLeft()', label: t('bLeft'), colour: COL.move },
      { py: 'put', js: 'put()', label: t('bPut'), colour: COL.town },
      { py: 'go_around', js: 'goAround()', label: t('bAround'), colour: COL.move },
      { py: 'report', js: (a) => `report(${a})`, arg: 'var', label: t('bReportVar'), colour: COL.vari },
      { py: 'bow', js: 'bow()', label: t('bBow'), colour: COL.town },
      { py: 'jump', js: 'jump()', label: t('bJump'), colour: COL.town },
      { py: 'flap', js: 'flap()', label: t('bFlap'), colour: COL.town }
    ],
    conds: [
      { py: 'is_path_ahead', js: () => 'isPathAhead()', label: t('bIfAhead'), colour: COL.iff },
      { py: 'is_path_right', js: () => 'isPathRight()', label: t('bIfRight'), colour: COL.iff },
      { py: 'is_tancho', js: () => 'isTancho()', label: t('bIfTancho'), colour: COL.iff },
      { py: 'is_marimo', js: () => 'isMarimo()', label: t('bIfMarimo'), colour: COL.iff },
      { py: 'is_shallow', js: () => 'isShallow()', label: t('bIfShallow'), colour: COL.iff },
      { py: 'marimo_or_shallow', text: 'is_marimo() or is_shallow()', js: () => '(isMarimo() || isShallow())', label: t('bIfObst'), colour: COL.iff }
    ],
    vals: [{ py: 'measure', js: 'measure()' }],
    until: { py: 'at_goal', js: 'atGoal()', label: t('bUntilGoal') },
    funcs: true, defName: TOWN.pyDef, funcColour: COL.func,
    assign: true, varName: 'count', varColour: COL.vari,
    palette: ['forward()', 'turn_right()', 'turn_left()', 'put()', 'go_around()', 'bow()', 'jump()', 'flap()',
      'for i in range(3):', 'while not at_goal():', 'if is_path_ahead():', 'elif is_path_right():', 'else:',
      'count = 0', 'if is_tancho():', 'count += 1', 'report(count)', 'if is_marimo() or is_shallow():',
      'best = 0', 'd = measure()', 'if d > best:', 'best = d', 'report(best)', 'def step():', 'step()'],
    mapRows: [
      [COL.move, t('bForward'), 'forward()'], [COL.move, t('bRight'), 'turn_right()'], [COL.move, t('bLeft'), 'turn_left()'],
      [COL.town, t('bPut'), 'put()'], [COL.loop, REP, 'for i in range(〇):'],
      [COL.loop, t('bUntilGoal'), 'while not at_goal():'], [COL.iff, t('bIfAhead'), 'if is_path_ahead():'],
      [COL.iff, t('bElse') + ' ' + t('bIfRight'), 'elif is_path_right():'], [COL.iff, t('bElse'), 'else:'],
      [COL.vari, t('bCset').replace('%1', '0'), 'count = 0'], [COL.iff, t('bIfTancho'), 'if is_tancho():'], [COL.vari, t('bInc'), 'count += 1'], [COL.vari, t('bReport'), 'report(count)'],
      [COL.move, t('bAround'), 'go_around()'], [COL.iff, t('bIfObst'), 'if is_marimo() or is_shallow():'],
      [COL.vari, t('bBest0'), 'best = 0'], [COL.town, t('bMeasure'), 'd = measure()'], [COL.iff, t('bIfDeeper'), 'if d > best:'],
      [COL.vari, t('bSetBest'), 'best = d'], [COL.vari, t('bReportBest'), 'report(best)'],
      [COL.town, t('bBow'), 'bow()'], [COL.town, t('bJump'), 'jump()'], [COL.town, t('bFlap'), 'flap()'],
      [COL.func, t('bDef').replace('%1', t('defName')), 'def step():'], [COL.func, t('bCall').replace('%1', t('defName')), 'step()']
    ],
    load: WORLD_BASE.load, onGoal: WORLD_BASE.onGoal, resetView: WORLD_BASE.resetView, apply: WORLD_BASE.apply
  };
}
// れいなん：for lake in lakes:（リスト）・break・range(1, 5) と range(i)・ならべかえ・part == 'やま'
if (TOWN.id === 'reinan') {
  const REP = LANG === 'en' ? 'repeat 〇 times' : '〇かい くりかえす';
  const PN = t('partNames');
  WORLD = {
    icons: ['🐍', '⛩️'], theme: townTheme, renderer: 'zelos', gridLength: 2, gridColour: '#3d5266', loopColour: COL.loop,
    cmds: [
      { py: 'forward', js: 'forward()', label: t('bForward'), colour: COL.move },
      { py: 'turn_right', js: 'turnRight()', label: t('bRight'), colour: COL.move },
      { py: 'turn_left', js: 'turnLeft()', label: t('bLeft'), colour: COL.move },
      { py: 'read_sign', js: 'readSign()', label: t('bRead'), colour: COL.town },
      { py: 'go_to', js: (a) => `goTo(${a})`, arg: 'var', varDef: 'lake', label: t('bGotoVar'), colour: COL.move },
      { py: 'check_salt', js: 'checkSalt()', label: t('bSalt'), colour: COL.town },
      { py: 'report', js: (a) => `report(${a})`, arg: 'var', varDef: 'years', label: t('bReportVar'), colour: COL.vari },
      { py: 'put_shell', js: 'putShell()', label: t('bShell'), colour: COL.town },
      { py: 'next_row', js: 'nextRow()', label: t('bNextRow'), colour: COL.move },
      { py: 'go_home', js: 'goHome()', label: t('bHome'), colour: COL.move },
      { py: 'swap', js: 'swap()', label: t('bSwap'), colour: COL.town },
      { py: 'climb', js: 'climbPass()', label: t('bToge'), colour: COL.move },
      { py: 'cross', js: 'crossRiver()', label: t('bCross'), colour: COL.move }
    ],
    conds: [
      { py: 'is_ash', js: () => 'isAsh()', label: t('bIfAsh'), colour: COL.iff },
      { py: 'is_heavier', js: () => 'isHeavier()', label: t('bIfHeavier'), colour: COL.iff }
    ],
    lists: TOWN.lists, listColour: COL.list, strVals: [PN.y, PN.k, PN.m], eqVar: 'part',
    exprs: true, assign: true, varName: 'years', varColour: COL.vari, loopNames: ['i', 'j', 'k', 'm', 'p'],
    palette: ['forward()', 'turn_right()', 'turn_left()', 'read_sign()', 'for i in range(3):',
      'for lake in lakes:', 'go_to(lake)', 'check_salt()',
      'years = 0', 'years += 1', 'if is_ash():', 'break', 'report(years)',
      'for i in range(1, 5):', 'for j in range(i):', 'put_shell()', 'next_row()',
      'go_home()', 'if is_heavier():', 'swap()',
      'for part in route:', `if part == '${PN.y}':`, `elif part == '${PN.k}':`, 'else:', 'climb()', 'cross()'],
    mapRows: [
      [COL.move, t('bForward'), 'forward()'], [COL.move, t('bRight'), 'turn_right()'], [COL.move, t('bLeft'), 'turn_left()'],
      [COL.town, t('bRead'), 'read_sign()'], [COL.loop, REP, 'for i in range(〇):'],
      [COL.list, t('bEachLakes'), 'for lake in lakes:'], [COL.move, t('bGoto'), 'go_to(lake)'], [COL.town, t('bSalt'), 'check_salt()'],
      [COL.vari, t('bCset').replace('%1', '0'), 'years = 0'], [COL.vari, t('bInc'), 'years += 1'], [COL.iff, t('bIfAsh'), 'if is_ash():'],
      [COL.loop, t('bBreak'), 'break'], [COL.vari, t('bReport'), 'report(years)'],
      [COL.loop, t('bForI').replace('%1', '4'), 'for i in range(1, 5):'], [COL.loop, t('bRepI'), 'for j in range(i):'],
      [COL.town, t('bShell'), 'put_shell()'], [COL.move, t('bNextRow'), 'next_row()'],
      [COL.move, t('bHome'), 'go_home()'], [COL.iff, t('bIfHeavier'), 'if is_heavier():'], [COL.town, t('bSwap'), 'swap()'],
      [COL.list, t('bEachRoute'), 'for part in route:'], [COL.iff, t('bIfYama'), `if part == '${PN.y}':`],
      [COL.iff, t('bElse') + ' ' + t('bIfKawa'), `elif part == '${PN.k}':`], [COL.iff, t('bElse'), 'else:'],
      [COL.move, t('bToge'), 'climb()'], [COL.move, t('bCross'), 'cross()']
    ],
    load: WORLD_BASE.load, onGoal: WORLD_BASE.onGoal, resetView: WORLD_BASE.resetView, apply: WORLD_BASE.apply
  };
}
const LEVELS = TOWN.py.map((p, i) => {
  const sr = TOWN.levels.sr[i];
  return { ...sr, ...p, limit: undefined, answer: specToPy(sr.spec, sr.def) };
});
