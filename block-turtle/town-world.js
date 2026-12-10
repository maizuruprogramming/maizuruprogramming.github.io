/* =====================================================================
   🗾 ふるさとの せかい（まいづる・みやづ・たかはま の ブロック版・やじるし版・Python版で きょうつう）
   ---------------------------------------------------------------------
   さきに よういしておく もの：SAVE_KEY / store（ほぞん）／ TOWN（maizuru.js・miyazu.js）／ GRADE（'sr' か 'jr'）
   この ファイルが つくる もの：
     STR / t / L / COL       … ことば（にほんご ／ English）と ブロックの いろ
     loadTown(stage)         … ステージの ちずを よみこむ
     simulate(code)          … プログラムを うごかして、うごきの きろく（frames）と けっかを かえす
     draw() / applyFrame()   … ドット絵
     Sound / townTheme       … こうかおん・Blockly の みため
     specToPy(spec, def)     … こたえの かたち → Python の ぶん（Python版の こたえ）
   ちずの きごう：
     .=うみ  L=りく（ふねも ひとも はいれない）  s=すなの みち  p=まつ（とおれない）  S=スタート
     R=赤れんが  H=さんばし  F=フェリーのりば（スタンプを おすと r h q）  k=かきいかだ（しらべると c）
     g=うみの ゴミ（ひろうと x）  n=ふだの ある まつ（しらべると m）  B=廻旋橋  G=ゴール
   たかはま：J=じんじゃ O=おたびしょ（おまいり すると j o）  e=ハーブ（つむと E） z=ざっそう（ぬくと Z）  H=いえ
             よこから みた やま（ステージの side）：M=やま（つち）  a=そら  P=ピークの しるし。のぼる・くだる で だんを うごく
   ===================================================================== */

/* ========== 0. ことば ========== */
const STR = {
  ja: {
    run: 'じっこう', reset: 'もどす', answer: 'こたえ', nextPerson: 'つぎの ひとへ',
    soundOn: 'おと：オン', soundOff: 'おと：オフ', hintBtn: '💡 ヒント', speed: 'はやさ',
    dlgTitle: '🎉 ステージ クリア！', dlgQuestion: 'つぎの ステージに いきますか？', yes: 'はい', no: 'いいえ',
    bForward: 'まえに すすむ', bRight: 'みぎを むく ↻', bLeft: 'ひだりを むく ↺',
    bUp: 'うえへ ⬆', bDown: 'したへ ⬇', bGoLeft: 'ひだりへ ⬅', bGoRight: 'みぎへ ➡',
    tooManyMoves: (n) => `うごきが おおすぎるよ（${n}かいまで）`, endless: 'くりかえしが おわらないよ',
    outside: '🚧 ちずの そとには でられないよ',
    noDef: (n) => `⭐ じぶんの ブロック「${n}」が まだ ないよ。さきに つくろう`, dupDef: (n) => `⭐「${n}」という ブロックが 2つ あるよ`,
    deep: '⭐ じぶんの ブロックが じぶんを よびつづけて おわらないよ',
    limit: (n) => `🎯 めやす：ブロック ${n}こ いないで クリア`,
    used: (n) => `つかった ブロック：${n}こ`, moves: (n) => ` ／ うごいた かず：${n}かい`,
    overLimit: (n, lim) => `クリア！ でも ブロックが ${n}こ。${lim}こ いかに できるかな？`,
    stageClear: '🎉 ステージ クリア！', retry: 'もういちど ちょうせん！ ブロックを なおして ▶ じっこう してね',
    armedItem: 'もういちど おすと リセット', armedMsg: '⚠ もういちど「つぎの ひとへ」を おすと、ぜんぶ リセットするよ',
    certItem: 'しゅうりょうしょうを みる', resetDone: '✨ リセットしたよ。つぎの ひと、がんばってね！', answerLoaded: '📖 こたえを よみこんだよ。▶ じっこう で たしかめよう',
    factHead: '📗 まめちしき',
    testPartial: (ok, n) => `ここは クリア！ でも テストは ${n}こ中 ${ok}こ。どんな ばあいでも うまく いく くふうを しよう`
  },
  en: {
    run: 'Run', reset: 'Restart', answer: 'Answer', nextPerson: 'Next player',
    soundOn: 'Sound: On', soundOff: 'Sound: Off', hintBtn: '💡 Hint', speed: 'Speed',
    dlgTitle: '🎉 Stage clear!', dlgQuestion: 'Go to the next stage?', yes: 'Yes', no: 'No',
    bForward: 'move forward', bRight: 'turn right ↻', bLeft: 'turn left ↺',
    bUp: 'up ⬆', bDown: 'down ⬇', bGoLeft: 'left ⬅', bGoRight: 'right ➡',
    tooManyMoves: (n) => `Too many moves (max ${n})`, endless: 'The loop never ends!',
    outside: '🚧 You can’t leave the map.',
    noDef: (n) => `⭐ There is no block called “${n}” yet. Make it first.`, dupDef: (n) => `⭐ There are two blocks called “${n}”.`,
    deep: '⭐ Your block keeps calling itself and never ends.',
    limit: (n) => `🎯 Target: clear with ${n} blocks or fewer`,
    used: (n) => `Blocks used: ${n}`, moves: (n) => ` / Moves: ${n}`,
    overLimit: (n, lim) => `Cleared! But you used ${n} blocks. Can you do it with ${lim} or fewer?`,
    stageClear: '🎉 Stage clear!', retry: 'Try again! Fix your blocks and press ▶ Run.',
    armedItem: 'Tap again to reset', armedMsg: '⚠ Tap "Next player" again to reset everything.',
    certItem: 'View certificate', resetDone: '✨ All reset. Good luck, next player!', answerLoaded: '📖 Answer loaded. Press ▶ Run to check it.',
    factHead: '📗 Did you know?',
    testPartial: (ok, n) => `Cleared here! But only ${ok} of ${n} tests passed. Make it work every time.`
  }
};
Object.assign(STR.ja, TOWN.str.ja); Object.assign(STR.en, TOWN.str.en);
const t = makeT(STR);
const L = (item, k) => (LANG === 'en' && item.en && item.en[k] !== undefined) ? item.en[k] : item[k];
const COL = { move: '#2a7fbd', arrow: '#2a7fbd', town: TOWN.colour, loop: '#b56d12', iff: '#1f7480', vari: '#b0402e', func: '#7a3fa8', time: '#2f7d5a' };

