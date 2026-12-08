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
let WORLD = IS_T ? null : {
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
const LEVELS = TOWN.py.map((p, i) => {
  const sr = TOWN.levels.sr[i];
  return { ...sr, ...p, limit: undefined, answer: specToPy(sr.spec, sr.def) };
});
