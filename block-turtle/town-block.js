/* =====================================================================
   🧩 ふるさとの ブロック版（まいづる・みやづ・たかはま の ふつう版・やじるし版で きょうつう）
   さきに よみこむ もの：i18n.js / certificate.js / SAVE_KEY・store / GRADE / maizuru.js か miyazu.js / town-world.js
   ===================================================================== */
if (LANG === 'ja') Object.assign(Blockly.Msg, { CONTROLS_REPEAT_TITLE: '%1 かい くりかえす', CONTROLS_REPEAT_INPUT_DO: '' });
else Object.assign(Blockly.Msg, { CONTROLS_REPEAT_INPUT_DO: '' });

/* ========== 1. オリジナルの ブロック ========== */
const stmt = (type, text, colour, extra) => ({ type, message0: text, previousStatement: null, nextStatement: null, colour, ...(extra || {}) });
const bodyArg = { message1: '%1', args1: [{ type: 'input_statement', name: 'DO' }] };
const has = (k) => STR.ja[k] !== undefined;
Blockly.common.defineBlocksWithJsonArray([
  stmt('tw_forward', t('bForward'), COL.move), stmt('tw_right', t('bRight'), COL.move), stmt('tw_left', t('bLeft'), COL.move),
  stmt('tw_up', t('bUp'), '#3c5aa6'), stmt('tw_down', t('bDown'), '#2e7d32'), stmt('tw_goleft', t('bGoLeft'), '#8e44ad'), stmt('tw_goright', t('bGoRight'), '#c0631a'),
  ...(has('bStamp') ? [stmt('tw_stamp', t('bStamp'), COL.town), stmt('tw_check', t('bCheck'), COL.town), stmt('tw_pick', t('bPick'), COL.town),
    stmt('tw_if_trash', t('bIfTrash'), COL.iff, bodyArg),
    stmt('tw_set', t('bSet'), COL.vari, { args0: [{ type: 'field_number', name: 'N', value: 0, min: 0, max: 99, precision: 1 }] }),
    stmt('tw_inc', t('bInc'), COL.vari),
    stmt('tw_while_less', t('bWhile'), COL.loop, { args0: [{ type: 'field_number', name: 'N', value: 5, min: 1, max: 99, precision: 1 }], ...bodyArg })] : []),
  ...(has('bWait') ? [stmt('tw_wait', t('bWait'), COL.time), stmt('tw_read', t('bRead'), COL.town), stmt('tw_until_bridge', t('bUntil'), COL.loop, bodyArg)] : []),
  // たかはま：おまいり・ゴミ・ハーブ・やまみち・もし〜でなければ・ひきすう つきの じぶんの ブロック
  ...(has('bPray') ? [stmt('tw_pray', t('bPray'), COL.town), stmt('tw_pick', t('bPick'), COL.town), stmt('tw_herb', t('bHerb'), COL.town), stmt('tw_weed', t('bWeed'), COL.town),
    stmt('tw_climb', t('bClimb'), COL.move), stmt('tw_descend', t('bDescend'), COL.move),
    stmt('tw_if_trash', t('bIfTrash'), COL.iff, bodyArg), stmt('tw_if_herb', t('bIfHerb'), COL.iff, bodyArg), stmt('tw_if_slope', t('bIfSlope'), COL.iff, bodyArg),
    stmt('tw_ifelse_herb', t('bIfHerb'), COL.iff, { ...bodyArg, message2: t('bElse') + ' %1', args2: [{ type: 'input_statement', name: 'ELSE' }] }),
    stmt('tw_ifelse_slope', t('bIfSlope'), COL.iff, { ...bodyArg, message2: t('bElse') + ' %1', args2: [{ type: 'input_statement', name: 'ELSE' }] }),
    stmt('tw_until_top', t('bTop'), COL.loop, bodyArg),
    stmt('tw_repn', t('bRepN'), COL.loop, bodyArg),
    { type: 'tw_defp', message0: t('bDefP'), args0: [{ type: 'field_input', name: 'NAME', text: t('defName') }], ...bodyArg, colour: COL.func }] : []),
  { type: 'tw_def', message0: t('bDef'), args0: [{ type: 'field_input', name: 'NAME', text: t('defName') }], ...bodyArg, colour: COL.func }
]);
// とかち：Uターン・なえぎ・たねまき・りんさく・サケ・ジュエリーアイス・うちあげ
if (has('bSow')) {
  const cropField = { type: 'field_dropdown', name: 'CROP', options: () => TOWN.crops.map((c, i) => [t('crops')[i], c]) };
  const elseArg = { message2: t('bElse') + ' %1', args2: [{ type: 'input_statement', name: 'ELSE' }] };
  Blockly.common.defineBlocksWithJsonArray([
    stmt('tw_uturn', t('bUturn'), COL.move), stmt('tw_tree', t('bTree'), COL.town), stmt('tw_sow', t('bSow'), COL.town), stmt('tw_cow', t('bCow'), COL.town),
    stmt('tw_climb', t('bClimb'), COL.move),
    stmt('tw_plant', t('bPlant'), COL.town, { args0: [{ ...cropField, options: TOWN.crops.map((c, i) => [t('crops')[i], c]) }] }),
    stmt('tw_ifelse_crop', t('bIfCrop'), COL.iff, { args0: [{ ...cropField, options: TOWN.crops.map((c, i) => [t('crops')[i], c]) }], ...bodyArg, ...elseArg }),
    stmt('tw_swim', t('bSwim'), COL.move), stmt('tw_rest', t('bRest'), COL.town), stmt('tw_if_tired', t('bIfTired'), COL.iff, bodyArg),
    stmt('tw_photo', t('bPhoto'), COL.town), stmt('tw_if_ice', t('bIfIce'), COL.iff, bodyArg), stmt('tw_if_sunny', t('bIfSunny'), COL.iff, bodyArg),
    stmt('tw_if_icesun', t('bIfIceSun'), COL.iff, bodyArg),
    stmt('tw_ifelse_go', t('bIfGo'), COL.iff, { ...bodyArg, ...elseArg }),
    stmt('tw_until_launch', t('bUntilLaunch'), COL.loop, bodyArg),
    stmt('tw_cset', t('bCset'), COL.vari, { args0: [{ type: 'field_number', name: 'N', value: 5, min: 0, max: 20, precision: 1 }] }),
    stmt('tw_dec', t('bDec'), COL.vari), stmt('tw_until_zero', t('bUntilZero'), COL.loop, bodyArg),
    stmt('tw_launch', t('bLaunch'), COL.town), stmt('tw_next', t('bNext'), COL.time)
  ]);
}
// くしろ：ネタ・センサー・かぞえる・または・さいだい・ダンス
if (has('bPut')) {
  const elseArg = { message2: t('bElse') + ' %1', args2: [{ type: 'input_statement', name: 'ELSE' }] };
  Blockly.common.defineBlocksWithJsonArray([
    stmt('tw_put', t('bPut'), COL.town), stmt('tw_look', t('bLook'), COL.town), stmt('tw_around', t('bAround'), COL.move),
    stmt('tw_until_goal', t('bUntilGoal'), COL.loop, bodyArg),
    stmt('tw_ifelse_ahead', t('bIfAhead'), COL.iff, { ...bodyArg, ...elseArg }), stmt('tw_ifelse_right', t('bIfRight'), COL.iff, { ...bodyArg, ...elseArg }),
    stmt('tw_if_tancho', t('bIfTancho'), COL.iff, bodyArg),
    stmt('tw_cset', t('bCset'), COL.vari, { args0: [{ type: 'field_number', name: 'N', value: 0, min: 0, max: 20, precision: 1 }] }),
    stmt('tw_inc', t('bInc'), COL.vari), stmt('tw_report', t('bReport'), COL.vari),
    stmt('tw_ifelse_obst', t('bIfObst'), COL.iff, { ...bodyArg, ...elseArg }),
    stmt('tw_best0', t('bBest0'), COL.vari), stmt('tw_measure', t('bMeasure'), COL.town), stmt('tw_if_deeper', t('bIfDeeper'), COL.iff, bodyArg),
    stmt('tw_setbest', t('bSetBest'), COL.vari), stmt('tw_reportbest', t('bReportBest'), COL.vari),
    stmt('tw_bow', t('bBow'), COL.town), stmt('tw_jump', t('bJump'), COL.town), stmt('tw_flap', t('bFlap'), COL.town)
  ]);
}
// れいなん：あんないばん・いちらん・ぬける・i の くりかえし・塗箸・ならべかえ・鯖街道
if (has('bShell')) {
  const elseArg = { message2: t('bElse') + ' %1', args2: [{ type: 'input_statement', name: 'ELSE' }] };
  Blockly.common.defineBlocksWithJsonArray([
    stmt('tw_read', t('bRead'), COL.town),
    stmt('tw_each_lakes', t('bEachLakes'), COL.list, bodyArg), stmt('tw_each_route', t('bEachRoute'), COL.list, bodyArg),
    stmt('tw_goto', t('bGoto'), COL.move), stmt('tw_salt', t('bSalt'), COL.town),
    stmt('tw_cset', t('bCset'), COL.vari, { args0: [{ type: 'field_number', name: 'N', value: 0, min: 0, max: 20, precision: 1 }] }),
    stmt('tw_inc', t('bInc'), COL.vari), stmt('tw_report', t('bReport'), COL.vari),
    stmt('tw_if_ash', t('bIfAsh'), COL.iff, bodyArg), stmt('tw_break', t('bBreak'), COL.loop),
    stmt('tw_fori', t('bForI'), COL.loop, { args0: [{ type: 'field_number', name: 'N', value: 4, min: 1, max: 8, precision: 1 }], ...bodyArg }),
    stmt('tw_repi', t('bRepI'), COL.loop, bodyArg),
    stmt('tw_shell', t('bShell'), COL.town), stmt('tw_nl', t('bNextRow'), COL.move),
    stmt('tw_home', t('bHome'), COL.move), stmt('tw_swap', t('bSwap'), COL.town), stmt('tw_if_heavier', t('bIfHeavier'), COL.iff, bodyArg),
    stmt('tw_ifelse_yama', t('bIfYama'), COL.iff, { ...bodyArg, ...elseArg }), stmt('tw_ifelse_kawa', t('bIfKawa'), COL.iff, { ...bodyArg, ...elseArg }),
    stmt('tw_toge', t('bToge'), COL.move), stmt('tw_cross', t('bCross'), COL.move)
  ]);
}
// じぶんの ブロックを よぶ：なまえは「つくる」ブロックから えらぶ（ワークスペースが まだ ない ときは null）
let townWs = null;
const defNames = () => {
  const ws = townWs;
  const names = ws ? [...ws.getBlocksByType('tw_def', false), ...ws.getBlocksByType('tw_defp', false)].map((b) => b.getFieldValue('NAME')).filter((n) => n && n.trim()) : [];
  return [...new Set(names.length ? names : [t('defName')])].map((n) => [n, n]);
};
Blockly.Blocks['tw_call'] = {
  init() {
    const [pre, post] = t('bCall').split('%1');
    const dd = new Blockly.FieldDropdown(function () {
      const opts = defNames(), v = this.getValue && this.getValue();
      if (v && !opts.some((o) => o[1] === v)) opts.unshift([v, v]);
      return opts;
    });
    this.appendDummyInput().appendField(pre.trim()).appendField(dd, 'NAME').appendField(post.trim());
    this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(COL.func);
  }
};
// ひきすう つき：⭐「のぼる」○ だん
Blockly.Blocks['tw_callp'] = {
  init() {
    const [pre, mid, post] = t('bCallP').split(/%1|%2/);
    const dd = new Blockly.FieldDropdown(function () {
      const opts = defNames(), v = this.getValue && this.getValue();
      if (v && !opts.some((o) => o[1] === v)) opts.unshift([v, v]);
      return opts;
    });
    this.appendDummyInput().appendField(pre.trim()).appendField(dd, 'NAME').appendField(mid.trim())
      .appendField(new Blockly.FieldNumber(2, 1, 20, 1), 'N').appendField(post.trim());
    this.setPreviousStatement(true); this.setNextStatement(true); this.setColour(COL.func);
  }
};