/* ========== 1. ちずの じょうたい ========== */
const DR = [-1, 0, 1, 0], DC = [0, 1, 0, -1];   // 0:うえ 1:みぎ 2:した 3:ひだり
const DONE = { R: 'r', H: 'h', F: 'q', k: 'c', g: 'x', n: 'm', J: 'j', O: 'o', e: 'E', z: 'Z' };
<<<<<<< HEAD
Object.assign(DONE, TOWN.done || {});   // まちごとの「できた」しるし（とかち）
=======
>>>>>>> 0fee1a698892d5b0235f6ac392be667a6edea799
let ST = null, TMAP = null, N = 8, CELL = 50, START = { r: 0, c: 0, dir: 1 };
const key = (r, c) => r * N + c;
function inside(r, c) { return r >= 0 && r < N && c >= 0 && c < N; }
function startOf(map, dir) {
  for (let r = 0; r < map.length; r++) { const c = map[r].indexOf('S'); if (c >= 0) return { r, c, dir }; }
  return { r: 0, c: 0, dir };
}
function loadTown(stage, map) {
  ST = stage; TMAP = map || stage.map; N = TMAP.length; CELL = 400 / N; START = startOf(TMAP, stage.dir);
}
// いかだを あるく ステージ（walk）は、スタートも あしば（w）。うみ（.）と りく（L）には すすめない
const walking = () => !!(ST && ST.walk);
<<<<<<< HEAD
// まちごとの うごきの きろく（とかち・くしろ）。もじれつに して おくと フレームごとに コピー しやすい
const tkInit = (startKey) => ({ p: ST.power || 0, rests: 0, day: 0, armed: false, counted: false, launched: false,
  seen: ',' + startKey + ',', reported: null, best: null, last: null, measured: ',', poses: '', pose: '' });
// よこから みた やまの ステージ（side）：すすむ は みぎへ。のぼる・くだる で 1だん うごく
const sideView = () => !!(ST && ST.side);
const cellsOf = (map) => map.join('').replace('S', walking() ? 'w' : (ST && ST.floor) || TOWN.floor).split('');
=======
// よこから みた やまの ステージ（side）：すすむ は みぎへ。のぼる・くだる で 1だん うごく
const sideView = () => !!(ST && ST.side);
const cellsOf = (map) => map.join('').replace('S', walking() ? 'w' : TOWN.floor).split('');
>>>>>>> 0fee1a698892d5b0235f6ac392be667a6edea799
const targetsOf = (cells) => cells.filter((c) => TOWN.targets.includes(c)).length;
function doneCount(orig, cur) { let n = 0; orig.forEach((o, k) => { if (TOWN.targets.includes(o) && cur[k] === DONE[o]) n++; }); return n; }
const hasGoal = (map) => map.some((r) => r.includes('G'));

/* ========== 2. プログラムを うごかして、うごきの きろくを つくる ========== */
const MAX_MOVES = 500, MAX_LOOPS = 3000, TESTS = 20;
class Stop { constructor(kind, text, why) { this.kind = kind; this.text = text; this.why = why; } }

