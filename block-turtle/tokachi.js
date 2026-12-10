/* =====================================================================
   🌾 とかちの データ（ステージ・ことば・まめちしき・え）
   北海道 十勝地方を めぐる：帯広 → はたけ → 十勝川の 魚道 → 豊頃町の 大津海岸 → 大樹町。
   「くりかえしの なかの くりかえし」「もし … でなければ もし …」「へんすうを くらべる」「かつ」「へんすうを へらす」を まなぶ。
   town-world.js の まえに よみこむ（GRADE：'sr'＝ふつう・'jr'＝やじるし）
   まめちしきの でどころ：北海道開発局 帯広開発建設部・農畜産業振興機構・北海道観光振興機構・北海道・内閣府 など（かいせつしょ の ほん に のせる）
   ちずの きごう：
     s=みち  S=スタート  G=ゴール  L=ぼうふうりん  W=さくもつの はたけ（はいれない）  H=いえ・えき  .=うみ
     p=なえぎの くい（うえると t）  f=たねを まく はたけ（まくと F）  1〜4=きょねんの さくもつ（こむぎ・てんさい・まめ・じゃがいも。うえると 5〜8）
     r=ぼくそう  u=うし（よぶと U）
     よこから みた うおみち（side）：M=コンクリートの だん  a=みず
     A=はれの そら  Y=くもりの そら  d=すなおか  k=すなはま  i=はれの ジュエリーアイス（とると I）  j=くもりの ジュエリーアイス
     うちゅう：いちばん うえの れつが 日づけ（D=はれ・かぜ よわい  E=はれ・かぜ つよい  K=くもり・かぜ よわい  Q=くもり・かぜ つよい）
               o=そら  n=くさはら  R=かっそうろ
   ===================================================================== */