/* ========== 2. ブロック → JavaScript ========== */
const gen = javascript.javascriptGenerator;
gen.STATEMENT_PREFIX = 'highlight(%1);\n';
gen.addReservedWords('highlight');
const q = (s) => JSON.stringify(String(s));
const SIMPLE = { tw_forward: 'forward()', tw_right: 'turnRight()', tw_left: 'turnLeft()', tw_up: 'go(0)', tw_goright: 'go(1)', tw_down: 'go(2)', tw_goleft: 'go(3)',
  tw_stamp: 'stamp()', tw_check: 'check()', tw_pick: 'pickUp()', tw_inc: 'incCount()', tw_wait: 'wait()', tw_read: 'readSign()',
  tw_pray: 'pray()', tw_herb: 'pickHerb()', tw_weed: 'pullWeed()', tw_climb: 'climbUp()', tw_descend: 'climbDown()',
  tw_uturn: 'uTurn()', tw_tree: 'plantTree()', tw_sow: 'sow()', tw_cow: 'callCow()', tw_swim: 'swim()', tw_rest: 'rest()', tw_photo: 'photo()',
  tw_dec: 'decCount()', tw_launch: 'launch()', tw_next: 'nextDay()',
  tw_put: 'put()', tw_look: 'look()', tw_around: 'goAround()', tw_report: 'reportCount()', tw_best0: 'bestZero()', tw_measure: 'measureIt()',
  tw_setbest: 'setBest()', tw_reportbest: 'reportBest()', tw_bow: 'bow()', tw_jump: 'jump()', tw_flap: 'flap()',
  tw_goto: 'goTo()', tw_salt: 'checkSalt()', tw_shell: 'putShell()', tw_nl: 'nextRow()', tw_home: 'goHome()', tw_swap: 'swap()',
  tw_toge: 'climbPass()', tw_cross: 'crossRiver()' };