function simulateOne(code, map, close) {
  const s = { ...startOf(map, ST.dir) };
  const orig = cellsOf(map), cells = orig.slice();
  const frames = [];
  const cap = ST.cap || 0;
  let blockId = null, loops = 0, bag = 0, v = 0, depth = 0, time = 0;
  // とかち：ちから（サケ）・やすんだ かず・なんにちめ・カウントダウン・うちあげ ／ くしろ：みた マス・ほうこく・さいこう・はかった あたい・ダンス
  const tk = tkInit(key(s.r, s.c));
  const depths = map.depths || ST.depths || [];
  const defs = {};
  const open = () => time < close;
  const rec = (event, extra) => {
    frames.push({ r: s.r, c: s.c, dir: s.dir, id: blockId, event, cells: cells.join(''), bag, v, time, close, tk: { ...tk }, ...extra });
    if (frames.length > MAX_MOVES) throw new Stop('ng', t('tooManyMoves', MAX_MOVES));
  };
  const here = () => key(s.r, s.c);
  const step = (d) => {
    s.dir = d;
    const nr = s.r + DR[d], nc = s.c + DC[d];
    if (!inside(nr, nc)) { rec('bump'); throw new Stop('ng', t('outside'), 'crash'); }
    const c = cells[key(nr, nc)];
    if ((walking() ? '.L' : TOWN.blocked).includes(c)) { rec('bump'); throw new Stop('ng', t('blocked_' + (c === '.' ? (walking() ? 'seaWalk' : 'sea') : c)), 'crash'); }
    if (c === 'B' && open()) { rec('bump'); throw new Stop('ng', t('bridgeOpen'), 'crash'); }
    s.r = nr; s.c = nc; time++;
    if (!tk.seen.includes(',' + key(nr, nc) + ',')) tk.seen += key(nr, nc) + ',';
    rec('move');
  };
  // くしろ：まえ・みぎの マス（ちずの そとは '#'）
  const cellAt = (d) => { const nr = s.r + DR[d], nc = s.c + DC[d]; return inside(nr, nc) ? cells[key(nr, nc)] : '#'; };
  const miss = (k, ...a) => { rec('miss'); throw new Stop('ng', t(k, ...a), 'miss'); };
  const dance = (p) => {
    const k = tk.poses.length;
    if (k >= N) miss('danceMore');
    if (orig[k] !== p) miss('wrongPose', k + 1, t('poses')[orig[k]]);
    tk.poses += p; tk.pose = p; time++; rec('pose');
  };
  // よこから みた やま：dr＝0 まっすぐ・-1 のぼる・1 くだる（いつも みぎへ 1マス）
  const climb = (dr) => {
    s.dir = 1;
    const c2 = s.c + 1, r2 = s.r + dr;
    const solid = (r, c) => !inside(r, c) || cells[key(r, c)] === 'M';
    const ground = (r, c) => r + 1 >= N || cells[key(r + 1, c)] === 'M';
    if (c2 >= N || r2 < 0 || r2 >= N) { rec('bump'); throw new Stop('ng', t('outside'), 'crash'); }
    let why = null;
    if (dr === 0) why = solid(s.r, c2) ? 'slopeUp' : !ground(s.r, c2) ? 'slopeDown' : null;
    else if (dr < 0) why = !solid(s.r, c2) ? (ground(s.r, c2) ? 'flat' : 'slopeDown') : solid(r2, c2) ? 'cliff' : null;
    else why = solid(s.r, c2) ? 'slopeUp' : solid(r2, c2) ? 'flat' : !ground(r2, c2) ? 'tooDeep' : null;
    if (why) { rec('bump'); throw new Stop('ng', t(why), 'crash'); }
    s.r = r2; s.c = c2; time++; rec(dr ? 'climb' : 'move');
  };
  // よこから みた やま：dr＝0 まっすぐ・-1 のぼる・1 くだる（いつも みぎへ 1マス）
  const climb = (dr) => {
    s.dir = 1;
    const c2 = s.c + 1, r2 = s.r + dr;
    const solid = (r, c) => !inside(r, c) || cells[key(r, c)] === 'M';
    const ground = (r, c) => r + 1 >= N || cells[key(r + 1, c)] === 'M';
    if (c2 >= N || r2 < 0 || r2 >= N) { rec('bump'); throw new Stop('ng', t('outside'), 'crash'); }
    let why = null;
    if (dr === 0) why = solid(s.r, c2) ? 'slopeUp' : !ground(s.r, c2) ? 'slopeDown' : null;
    else if (dr < 0) why = !solid(s.r, c2) ? (ground(s.r, c2) ? 'flat' : 'slopeDown') : solid(r2, c2) ? 'cliff' : null;
    else why = solid(s.r, c2) ? 'slopeUp' : solid(r2, c2) ? 'flat' : !ground(r2, c2) ? 'tooDeep' : null;
    if (why) { rec('bump'); throw new Stop('ng', t(why), 'crash'); }
    s.r = r2; s.c = c2; time++; rec(dr ? 'climb' : 'move');
  };
  const work = (want, ev, msgKey) => {
    const c = cells[here()];
    if (!want.includes(c)) { rec('miss'); throw new Stop('ng', t(msgKey), 'miss'); }
    cells[here()] = DONE[c]; time++; rec(ev);
  };
  const api = {
    highlight: (id) => { blockId = id; },
    forward: () => sideView() ? climb(0) : step(s.dir),
    go: (d) => sideView() ? (d === 1 ? climb(0) : climb(d === 0 ? -1 : 1)) : step(d),
    climbUp: () => climb(-1),
    climbDown: () => climb(1),
    isSlope: () => sideView() && inside(s.r, s.c + 1) && cells[key(s.r, s.c + 1)] === 'M',
    atTop: () => orig[here()] === 'G',
    pray: () => work('JO', 'pray', 'noPray'),
    pickHerb: () => { const c = cells[here()]; if (c !== 'e') { rec('miss'); throw new Stop('ng', t(c === 'z' ? 'isWeed' : 'noHerb'), 'miss'); } cells[here()] = 'E'; time++; rec('herb'); },
    pullWeed: () => { const c = cells[here()]; if (c !== 'z') { rec('miss'); throw new Stop('ng', t(c === 'e' ? 'isHerbNot' : 'noWeed'), 'miss'); } cells[here()] = 'Z'; time++; rec('weed'); },
    isHerb: () => cells[here()] === 'e',
    turnRight: () => { s.dir = (s.dir + 1) % 4; time++; rec('turn'); },
    turnLeft:  () => { s.dir = (s.dir + 3) % 4; time++; rec('turn'); },
    stamp: () => work('RHF', 'stamp', 'noStamp'),
    check: () => work('k', 'check', 'noRaft'),
    pickUp: () => {
      if (cells[here()] !== 'g') { rec('miss'); throw new Stop('ng', t('noTrash'), 'miss'); }
      if (cap && bag >= cap) { rec('miss'); throw new Stop('ng', t('full', cap), 'miss'); }
      cells[here()] = 'x'; bag++; time++; rec('pick');
    },
    isTrash: () => cells[here()] === 'g',
    readSign: () => work('n', 'read', 'noSign'),
    wait: () => { time++; rec('wait'); },
    bridgeClosed: () => !open(),
    setCount: (n) => { v = n; rec('var'); },
    incCount: () => { v++; rec('var'); },
    countLess: (n) => v < n,
    defBlock: (name, fn) => { if (defs[name]) throw new Stop('ng', t('dupDef', name)); defs[name] = fn; },
    callBlock: (name, arg) => {
      if (!defs[name]) throw new Stop('ng', t('noDef', name));
      if (++depth > 30) throw new Stop('ng', t('deep'));
      try { defs[name](arg); } finally { depth--; }
    },
    loopGuard: () => { if (++loops > MAX_LOOPS) throw new Stop('ng', t('endless')); },
    /* ----- とかち ----- */
    uTurn: () => {   // よこむきの ときだけ：まえに 1マス → した に 1マス → はんたいむき
      const d0 = s.dir;
      if (d0 !== 1 && d0 !== 3) { rec('miss'); throw new Stop('ng', t('uturnSide'), 'miss'); }
      step(d0); step(2); s.dir = (d0 + 2) % 4; rec('turn');
    },
    plantTree: () => work('p', 'tree', 'noStake'),
    sow: () => { const c = cells[here()]; if (c !== 'f') { rec('miss'); throw new Stop('ng', t(c === 'F' ? 'sown' : 'noField'), 'miss'); } cells[here()] = 'F'; time++; rec('sow'); },
    callCow: () => work('u', 'cow', 'noCow'),
    lastYear: (name) => orig[here()] === String(1 + TOWN.crops.indexOf(name)),
    plant: (name) => {
      const c = cells[here()], k = TOWN.crops.indexOf(name);
      if (!'1234'.includes(c)) { rec('miss'); throw new Stop('ng', t('noPlot'), 'miss'); }
      if (String(1 + k) === c) { rec('miss'); throw new Stop('ng', t('sameCrop'), 'miss'); }
      if (String(5 + k) !== DONE[c]) { rec('miss'); throw new Stop('ng', t('wrongCrop'), 'miss'); }
      cells[here()] = DONE[c]; time++; rec('plant');
    },
    swim: () => {   // よこから みた うおみち：みぎへ 1マス。だんが あれば とびこえる（ちから 2）
      s.dir = 1;
      const c2 = s.c + 1;
      if (c2 >= N) { rec('bump'); throw new Stop('ng', t('outside'), 'crash'); }
      let g = 0; while (g < N && cells[key(g, c2)] !== 'M') g++;
      const r2 = g - 1, dr = r2 - s.r;
      if (dr < -1) { rec('bump'); throw new Stop('ng', t('cliff'), 'crash'); }
      const cost = dr < 0 ? 2 : 1;
      if (tk.p < cost) { rec('bump'); throw new Stop('ng', t('tired'), 'crash'); }
      tk.p -= cost; s.r = r2; s.c = c2; time++; rec(dr < 0 ? 'climb' : 'move');
    },
    rest: () => { tk.p = ST.power || 0; tk.rests++; time++; rec('rest'); if (tk.rests > 3) throw new Stop('ng', t('restMany'), 'miss'); },
    power: () => tk.p,
    photo: () => {
      const c = cells[here()];
      if (c === 'j') { rec('miss'); throw new Stop('ng', t('cloudy'), 'miss'); }
      if (c !== 'i') { rec('miss'); throw new Stop('ng', t(c === 'I' ? 'shot' : 'noIce'), 'miss'); }
      cells[here()] = 'I'; time++; rec('photo');
    },
    isIce: () => 'ijI'.includes(cells[here()]),
    isSunny: () => ST.days ? 'DE'.includes(cells[key(0, tk.day)]) : TOWN.sunnyAt(cells, s.c),
    isCalm: () => 'DK'.includes(cells[key(0, tk.day)]),
    nextDay: () => { if (tk.day >= N - 1) { rec('miss'); throw new Stop('ng', t('noDays'), 'miss'); } tk.day++; time++; rec('day'); },
    setCount: (n) => { v = n; if (n > 0) tk.armed = true; rec('var'); },
    decCount: () => { v--; if (v === 0 && tk.armed) tk.counted = true; rec('var'); },
    countGt0: () => v > 0,
    noteVar: (name, val) => { if (name === 'best') { tk.best = val; rec('var'); return; } if (name !== 'count') return; if (val > 0) tk.armed = true; if (val === 0 && tk.armed) tk.counted = true; v = val; rec('var'); },
    launched: () => tk.launched,
    launch: () => {
      if (cells[key(0, tk.day)] !== 'D') { rec('miss'); throw new Stop('ng', t('badWeather'), 'miss'); }
      if (!tk.counted || v !== 0) { rec('miss'); throw new Stop('ng', t('noCount'), 'miss'); }
      tk.launched = true; s.dir = 0; time++;
      while (s.r > 1) { s.r--; rec('fly'); }
    },
    /* ----- くしろ ----- */
    isPathAhead: () => 'wG'.includes(cellAt(s.dir)),
    isPathRight: () => 'wG'.includes(cellAt((s.dir + 1) % 4)),
    atGoal: () => orig[here()] === 'G',
    put: () => { const c = cells[here()]; if (c !== 'n') miss(c === 'N' ? 'putDone' : 'noShop'); cells[here()] = 'N'; time++; rec('put'); },
    look: () => { const k2 = key(s.r - 1, s.c); if (s.r < 1 || cells[k2] !== 'q') miss('noBird'); cells[k2] = 'Q'; time++; rec('look'); },
    isTancho: () => s.r > 0 && cells[key(s.r - 1, s.c)] === 't',
    isMarimo: () => cellAt(s.dir) === 'o',
    isShallow: () => cellAt(s.dir) === 'a',
    goAround: () => {   // うえ → みぎ → みぎ → した（よこから まわる）
      if (!'oa'.includes(cellAt(s.dir))) miss('noObst');
      step(0); step(1); step(1); step(2);
      s.dir = 1; frames[frames.length - 1].dir = 1;
    },
    report: (x) => { tk.reported = x; time++; rec('report'); },
    reportCount: () => api.report(v),
    bestZero: () => { tk.best = 0; rec('var'); },
    measureIt: () => {
      if (cells[here()] !== 'd') miss('noMeasure');
      tk.last = depths[s.c];
      if (!tk.measured.includes(',' + s.c + ',')) tk.measured += s.c + ',';
      time++; rec('measure');
      return tk.last;
    },
    measure: () => api.measureIt(),
    isDeeper: () => tk.last != null && tk.last > (tk.best || 0),
    setBest: () => { if (tk.best == null) miss('noBest'); tk.best = tk.last; rec('var'); },
    reportBest: () => api.report(tk.best),
    bow: () => dance('b'), jump: () => dance('j'), flap: () => dance('f')
  };
  let result;
  try {
    new Function(...Object.keys(api), code)(...Object.values(api));
    if (ST.goal === 'count') result = bag === cap ? new Stop('ok', 'goal') : new Stop('ng', t('notCount', bag, cap));
    else if (ST.days && !tk.launched) result = new Stop('ng', t('notLaunched'));
    else if (TOWN.check && TOWN.check(ST, orig, tk, map)) result = new Stop('ng', TOWN.check(ST, orig, tk, map));
    else {
      const leftN = targetsOf(orig) - doneCount(orig, cells);
      if (leftN > 0) result = new Stop('ng', t('left', leftN));
      else if (hasGoal(map) && orig[here()] !== 'G') result = new Stop('ng', t('notGoal'));
      else result = new Stop('ok', 'goal');
    }
  } catch (e) {
    result = e instanceof Stop ? e : new Stop('ng', '⚠ ' + e.message);
  }
  return { frames, result };
}
// いまの ちずで うごかす。テストの ステージは ほかの ばあいでも ためす
let lastTest = null;
function simulate(code) {
  // はしの ステージ6：とじる じかんは まいかい ちがう（2〜6）
  const out = simulateOne(code, TMAP, ST.mode === 'bridge' ? 2 + Math.floor(Math.random() * 5) : (ST.close || 0));
  lastTest = null;
  if (out.result.kind === 'ok' && ST.mode) {
    const cases = ST.mode === 'bridge' ? [1, 2, 3, 4, 5, 6, 7, 8].map((c) => [TMAP, c]) : Array.from({ length: TESTS }, () => [TOWN.randomMap(ST), 0]);
    let ok = 0;
    for (const [m, c] of cases) if (simulateOne(code, m, c).result.kind === 'ok') ok++;
    lastTest = ok;
    if (ok < cases.length) out.result = new Stop('ng', t('testPartial', ok, cases.length), 'test');
  }
  return out;
}