// よこから みた うおみち（h＝れつごとの だんの たかさ、goal＝ゴールの れつ）
function tokachiSide(h, goal, size) {
  const n = size || 8, rows = [];
  for (let r = 0; r < n; r++) {
    let row = '';
    for (let c = 0; c < n; c++) {
      const top = n - 2 - h[c];
      row += r > top ? 'M' : r < top ? 'a' : c === 0 ? 'S' : c === goal ? 'G' : 'a';
    }
    rows.push(row);
  }
  return rows;
}
const TK_IF = ['ifc', 'crop1', ['plant2'], [['ifc', 'crop2', ['plant3'], [['ifc', 'crop3', ['plant4'], ['plant1']]]]]];
const TOWN = {
  id: 'tokachi', icons: ['🌾', '🚀'], agent: 'tractor', floor: 's', blocked: '.LWHd', targets: 'pf1234iu',
  colour: '#3f7d34', wsBg: '#15283a', wsTool: '#1d3a52', wsFly: '#264b66', pyDef: 'my_block',
  crops: ['wheat', 'beet', 'beans', 'potato'],
  done: { p: 't', f: 'F', 1: '6', 2: '7', 3: '8', 4: '5', i: 'I', u: 'U' },
  pyCmd: { ut: 'u_turn()', tree: 'plant_tree()', sow: 'sow()', cow: 'call_cow()', swim: 'swim()', rest: 'rest()', photo: 'photo()',
    launch: 'launch()', next: 'next_day()', cset5: 'count = 5', dec: 'count -= 1',
    plant1: "plant('wheat')", plant2: "plant('beet')", plant3: "plant('beans')", plant4: "plant('potato')" },
  jsCmd: { ut: 'uTurn()', tree: 'plantTree()', sow: 'sow()', cow: 'callCow()', swim: 'swim()', rest: 'rest()', photo: 'photo()',
    launch: 'launch()', next: 'nextDay()', cset5: 'setCount(5)', dec: 'decCount()',
    plant1: "plant('wheat')", plant2: "plant('beet')", plant3: "plant('beans')", plant4: "plant('potato')" },
  pyCond: { crop1: "last_year('wheat')", crop2: "last_year('beet')", crop3: "last_year('beans')", tired: 'power() < 2',
    icesun: 'is_ice() and is_sunny()', go: 'is_sunny() and is_calm()', launched: 'launched()' },
  jsCond: { crop1: "lastYear('wheat')", crop2: "lastYear('beet')", crop3: "lastYear('beans')", tired: '(power() < 2)',
    icesun: '(isIce() && isSunny())', go: '(isSunny() && isCalm())', launched: 'launched()' },
  str: {
    ja: {
      appTitle: typeof GRADE !== 'undefined' && GRADE === 'jr' ? 'やじるしで とかち' : 'とかち ひろびろ たんけん',
      pyTitle: 'Pythonで とかち',
      crops: ['こむぎ', 'てんさい', 'まめ', 'じゃがいも'],
      bUturn: '↩ Uターン（つぎの れつへ）', bTree: '🌲 なえぎを うえる', bSow: '🌱 たねを まく', bCow: '🐄 うしを よぶ', bClimb: '↗ だんを のぼる',
      bPlant: '🌾 うえる：%1', bIfCrop: 'もし きょねんが %1 なら', bElse: 'でなければ',
      bSwim: '🐟 およいで すすむ', bRest: '💤 プールで ひと いき（ちから 4 に）', bIfTired: 'もし 💪 ちから ＜ 2 なら',
      bPhoto: '📷 しゃしんを とる', bIfIce: 'もし 💎 こおりが ある なら', bIfSunny: 'もし ☀ はれ なら', bIfIceSun: 'もし 💎 こおりが ある かつ ☀ はれ なら',
      bIfGo: 'もし ☀ はれ かつ 🎐 かぜが よわい なら', bUntilLaunch: '🚀 うちあげ するまで くりかえす',
      bCset: '🔢 カウント を %1 に する', bDec: '🔢 カウント を 1 へらす', bUntilZero: '🔢 カウントが 0 に なるまで くりかえす',
      bLaunch: '🚀 うちあげ！', bNext: '📅 つぎの 日へ',
      defName: 'わたしの ブロック', bDef: '⭐ じぶんの ブロック「%1」を つくる', bCall: '⭐ じぶんの ブロック「%1」',
      blocked_sea: '🌊 うみに はいっちゃう！', blocked_L: '🌲 ぼうふうりんには はいれないよ', blocked_W: '🌾 さくもつの はたけに はいっちゃう！',
      blocked_H: '🏠 たてものには はいれないよ', blocked_d: '⛱ すなおかには のぼれないよ',
      uturnSide: '↩ Uターンは よこ むきの ときに しよう', noStake: '🌲 ここには なえぎを うえる くいが ないよ',
      noField: '🌱 ここは たねを まく はたけじゃ ないよ', sown: '🌱 ここは もう まいたよ', noCow: '🐄 ここには うしが いないよ',
      noPlot: '🌾 ここには うえる はたけが ないよ', sameCrop: '🌾 きょねんと おなじ さくもつだよ。りんさくの つぎを うえよう',
      wrongCrop: '🌾 りんさくの じゅんばん（こむぎ → てんさい → まめ → じゃがいも → こむぎ）と ちがうよ',
      tired: '🐟 サケが つかれて ながされちゃった（ちからが たりない）', restMany: '💤 やすみ すぎて おくれちゃった（やすめるのは 3かい まで）',
      cloudy: '☁ くもりだと きれいに うつらないよ', shot: '📷 ここは もう とったよ', noIce: '💎 ここには こおりが ないよ',
      noDays: '📅 うちあげ できる 日が おわっちゃった', badWeather: '🚀 この てんきでは うちあげ できないよ',
      noCount: '🔢 カウントダウン（5 から 0 まで）を してから うちあげよう', notLaunched: '🚀 まだ うちあげて いないよ',
      slopeUp: '↗ だんが あるよ。「だんを のぼる」を つかおう', slopeDown: '↘ だんが さがって いるよ', flat: '➡ たいらだよ。「みぎへ」で いこう',
      cliff: '🧱 だんが たかすぎて とびこえられないよ', tooDeep: '🧱 ふかすぎるよ',
      left: (n) => `まだ のこって いる ところが ${n}こ あるよ`, notGoal: '🚩 まだ ゴールに ついて いないよ',
      grand: '🏆 どんな ばあいでも クリア！ とかち マスター！'
    },
    en: {
      appTitle: typeof GRADE !== 'undefined' && GRADE === 'jr' ? 'Tokachi with Arrows' : 'Wide Tokachi Explorer',
      pyTitle: 'Python Tokachi',
      crops: ['wheat', 'sugar beet', 'beans', 'potatoes'],
      bUturn: '↩ U-turn (to the next row)', bTree: '🌲 plant a sapling', bSow: '🌱 sow seeds', bCow: '🐄 call the cow', bClimb: '↗ climb a step',
      bPlant: '🌾 plant %1', bIfCrop: 'if last year was %1', bElse: 'else',
      bSwim: '🐟 swim forward', bRest: '💤 rest in a pool (power back to 4)', bIfTired: 'if 💪 power < 2',
      bPhoto: '📷 take a photo', bIfIce: 'if there is 💎 ice here', bIfSunny: 'if it is ☀ sunny', bIfIceSun: 'if there is 💎 ice and it is ☀ sunny',
      bIfGo: 'if it is ☀ sunny and 🎐 calm', bUntilLaunch: '🚀 repeat until launched',
      bCset: '🔢 set count to %1', bDec: '🔢 count down by 1', bUntilZero: '🔢 repeat until count is 0',
      bLaunch: '🚀 launch!', bNext: '📅 next day',
      defName: 'my block', bDef: '⭐ make my block “%1”', bCall: '⭐ my block “%1”',
      blocked_sea: '🌊 That’s the sea!', blocked_L: '🌲 You can’t go into the windbreak.', blocked_W: '🌾 Don’t drive into the crops!',
      blocked_H: '🏠 You can’t go into a building.', blocked_d: '⛱ You can’t climb the sand dunes.',
      uturnSide: '↩ Make a U-turn when you face sideways.', noStake: '🌲 There is no stake for a sapling here.',
      noField: '🌱 This is not a field to sow.', sown: '🌱 You already sowed here.', noCow: '🐄 There is no cow here.',
      noPlot: '🌾 There is no field to plant here.', sameCrop: '🌾 That is the same crop as last year. Plant the next one in the rotation.',
      wrongCrop: '🌾 That is not the rotation order (wheat → sugar beet → beans → potatoes → wheat).',
      tired: '🐟 The salmon got tired and was washed back (not enough power).', restMany: '💤 Too many rests — too late! (3 rests at most)',
      cloudy: '☁ It’s cloudy, so the photo won’t look good.', shot: '📷 You already took a photo here.', noIce: '💎 There is no ice here.',
      noDays: '📅 No more launch days left.', badWeather: '🚀 You can’t launch in this weather.',
      noCount: '🔢 Count down from 5 to 0 before you launch.', notLaunched: '🚀 You haven’t launched yet.',
      slopeUp: '↗ There is a step. Use “climb a step”.', slopeDown: '↘ The step goes down.', flat: '➡ It’s flat. Use “right”.',
      cliff: '🧱 That step is too high to jump.', tooDeep: '🧱 It’s too deep.',
      left: (n) => `${n} place${n > 1 ? 's are' : ' is'} still left.`, notGoal: '🚩 You haven’t reached the goal yet.',
      grand: '🏆 It works every time! Tokachi master!'
    }
  },
  status(i) {
    const en = LANG === 'en', k = i.tk || {};
    if (ST && ST.power) return (en ? `💪 Power: ` : `💪 ちから：`) + '■'.repeat(k.p || 0) + '□'.repeat(Math.max(0, ST.power - (k.p || 0))) + (en ? `  💤 Rests: ${k.rests || 0} / 3` : `　💤 やすんだ かず：${k.rests || 0} / 3`);
    if (ST && ST.days) return (en ? `📅 Day ${(k.day || 0) + 1}　🔢 Count: ${i.v2}` : `📅 ${(k.day || 0) + 1}にちめ　🔢 カウント：${i.v2}`) + (k.launched ? (en ? '　🚀 Launched!' : '　🚀 うちあげ せいこう') : (i.test ? (en ? '　(the weather changes every run)' : '　（てんきは まいかい かわる）') : ''));
    if (i.side) return en ? `🐟 Step ${i.level}` : `🐟 ${i.level} だんめ`;
    const s = en ? `✅ Done: ${i.done} / ${i.total}` : `✅ できた ところ：${i.done} / ${i.total}`;
    return s + (i.test ? (en ? '　(changes every run)' : '　（まいかい かわる）') : '');
  },
  // その れつの そらが はれ か（ジュエリーアイスの ステージ）
  sunnyAt(cells, c) {
    for (let r = 0; r < N; r++) { const ch = cells[r * N + c]; if (ch === 'A') return true; if (ch === 'Y') return false; }
    return false;
  },
  // テストの ステージ：きょねんの さくもつ・そらと こおり・てんきを かえる
  randomMap(st) {
    const R = (n) => Math.floor(Math.random() * n);
    if (st.rnd === 'rot') return st.map.map((row) => row.startsWith('S') ? 'S' + Array.from({ length: row.length - 1 }, () => String(1 + R(4))).join('') : row);
    if (st.rnd === 'ice') {
      const n = st.map[0].length, sky = [], ice = [];
      for (let c = 0; c < n; c++) { sky.push(Math.random() < 0.6 ? 'A' : 'Y'); ice.push(c > 0 && Math.random() < 0.5); }
      const a = 1 + R(n - 1); let b = 1 + R(n - 1); if (b === a) b = a === n - 1 ? 1 : a + 1;
      ice[a] = ice[b] = true; sky[a] = 'Y'; sky[b] = 'A';
      return st.map.map((row) => {
        if (/^[AY]+$/.test(row)) return sky.join('');
        if (row.startsWith('S')) return 'S' + sky.slice(1).map((s, k) => ice[k + 1] ? (s === 'A' ? 'i' : 'j') : 'k').join('');
        return row;
      });
    }
    if (st.rnd === 'days') {
      const n = st.map[0].length, k = 1 + R(4), bad = 'EKQ', all = 'DEKQ';
      const days = Array.from({ length: n }, (_, d) => d === k ? 'D' : d < k ? bad[R(3)] : all[R(4)]).join('');
      return [days, ...st.map.slice(1)];
    }
    return st.map;
  },
  agents: {
    tractor: ['..........', '...RRRR...', '..KRRRRK..', '..KRRRRK..', '...RBBR...', '...RBBR...', 'KK.RRRR.KK', 'KK.RRRR.KK', 'KK.RRRR.KK', '..........'],
    salmon: ['..........', '..........', '.....RR...', 'P.RRRRRRR.', 'PPRFFFFRKR', 'PPRFFFFRRR', 'P.RRRRRRR.', '.....R....', '..........', '..........'],
    rocket: ['....AA....', '...AAAA...', '...ABBA...', '...AAAA...', '...AAAA...', '..RAAAAR..', '.RRAAAARR.', '.R.AAAA.R.', '....YY....', '...Y..Y...']
  },
  // え（1マス 10×10 ドット）。sprite / dot / seaTile / sandTile / ring は town-world.js
  drawCell(x, y, ch, r, c) {
    const P = {
      larch: [['....GG....', '...GGGG...', '....GG....', '..GGGGGG..', '...GGGG...', '.GGGGGGGG.', '..GGGGGG..', 'GGGGGGGGGG', '....TT....', '....TT....'], { G: '#2f6b3a', T: '#6b4a2b' }],
      sapling: [['..........', '..........', '....GG....', '...GGGG...', '....GG....', '..GGGGGG..', '....TT....', '....TT....', '..BBBBBB..', '..........'], { G: '#4f9a3c', T: '#6b4a2b', B: '#7a5a3a' }],
      stake: [['..........', '...TRRR...', '...TRRRR..', '...TRRR...', '...T......', '...T......', '...T......', '...T......', '..BBB.....', '..........'], { T: '#7a5230', R: '#e85d3a', B: '#5a3d1a' }],
      house: [['..........', '....RR....', '..RRRRRR..', '.RRRRRRRR.', '..WWWWWW..', '..WDWWWW..', '..WDWWBW..', '..WWWWBW..', '..WWWWWW..', '..........'], { R: '#5b6f8a', W: '#f3efe4', D: '#8cc3ee', B: '#5b6f8a' }],
      flag: [['..PBBBB...', '..PBBBBB..', '..PBBBB...', '..P.......', '..P.......', '..P.......', '..P.......', '.PPP......', '..........', '..........'], { P: '#333333', B: '#1e63b5' }],
      wheat: [['....Y.....', '...YYY....', '....Y.Y...', '...YYYYY..', '....Y.Y...', '...YYYY...', '....S.....', '....S.....', '....S.....', '..........'], { Y: '#e9c46a', S: '#8a6a1a' }],
      beet: [['..L....L..', '.LLL..LLL.', '..LLLLLL..', '....LL....', '...WWWW...', '...WWWW...', '....WW....', '....WW....', '.....W....', '..........'], { L: '#5faa3c', W: '#f4efe2' }],
      beans: [['..........', '......LL..', '....LLLL..', '..GGGGL...', '.GgGgGgG..', '.GGGGGGG..', '..GGGGG...', '..........', '..........', '..........'], { L: '#3f8a2a', G: '#8cc152', g: '#c2e08f' }],
      potato: [['..........', '..........', '...BBBB...', '..BBBBBB..', '.BBKBBBBB.', '.BBBBBKBB.', '..BBBBBB..', '...BBBB...', '..........', '..........'], { B: '#c8995c', K: '#5a3d1a' }],
      cow: [['..........', 'KK........', '.WWWKKWWW.', '.WWKKWWWWW', '.WWWWWKKWW', '..WWWWWWW.', '..K.K..K.K', '..K.K..K.K', '..........', '..........'], { W: '#ffffff', K: '#333333' }],
      sun: [['....Y.....', '.Y.....Y..', '...YYYY...', '..YYYYYY..', 'Y.YYYYYY.Y', '..YYYYYY..', '...YYYY...', '.Y.....Y..', '....Y.....', '..........'], { Y: '#ffc83a' }],
      cloud: [['..........', '..........', '...WWW....', '..WWWWWW..', '.WWWWWWWW.', 'WWWWWWWWWW', '.GGGGGGGG.', '..........', '..........', '..........'], { W: '#f2f4f7', G: '#aab4be' }],
      ice: [['..........', '..........', '....CC....', '...CWCC...', '..CCWCCC..', '.CCCCWCCC.', '..CCCCCC..', '...CCCC...', '..........', '..........'], { C: '#bfe9fb', W: '#ffffff' }],
      pad: [['..........', '.GGGGGGGG.', '.G......G.', '.G......G.', '.G......G.', '.G......G.', '.G......G.', '.G......G.', '.GGGGGGGG.', '..........'], { G: '#e0a000' }]
    };
    const put = (k) => sprite(x, y, P[k][0], P[k][1]);
    const fill = (col) => { ctx.fillStyle = col; ctx.fillRect(x, y, CELL, CELL); };
    const tiny = (txt, col, yy) => { ctx.fillStyle = col; ctx.font = `bold ${Math.max(8, Math.round(CELL / 5))}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText(txt, x + CELL / 2, y + yy); ctx.textAlign = 'start'; };
    if (ST && ST.side) {   // よこから みた うおみち
      if (ch === 'M') {
        const top = r === 0 || view[key(r - 1, c)] !== 'M';
        fill('#9aa3ab');
        for (let k = 0; k < 4; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 4) * 10), '#858e96');
        if (top) { ctx.fillStyle = '#6b737a'; ctx.fillRect(x, y, CELL, CELL * 0.15); }
        return;
      }
      fill('#5fa8d8');
      for (let k = 0; k < 2; k++) dot(x, y, Math.floor(rand(r, c, k) * 9), Math.floor(rand(r, c, k + 2) * 9), '#9fd2f0');
      if (ch === 'G') put('flag');
      return;
    }
    if (ST && ST.days && r === 0) {   // 日づけの れつ
      const sunny = 'DE'.includes(ch), windy = 'EQ'.includes(ch);
      fill(sunny ? '#bfe3f5' : '#c9d3dc'); put(sunny ? 'sun' : 'cloud');
      tiny((LANG === 'en' ? 'Day ' : '') + (c + 1) + (LANG === 'en' ? '' : 'にち'), '#0b2238', CELL * 0.22);
      tiny(windy ? (LANG === 'en' ? 'windy' : 'つよい') : (LANG === 'en' ? 'calm' : 'よわい'), windy ? '#a11d14' : '#1b5e20', CELL * 0.95);
      if (viewTk && viewTk.day === c) { ctx.strokeStyle = '#ffd400'; ctx.lineWidth = Math.max(3, CELL / 12); ctx.strokeRect(x + 2, y + 2, CELL - 4, CELL - 4); }
      return;
    }
    if (ch === '.') { seaTile(x, y, r, c); return; }
    if (ch === 'L') { fill('#b7d39a'); put('larch'); return; }
    if (ch === 'W') { fill('#d9c46a'); for (let k = 0; k < 10; k += 2) { ctx.fillStyle = '#c2ab4f'; ctx.fillRect(x + k * PX, y, PX, CELL); } return; }
    if (ch === 'H') { fill('#d9ccae'); put('house'); return; }
    if (ch === 'A') { fill('#bfe3f5'); put('sun'); return; }
    if (ch === 'Y') { fill('#c9d3dc'); put('cloud'); return; }
    if (ch === 'd') { fill('#e9dcb5'); for (let k = 0; k < 4; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 3) * 10), '#8fae5a'); return; }
    if (ch === 'o') { fill('#cfe9f7'); return; }
    if (ch === 'n') { fill('#9cc56b'); for (let k = 0; k < 4; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 3) * 10), '#7fae52'); return; }
    if (ch === 'R') { fill('#8d8d8d'); ctx.fillStyle = '#ffffff'; for (let k = 0; k < 10; k += 4) ctx.fillRect(x + k * PX, y + CELL * 0.45, PX * 2, PX); return; }
    if ('fF'.includes(ch)) {
      fill('#8a6a4a'); ctx.fillStyle = '#6f5238'; for (let k = 1; k < 10; k += 3) ctx.fillRect(x, y + k * PX, CELL, PX);
      if (ch === 'F') for (let k = 0; k < 6; k++) dot(x, y, 1 + (k % 3) * 3, 2 + Math.floor(k / 3) * 4, '#7ccf4a');
      return;
    }
    if ('12345678'.includes(ch)) {
      fill('#a68661');
      const n = Number(ch);
      if (n <= 4) {
        ctx.globalAlpha = 0.35; put(['wheat', 'beet', 'beans', 'potato'][n - 1]); ctx.globalAlpha = 1;
        tiny(LANG === 'en' ? 'last yr' : 'きょねん', '#ffffff', CELL * 0.22); tiny(t('crops')[n - 1], '#ffffff', CELL * 0.92);
      } else { put(['wheat', 'beet', 'beans', 'potato'][n - 5]); ring(x, y, '#2e7d32', true); }
      return;
    }
    if ('ruU'.includes(ch)) { fill('#9cc56b'); if (ch !== 'r') put('cow'); if (ch === 'U') ring(x, y, '#2e7d32', true); return; }
    if ('kijI'.includes(ch)) { fill('#d9c9a0'); for (let k = 0; k < 4; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 3) * 10), '#c4b285'); if (ch !== 'k') put('ice'); if (ch === 'I') ring(x, y, '#2e7d32', true); return; }
    fill('#e6dcc3'); for (let k = 0; k < 3; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 3) * 10), '#d4c8a8');
    if (ST && ST.days && r === START.r && c === START.c) put('pad');
    if (ch === 'p') put('stake');
    if (ch === 't') { put('sapling'); ring(x, y, '#2e7d32', true); }
    if (ch === 'G') put('flag');
  },
  facts: [
    { title: '晩成社と 十勝の かいたく', text: '1883年（明治16年）、北海道を ひらく ために つくられた「晩成社」が 帯広に うつりすみ、十勝の 内陸の かいたくが はじまった。リーダーの 依田勉三は「十勝開拓の父」と よばれる。',
      en: { title: 'Banseisha and the opening of Tokachi', text: 'In 1883, the Banseisha company, set up to open up Hokkaido, settled in Obihiro, and farming of inland Tokachi began. Its leader, Yoda Benzō, is called “the father of Tokachi’s settlement”.' } },
    { title: '防風林', text: 'はたけの まわりに ならぶ 木の 列が「防風林」。木の 高さの 10〜20ばいの はんいで 風を 3〜5わり ほど よわめ、さくもつが たおれたり 土が とばされたり するのを ふせぐ。',
      en: { title: 'Windbreaks', text: 'The rows of trees around the fields are windbreaks. Over a distance of 10 to 20 times the trees’ height, they cut the wind by about 30–50%, so crops don’t fall over and soil doesn’t blow away.' } },
    { title: 'パッチワークの けしき', text: '十勝の はたけが ごばんの めの ように ならぶのは、明治時代の かいたくで きめられた「殖民地区画」が もとに なって いる。いろの ちがう はたけと 防風林が パッチワークの ような けしきを つくる。',
      en: { title: 'A patchwork landscape', text: 'Tokachi’s fields line up like a grid because of the land plots laid out when the area was settled in the Meiji era. Fields of different colours and the windbreaks make a patchwork-like landscape.' } },
    { title: '畑作4品と りんさく', text: '十勝の はたけでは、小麦・てんさい・豆・じゃがいもを 年ごとに かえて うえる「りんさく」を して いる。土の えいようの かたよりや びょうきを ふせぐ ためだ。てんさいは さとうの げんりょう。',
      en: { title: 'Four crops in rotation', text: 'Farmers in Tokachi change the crop in each field every year, rotating wheat, sugar beet, beans and potatoes. This keeps the soil healthy and prevents disease. Sugar beet is used to make sugar.' } },
    { title: '十勝川の サケと 魚道', text: '十勝川は 大雪山の 十勝岳から 流れ出し、豊頃町で 太平洋に そそぐ 長さ 156kmの 大きな 川。秋には サケが 川を のぼる。幕別町の 千代田新水路（2007年 完成）には だんだんの「階段式魚道」と、魚が のぼる ようすを 見られる 魚道観察室が ある。',
      en: { title: 'Salmon and the fish ladder', text: 'The Tokachi River, 156 km long, flows from Mt. Tokachi in the Daisetsu Mountains to the Pacific at Toyokoro. In autumn, salmon swim up it. The Chiyoda new channel in Makubetsu (finished in 2007) has a step-type fish ladder and a room where you can watch the fish swim up.' } },
    { title: 'ジュエリーアイス', text: '十勝川の こおりが 海に ながれ出て 波に みがかれ、豊頃町の 大津海岸に うちあげられた もの。日の ひかりで 宝石の ように かがやく。見られるのは 1月なかば〜2月ごろの みじかい あいだ。',
      en: { title: 'Jewelry Ice', text: 'Ice from the Tokachi River flows out to sea, is polished by the waves and washes up on Ōtsu Beach in Toyokoro. It sparkles like jewels in the sunlight. You can see it only for a short time, from mid-January to about February.' } },
    { title: '北海道スペースポート', text: '大樹町は 1985年から「宇宙のまちづくり」を すすめ、2021年に 民間が つかえる 宇宙港「北海道スペースポート」を ひらいた。東と 南が 海に ひらけ、「十勝晴れ」と よばれる はれの 多い てんきも うちあげに むいて いる。',
      en: { title: 'Hokkaido Spaceport', text: 'Taiki Town has worked on “building a space town” since 1985, and in 2021 it opened Hokkaido Spaceport, a spaceport that companies can use. It faces the sea to the east and south, and the many clear days, called “Tokachi-bare”, are good for rocket launches.' } },
    { title: 'ナイタイ高原牧場', text: '上士幌町に ある、ひろさ 1,700ヘクタールの 日本一 ひろい 公共牧場。1972年に 国の 事業で できた。夏には あずかった やく 2,000とうの 牛が 草を たべて すごす。',
      en: { title: 'Naitai Highland Ranch', text: 'In Kamishihoro, this 1,700-hectare ranch is the largest public ranch in Japan. It was built by a national project in 1972. In summer, about 2,000 cows looked after here spend their days eating grass.' } }
  ],
  levels: {
    /* ----- ふつう（ブロック・まえに すすむ と むきを かえる） ----- */
    sr: [
      { title: 'ステージ1　帯広から はたけへ',
        en: { title: 'Stage 1: From Obihiro to the farm', text: 'Drive the tractor from the town along the road to the field gate 🚩.', hint: 'forward ×3 → turn left → forward ×2 → turn right → forward ×2' },
        text: 'おびひろの まちから トラクターで、むぎばたけの あいだの みちを とおって はたけの いりぐち 🚩 へ。',
        hint: 'まえに すすむ 3かい → ひだりを むく → まえに すすむ 2かい → みぎを むく → まえに すすむ 2かい',
        map: ['LLLLLLLL', 'LLLLLLLL', 'WWWWWWWW', 'WWWssGWW', 'WWWsWWWW', 'SsssWWWW', 'HHHWWWWW', 'LLLLLLLL'], dir: 1, goal: 'tour', limit: 9,
        blocks: ['tw_forward', 'tw_right', 'tw_left'], spec: ['f', 'f', 'f', 'l', 'f', 'f', 'r', 'f', 'f'], fact: 0 },
      { title: 'ステージ2　ぼうふうりんの なえぎ',
        en: { title: 'Stage 2: Windbreak saplings', text: 'Plant a larch sapling 🌲 at each of the 3 stakes. Find the part that repeats.', hint: 'repeat 3 (forward → plant → forward) → forward' },
        text: '3つの くいの ところに カラマツの なえぎ 🌲 を うえよう。おなじ うごきを くりかえそう。',
        hint: '3かい くりかえす（すすむ → うえる → すすむ）→ すすむ',
        map: ['WWWWWWWW', 'WWWWWWWW', 'LLLLLLLL', 'SpspspsG', 'WWWWWWWW', 'WWWWWWWW', 'WWWWWWWW', 'LLLLLLLL'], dir: 1, goal: 'tour', limit: 5,
        blocks: ['tw_forward', 'tw_tree', 'controls_repeat_ext'], spec: [['rep', 3, ['f', 'tree', 'f']], 'f'], fact: 1 },
      { title: 'ステージ3　パッチワークの はたけ',
        en: { title: 'Stage 3: The patchwork field', text: 'Sow seeds 🌱 in all 3 rows × 6 squares. After each row, make a “U-turn”. Put a loop inside a loop!', hint: 'repeat 3 (repeat 6 (forward → sow) → U-turn)' },
        text: '3れつ × 6マスの はたけに たね 🌱 を まこう。1れつ まいたら「Uターン」。くりかえしの なかに くりかえしを いれよう。',
        hint: '3かい くりかえす（6かい くりかえす（すすむ → まく）→ Uターン）',
        map: ['WWWWWWWW', 'LLLLLLLL', 'Sffffffs', 'sffffffs', 'sffffffs', 'LLLLLLLG', 'WWWWWWWW', 'WWWWWWWW'], dir: 1, goal: 'tour', limit: 5,
        blocks: ['tw_forward', 'tw_sow', 'tw_uturn', 'controls_repeat_ext'], spec: [['rep', 3, [['rep', 6, ['f', 'sow']], 'ut']]], fact: 2 },
      { title: 'ステージ4　りんさくで うえよう',
        en: { title: 'Stage 4: Crop rotation', text: 'Plant the next crop after last year’s: wheat → sugar beet → beans → potatoes → wheat. Last year’s crops change every run, so use “if … else if …”. Tested on 20 farms!', hint: 'repeat 7 (forward → if last year was wheat: plant sugar beet, else if sugar beet: beans, else if beans: potatoes, else: wheat)' },
        text: 'きょねんの さくもつの つぎを うえよう：こむぎ → てんさい → まめ → じゃがいも → こむぎ。きょねんの さくもつは まいかい かわるので「もし … でなければ もし …」で えらぼう。20この はたけで テストするよ！',
        hint: '7かい くりかえす（すすむ → もし きょねんが こむぎ なら［てんさい］でなければ もし てんさい なら［まめ］でなければ もし まめ なら［じゃがいも］でなければ［こむぎ］）',
        map: ['LLLLLLLL', 'WWWWWWWW', 'WWWWWWWW', 'S3124132', 'WWWWWWWW', 'WWWWWWWW', 'LLLLLLLL', 'WWWWWWWW'], dir: 1, goal: 'tour', mode: 'test', rnd: 'rot', limit: 9,
        blocks: ['tw_forward', 'tw_plant', 'controls_repeat_ext', 'tw_ifelse_crop'], spec: [['rep', 7, ['f', TK_IF]]], fact: 3 },
      { title: 'ステージ5　サケの ぼうけん（十勝川の 魚道）',
        en: { title: 'Stage 5: Salmon on the fish ladder', text: 'Help the salmon 🐟 swim up the fish ladder. Flat costs 1 power, jumping a step costs 2. Rest in a pool only when power is less than 2 (3 rests at most).', hint: 'repeat 7 (if power < 2: rest → swim forward)' },
        text: 'サケ 🐟 が だんだんの 魚道を のぼって 川の 上流へ。たいらは ちから 1、だんを とびこえるのは ちから 2。ちからが 2より すくない ときだけ プールで ひと いき いれよう（やすめるのは 3かい まで）。',
        hint: '7かい くりかえす（もし ちから ＜ 2 なら［やすむ］→ およいで すすむ）',
        map: tokachiSide([0, 0, 1, 1, 2, 2, 3, 3], 7), side: true, power: 4, agent: 'salmon', dir: 1, goal: 'tour', limit: 4,
        blocks: ['tw_swim', 'tw_rest', 'controls_repeat_ext', 'tw_if_tired'], spec: [['rep', 7, [['ifn', 'tired', ['rest']], 'swim']]], fact: 4 },
      { title: 'ステージ6　ジュエリーアイスを とろう',
        en: { title: 'Stage 6: Photograph the Jewelry Ice', text: 'Walk along the beach and photograph the Jewelry Ice 💎. A photo only looks good where there is ice AND it is sunny. The sky and the ice change every run. Tested on 20 beaches!', hint: 'repeat 7 (forward → if there is ice and it is sunny: take a photo)' },
        text: 'はまべを あるいて ジュエリーアイス 💎 の しゃしんを とろう。こおりが ある「かつ」はれて いる ときだけ きれいに うつる。そらも こおりも まいかい かわるよ。20この はまで テストするよ！',
        hint: '7かい くりかえす（すすむ → もし こおりが ある かつ はれ なら［とる］）',
        map: ['AAYAYAAA', 'dddddddd', 'dddddddd', 'Skjkjiki', 'kkkkkkkk', '........', '........', '........'], agent: 'walker', dir: 1, goal: 'tour', mode: 'test', rnd: 'ice', limit: 4,
        blocks: ['tw_forward', 'tw_photo', 'controls_repeat_ext', 'tw_if_ice', 'tw_if_sunny', 'tw_if_icesun'], spec: [['rep', 7, ['f', ['ifn', 'icesun', ['photo']]]]], fact: 5 },
      { title: 'ステージ7　大樹町から うちあげ',
        en: { title: 'Stage 7: Launch from Taiki', text: 'Wait for a day that is sunny AND calm, count down from 5 to 0, then launch 🚀. The top row shows the days (the word at the bottom is the wind: windy / calm). The weather changes every run. Tested on 20 weeks!', hint: 'repeat until launched (if sunny and calm: set count to 5 → repeat until count is 0 (count down by 1) → launch!  else: next day)' },
        text: 'はれて「かつ」かぜが よわい 日を まって、5 から 0 まで カウントダウン して うちあげ 🚀。いちばん うえの れつが 日づけ（したの もじが かぜ：つよい／よわい）。てんきは まいかい かわるよ。20しゅうかんで テストするよ！',
        hint: 'うちあげ するまで くりかえす（もし はれ かつ かぜが よわい なら［カウントを 5 に する → カウントが 0 に なるまで くりかえす（1 へらす）→ うちあげ］でなければ［つぎの 日へ］）',
        map: ['QEKDEQDK', 'oooooooo', 'oooooooo', 'oooooooo', 'nnnnnnn.', 'nnnSnnn.', 'RRRRRRn.', '........'], days: true, agent: 'rocket', dir: 0, goal: 'tour', mode: 'test', rnd: 'days', limit: 7,
        blocks: ['tw_until_launch', 'tw_ifelse_go', 'tw_cset', 'tw_until_zero', 'tw_dec', 'tw_launch', 'tw_next'],
        spec: [['untilc', 'launched', [['ifc', 'go', ['cset5', ['wgt0', ['dec']], 'launch'], ['next']]]]], fact: 6 }
    ],
    /* ----- やじるし（ていがくねん） ----- */
    jr: [
      { title: 'ステージ1　はたけへ いこう',
        en: { title: 'Stage 1: To the farm', text: 'Go right ➡ 2 times and up ⬆ 2 times to the flag 🚩.', hint: 'right ×2 → up ×2' },
        text: '「みぎへ ➡」を 2かい、「うえへ ⬆」を 2かい。はた 🚩 まで いこう。',
        hint: 'みぎへ 2つ → うえへ 2つ',
        map: ['LLLLL', 'WWGWW', 'WWsWW', 'SssWW', 'HHHLL'], dir: 1, goal: 'tour',
        blocks: ['tw_up', 'tw_goright'], spec: ['RT', 'RT', 'U', 'U'], fact: 0 },
      { title: 'ステージ2　なえぎを うえよう',
        en: { title: 'Stage 2: Plant saplings', text: 'Plant a sapling 🌲 at each of the 3 stakes, then go to the flag. Use a loop.', hint: 'repeat 3 (right → plant) → right' },
        text: '3つの くいに なえぎ 🌲 を うえて、はたまで いこう。くりかえしを つかおう。',
        hint: '3かい くりかえす（みぎへ → うえる）→ みぎへ',
        map: ['WWWWW', 'WWWWW', 'SpppG', 'LLLLL', 'WWWWW'], dir: 1, goal: 'tour', limit: 4,
        blocks: ['tw_goright', 'tw_tree', 'controls_repeat_ext'], spec: [['rep', 3, ['RT', 'tree']], 'RT'], fact: 1 },
      { title: 'ステージ3　ぼくじょうの うし',
        en: { title: 'Stage 3: Cows at the ranch', text: 'At the ranch, call the 2 cows 🐄 and go to the flag. Find the part that repeats.', hint: 'repeat 2 (right → call → right)' },
        text: 'ぼくじょうで 2とうの うし 🐄 を よんで、はたまで いこう。おなじ うごきを みつけよう。',
        hint: '2かい くりかえす（みぎへ → よぶ → みぎへ）',
        map: ['LLLLL', 'rrrrr', 'SuruG', 'rrrrr', 'LLLLL'], dir: 1, goal: 'tour', limit: 4,
        blocks: ['tw_goright', 'tw_cow', 'controls_repeat_ext'], spec: [['rep', 2, ['RT', 'cow', 'RT']]], fact: 7 },
      { title: 'ステージ4　サケの 魚道',
        en: { title: 'Stage 4: The fish ladder', text: 'Help the salmon 🐟 climb ↗ the steps and swim right ➡ to the flag 🚩.', hint: 'repeat 2 (climb → right)' },
        text: 'サケ 🐟 が「だんを のぼる ↗」と「みぎへ ➡」で はた 🚩 まで。',
        hint: '2かい くりかえす（のぼる → みぎへ）',
        map: tokachiSide([0, 1, 1, 2, 2], 4, 5), side: true, agent: 'salmon', dir: 1, goal: 'tour', limit: 3,
        blocks: ['tw_goright', 'tw_climb', 'controls_repeat_ext'], spec: [['rep', 2, ['cu', 'RT']]], fact: 4 },
      { title: 'ステージ5　ジュエリーアイスを とろう',
        en: { title: 'Stage 5: Jewelry Ice', text: 'Take a photo 📷 of all 4 pieces of ice 💎 with a loop.', hint: 'repeat 4 (right → take a photo)' },
        text: 'こおり 💎 を 4つ ぜんぶ しゃしんに とろう 📷。くりかえしで まとめよう。',
        hint: '4かい くりかえす（みぎへ → しゃしんを とる）',
        map: ['AAAAA', 'ddddd', 'Siiii', 'kkkkk', '.....'], agent: 'walker', dir: 1, goal: 'tour', limit: 3,
        blocks: ['tw_goright', 'tw_photo', 'controls_repeat_ext'], spec: [['rep', 4, ['RT', 'photo']]], fact: 5 }
    ]
  },
  py: [
    { title: 'ステージ1　forward() で はたけへ',
      en: { title: 'Stage 1: forward() to the farm', text: 'Drive to the field gate with forward(), turn_left() and turn_right().', hint: 'forward() ×3 → turn_left() → forward() ×2 → turn_right() → forward() ×2' },
      text: 'forward()・turn_left()・turn_right() で はたけの いりぐちへ。', hint: 'forward() ×3 → turn_left() → forward() ×2 → turn_right() → forward() ×2',
      blocks: ['w_forward', 'w_turn_right', 'w_turn_left'], start: 'forward()\n', startEn: 'forward()\n' },
    { title: 'ステージ2　for で なえぎ',
      en: { title: 'Stage 2: for and saplings', text: 'plant_tree() at the 3 stakes. Use for for the part that repeats.', hint: 'for i in range(3): forward(), plant_tree(), forward() → forward()' },
      text: '3つの くいで plant_tree()。くりかえす ところを for で かこう。', hint: 'for i in range(3): の なかで forward() plant_tree() forward() → さいごに forward()',
      blocks: ['w_forward', 'w_plant_tree', 'w_repeat'], start: 'for i in range(3):\n    forward()\n', startEn: 'for i in range(3):\n    forward()\n' },
    { title: 'ステージ3　for の なかに for',
      en: { title: 'Stage 3: for inside for', text: 'sow() in 3 rows × 6 squares. Put a for loop inside a for loop, and u_turn() after each row.', hint: 'for row in range(3): for i in range(6): forward(), sow() → u_turn()' },
      text: '3れつ × 6マスで sow()。for の なかに for を いれて、1れつ ごとに u_turn()。', hint: 'for row in range(3): の なかに for i in range(6): forward() sow()、そのあと u_turn()',
      blocks: ['w_forward', 'w_sow', 'w_u_turn', 'w_repeat'], start: 'for row in range(3):\n    for i in range(6):\n        forward()\n', startEn: 'for row in range(3):\n    for i in range(6):\n        forward()\n' },
    { title: 'ステージ4　if ・ elif ・ else',
      en: { title: 'Stage 4: if / elif / else', text: 'Check last_year(...) and plant(...) the next crop: wheat → beet → beans → potato → wheat. Tested on 20 farms!', hint: "if last_year('wheat'): plant('beet')  elif last_year('beet'): plant('beans')  elif last_year('beans'): plant('potato')  else: plant('wheat')" },
      text: 'last_year(...) で きょねんを しらべて、つぎの さくもつを plant(...)：wheat → beet → beans → potato → wheat。20この はたけで テストするよ！', hint: "if last_year('wheat'): plant('beet')  elif last_year('beet'): plant('beans')  elif last_year('beans'): plant('potato')  else: plant('wheat')",
      blocks: ['w_forward', 'w_plant', 'w_repeat', 'w_if_last_year', 'w_ifelse_last_year'], start: 'for i in range(7):\n    forward()\n', startEn: 'for i in range(7):\n    forward()\n' },
    { title: 'ステージ5　if power() < 2:',
      en: { title: 'Stage 5: if power() < 2:', text: 'Compare the salmon’s power with a number. If power() < 2, rest() before you swim().', hint: 'for i in range(7): if power() < 2: rest()  then swim()' },
      text: 'サケの ちからを かずと くらべよう。power() < 2 なら rest() してから swim()。', hint: 'for i in range(7): の なかで if power() < 2: rest()、そのあと swim()',
      blocks: ['w_swim', 'w_rest', 'w_repeat', 'w_if_power_low'], start: 'for i in range(7):\n    swim()\n', startEn: 'for i in range(7):\n    swim()\n' },
    { title: 'ステージ6　and（かつ）',
      en: { title: 'Stage 6: and', text: 'photo() only where is_ice() and is_sunny() are both true. Tested on 20 beaches!', hint: 'for i in range(7): forward(), if is_ice() and is_sunny(): photo()' },
      text: 'is_ice() と is_sunny() の りょうほうが ほんとうの ときだけ photo()。20この はまで テストするよ！', hint: 'for i in range(7): の なかで forward()、if is_ice() and is_sunny(): photo()',
      blocks: ['w_forward', 'w_photo', 'w_repeat', 'w_if_is_ice', 'w_if_is_sunny', 'w_if_ice_sunny'], start: 'for i in range(7):\n    forward()\n', startEn: 'for i in range(7):\n    forward()\n' },
    { title: 'ステージ7　カウントダウン',
      en: { title: 'Stage 7: Countdown', text: 'Wait for a sunny and calm day. Then set count = 5, count down while count > 0, and launch(). Tested on 20 weeks!', hint: 'while not launched(): if is_sunny() and is_calm(): count = 5, while count > 0: count -= 1, launch()  else: next_day()' },
      text: 'はれて かぜが よわい 日を まって、count = 5 から count > 0 の あいだ count -= 1、そして launch()。20しゅうかんで テストするよ！', hint: 'while not launched(): の なかで if is_sunny() and is_calm): count = 5 → while count > 0: count -= 1 → launch()  else: next_day()'.replace('is_calm)', 'is_calm()'),
      blocks: ['w_until', 'w_ifelse_sunny_calm', 'w_set', 'w_while_cmp', 'w_sub', 'w_launch', 'w_next_day'], start: 'while not launched():\n    \n', startEn: 'while not launched():\n    \n' }
  ]
};