Object.keys(SIMPLE).forEach((k) => { gen.forBlock[k] = () => SIMPLE[k] + ';\n'; });
gen.forBlock['tw_if_trash'] = (b, g) => `if (isTrash()) {\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_set'] = (b) => `setCount(${Number(b.getFieldValue('N')) || 0});\n`;
gen.forBlock['tw_while_less'] = (b, g) => `while (countLess(${Number(b.getFieldValue('N')) || 0})) {\n  loopGuard();\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_until_bridge'] = (b, g) => `while (!bridgeClosed()) {\n  loopGuard();\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_def'] = (b, g) => `defBlock(${q(b.getFieldValue('NAME'))}, () => {\n${g.statementToCode(b, 'DO')}});\n`;
gen.forBlock['tw_call'] = (b) => `callBlock(${q(b.getFieldValue('NAME'))});\n`;
gen.forBlock['tw_if_herb'] = (b, g) => `if (isHerb()) {\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_if_slope'] = (b, g) => `if (isSlope()) {\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_ifelse_herb'] = (b, g) => `if (isHerb()) {\n${g.statementToCode(b, 'DO')}} else {\n${g.statementToCode(b, 'ELSE')}}\n`;
gen.forBlock['tw_ifelse_slope'] = (b, g) => `if (isSlope()) {\n${g.statementToCode(b, 'DO')}} else {\n${g.statementToCode(b, 'ELSE')}}\n`;
gen.forBlock['tw_break'] = () => 'break;\n';
['lakes', 'route'].forEach((k) => { gen.forBlock['tw_each_' + k] = (b, g) => `for (const __it of getList("${k}")) {\n  loopGuard(); setItem(__it);\n${g.statementToCode(b, 'DO')}}\n`; });
gen.forBlock['tw_fori'] = (b, g) => `for (let __i = 1; __i <= ${Number(b.getFieldValue('N')) || 1}; __i++) {\n  loopGuard(); setI(__i);\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_repi'] = (b, g) => `for (let __j = 0; __j < (typeof __i === 'number' ? __i : 0); __j++) {\n  loopGuard();\n${g.statementToCode(b, 'DO')}}\n`;
const IFB = { tw_if_ash: 'isAsh()', tw_if_heavier: 'isHeavier()', tw_if_tired: 'power() < 2', tw_if_ice: 'isIce()', tw_if_sunny: 'isSunny()', tw_if_icesun: 'isIce() && isSunny()', tw_if_tancho: 'isTancho()', tw_if_deeper: 'isDeeper()' };
const IFELSE = { tw_ifelse_yama: 'itemIs("y")', tw_ifelse_kawa: 'itemIs("k")', tw_ifelse_ahead: 'isPathAhead()', tw_ifelse_right: 'isPathRight()', tw_ifelse_obst: 'isMarimo() || isShallow()' };
Object.keys(IFELSE).forEach((k) => { gen.forBlock[k] = (b, g) => `if (${IFELSE[k]}) {\n${g.statementToCode(b, 'DO')}} else {\n${g.statementToCode(b, 'ELSE')}}\n`; });
gen.forBlock['tw_until_goal'] = (b, g) => `while (!atGoal()) {\n  loopGuard();\n${g.statementToCode(b, 'DO')}}\n`;
Object.keys(IFB).forEach((k) => { gen.forBlock[k] = (b, g) => `if (${IFB[k]}) {\n${g.statementToCode(b, 'DO')}}\n`; });
gen.forBlock['tw_plant'] = (b) => `plant(${q(b.getFieldValue('CROP'))});\n`;
gen.forBlock['tw_ifelse_crop'] = (b, g) => `if (lastYear(${q(b.getFieldValue('CROP'))})) {\n${g.statementToCode(b, 'DO')}} else {\n${g.statementToCode(b, 'ELSE')}}\n`;
gen.forBlock['tw_ifelse_go'] = (b, g) => `if (isSunny() && isCalm()) {\n${g.statementToCode(b, 'DO')}} else {\n${g.statementToCode(b, 'ELSE')}}\n`;
gen.forBlock['tw_until_launch'] = (b, g) => `while (!launched()) {\n  loopGuard();\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_until_zero'] = (b, g) => `while (countGt0()) {\n  loopGuard();\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_cset'] = (b) => `setCount(${Number(b.getFieldValue('N')) || 0});\n`;
gen.forBlock['tw_until_top'] = (b, g) => `while (!atTop()) {\n  loopGuard();\n${g.statementToCode(b, 'DO')}}\n`;
// ひきすうの「だん」は __n（「つくる」の そとで つかうと 0 かい）
gen.forBlock['tw_repn'] = (b, g) => `for (let __i = 0; __i < (typeof __n === 'number' ? __n : 0); __i++) {\n  loopGuard();\n${g.statementToCode(b, 'DO')}}\n`;
gen.forBlock['tw_defp'] = (b, g) => `defBlock(${q(b.getFieldValue('NAME'))}, (__n) => {\n${g.statementToCode(b, 'DO')}});\n`;
gen.forBlock['tw_callp'] = (b) => `callBlock(${q(b.getFieldValue('NAME'))}, ${Number(b.getFieldValue('N')) || 1});\n`;
function workspaceCode() {
  if (gen.init) gen.init(workspace);
  const tops = workspace.getTopBlocks(true);
  const isDef = (b) => b.type === 'tw_def' || b.type === 'tw_defp';
  const order = [...tops.filter(isDef), ...tops.filter((b) => !isDef(b))];
  let code = '';
  for (const b of order) { let c = gen.blockToCode(b); if (Array.isArray(c)) c = ''; code += c; }
  return gen.finish ? gen.finish(code) : code;
}

/* ========== 3. ステージ と こたえ（先生モード ?sensei） ========== */
const LEVELS = TOWN.levels[GRADE];
const TYPE = { f: 'tw_forward', r: 'tw_right', l: 'tw_left', U: 'tw_up', D: 'tw_down', LT: 'tw_goleft', RT: 'tw_goright',
  stamp: 'tw_stamp', check: 'tw_check', pick: 'tw_pick', wait: 'tw_wait', read: 'tw_read', inc: 'tw_inc',
  pray: 'tw_pray', herb: 'tw_herb', weed: 'tw_weed', cu: 'tw_climb', cd: 'tw_descend',
  ut: 'tw_uturn', tree: 'tw_tree', sow: 'tw_sow', cow: 'tw_cow', swim: 'tw_swim', rest: 'tw_rest', photo: 'tw_photo', dec: 'tw_dec', launch: 'tw_launch', next: 'tw_next',
  put: 'tw_put', look: 'tw_look', around: 'tw_around', report: 'tw_report', best0: 'tw_best0', measure: 'tw_measure', setbest: 'tw_setbest', reportbest: 'tw_reportbest',
  bow: 'tw_bow', jump: 'tw_jump', flap: 'tw_flap',
  goto: 'tw_goto', salt: 'tw_salt', shell: 'tw_shell', nl: 'tw_nl', home: 'tw_home', swap: 'tw_swap', toge: 'tw_toge', cross: 'tw_cross', brk: 'tw_break' };
function specToBlocks(spec, def, defp) {
  const chain = (list) => list.reduceRight((next, b) => next ? { ...b, next: { block: next } } : b, null);
  const one = (x) => {
    if (typeof x === 'string') {
      if (x === 'call') return { type: 'tw_call', fields: { NAME: t('defName') } };
      if (x === 'set0') return { type: 'tw_set', fields: { N: 0 } };
      if (x === 'cset5') return { type: 'tw_cset', fields: { N: 5 } };
      if (x === 'cset0') return { type: 'tw_cset', fields: { N: 0 } };
      if (/^plant\d$/.test(x)) return { type: 'tw_plant', fields: { CROP: TOWN.crops[Number(x.slice(5)) - 1] } };
      return { type: TYPE[x] };
    }
    const body = (list) => ({ block: chain(list.map(one)) });
    if (x[0] === 'rep') return { type: 'controls_repeat_ext', inputs: { TIMES: { shadow: { type: 'math_number', fields: { NUM: x[1] } } }, DO: body(x[2]) } };
    if (x[0] === 'if') return { type: 'tw_if_trash', inputs: { DO: body(x[1]) } };
    if (x[0] === 'while') return { type: 'tw_while_less', fields: { N: x[1] }, inputs: { DO: body(x[2]) } };
    if (x[0] === 'until') return { type: 'tw_until_bridge', inputs: { DO: body(x[1]) } };
    if (x[0] === 'ifelse') return { type: 'tw_ifelse_' + x[1], inputs: { DO: body(x[2]), ELSE: body(x[3]) } };
    if (x[0] === 'top') return { type: 'tw_until_top', inputs: { DO: body(x[1]) } };
    if (x[0] === 'repn') return { type: 'tw_repn', inputs: { DO: body(x[1]) } };
    if (x[0] === 'ifc' && /^crop\d$/.test(x[1])) return { type: 'tw_ifelse_crop', fields: { CROP: TOWN.crops[Number(x[1].slice(4)) - 1] }, inputs: { DO: body(x[2]), ELSE: body(x[3]) } };
    if (x[0] === 'ifc') return { type: 'tw_ifelse_' + x[1], inputs: { DO: body(x[2]), ELSE: body(x[3]) } };
    if (x[0] === 'ifn') return { type: 'tw_if_' + x[1], inputs: { DO: body(x[2]) } };
    if (x[0] === 'untilc') return { type: x[1] === 'launched' ? 'tw_until_launch' : 'tw_until_' + x[1], inputs: { DO: body(x[2]) } };
    if (x[0] === 'wgt0') return { type: 'tw_until_zero', inputs: { DO: body(x[1]) } };
    if (x[0] === 'each') return { type: 'tw_each_' + x[1], inputs: { DO: body(x[2]) } };
    if (x[0] === 'fori') return { type: 'tw_fori', fields: { N: x[1] }, inputs: { DO: body(x[2]) } };
    if (x[0] === 'repi') return { type: 'tw_repi', inputs: { DO: body(x[1]) } };
    if (x[0] === 'callp') return { type: 'tw_callp', fields: { NAME: t('defName'), N: x[1] } };
    return null;
  };
  const stacks = [spec.map(one)];
  if (def) stacks.push([{ type: defp ? 'tw_defp' : 'tw_def', fields: { NAME: t('defName') }, inputs: { DO: { block: chain(def.map(one)) } } }]);
  return { blocks: { languageVersion: 0, blocks: stacks.map((s, i) => ({ ...chain(s), x: 30 + i * 360, y: 30 })) } };
}
LEVELS.forEach((lv) => { lv.answer = specToBlocks(lv.spec, lv.def, lv.defp); });

/* ========== 4. ワークスペース ========== */
const flyout = (types) => ({
  kind: 'flyoutToolbox',
  contents: types.map((ty) => ty === 'controls_repeat_ext'
    ? { kind: 'block', type: ty, inputs: { TIMES: { shadow: { type: 'math_number', fields: { NUM: GRADE === 'jr' ? 2 : 3 } } } } }
    : { kind: 'block', type: ty })
});
const workspace = Blockly.inject('blocklyDiv', {
  toolbox: flyout(LEVELS[0].blocks), renderer: 'zelos', theme: townTheme, trashcan: true,
  grid: { spacing: 24, length: 2, colour: '#3d5266', snap: true },
  zoom: { controls: true, wheel: true, startScale: GRADE === 'jr' ? 1.3 : 0.95 },
  move: { scrollbars: true, drag: true, wheel: false }
});
townWs = workspace;
let levelIndex = 0, loading = false;
workspace.addChangeListener((e) => {
  if (e.isUiEvent || loading) return;
  store.set('-ws-' + levelIndex, Blockly.serialization.workspaces.save(workspace));
  updateInfo();
});

/* ========== 5. ステージの きりかえ ========== */
const msg = document.getElementById('msg');
const levelSelect = document.getElementById('levelSelect');
const clearDialog = document.getElementById('clearDialog');
const factBox = document.getElementById('factBox');
let cleared = store.get('-cleared') || [];
function refreshLevelList() {
  levelSelect.innerHTML = '';
  LEVELS.forEach((lv, i) => levelSelect.add(new Option((cleared[i] ? '✅ ' : '') + L(lv, 'title'), i)));
  levelSelect.value = levelIndex;
}
function showFact(on) {
  if (!factBox) return;
  const f = TOWN.facts[LEVELS[levelIndex].fact];
  if (!on || !f) { factBox.style.display = 'none'; return; }
  factBox.innerHTML = '';
  const h = document.createElement('div'); h.className = 'factHead'; h.textContent = t('factHead') + '：' + L(f, 'title');
  const p = document.createElement('div'); p.textContent = L(f, 'text');
  factBox.append(h, p); factBox.style.display = 'block';
}
function setLevel(i) {
  levelIndex = i;
  const lv = LEVELS[i];
  store.set('-level', i);
  refreshLevelList();
  document.getElementById('lessonText').textContent = L(lv, 'text');
  document.getElementById('limitText').textContent = lv.limit ? t('limit', lv.limit) : '';
  const hint = document.getElementById('hintText');
  hint.textContent = L(lv, 'hint'); hint.style.display = 'none';
  loading = true;
  workspace.updateToolbox(flyout(lv.blocks));
  workspace.clear();
  const saved = store.get('-ws-' + i);
  if (saved) { try { Blockly.serialization.workspaces.load(saved, workspace); } catch (_) {} }
  loading = false;
  loadTown(lv);
  resetRobot();
  showFact(!!cleared[i]);
  updateInfo();
}
function showClearDialog() {
  const next = LEVELS[levelIndex + 1];
  document.getElementById('dlgQuestion').innerHTML =
    `${t('dlgQuestion')}<br><span style="font-size:15px">${LANG === 'en' ? '(' : '（'}${L(next, 'title')}${LANG === 'en' ? ')' : '）'}</span>`;
  clearDialog.classList.add('show');
  document.getElementById('dlgYes').focus();
}
let dialogTimer = null;
function hideClearDialog() { clearTimeout(dialogTimer); dialogTimer = null; clearDialog.classList.remove('show'); }
function allStagesCleared() { return LEVELS.every((lv, i) => cleared[i]); }
function showCertificate(thenNext) {
  Certificate.show({ app: t('appTitle'), icons: TOWN.icons || ['🗾', '⭐'], onClose: thenNext && levelIndex < LEVELS.length - 1 ? showClearDialog : null });
}
function markCleared() {
  const wasAll = allStagesCleared();
  cleared[levelIndex] = true;
  store.set('-cleared', cleared);
  refreshLevelList();
  showFact(true);
  if (!wasAll && allStagesCleared()) { dialogTimer = setTimeout(() => showCertificate(true), 2600); return; }
  if (levelIndex < LEVELS.length - 1) dialogTimer = setTimeout(showClearDialog, 2600);
}

/* ========== 6. じっこう ========== */
function resetRobot() {
  if (timer) clearTimeout(timer);
  timer = null;
  resetTownView();
  msg.textContent = ''; msg.className = '';
  hideClearDialog();
  workspace.highlightBlock(null);
  draw();
}
function blockCount() { return workspace.getAllBlocks(false).filter((b) => !b.isShadow()).length; }
function updateInfo(moves) { document.getElementById('info').textContent = t('used', blockCount()) + (moves != null ? t('moves', moves) : ''); }
function finish(result, moves) {
  const lv = LEVELS[levelIndex];
  updateInfo(moves);
  if (result.kind !== 'ok') {
    msg.className = 'ng'; msg.textContent = result.text;
    if (result.why === 'test') Sound.goalSoSo();
    else if (result.why !== 'crash' && result.why !== 'miss') Sound.fail();
    return;
  }
  msg.className = 'ok';
  const n = blockCount();
  if (lv.limit && n > lv.limit) { msg.textContent = t('overLimit', n, lv.limit); Sound.goalSoSo(); }
  else if (lv.mode) { msg.textContent = t('grand'); markCleared(); Sound.grandClear(); }
  else { msg.textContent = t('stageClear'); markCleared(); Sound.clear(); }
}
function run() {
  Sound.unlock();
  resetRobot();
  const { frames, result } = simulate(workspaceCode());
  window.__lastResult = { frames, result };
  let i = 0;
  const moves = () => frames.filter((f) => f.event === 'move' || f.event === 'turn').length;
  if (window.__instant) {
    frames.forEach((f, k) => applyFrame(f, k ? frames[k - 1].dir : START.dir));
    draw(); return finish(result, moves());
  }
  const step = () => {
    if (i < frames.length) {
      const f = frames[i++];
      applyFrame(f, i > 1 ? frames[i - 2].dir : START.dir);
      workspace.highlightBlock(f.id);
      draw();
      const speed = Number(document.getElementById('speed').value);
      timer = setTimeout(step, 650 - speed * 60);
    } else {
      timer = null;
      workspace.highlightBlock(null);
      finish(result, moves());
    }
  };
  step();
}
document.getElementById('run').addEventListener('click', run);
document.getElementById('reset').addEventListener('click', resetRobot);
levelSelect.addEventListener('change', () => setLevel(Number(levelSelect.value)));
document.getElementById('hintBtn').addEventListener('click', () => {
  const h = document.getElementById('hintText');
  h.style.display = h.style.display === 'none' ? 'block' : 'none';
});
document.getElementById('dlgYes').addEventListener('click', () => { hideClearDialog(); setLevel(levelIndex + 1); });
document.getElementById('dlgNo').addEventListener('click', () => { hideClearDialog(); resetRobot(); msg.className = 'ok'; msg.textContent = t('retry'); });
document.addEventListener('keydown', (e) => { if (clearDialog.classList.contains('show') && e.key === 'Escape') document.getElementById('dlgNo').click(); });
window.addEventListener('resize', () => Blockly.svgResize(workspace));

document.title = t('appTitle') + ' / ' + STR.en.appTitle;
document.getElementById('appTitle').textContent = t('appTitle');
setLabel(document.getElementById('run'), '▶', t('run'));
setLabel(document.getElementById('reset'), '↺', t('reset'));
setLabel(document.getElementById('answerBtn'), '📖', t('answer'));
buildNav(document.getElementById('nav'));
applyI18n(t);
setLevel(Math.min(Number(store.get('-level')) || 0, LEVELS.length - 1));

const answerBtn = document.getElementById('answerBtn');
if (new URLSearchParams(location.search).has('sensei')) answerBtn.style.display = '';
answerBtn.addEventListener('click', () => {
  resetRobot(); workspace.clear();
  Blockly.serialization.workspaces.load(LEVELS[levelIndex].answer, workspace);
  msg.className = ''; msg.textContent = t('answerLoaded');
});
function resetForNextPerson() {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(SAVE_KEY + '-ws-') || [SAVE_KEY + '-cleared', SAVE_KEY + '-level'].includes(k))
      .forEach((k) => localStorage.removeItem(k));
  } catch (_) {}
  cleared = [];
  Certificate.clearName();
  loading = true; workspace.clear(); loading = false;
  setLevel(0);
  msg.className = 'ok'; msg.textContent = t('resetDone');
}
let resetArmed = null;
FnMenu(document.getElementById('fnBtn'), [
  { icon: () => Sound.muted ? '🔇' : '🔊', label: () => Sound.muted ? t('soundOff') : t('soundOn'),
    onClick: (m) => { Sound.unlock(); Sound.toggle(); m.render(); if (!Sound.muted) Sound.check(); } },
  langMenuItem(), nightMenuItem(), calmMenuItem(),
  { icon: () => '📜', label: () => t('certItem'), visible: allStagesCleared, onClick: (m) => { m.close(); showCertificate(false); } },
  { icon: () => resetArmed ? '⚠' : '🔄', label: () => resetArmed ? t('armedItem') : t('nextPerson'), warn: () => !!resetArmed,
    onClick: (m) => {
      if (!resetArmed) {
        msg.className = 'ng'; msg.textContent = t('armedMsg');
        resetArmed = setTimeout(() => { resetArmed = null; m.render(); }, 4000);
        m.render(); return;
      }
      clearTimeout(resetArmed); resetArmed = null; m.close(); resetForNextPerson();
    } }
]);