/* ========== 3. えを かく（ドット絵：1マス 10×10） ========== */
const ctx = document.getElementById('board').getContext('2d');
ctx.imageSmoothingEnabled = false;
let PX = CELL / 10;
let viewTk = null;   // とかち：ちから・なんにちめ など（えと じょうたいの ひょうじ）
let agent = { r: 0, c: 0, dir: 1 }, view = [], viewBag = 0, viewVar = 0, viewTime = 0, viewClose = 0, crashed = false, timer = null, tick = 0;

function rand(r, c, i) {
  let h = (r * 73856093) ^ (c * 19349663) ^ (i * 83492791);
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
function dot(x, y, px, py, color) { ctx.fillStyle = color; ctx.fillRect(x + px * PX, y + py * PX, Math.ceil(PX), Math.ceil(PX)); }
function sprite(x, y, rows, colors) { rows.forEach((row, py) => [...row].forEach((ch, px) => { if (colors[ch]) dot(x, y, px, py, colors[ch]); })); }
const SPR = {
  brick: [['..........', '....RR....', '..RRRRRR..', '.RRRRRRRR.', '.RWRWWRWR.', '.RRRRRRRR.', '.RWRDDRWR.', '.RRRDDRRR.', '.RRRDDRRR.', '..........'], { R: '#b5462e', W: '#f3c9a0', D: '#3a1a12' }],
  quay: [['.BBBBBBBB.', '.BBBBBBBB.', '.KKKKKKKK.', '.BBBBBBBB.', '.BBBBBBBB.', '.KKKKKKKK.', '.BBBBBBBB.', '.P......P.', '.P......P.', '..........'], { B: '#c08a52', K: '#7a5230', P: '#4e3218' }],
  walk: [['BBBBBBBBBB', 'BBBBBBBBBB', 'KKKKKKKKKK', 'BBBBBBBBBB', 'BBBBBBBBBB', 'KKKKKKKKKK', 'BBBBBBBBBB', 'BBBBBBBBBB', 'KKKKKKKKKK', 'BBBBBBBBBB'], { B: '#c08a52', K: '#8a5e34' }],
  pier: [['......FFF.', '......FFFF', '......P...', '......P...', 'BBBBBBBBBB', 'BBBBBBBBBB', '.P..P..P..', '.P..P..P..', '..........', '..........'], { F: '#e53935', P: '#4e3218', B: '#9a6b3e' }],
  ferry: [['..........', '....RR....', '...WWWW...', '..WWWWWW..', '.WWBWBWBW.', 'WWWWWWWWWW', 'NNNNNNNNNN', '.NNNNNNNN.', '..........', '..........'], { W: '#ffffff', B: '#2f7fc1', N: '#1d3a57', R: '#c0392b' }],
  raft: [['O.........', '.B..B..B..', 'BBBBBBBBBB', '.B..B..B..', 'BBBBBBBBBB', '.B..B..B..', 'BBBBBBBBBB', '.B..B..B..', '.........O', '..........'], { B: '#c99a5b', O: '#f39c12' }],
  bottle: [['..........', '....GG....', '....CC....', '...CCCC...', '...CWCC...', '...CWCC...', '...CCCC...', '...CCCC...', '..........', '..........'], { G: '#2a8f5b', C: '#e8f6ff', W: '#ffffff' }],
  pine: [['....GG....', '...GGGG...', '..GGGGGG..', '...GGGG...', '..GGGGGG..', '.GGGGGGGG.', 'GGGGGGGGGG', '....TT....', '....TT....', '..........'], { G: '#2f6b2c', T: '#6b4a2b' }],
  sign: [['..GG......', '.GGGG.....', 'GGGGGG....', '.GGGG.WWWW', 'GGGGGGWKKW', '..TT..WWWW', '..TT...T..', '..TT...T..', '..........', '..........'], { G: '#2f6b2c', T: '#6b4a2b', W: '#ffffff', K: '#6b4a2b' }],
  flag: [['..PRRRR...', '..PRRRRR..', '..PRRRR...', '..P.......', '..P.......', '..P.......', '..P.......', '.PPP......', '..........', '..........'], { P: '#333333', R: '#e53935' }]
};
const AGENT = {
  boat: ['....WW....', '...WYYW...', '..WYYYYW..', '..WYBBYW..', '..WYBBYW..', '..WYYYYW..', '..WYYYYW..', '..WYYYYW..', '..WWWWWW..', '..........'],
  hiker: ['...HHHH...', '..HHHHHH..', '...FFFF...', '...FFKF...', '..SSSS....', '.BSSSSF...', '.BSSSS....', '..PPPP....', '..P..P....', '.KK..KK...'],
  walker: ['....AA....', '...HHHH...', '..HHHHHH..', '.HHRRRRHH.', '.HHRRRRHH.', '..HHHHHH..', '...SSSS...', '..SS..SS..', '..K....K..', '..........']
};
function seaTile(x, y, r, c) {
  ctx.fillStyle = '#3d8fc6'; ctx.fillRect(x, y, CELL, CELL);
  for (let k = 0; k < 4; k++) { const px = Math.floor(rand(r, c, k) * 8), py = Math.floor(rand(r, c, k + 9) * 10); dot(x, y, px, py, '#6fb3e0'); dot(x, y, px + 1, py, '#6fb3e0'); }
}
function landTile(x, y, r, c) {
  ctx.fillStyle = '#7aa860'; ctx.fillRect(x, y, CELL, CELL);
  for (let k = 0; k < 6; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 7) * 10), k % 2 ? '#5f8f48' : '#8fc46a');
}
function sandTile(x, y, r, c) {
  ctx.fillStyle = '#ecdcae'; ctx.fillRect(x, y, CELL, CELL);
  for (let k = 0; k < 5; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 3) * 10), '#d8c48f');
}
function ring(x, y, color, tickMark) {
  const cx = x + CELL * 0.78, cy = y + CELL * 0.22, rr = CELL * 0.17;
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = Math.max(2, CELL / 22); ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
  if (tickMark) { ctx.beginPath(); ctx.moveTo(cx - rr * 0.5, cy); ctx.lineTo(cx - rr * 0.1, cy + rr * 0.45); ctx.lineTo(cx + rr * 0.55, cy - rr * 0.4); ctx.stroke(); }
  else { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(cx, cy, rr * 0.45, 0, Math.PI * 2); ctx.fill(); }
}
function bridgeTile(x, y, isOpen) {
  // りょうがわの きし（いしがき）：はしが まわって いても みちが つづいて いるのが わかるように
  ctx.fillStyle = '#9e978a'; ctx.fillRect(x, y + CELL * 0.26, CELL * 0.14, CELL * 0.48); ctx.fillRect(x + CELL * 0.86, y + CELL * 0.26, CELL * 0.14, CELL * 0.48);
  ctx.fillStyle = '#b9b2a3';
  if (isOpen) ctx.fillRect(x + CELL * 0.32, y, CELL * 0.36, CELL); else ctx.fillRect(x, y + CELL * 0.32, CELL, CELL * 0.36);
  ctx.fillStyle = '#e53935';
  if (isOpen) { ctx.fillRect(x + CELL * 0.32, y, 2, CELL); ctx.fillRect(x + CELL * 0.68 - 2, y, 2, CELL); }
  else { ctx.fillRect(x, y + CELL * 0.32, CELL, 2); ctx.fillRect(x, y + CELL * 0.68 - 2, CELL, 2); }
  ctx.fillStyle = '#555046'; ctx.beginPath(); ctx.arc(x + CELL / 2, y + CELL / 2, CELL * 0.07, 0, Math.PI * 2); ctx.fill();
}
Object.assign(AGENT, TOWN.agents || {});
function drawAgent(pos = agent, kind = walking() ? 'walker' : (ST && ST.agent) || TOWN.agent) {
  const cx = pos.c * CELL + CELL / 2, cy = pos.r * CELL + CELL / 2;
  const col = crashed ? { W: '#b71c1c', Y: '#ff8a80', B: '#ffcdd2', A: '#ffffff', H: '#ff8a80', R: '#b71c1c', S: '#c62828', K: '#333333', F: '#ffcdd2', P: '#b71c1c' }
                      : { W: '#5a3d00', Y: '#ffd45a', B: '#2f7fc1', A: '#ffffff', H: '#f2cf6b', R: '#c0392b', S: '#3c5aa6', K: '#333333', F: '#f6d0a8', P: '#5a4a3a' };
<<<<<<< HEAD
  if (sideView() && kind === 'walker') kind = 'hiker';
  if (TOWN.agentFor) kind = TOWN.agentFor(kind) || kind;   // くしろ：タンチョウの ポーズ   // よこから みた やまでは よこむきの ひと
=======
  if (sideView() && kind === 'walker') kind = 'hiker';   // よこから みた やまでは よこむきの ひと
>>>>>>> 0fee1a698892d5b0235f6ac392be667a6edea799
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(sideView() ? 0 : pos.dir * Math.PI / 2);   // よこから みた やまでは たったまま
  ctx.fillStyle = pos === agent && !sideView() ? 'rgba(255,255,255,.25)' : 'rgba(0,0,0,0)';
  ctx.beginPath(); ctx.moveTo(-PX, -PX * 5); ctx.lineTo(PX, -PX * 5); ctx.lineTo(PX * 3, -CELL * 0.78); ctx.lineTo(-PX * 3, -CELL * 0.78); ctx.fill();
  AGENT[kind].forEach((row, py) => [...row].forEach((ch, px) => { if (col[ch]) { ctx.fillStyle = col[ch]; ctx.fillRect((px - 5) * PX, (py - 5) * PX, Math.ceil(PX), Math.ceil(PX)); } }));
  ctx.restore();
}
// うみの マスの となりの りく（うえ → した → ひだり → みぎ の じゅんに さがす）
function landNextTo(r, c) {
  for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
    const rr = r + dr, cc = c + dc;
    if (rr >= 0 && rr < N && cc >= 0 && cc < N && view[key(rr, cc)] === 'L') return { r: rr, c: cc, dr };
  }
  return null;
}
// いかだを あるく ステージで、のってきた ふねを とめる ばしょ（スタートの となりの うみ）
function mooring() {
  for (const [dr, dc, dir] of [[-1, 0, 1], [1, 0, 1], [0, -1, 0]]) {
    const r = START.r + dr, c = START.c + dc;
    if (inside(r, c) && TMAP[r][c] === '.') return { r, c, dir };
  }
  return null;
}
function draw() {
  tick++; PX = CELL / 10;
  ctx.clearRect(0, 0, 400, 400);
  const isOpen = viewTime < viewClose, bricks = [];
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const x = c * CELL, y = r * CELL, ch = view[key(r, c)];
    if (TOWN.drawCell) {   // まちごとの え（たかはま）
      TOWN.drawCell(x, y, ch, r, c);
      if (r === START.r && c === START.c) { ctx.fillStyle = 'rgba(255,224,102,.35)'; ctx.fillRect(x + 4, y + 4, CELL - 8, CELL - 8); }
      continue;
    }
    if ('.RHFrhqkcgxBw'.includes(ch)) seaTile(x, y, r, c);
    else if (ch === 'L') landTile(x, y, r, c);
    else sandTile(x, y, r, c);
    if (r === START.r && c === START.c) { ctx.fillStyle = 'rgba(255,224,102,.35)'; ctx.fillRect(x + 4, y + 4, CELL - 8, CELL - 8); }
    // 赤れんが（R）は りくの たてもの：その マスは まえの さんばし（quay）に して、たてものは となりの りくに かく
    const land = 'Rr'.includes(ch) ? landNextTo(r, c) : null;
    if (land) { const q = SPR.quay[0]; sprite(x, y, land.dr > 0 ? [...q].reverse() : q, SPR.quay[1]); bricks.push(land); }
    const sp = { R: land ? '' : 'brick', r: land ? '' : 'brick', H: 'pier', h: 'pier', w: 'walk', F: 'ferry', q: 'ferry', k: 'raft', c: 'raft', g: 'bottle', p: 'pine', n: 'sign', m: 'sign', G: 'flag' }[ch];
    if (sp) sprite(x, y, SPR[sp][0], SPR[sp][1]);
    if (ch === 'B') bridgeTile(x, y, isOpen);
    if ('rhq'.includes(ch)) ring(x, y, '#c0392b', false);
    if ('cm'.includes(ch)) ring(x, y, '#2e7d32', true);
  }
  for (const b of bricks) sprite(b.c * CELL, b.r * CELL, SPR.brick[0], SPR.brick[1]);
  ctx.strokeStyle = 'rgba(0,0,0,.12)'; ctx.lineWidth = 1;
  for (let i = 1; i < N; i++) {
    ctx.beginPath(); ctx.moveTo(i * CELL + .5, 0); ctx.lineTo(i * CELL + .5, 400); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * CELL + .5); ctx.lineTo(400, i * CELL + .5); ctx.stroke();
  }
  if (walking()) { const m = mooring(); if (m) { const keep = crashed; crashed = false; drawAgent(m, 'boat'); crashed = keep; } }   // のってきた ふね（とめてある）
  drawAgent();
  const box = document.getElementById('townCount');
  if (box && ST) {
    const orig = cellsOf(TMAP);
    const info = { done: doneCount(orig, view), total: targetsOf(orig), bag: viewBag, cap: ST.cap, v: window.PY_TOWN ? null : viewVar, time: viewTime,
      bridge: TMAP.some((r) => r.includes('B')) ? (isOpen ? 'open' : 'shut') : '', secret: ST.mode === 'bridge' && viewTime === 0, goal: ST.goal,
<<<<<<< HEAD
      side: sideView(), level: sideView() ? N - 2 - agent.r : 0, test: ST.mode === 'test', tk: viewTk, v2: viewVar };
=======
      side: sideView(), level: sideView() ? N - 2 - agent.r : 0, test: ST.mode === 'test' };
>>>>>>> 0fee1a698892d5b0235f6ac392be667a6edea799
    box.textContent = TOWN.status(info);
    box.className = (ST.goal === 'count' ? viewBag === ST.cap : info.done === info.total) ? 'done' : '';
  }
}
setInterval(() => { if (!timer) draw(); }, 150);

function resetTownView() {
  agent = { ...START }; view = cellsOf(TMAP); viewBag = 0; viewVar = 0; viewTime = 0; crashed = false;
  viewClose = ST.mode === 'bridge' ? 99 : (ST.close || 0);
  viewTk = tkInit(key(START.r, START.c));
}
// うごきの きろく 1こを がめんに うつす（おとも ならす）
function applyFrame(f, prevDir) {
  agent = { r: f.r, c: f.c, dir: f.dir };
  view = f.cells.split(''); viewBag = f.bag; viewVar = f.v; viewTime = f.time; viewClose = f.close; if (f.tk) viewTk = f.tk;
  if (['tree', 'sow', 'plant', 'cow', 'photo'].includes(f.event)) Sound.pick();
  if (f.event === 'rest' || f.event === 'day') Sound.wait();
  if (f.event === 'fly') Sound.crash();
  if (f.event === 'move') Sound.step();
  if (f.event === 'put' || f.event === 'look' || f.event === 'measure') Sound.pick();
  if (f.event === 'report') Sound.stamp();
  if (f.event === 'pose') Sound.check();
  if (f.event === 'turn') { if ((prevDir + 1) % 4 === f.dir) Sound.turnRight(); else Sound.turnLeft(); }
  if (f.event === 'stamp' || f.event === 'pray') Sound.stamp();
  if (f.event === 'climb') Sound.step();
  if (f.event === 'herb') Sound.pick();
  if (f.event === 'weed') Sound.check();
  if (f.event === 'check' || f.event === 'read') Sound.check();
  if (f.event === 'pick') Sound.pick();
  if (f.event === 'wait') Sound.wait();
  if (f.event === 'var') Sound.count();
  if (f.event === 'miss') Sound.miss();
  if (f.event === 'bump') { crashed = true; Sound.crash(); }
}

/* ========== 4. 効果音（Web Audio で その場で つくる） ========== */
const Sound = {
  ctx: null, master: null, muted: !!store.get('-muted'), foot: 0,
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      this.ctx = new AC(); this.master = this.ctx.createGain(); this.master.gain.value = 0.25; this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(type, f1, f2, len, delay = 0, vol = 1) {
    if (this.muted || !this.ctx) return;
    const tt = this.ctx.currentTime + delay, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f1, tt);
    if (f2 !== f1) o.frequency.exponentialRampToValueAtTime(f2, tt + len);
    g.gain.setValueAtTime(vol, tt); g.gain.exponentialRampToValueAtTime(0.001, tt + len);
    o.connect(g); g.connect(this.master); o.start(tt); o.stop(tt + len + 0.02);
  },
  noise(len, delay = 0, vol = 1, freq = 900) {
    if (this.muted || !this.ctx) return;
    const tt = this.ctx.currentTime + delay;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * len), this.ctx.sampleRate);
    const d = buf.getChannelData(0); for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource(), g = this.ctx.createGain(), lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = freq;
    g.gain.setValueAtTime(vol, tt); g.gain.exponentialRampToValueAtTime(0.001, tt + len);
    src.buffer = buf; src.connect(lp); lp.connect(g); g.connect(this.master); src.start(tt);
  },
  notes(list, type = 'square', vol = 0.6) { for (const [f, at, len] of list) this.tone(type, f, f, len, at, vol); },
  step()      { this.foot ^= 1; if (((ST && ST.agent) || TOWN.agent) === 'boat' && !walking()) this.noise(0.18, 0, 0.35, 500); else this.noise(0.07, 0, 0.45, this.foot ? 1200 : 900); },
  turnRight() { this.tone('triangle', 520, 880, 0.12, 0, 0.7); },
  turnLeft()  { this.tone('triangle', 880, 520, 0.12, 0, 0.7); },
  stamp()     { this.noise(0.05, 0, 0.6, 400); this.tone('square', 660, 660, 0.08, 0.05, 0.4); },
  check()     { this.notes([[988, 0, .07], [1319, .07, .14]], 'sine', 0.6); },
  pick()      { this.notes([[784, 0, .07], [1175, .07, .16]], 'square', 0.5); },
  wait()      { this.tone('square', 1500, 1500, 0.03, 0, 0.3); this.tone('square', 1100, 1100, 0.03, 0.25, 0.3); },
  count()     { this.tone('square', 1320, 1320, 0.05, 0, 0.35); },
  miss()      { this.tone('square', 200, 150, 0.25, 0, 0.6); },
  crash()     { this.noise(0.3, 0, 0.9); this.tone('square', 160, 70, 0.3, 0, 0.7); },
  clear()     { this.notes([[523, 0.2, .12], [659, 0.32, .12], [784, 0.44, .12], [1047, 0.56, .45]]); this.notes([[392, 0.56, .45], [659, 0.56, .45]], 'triangle', 0.5); },
  goalSoSo()  { this.notes([[784, 0.2, .12], [1047, 0.34, .25]]); },
  fail()      { this.notes([[392, 0, .16], [330, .18, .16], [262, .36, .35]], 'square', 0.5); },
  grandClear(){ this.notes([[523, 0.2, .1], [523, 0.32, .1], [523, 0.44, .1], [523, 0.56, .3], [415, 0.9, .3], [466, 1.2, .3], [523, 1.5, .15], [466, 1.7, .1], [523, 1.82, .7]]);
                this.notes([[262, 1.5, 1.0], [330, 1.5, 1.0], [392, 1.5, 1.0]], 'triangle', 0.4); },
  toggle() { this.muted = !this.muted; store.set('-muted', this.muted); return this.muted; }
};

/* ========== 5. Blockly の みため ========== */
const townTheme = Blockly.Theme.defineTheme('town-' + TOWN.id, {
  base: Blockly.Themes.Classic,
  blockStyles: {
    loop_blocks: { colourPrimary: COL.loop, colourSecondary: '#d89a4a', colourTertiary: '#7a4708' },
    math_blocks: { colourPrimary: '#5f6b7a', colourSecondary: '#8a96a5', colourTertiary: '#3c4652' }
  },
  componentStyles: {
    workspaceBackgroundColour: TOWN.wsBg, toolboxBackgroundColour: TOWN.wsTool, flyoutBackgroundColour: TOWN.wsFly,
    flyoutOpacity: 1, scrollbarColour: '#8aa0b5', insertionMarkerColour: '#ffe066'
  },
  fontStyle: { family: 'DotGothic16, monospace', size: 12 }
});

/* ========== 6. こたえの かたち（spec）→ Python の ぶん ==========
   spec：'f' 'r' 'l' 'U' 'D' 'LT' 'RT' 'stamp' 'check' 'pick' 'wait' 'read' 'call' 'set0' 'inc'
         ['rep', n, [...]]  ['if', [...]]（もし ゴミが あったら）  ['while', n, [...]]（かず が n より すくない あいだ）  ['until', [...]]（はしが とじるまで） */
const PY_CMD = { f: 'forward()', r: 'turn_right()', l: 'turn_left()', U: 'up()', D: 'down()', LT: 'left()', RT: 'right()',
  stamp: 'stamp()', check: 'check()', pick: 'pick_up()', wait: 'wait()', read: 'read_sign()', set0: 'count = 0', inc: 'count += 1',
  pray: 'pray()', herb: 'pick_herb()', weed: 'pull_weed()', cu: 'climb_up()', cd: 'climb_down()' };
// たかはま：['ifelse', 'herb'|'slope', [...], [...]]  ['top', [...]]（さんちょうに つくまで）  ['callp', n]（じぶんの ブロック(n)）  ['repn', [...]]（ひきすうの かずだけ）
const PY_COND = { trash: 'is_trash()', herb: 'is_herb()', slope: 'is_slope()' };
const JS_COND = { trash: 'isTrash()', herb: 'isHerb()', slope: 'isSlope()' };
<<<<<<< HEAD
// とかち：['ifc', じょうけん, [...], [...]]（もし〜なら … でなければ …。でなければの なかが ifc 1こ なら elif）
//         ['ifn', じょうけん, [...]]（もし〜なら）  ['untilc', じょうけん, [...]]（〜するまで）  ['wgt0', [...]]（count > 0 の あいだ）
Object.assign(PY_CMD, TOWN.pyCmd || {}); Object.assign(PY_COND, TOWN.pyCond || {});
Object.assign(JS_COND, TOWN.jsCond || {});
=======
>>>>>>> 0fee1a698892d5b0235f6ac392be667a6edea799
function specToPy(spec, def) {
  const out = [];
  const walk = (list, pad) => list.forEach((x) => {
    if (typeof x === 'string') { out.push(pad + (x === 'call' ? TOWN.pyDef + '()' : PY_CMD[x])); return; }
    const [k] = x;
    if (k === 'ifelse') { out.push(`${pad}if ${PY_COND[x[1]]}:`); walk(x[2], pad + '    '); out.push(`${pad}else:`); walk(x[3], pad + '    '); }
    if (k === 'top') { out.push(`${pad}while not at_top():`); walk(x[1], pad + '    '); }
    if (k === 'callp') out.push(`${pad}${TOWN.pyDef}(${x[1]})`);
    if (k === 'repn') { out.push(`${pad}for i in range(n):`); walk(x[1], pad + '    '); }
    if (k === 'rep') { out.push(`${pad}for i in range(${x[1]}):`); walk(x[2], pad + '    '); }
    if (k === 'if') { out.push(`${pad}if is_trash():`); walk(x[1], pad + '    '); }
    if (k === 'while') { out.push(`${pad}while count < ${x[1]}:`); walk(x[2], pad + '    '); }
    if (k === 'until') { out.push(`${pad}while not bridge_closed():`); walk(x[1], pad + '    '); }
    if (k === 'ifc') {
      let cur = x, kw = 'if';
      for (;;) {
        out.push(`${pad}${kw} ${PY_COND[cur[1]]}:`); walk(cur[2], pad + '    ');
        const el = cur[3];
        if (el.length === 1 && Array.isArray(el[0]) && el[0][0] === 'ifc') { cur = el[0]; kw = 'elif'; continue; }
        out.push(`${pad}else:`); walk(el, pad + '    '); break;
      }
    }
    if (k === 'ifn') { out.push(`${pad}if ${PY_COND[x[1]]}:`); walk(x[2], pad + '    '); }
    if (k === 'untilc') { out.push(`${pad}while not ${PY_COND[x[1]]}:`); walk(x[2], pad + '    '); }
    if (k === 'wgt0') { out.push(`${pad}while count > 0:`); walk(x[1], pad + '    '); }
  });
  if (def) { out.push(`def ${TOWN.pyDef}(${def.some((x) => Array.isArray(x) && x[0] === 'repn') ? 'n' : ''}):`); walk(def, '    '); out.push(''); }
  walk(spec, '');
  return out.join('\n') + '\n';
}
// spec → JavaScript（テストよう）
const JS_CMD = { f: 'forward()', r: 'turnRight()', l: 'turnLeft()', U: 'go(0)', D: 'go(2)', LT: 'go(3)', RT: 'go(1)',
  stamp: 'stamp()', check: 'check()', pick: 'pickUp()', wait: 'wait()', read: 'readSign()', set0: 'setCount(0)', inc: 'incCount()',
  pray: 'pray()', herb: 'pickHerb()', weed: 'pullWeed()', cu: 'climbUp()', cd: 'climbDown()' };
<<<<<<< HEAD
Object.assign(JS_CMD, TOWN.jsCmd || {});
=======
>>>>>>> 0fee1a698892d5b0235f6ac392be667a6edea799
function specToJs(spec, def) {
  const walk = (list) => list.map((x) => {
    if (typeof x === 'string') return x === 'call' ? 'callBlock("d");' : JS_CMD[x] + ';';
    const [k] = x;
    if (k === 'rep') return `for (let i=0;i<${x[1]};i++){loopGuard();${walk(x[2])}}`;
    if (k === 'if') return `if (isTrash()){${walk(x[1])}}`;
    if (k === 'while') return `while (countLess(${x[1]})){loopGuard();${walk(x[2])}}`;
    if (k === 'until') return `while (!bridgeClosed()){loopGuard();${walk(x[1])}}`;
    if (k === 'ifelse') return `if (${JS_COND[x[1]]}){${walk(x[2])}} else {${walk(x[3])}}`;
    if (k === 'top') return `while (!atTop()){loopGuard();${walk(x[1])}}`;
    if (k === 'callp') return `callBlock("d", ${x[1]});`;
    if (k === 'repn') return `for (let i=0;i<n;i++){loopGuard();${walk(x[1])}}`;
<<<<<<< HEAD
    if (k === 'ifc') return `if (${JS_COND[x[1]]}){${walk(x[2])}} else {${walk(x[3])}}`;
    if (k === 'ifn') return `if (${JS_COND[x[1]]}){${walk(x[2])}}`;
    if (k === 'untilc') return `while (!${JS_COND[x[1]]}){loopGuard();${walk(x[2])}}`;
    if (k === 'wgt0') return `while (countGt0()){loopGuard();${walk(x[1])}}`;
=======
>>>>>>> 0fee1a698892d5b0235f6ac392be667a6edea799
    return '';
  }).join('');
  return (def ? `defBlock("d", (n) => {${walk(def)}});` : '') + walk(spec);
}
