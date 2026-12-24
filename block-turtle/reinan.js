/* =====================================================================
   ⛩️ れいなんの データ（ステージ・ことば・まめちしき・え）
   福井県 嶺南地方を めぐる：敦賀駅 → 氣比神宮 → 敦賀港（人道の港）→ 三方五湖 → 水月湖の 年縞 → 小浜（若狭塗箸・いちば）→ 鯖街道 → 京都。
   「いちらん（リスト）を じゅんばんに つかう」「みつけたら くりかえしを ぬける（break）」「くりかえしの かいすうを へんすう i で かえる」
   「となりと くらべて ならべかえる」「いちらん ＋ もし で えらぶ」を まなぶ。
   town-world.js の まえに よみこむ（GRADE：'sr'＝ふつう・'jr'＝やじるし）
   まめちしきの でどころ：観光庁 多言語解説文データベース・JR西日本・敦賀市・人道の港 敦賀ムゼウム・環境省・福井県・
     福井県年縞博物館・小浜市・若狭町・日本遺産「御食国若狭と鯖街道」（かいせつしょ の ほん に のせる）
   ちずの きごう：
     .=みち  S=スタート  G=ゴール（ステージごとに 大鳥居・ムゼウム・水月湖・京都 など）  H=たてもの  E=敦賀駅  r=せんろ（新幹線）
     B=赤レンガ倉庫  P=まつばやし  ~=うみ  n=あんないばん（よむと N）
     v=りく（ボートは はいれない）  ==水路  f=三方湖  g=水月湖  h=菅湖  i=久々子湖  j=日向湖
     w=みずうみの みず（年縞の うえ）  Y=年縞の しま  A=火山灰の しま  Q=つち
     u=貝がらを おく ところ（おくと U）  b=うるし（なにも おかない ところ）  o=お箸の え
     c=いちばの だい  1〜5=さかなの はこ（かずが おもさ）  T=やま・もり  y=とうげ  k=かわ  K=熊川宿
   ===================================================================== */
const RN_LAKES = ['f', 'g', 'h', 'i', 'j'];      // 三方湖・水月湖・菅湖・久々子湖・日向湖
const RN_SALT = { f: 0, g: 1, h: 1, i: 1, j: 2 };   // 0 たんすい ・ 1 きすい ・ 2 かいすい（かんたんに した もの）
const RN_PART = { y: 'y', k: 'k', '.': 'm', K: 'm', G: 'm' };
const rnShuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// ボートで みずうみの あいだを うごく：水路と みずうみの マスを とおる いちばん みじかい みち（うえ・みぎ・した・ひだり の むき）
function rnPath(cells, n, from, to) {
  const ok = (c) => c === '=' || RN_LAKES.includes(c);
  const prev = new Map([[from, null]]), q = [from];
  while (q.length) {
    const k = q.shift(); if (k === to) break;
    const r = Math.floor(k / n), c = k % n;
    [[-1, 0, 0], [0, 1, 1], [1, 0, 2], [0, -1, 3]].forEach(([dr, dc, d]) => {
      const rr = r + dr, cc = c + dc, k2 = rr * n + cc;
      if (rr < 0 || cc < 0 || rr >= n || cc >= n || prev.has(k2) || !ok(cells[k2])) return;
      prev.set(k2, [k, d]); q.push(k2);
    });
  }
  if (!prev.has(to)) return null;
  const dirs = []; for (let k = to; prev.get(k); k = prev.get(k)[0]) dirs.unshift(prev.get(k)[1]);
  return dirs;
}
const TOWN = {
  id: 'reinan', icons: ['⛩️', '🐟'], agent: 'walker', floor: '.', blocked: 'HErBP~vwQoc12345TykT', targets: 'nu',
  colour: '#a8452e', wsBg: '#172d44', wsTool: '#1f3a56', wsFly: '#284866', pyDef: 'step',
  done: { n: 'N', u: 'U' },
  lists: { lakes: 'lake', route: 'part' },    // Python の for の へんすうの なまえ
  nestNames: true,                             // こたえの Python：いれこの for は i・j
  pyCmd: { goto: 'go_to(lake)', salt: 'check_salt()', cset0: 'years = 0', inc: 'years += 1', report: 'report(years)',
    shell: 'put_shell()', nl: 'next_row()', home: 'go_home()', swap: 'swap()', toge: 'climb()', cross: 'cross()' },
  jsCmd: { goto: 'goTo()', salt: 'checkSalt()', cset0: 'setCount(0)', report: 'reportCount()',
    shell: 'putShell()', nl: 'nextRow()', home: 'goHome()', swap: 'swap()', toge: 'climbPass()', cross: 'crossRiver()' },
  pyCond: { ash: 'is_ash()', heavier: 'is_heavier()',
    yama: typeof LANG !== 'undefined' && LANG === 'en' ? "part == 'mountain'" : "part == 'やま'",
    kawa: typeof LANG !== 'undefined' && LANG === 'en' ? "part == 'river'" : "part == 'かわ'" },
  jsCond: { ash: 'isAsh()', heavier: 'isHeavier()', yama: 'itemIs("y")', kawa: 'itemIs("k")' },
  str: {
    ja: {
      appTitle: typeof GRADE !== 'undefined' && GRADE === 'jr' ? 'やじるしで れいなん' : 'れいなん みずうみと みちの たび',
      pyTitle: 'Pythonで れいなん',
      lakeNames: { f: '三方湖', g: '水月湖', h: '菅湖', i: '久々子湖', j: '日向湖' },
      partNames: { y: 'やま', k: 'かわ', m: 'みち' },
      saltNames: ['たんすい', 'きすい', 'かいすい'],
      bRead: '📜 あんないばんを よむ',
      bEachLakes: '📋 いちらん「みずうみ」から 1つずつ とりだして くりかえす', bEachRoute: '📋 いちらん「みち」から 1つずつ とりだして くりかえす',
      bGoto: '🚤 その みずうみへ いく', bGotoVar: '🚤 %1 へ いく', bSalt: '🧪 しおからさを しらべる',
      bCset: '🔢 ねんすう を %1 に する', bInc: '🔢 ねんすう を 1 ふやす', bReport: '📣 ねんすうを ほうこく する', bReportVar: '📣 %1 を ほうこく する',
      bIfAsh: 'もし 火山灰の しま なら', bBreak: '⏹ くりかえしを ぬける',
      bForI: '🔁 i を 1 から %1 まで かえて くりかえす', bRepI: '🔁 i かい くりかえす',
      bShell: '🐚 貝がらを おく', bNextRow: '↩ つぎの だんへ',
      bHome: '⏮ はじめの はこへ もどる', bSwap: '🔄 みぎの はこと いれかえる', bIfHeavier: 'もし みぎの はこより おもかったら',
      bIfYama: 'もし とりだした ものが やま なら', bIfKawa: 'もし とりだした ものが かわ なら', bElse: 'でなければ',
      bToge: '⛰ とうげを こえる', bCross: '🌉 かわを わたる',
      defName: 'ステップ', bDef: '⭐ じぶんの ブロック「%1」を つくる', bCall: '⭐ じぶんの ブロック「%1」',
      blocked_H: '🏠 たてものには はいれないよ', blocked_E: '🚄 えきの たてものには はいれないよ', blocked_r: '🚄 せんろには はいれないよ',
      blocked_B: '🧱 赤レンガ倉庫には はいれないよ', blocked_P: '🌲 まつばやしには はいれないよ', 'blocked_~': '🌊 うみに おちちゃう！',
      blocked_v: '🌳 ボートで りくには いけないよ', blocked_w: '💧 みずうみの なかには すすめないよ', blocked_Q: '🪨 つちの なかには すすめないよ',
      blocked_o: '🥢 お箸の えの ところには いけないよ', blocked_c: '🐟 いちばの だいには のれないよ',
      blocked_1: '📦 はこに ぶつかっちゃう', blocked_2: '📦 はこに ぶつかっちゃう', blocked_3: '📦 はこに ぶつかっちゃう', blocked_4: '📦 はこに ぶつかっちゃう', blocked_5: '📦 はこに ぶつかっちゃう',
      blocked_T: '🌲 やまの もりには はいれないよ', blocked_y: '⛰ とうげだよ。「とうげを こえる」で こえよう', blocked_k: '🌊 かわだよ。「かわを わたる」で わたろう',
      noSign: '📜 ここには よんで いない あんないばんが ないよ',
      noList: (n) => `📋 この ステージには「${n}」の いちらんは ないよ`, noLake: (n) => `🚤「${n}」という みずうみは ないよ`,
      noItem: '🚤 さきに いちらんから みずうみを とりだそう', noRoute: '🚤 そこへ いく 水路が ないよ',
      notLake: '🧪 みずうみの うえで しらべよう', lakesLeft: (n) => `🧪 まだ しらべて いない みずうみが ${n}つ あるよ`,
      lakesOrder: '📋 いちらんの じゅんばんどおりに しらべて いないよ',
      noReport: '📣 ねんすうを ほうこく して いないよ', wrongYears: (n, real) => `📣 ほうこくした ねんすう（${n}）が ちがうよ。火山灰の しまは ${real}ねん まえ`,
      shellDone: '🐚 ここには もう 貝がらが あるよ', shellWrong: '🐚 ここは もようを つくる ところじゃ ないよ', rowEnd: '↩ もう つぎの だんが ないよ',
      noSwap: '🔄 みぎに はこが ないよ', notSorted: '📦 まだ かるい じゅんに ならんで いないよ',
      notMountain: '⛰ まえは とうげじゃ ないよ', notRiver: '🌉 まえは かわじゃ ないよ',
      left: (n) => `まだ おわって いない ところが ${n}つ あるよ`, notGoal: '🚩 まだ ゴールに ついて いないよ',
      grand: '🏆 どんな ばあいでも クリア！ れいなん マスター！'
    },
    en: {
      appTitle: typeof GRADE !== 'undefined' && GRADE === 'jr' ? 'Reinan with Arrows' : 'Reinan: Lakes and Old Roads',
      pyTitle: 'Python Reinan',
      lakeNames: { f: 'Mikata', g: 'Suigetsu', h: 'Suga', i: 'Kugushi', j: 'Hiruga' },
      partNames: { y: 'mountain', k: 'river', m: 'road' },
      saltNames: ['fresh water', 'brackish water', 'sea water'],
      bRead: '📜 read the sign',
      bEachLakes: '📋 take each item from the list “lakes” and repeat', bEachRoute: '📋 take each item from the list “route” and repeat',
      bGoto: '🚤 go to that lake', bGotoVar: '🚤 go to %1', bSalt: '🧪 check how salty it is',
      bCset: '🔢 set years to %1', bInc: '🔢 years up by 1', bReport: '📣 report the years', bReportVar: '📣 report %1',
      bIfAsh: 'if this is a volcanic ash layer', bBreak: '⏹ leave the loop',
      bForI: '🔁 repeat with i from 1 to %1', bRepI: '🔁 repeat i times',
      bShell: '🐚 put a shell', bNextRow: '↩ go to the next row',
      bHome: '⏮ go back to the first box', bSwap: '🔄 swap with the box on the right', bIfHeavier: 'if heavier than the box on the right',
      bIfYama: 'if the item is a mountain', bIfKawa: 'if the item is a river', bElse: 'else',
      bToge: '⛰ climb over the pass', bCross: '🌉 cross the river',
      defName: 'step', bDef: '⭐ make my block “%1”', bCall: '⭐ my block “%1”',
      blocked_H: '🏠 You can’t go into a building.', blocked_E: '🚄 You can’t go into the station building.', blocked_r: '🚄 You can’t walk on the railway.',
      blocked_B: '🧱 You can’t go into the red brick warehouse.', blocked_P: '🌲 You can’t go into the pine forest.', 'blocked_~': '🌊 You’ll fall into the sea!',
      blocked_v: '🌳 The boat can’t go on land.', blocked_w: '💧 You can’t go into the lake water.', blocked_Q: '🪨 You can’t go into the ground.',
      blocked_o: '🥢 You can’t go onto the picture of the chopsticks.', blocked_c: '🐟 You can’t climb onto the market stand.',
      blocked_1: '📦 You bumped into a box.', blocked_2: '📦 You bumped into a box.', blocked_3: '📦 You bumped into a box.', blocked_4: '📦 You bumped into a box.', blocked_5: '📦 You bumped into a box.',
      blocked_T: '🌲 You can’t go into the mountain forest.', blocked_y: '⛰ That’s a mountain pass. Use “climb over the pass”.', blocked_k: '🌊 That’s a river. Use “cross the river”.',
      noSign: '📜 There is no unread sign here.',
      noList: (n) => `📋 There is no list called “${n}” in this stage.`, noLake: (n) => `🚤 There is no lake called “${n}”.`,
      noItem: '🚤 First take a lake from the list.', noRoute: '🚤 There is no waterway to that place.',
      notLake: '🧪 Check it on a lake.', lakesLeft: (n) => `🧪 ${n} lake${n > 1 ? 's' : ''} still to check.`,
      lakesOrder: '📋 You didn’t check the lakes in the order of the list.',
      noReport: '📣 You haven’t reported the years.', wrongYears: (n, real) => `📣 You reported ${n}, but the ash layer is ${real} years back.`,
      shellDone: '🐚 There is already a shell here.', shellWrong: '🐚 This is not part of the pattern.', rowEnd: '↩ There is no next row.',
      noSwap: '🔄 There is no box on the right.', notSorted: '📦 The boxes are not in order from light to heavy yet.',
      notMountain: '⛰ There is no mountain pass ahead.', notRiver: '🌉 There is no river ahead.',
      left: (n) => `${n} place${n > 1 ? 's' : ''} still left.`, notGoal: '🚩 You haven’t reached the goal yet.',
      grand: '🏆 It works every time! Reinan master!'
    }
  },
  // うごきの きろくに たす もの（もじれつ・かず だけ）
  tk0: () => ({ item: '', k: -1, checked: '', i: 0, boxes: '', shells: 0 }),
  status(i) {
    const en = LANG === 'en', k = i.tk || {}, test = i.test ? (en ? '　(changes every run)' : '　（まいかい かわる）') : '';
    const lname = (c) => t('lakeNames')[c];
    if (ST && ST.check === 'lakes') {
      const list = (TMAP.lakes || ST.lakes).map((c, j) => (j === k.k ? '▶' : '') + lname(c));
      return (en ? 'lakes = [' : 'みずうみ = [') + list.join(en ? ', ' : '、') + ']' + (en ? `　Checked: ${k.checked.length} / 5` : `　しらべた：${k.checked.length} / 5`) + test;
    }
    if (ST && ST.check === 'ash') return (en ? `🔢 Years: ${i.v2}　📣 Reported: ` : `🔢 ねんすう：${i.v2}　📣 ほうこく：`) + (k.reported == null ? 'ー' : k.reported) + test;
    if (ST && ST.check === 'sort') {
      const row = k.boxes || TMAP[ST.boxRow].slice(1, 6);
      return (en ? '📦 Boxes: ' : '📦 はこ：') + row.split('').join(' , ') + ' kg' + test;
    }
    if (ST && ST.check === 'route') {
      const parts = rnRoute(TMAP).map((c, j) => (j === k.k ? '▶' : '') + t('partNames')[c]);
      return (en ? 'route = [' : 'みち = [') + parts.join(en ? ', ' : '、') + ']' + test;
    }
    if (ST && ST.floor === 'u') return (en ? `i = ${k.i || '-'}　🐚 Shells: ${i.done} / ${i.total}` : `i = ${k.i || 'ー'}　🐚 おいた 貝がら：${i.done} / ${i.total}`);
    if (!i.total) return test ? test.trim() : (en ? '🚩 Go to the goal' : '🚩 ゴールを めざそう');
    return (en ? `✅ Done: ${i.done} / ${i.total}` : `✅ できた ところ：${i.done} / ${i.total}`) + test;
  },
  // けっかの しらべ。もんだい なければ null
  check(st, orig, tk, map) {
    if (st.check === 'lakes') {
      const list = (map.lakes || st.lakes).join('');
      if (tk.checked === list) return null;
      const left = list.split('').filter((c) => !tk.checked.includes(c)).length;
      return left ? (list.startsWith(tk.checked) ? t('lakesLeft', left) : t('lakesOrder')) : t('lakesOrder');
    }
    if (st.check === 'ash') {
      const real = map[st.coreRow].indexOf('A');
      if (tk.reported == null) return t('noReport');
      if (tk.reported !== real) return t('wrongYears', tk.reported, real);
    }
    if (st.check === 'sort') {
      const row = tk.boxes || map[st.boxRow].slice(1, 6);
      if (row !== row.split('').sort().join('')) return t('notSorted');
    }
    return null;
  },
  // れいなんの めいれい（town-world.js の simulateOne から よばれる）
  api({ s, cells, orig, tk, map, rec, miss, step, cellAt, here, api }) {
    const n = Math.round(Math.sqrt(cells.length)), at = (r, c) => (r < 0 || c < 0 || r >= n || c >= n ? '#' : cells[r * n + c]);
    const listOf = (name) => {
      if (name !== ST.list) miss('noList', name);
      return name === 'lakes' ? (map.lakes || ST.lakes).map((c) => t('lakeNames')[c]) : rnRoute(map).map((c) => t('partNames')[c]);
    };
    const lakeOf = (name) => RN_LAKES.find((c) => t('lakeNames')[c] === name);
    return {
      getList: (name) => listOf(name),
      setItem: (x) => { tk.item = String(x); tk.k++; rec('item'); },
      goTo: (name) => {
        if (name === undefined) { if (!tk.item) miss('noItem'); name = tk.item; }
        const code = lakeOf(String(name)); if (!code) miss('noLake', name);
        const to = cells.indexOf(code), path = rnPath(cells, n, here(), to);
        if (!path) miss('noRoute');
        path.forEach((d) => step(d));
      },
      checkSalt: () => { const c = cells[here()]; if (!RN_LAKES.includes(c)) miss('notLake'); tk.checked += c; rec('salt'); },
      isAsh: () => orig[here()] === 'A',
      putShell: () => { const c = cells[here()]; if (c === 'U') miss('shellDone'); if (c !== 'u') miss('shellWrong'); cells[here()] = 'U'; tk.shells++; rec('shell'); },
      setI: (i) => { tk.i = i; rec('ivar'); },
      nextRow: () => {
        if (s.r + 1 >= n || 'oQ'.includes(at(s.r + 1, 0))) miss('rowEnd');
        step(2); while (s.c > 0) step(3);
        s.dir = 1; rec('turn');
      },
      goHome: () => { while (s.c > 1) step(3); s.dir = 1; rec('turn'); },
      isHeavier: () => { const a = at(s.r - 1, s.c), b = at(s.r - 1, s.c + 1); return /[1-5]/.test(a) && /[1-5]/.test(b) && a > b; },
      swap: () => {
        const a = at(s.r - 1, s.c), b = at(s.r - 1, s.c + 1);
        if (!/[1-5]/.test(a) || !/[1-5]/.test(b)) miss('noSwap');
        cells[(s.r - 1) * n + s.c] = b; cells[(s.r - 1) * n + s.c + 1] = a;
        tk.boxes = cells.slice((s.r - 1) * n + 1, (s.r - 1) * n + 6).join(''); rec('swap');
      },
      itemIs: (code) => tk.item === t('partNames')[code],
      climbPass: () => { if (cellAt(1) !== 'y') miss('notMountain'); s.dir = 1; s.c++; rec('climb'); },
      crossRiver: () => { if (cellAt(1) !== 'k') miss('notRiver'); s.dir = 1; s.c++; rec('cross'); },
      // Python の years も ばんめんの「ねんすう」に だす
      noteVar: (name, val) => { if (name === 'years') api.setCount(val); if (name === 'i' && ST.floor === 'u') api.setI(val); }
    };
  },
  // テストの ステージ：いちらんの じゅん・火山灰の ばしょ・はこの おもさ・みちの ならびを かえる
  randomMap(st) {
    const R = (k) => Math.floor(Math.random() * k);
    const rows = st.map.map((r) => r.split(''));
    if (st.rnd === 'lakes') { const out = st.map.slice(); out.lakes = rnShuffle(RN_LAKES); return out; }
    if (st.rnd === 'ash') { const w = rows[st.coreRow]; for (let x = 1; x < w.length; x++) w[x] = 'Y'; w[2 + R(w.length - 2)] = 'A'; }
    if (st.rnd === 'boxes') {
      let b; do { b = rnShuffle(['1', '2', '3', '4', '5']); } while (b.join('') === '12345');
      b.forEach((x, k) => { rows[st.boxRow][1 + k] = x; });
    }
    if (st.rnd === 'route') {
      const w = rows[st.routeRow], last = w.length - 1;
      for (let x = 1; x < last; x++) w[x] = '.yk'[R(3)];
      const inn = [2, 3, 4, 5].find((x) => w[x] === '.'); if (inn) w[inn] = 'K';
    }
    return rows.map((r) => r.join(''));
  },
  agents: {
    loupe: ['..WWWW....', '.W....W...', 'W......W..', 'W......W..', 'W......W..', 'W......W..', '.W....W...', '..WWWWBB..', '.......BB.', '........BB'],
    rnboat: ['....WW....', '...WRRW...', '..WRRRRW..', '..WRYYRW..', '..WRYYRW..', '..WRRRRW..', '..WRRRRW..', '..WRRRRW..', '..WWWWWW..', '..........']
  },
  // え（1マス 10×10 ドット）
  drawCell(x, y, ch, r, c) {
    const P = {
      house: [['..........', '....KK....', '..KKKKKK..', '.KKKKKKKK.', '..WWWWWW..', '..WDWWDW..', '..WDWWDW..', '..WWWWWW..', '..WWBBWW..', '..........'], { K: '#4a4a52', W: '#efe9dc', D: '#8cc3ee', B: '#5b4636' }],
      torii: [['RRRRRRRRRR', '.RRRRRRRR.', '..R....R..', 'RRRRRRRRRR', '..R....R..', '..R....R..', '..R....R..', '..R....R..', '..R....R..', '.KKK..KKK.'], { R: '#d0452e', K: '#333333' }],
      brick: [['..........', '..RRRRRR..', '.RRRRRRRR.', 'RRRRRRRRRR', 'RWRRWRRWRR', 'RRRRRRRRRR', 'RRWRRDDRWR', 'RRRRRDDRRR', 'RRRRRDDRRR', '..........'], { R: '#a8452e', W: '#f0c9b8', D: '#3b2418' }],
      museum: [['....KK....', '...KKKK...', '..KKKKKK..', '.KKKKKKKK.', '.WWWWWWWW.', '.WPWPWPWW.', '.WPWPWPWW.', '.WPWPWPWW.', 'KKKKKKKKKK', '..........'], { K: '#5d6d7e', W: '#eef1f4', P: '#8aa0b5' }],
      pine: [['....GG....', '...GGGG...', '..GGGGGG..', '...GGGG...', '..GGGGGG..', '.GGGGGGGG.', 'GGGGGGGGGG', '....TT....', '....TT....', '..........'], { G: '#2f6b3a', T: '#6b4a2b' }],
      sign: [['..........', '.WWWWWWWW.', '.WKKKKKKW.', '.WWWWWWWW.', '.WKKKKWWW.', '.WWWWWWWW.', '....PP....', '....PP....', '....PP....', '..........'], { W: '#fff8e1', K: '#8a6a3a', P: '#5a3d1a' }],
      train: [['..........', '..........', '.......WW.', '...WWWWWWW', '.WWWWWWWWW', 'WWBBBBBBBW', 'WWWWWWWWWW', 'NNNNNNNNNN', '.K..K..K..', '..........'], { W: '#f4f6f8', B: '#3e6fb0', N: '#b08a3a', K: '#333333' }],
      station: [['..........', 'KKKKKKKKKK', 'KWWWWWWWWK', 'KWDDWWDDWK', 'KWDDWWDDWK', 'KWWWWWWWWK', 'KWWDDDDWWK', 'KWWDDDDWWK', 'KKKKKKKKKK', '..........'], { K: '#4a6a8a', W: '#e8eef4', D: '#8cc3ee' }],
      shell: [['..........', '....WW....', '..WWPWWW..', '.WWPWWPWW.', '.WPWWWWPW.', '.WWWPPWWW.', '..WWWWWW..', '...WWWW...', '..........', '..........'], { W: '#d9efe8', P: '#f5c3d3' }],
      box: [['..........', '..........', 'BBBBBBBBBB', 'BWWWWWWWWB', 'BWFFFFFWWB', 'BFFFFFFFEB', 'BWFFFFFWWB', 'BWWWWWWWWB', 'BBBBBBBBBB', '..........'], { B: '#6b4a2b', W: '#e3c28a', F: '#7aa0c8', E: '#2c4a6b' }],
      mountain: [['..........', '....W.....', '...WGG....', '..GGGGG...', '..GGGGGG..', '.GGGGGGGG.', '.GGGGGGGGG', 'GGGGGGGGGG', 'GGGGGGGGGG', '..........'], { G: '#6f8f4f', W: '#ffffff' }],
      inn: [['..........', '.KKKKKKKK.', 'KKKKKKKKKK', '.WWWWWWWW.', '.WBWBWBWW.', '.WWWWWWWW.', '.WBWBWBWW.', '.WWWWWWWW.', '.WWWDDWWW.', '..........'], { K: '#3b3b3b', W: '#e8d9b8', B: '#8a6a3a', D: '#5a4a3a' }],
      kyoto: [['....RR....', '...RRRR...', '..KKKKKK..', '...RRRR...', '..KKKKKK..', '...RRRR...', '.KKKKKKKK.', '..RRRRRR..', '..RRRRRR..', '..........'], { R: '#c0392b', K: '#3b3b3b' }],
      flag: [['..PRRRR...', '..PRRRRR..', '..PRRRR...', '..P.......', '..P.......', '..P.......', '..P.......', '.PPP......', '..........', '..........'], { P: '#333333', R: '#e53935' }],
      saba: [['..........', '..........', '..........', '.B..BBBB..', '.BBBBWBBB.', '.B..BBBB..', '..........', '..........', '..........', '..........'], { B: '#4a6f8a', W: '#ffffff' }],
      chop: [['..........', '..........', 'RRRRRRRRRR', 'RWRRPRRWRR', 'RRRRRRRRRR', '..........', 'RRRRRRRRRR', 'RRWRRPRRWR', 'RRRRRRRRRR', '..........'], { R: '#7a1f1a', W: '#d9efe8', P: '#f2d24b' }]
    };
    const put = (k, a) => { if (a != null) ctx.globalAlpha = a; sprite(x, y, P[k][0], P[k][1]); ctx.globalAlpha = 1; };
    const fill = (col) => { ctx.fillStyle = col; ctx.fillRect(x, y, CELL, CELL); };
    const specks = (n, col, s) => { for (let k = 0; k < n; k++) dot(x, y, Math.floor(rand(r, c, k + (s || 0)) * 10), Math.floor(rand(r, c, k + 5 + (s || 0)) * 10), col); };
    const label = (txt, col, bg, top) => {
      ctx.font = `bold ${Math.max(9, Math.round(CELL / 4.6))}px sans-serif`; ctx.textAlign = 'center';
      const yy = top ? y + CELL * 0.04 : y + CELL * 0.64;
      if (bg) { const w = Math.min(CELL - 2, ctx.measureText(txt).width + 6); ctx.fillStyle = bg; ctx.fillRect(x + CELL / 2 - w / 2, yy, w, CELL * 0.3); }
      ctx.fillStyle = col; ctx.fillText(txt, x + CELL / 2, yy + CELL * 0.24, CELL - 4); ctx.textAlign = 'start';
    };
    const water = (col, light) => { fill(col); for (let k = 0; k < 3; k++) { const px = Math.floor(rand(r, c, k) * 8), py = Math.floor(rand(r, c, k + 9) * 10); dot(x, y, px, py, light); dot(x, y, px + 1, py, light); } };
    const road = () => { fill('#d8cfb8'); specks(3, '#c5bba1'); };
    const land = () => { fill('#8fb86a'); specks(5, '#7aa35a'); };
    const fl = ST && ST.floor;
    if (ch === '~') { water('#2f6fa8', '#5f9fd0'); return; }
    if (ch === 'H') { fill('#cfc8b8'); put('house'); return; }
    if (ch === 'E') { fill('#cfc8b8'); put('station'); if (c === 0 || TMAP[r][c - 1] !== 'E') label(LANG === 'en' ? 'Tsuruga' : 'つるがえき', '#13202b', 'rgba(255,255,255,.85)'); return; }
    if (ch === 'r') { fill('#9a9488'); ctx.fillStyle = '#6b5a44'; for (let k = 1; k < 10; k += 3) ctx.fillRect(x + k * PX, y + CELL * 0.25, PX, CELL * 0.5); ctx.fillStyle = '#555'; ctx.fillRect(x, y + CELL * 0.3, CELL, PX / 2); ctx.fillRect(x, y + CELL * 0.65, CELL, PX / 2); if (c === 3) put('train'); return; }
    if (ch === 'B') { road(); put('brick'); return; }
    if (ch === 'P') { land(); put('pine'); return; }
    if (ch === 'T') { land(); put('mountain'); return; }
    if (ch === 'v') { land(); if (rand(r, c, 3) < 0.25) put('pine', 0.9); return; }
    if (ch === '=') { water('#5aa0cf', '#86c0e6'); return; }
    if (RN_LAKES.includes(ch)) {
      const kind = RN_SALT[ch];
      water(['#4fa89a', '#2f7fbf', '#1f4f8f'][kind], ['#7fcfc0', '#5fa8e0', '#4f7fbf'][kind]);
      const done = viewTk && viewTk.checked.includes(ch);
      label(t('lakeNames')[ch], '#ffffff', 'rgba(0,0,0,.45)', true);
      if (done) label('✓ ' + t('saltNames')[kind].replace(' water', ''), '#13202b', 'rgba(255,255,255,.9)');
      if (viewTk && viewTk.item && viewTk.item === t('lakeNames')[ch]) { ctx.strokeStyle = '#ffd400'; ctx.lineWidth = Math.max(3, CELL / 12); ctx.strokeRect(x + 2, y + 2, CELL - 4, CELL - 4); }
      return;
    }
    if (ch === 'w') { water('#3a7fae', '#6aa8d6'); return; }
    if (ch === 'Q') { fill('#8a7350'); specks(6, '#76603f'); return; }
    if (ch === 'Y' || ch === 'A' || (fl === 'Y' && (ch === '.' || ch === 'G'))) {
      const ash = ch === 'A' || ch === 'G', vert = ST && ST.coreRow == null;
      fill(ash ? '#f4f1ea' : '#e9e1cc');
      ctx.fillStyle = '#3b2f24';
      for (let k = 0; k < 10; k += 2) { if (vert) ctx.fillRect(x, y + k * PX, CELL, PX * (ash ? 0.6 : 1)); else ctx.fillRect(x + k * PX, y, PX * (ash ? 0.6 : 1), CELL); }
      if (ash) label(LANG === 'en' ? 'ash' : '火山灰', '#b3261e', 'rgba(255,255,255,.9)');
      if (!vert && viewTk && c > 0 && c <= agent.c) label(LANG === 'en' ? `${c} yr` : `${c}ねん`, '#13202b', 'rgba(255,255,255,.85)', true);
      return;
    }
    if (ch === 'u' || ch === 'U' || ch === 'b') {
      fill('#1d1414'); specks(3, '#3a2424');
      if (ch === 'u') { ctx.strokeStyle = '#c8a25a'; ctx.setLineDash([3, 3]); ctx.lineWidth = 2; ctx.strokeRect(x + CELL * 0.2, y + CELL * 0.2, CELL * 0.6, CELL * 0.6); ctx.setLineDash([]); }
      if (ch === 'U') { put('shell'); }
      return;
    }
    if (ch === 'o') { fill('#2a1a1a'); put('chop'); return; }
    if (ch === 'c') { fill('#9a7a52'); ctx.fillStyle = '#7a5a32'; ctx.fillRect(x, y + CELL * 0.8, CELL, CELL * 0.2); if (r === 2) put('saba'); return; }
    if (/[1-5]/.test(ch)) {
      fill('#9a7a52'); put('box');
      label(ch + 'kg', '#3b2418', '#fff8e1', true);
      if (viewTk && ST && ST.check === 'sort') {
        const row = viewTk.boxes || TMAP[ST.boxRow].slice(1, 6);
        if (row === row.split('').sort().join('')) ring(x, y, '#2e7d32', true);
      }
      return;
    }
    if (ch === 'y') { land(); put('mountain'); label(LANG === 'en' ? 'pass' : 'とうげ', '#ffffff', 'rgba(47,74,31,.8)'); return; }
    if (ch === 'k') { water('#3d8fc6', '#6fb3e0'); ctx.fillStyle = 'rgba(139,94,52,.9)'; ctx.fillRect(x, y + CELL * 0.42, CELL, CELL * 0.16); label(LANG === 'en' ? 'river' : 'かわ', '#ffffff', 'rgba(0,0,0,.35)', true); return; }
    if (fl === '=' && ch === '.') { water('#5aa0cf', '#86c0e6'); return; }
    if (fl === '=' && ch === 'G') { water('#2f7fbf', '#5fa8e0'); label(t('lakeNames').g, '#ffffff', 'rgba(0,0,0,.45)', true); put('flag'); return; }
    // みち
    road();
    if (ch === 'K') { put('inn'); label(LANG === 'en' ? 'Kumagawa' : '熊川宿', '#13202b', 'rgba(255,255,255,.85)', true); }
    if (ch === 'n' || ch === 'N') put('sign');
    if (ch === 'N') ring(x, y, '#2e7d32', true);
    if (ch === 'G') {
      const g = ST && ST.goalArt;
      if (g === 'torii') put('torii');
      else if (g === 'museum') { put('museum'); label(LANG === 'en' ? 'Museum' : 'ムゼウム', '#13202b', 'rgba(255,255,255,.85)'); }
      else if (g === 'kyoto') { put('kyoto'); label(LANG === 'en' ? 'Kyoto' : '京都', '#13202b', 'rgba(255,255,255,.85)', true); }
      else put('flag');
    }
    if (ST && ST.routeRow === r && c === 0) label(LANG === 'en' ? 'Obama' : '小浜', '#13202b', 'rgba(255,255,255,.85)', true);
  },
  facts: [
    { title: '氣比神宮の 大鳥居', text: '高さ やく 11m の 木の 大鳥居。1645年に たてなおされ、国の 重要文化財に なって いる。日本三大木造大鳥居の ひとつ。2024年3月16日には 北陸新幹線が 金沢から 敦賀まで のびた。',
      en: { title: 'The great torii of Kehi Shrine', text: 'A wooden torii gate about 11 m tall. It was rebuilt in 1645 and is an Important Cultural Property of Japan — one of the three great wooden torii in Japan. On 16 March 2024 the Hokuriku Shinkansen was extended from Kanazawa to Tsuruga.' } },
    { title: '人道の港 敦賀', text: '敦賀港は むかし ヨーロッパへの 玄関口だった。1920年代には シベリアに いた ポーランドの 孤児たちが、1940年代には 杉原千畝の「命のビザ」を もった ユダヤ難民が この 港に ついた。「人道の港 敦賀ムゼウム」の ムゼウムは ポーランド語で「資料館」の こと。',
      en: { title: 'Tsuruga, the Port of Humanity', text: 'Tsuruga Port was once a gateway to Europe. In the 1920s Polish orphans from Siberia, and in the 1940s Jewish refugees holding Chiune Sugihara’s “visas for life”, arrived at this port. “Museum” in the name of Port of Humanity Tsuruga Museum is the Polish word for museum.' } },
    { title: '三方五湖', text: '5つの 湖は 水路で つながって いるが、しおからさや ふかさが ちがい、水の いろも ちがって 見えるので「五色の湖」と よばれる。2005年に ラムサール条約の 湿地に なった。三方湖は しおからく ない 淡水、日向湖は 海水に ちかい。',
      en: { title: 'The Five Lakes of Mikata', text: 'The five lakes are joined by waterways, but their saltiness and depth are different, so their water looks different colours. They are called “the lakes of five colours”. In 2005 they became a Ramsar wetland. Lake Mikata is fresh water, and Lake Hiruga is close to sea water.' } },
    { title: '水月湖の 年縞', text: '水月湖の そこには、1年に やく 0.7mm ずつ つもった しまもようの 地層「年縞」が、7万年ぶん・45m も のこって いる。2012年に、せかいの 年代を はかる「ものさし」に えらばれた。2018年に 福井県年縞博物館が できた。',
      en: { title: 'The varves of Lake Suigetsu', text: 'At the bottom of Lake Suigetsu are striped layers called varves, about 0.7 mm for each year — 70,000 years of them, 45 m thick. In 2012 they were chosen as a world “ruler” for measuring the age of things. The Fukui Prefectural Varve Museum opened in 2018.' } },
    { title: '若狭塗箸', text: '1597年ごろに 小浜で はじまった 若狭塗は、貝がらや たまごの からを うるしに うめて、十数回 ぬりかさねてから とぎだし、うみの そこの ような もようを だす。日本の 塗り箸の やく 8わりが 小浜で つくられて いる。',
      en: { title: 'Wakasa lacquered chopsticks', text: 'Wakasa lacquerware began in Obama around 1597. Shells and eggshells are set in lacquer, which is painted on more than ten times and then polished to show a pattern like the sea floor. About 80% of Japan’s lacquered chopsticks are made in Obama.' } },
    { title: '御食国（みけつくに）若狭', text: '若狭は むかし、都の 天皇に 海や 山の 食べものを とどけた「御食国（みけつくに）」の ひとつ だった。いまも 小浜の みなとには さば・かれい・若狭ぐじ（あまだい）などが あがる。',
      en: { title: 'Wakasa, a “Miketsukuni”', text: 'Long ago Wakasa was a “Miketsukuni” — a land that sent food from the sea and mountains to the emperor in the capital. Even today mackerel, flounder and Wakasa guji (tilefish) are landed at Obama port.' } },
    { title: '鯖街道と 熊川宿', text: '小浜から 京都へ、しおを した さばなどを はこんだ みちを「鯖街道」と いう。「京は遠ても十八里（やく 72km）」と いわれた。とちゅうの 熊川宿は、いまも むかしの まちなみが のこる。',
      en: { title: 'The Saba Kaidō and Kumagawa-juku', text: 'The road used to carry salted mackerel and other food from Obama to Kyoto is called the Saba Kaidō (Mackerel Road). People said “Kyoto is far, but only 18 ri (about 72 km)”. Kumagawa-juku, an old post town along the way, still keeps its old streets.' } }
  ],
  levels: {
    /* ----- ふつう ----- */
    sr: [
      { title: 'ステージ1　新幹線で 敦賀へ',
        en: { title: 'Stage 1: By Shinkansen to Tsuruga', text: 'Get off the Shinkansen at Tsuruga Station and walk to the great torii ⛩️ of Kehi Shrine. Follow the road in order.', hint: 'forward ×5 → turn left → forward ×4' },
        text: '新幹線で ついた 敦賀駅から、氣比神宮の 大鳥居 ⛩️ まで あるこう。みちを じゅんばんに すすもう。',
        hint: 'まえに すすむ 5かい → ひだりを むく → まえに すすむ 4かい',
        map: ['HHHHHGHH', 'HHHHH.HH', 'HHHHH.HH', 'HHHHH.HH', 'S.....HH', 'EEEHHHHH', 'rrrrrrrr', 'HHHHHHHH'], goalArt: 'torii', dir: 1, goal: 'tour', limit: 10,
        blocks: ['tw_forward', 'tw_right', 'tw_left'], spec: ['f', 'f', 'f', 'f', 'f', 'l', 'f', 'f', 'f', 'f'], fact: 0 },
      { title: 'ステージ2　敦賀港の あんないばん',
        en: { title: 'Stage 2: The signs at Tsuruga Port', text: 'Walk past the red brick warehouses and read 📜 the 3 signs, then go to the Port of Humanity Tsuruga Museum. Find the part that repeats.', hint: 'repeat 3 (forward → forward → read the sign) → forward' },
        text: '赤レンガ倉庫の まえを あるいて、3つの あんないばん 📜 を「よむ」。おなじ うごきを くりかえして、人道の港 敦賀ムゼウムへ。',
        hint: '3かい くりかえす（すすむ → すすむ → よむ）→ すすむ',
        map: ['~~~~~~~~', '~~~~~~~~', 'BBBBBBBB', 'S.n.n.nG', 'PPPPPPPP', 'HHHHHHHH', 'HHHHHHHH', 'HHHHHHHH'], goalArt: 'museum', dir: 1, goal: 'tour', limit: 5,
        blocks: ['tw_forward', 'tw_read', 'controls_repeat_ext'], spec: [['rep', 3, ['f', 'f', 'read']], 'f'], fact: 1 },
      { title: 'ステージ3　三方五湖を しらべよう',
        en: { title: 'Stage 3: Check the Five Lakes', text: 'Take each lake from the list “lakes” in order, go there by boat and check how salty the water is. The order of the list changes every run. Tested on 20 lists!', hint: 'take each item from the list “lakes” and repeat (go to that lake → check how salty it is)' },
        text: 'いちらん「みずうみ」に かいて ある じゅんに、ボートで 湖へ いって、水の しおからさを しらべよう。いちらんの じゅんばんは まいかい かわるよ。20の いちらんで テストするよ！',
        hint: 'いちらん「みずうみ」から 1つずつ とりだして くりかえす（その みずうみへ いく → しおからさを しらべる）',
        map: ['~~~~~~~~', 'vjvvvivv', 'v=vvv=vv', 'v==g==hv', 'vvv=vvvv', 'vvf=vvvv', 'vv=vvvvv', 'vvSvvvvv'], lakes: ['f', 'g', 'h', 'i', 'j'], list: 'lakes',
        floor: '=', agent: 'rnboat', check: 'lakes', dir: 0, goal: 'tour', mode: 'test', rnd: 'lakes', limit: 3,
        blocks: ['tw_each_lakes', 'tw_goto', 'tw_salt'], spec: [['each', 'lakes', ['goto', 'salt']]], fact: 2 },
      { title: 'ステージ4　水月湖の 年縞',
        en: { title: 'Stage 4: The varves of Lake Suigetsu', text: 'Look at the varve sample one year at a time and count the years. When you find the volcanic ash layer, leave the loop and report how many years back it is. Its place changes every run. Tested on 20 samples!', hint: 'set years to 0 → repeat 7 (forward → years up by 1 → if ash layer: leave the loop) → report the years' },
        text: '年縞の サンプルを ルーペで 1ねんずつ 見て、ねんすうを かぞえよう。火山灰の しまを みつけたら くりかえしを ぬけて、なんねん まえか ほうこく しよう。ばしょは まいかい かわるよ。20この サンプルで テストするよ！',
        hint: 'ねんすうを 0 に する → 7かい くりかえす（すすむ → ねんすうを 1 ふやす → もし 火山灰の しま なら［くりかえしを ぬける］）→ ほうこく する',
        map: ['wwwwwwww', 'wwwwwwww', 'SYYYAYYY', 'QQQQQQQQ', 'QQQQQQQQ', 'QQQQQQQQ', 'QQQQQQQQ', 'QQQQQQQQ'], coreRow: 2,
        floor: 'Y', agent: 'loupe', check: 'ash', dir: 1, goal: 'tour', mode: 'test', rnd: 'ash', limit: 7,
        blocks: ['tw_forward', 'controls_repeat_ext', 'tw_cset', 'tw_inc', 'tw_if_ash', 'tw_break', 'tw_report'],
        spec: ['cset0', ['rep', 7, ['f', 'inc', ['ifn', 'ash', ['brk']]]], 'report'], fact: 3 },
      { title: 'ステージ5　若狭塗箸の もよう',
        en: { title: 'Stage 5: Wakasa chopstick pattern', text: 'Put 1 shell 🐚 in row 1, 2 in row 2, 3 in row 3 and 4 in row 4 to make the pattern. In “repeat with i from 1 to 4”, i becomes 1, 2, 3, 4 — use it in “repeat i times”.', hint: 'repeat with i from 1 to 4 (repeat i times (put a shell → forward) → go to the next row)' },
        text: '1だんめに 1こ、2だんめに 2こ、3だんめに 3こ、4だんめに 4こ 貝がら 🐚 を おいて、もようを つくろう。「i を 1 から 4 まで かえて くりかえす」の i は 1、2、3、4 と かわるよ。「i かい くりかえす」で つかおう。',
        hint: 'i を 1 から 4 まで かえて くりかえす（i かい くりかえす（貝がらを おく → すすむ）→ つぎの だんへ）',
        map: ['Sbbbbbbb', 'uubbbbbb', 'uuubbbbb', 'uuuubbbb', 'bbbbbbbb', 'oooooooo', 'oooooooo', 'oooooooo'], floor: 'u', dir: 1, goal: 'tour', limit: 5,
        blocks: ['tw_forward', 'tw_shell', 'tw_nl', 'controls_repeat_ext', 'tw_fori', 'tw_repi'],
        spec: [['fori', 4, [['repi', ['shell', 'f']], 'nl']]], fact: 4 },
      { title: 'ステージ6　小浜の いちば ならべかえ',
        en: { title: 'Stage 6: Sorting at Obama market', text: 'Line up the fish boxes from light to heavy. Repeat “if heavier than the box on the right, swap” along the row, and do the whole row again from the first box. The weights change every run. Tested on 20 markets!', hint: 'repeat 4 (go back to the first box → repeat 4 (if heavier than the right: swap) → forward)' },
        text: 'さかなの はこを、かるい じゅんに ならべよう。「もし みぎの はこより おもかったら いれかえる」を ならびに そって くりかえし、また はじめの はこから やりなおそう。おもさは まいかい かわるよ。20の いちばで テストするよ！',
        hint: '4かい くりかえす（はじめの はこへ もどる → 4かい くりかえす（もし みぎより おもかったら［いれかえる］→ すすむ））',
        map: ['HHHHHHHH', 'HHHHHHHH', 'cccccccc', 'c35142cc', 'cS......', '~~~~~~~~', '~~~~~~~~', '~~~~~~~~'], boxRow: 3,
        check: 'sort', dir: 1, goal: 'tour', mode: 'test', rnd: 'boxes', limit: 6,
        blocks: ['tw_forward', 'controls_repeat_ext', 'tw_home', 'tw_if_heavier', 'tw_swap'],
        spec: [['rep', 4, ['home', ['rep', 4, [['ifn', 'heavier', ['swap']], 'f']]]]], fact: 5 },
      { title: 'ステージ7　鯖街道で 京都へ',
        en: { title: 'Stage 7: Along the Saba Kaidō to Kyoto', text: 'Take each part from the list “route”. If it is a mountain, climb over the pass; else if it is a river, cross it; else move forward — all the way to Kyoto. The route changes every run. Tested on 20 routes!', hint: 'take each item from “route” and repeat (if mountain: climb over the pass  else: if river: cross the river  else: forward)' },
        text: 'いちらん「みち」から 1つずつ とりだして、やま なら「とうげを こえる」、でなければ かわ なら「かわを わたる」、でなければ「すすむ」で 京都まで いこう。みちの ならびは まいかい かわるよ。20の みちで テストするよ！',
        hint: 'いちらん「みち」から 1つずつ とりだして くりかえす（もし やま なら［とうげを こえる］でなければ［もし かわ なら［かわを わたる］でなければ［すすむ］］）',
        map: ['TTTTTTTT', 'TTTTTTTT', 'vvvvvvvv', 'S.ykKykG', 'vvvvvvvv', 'TTTTTTTT', 'TTTTTTTT', 'TTTTTTTT'], routeRow: 3, list: 'route', goalArt: 'kyoto',
        check: 'route', dir: 1, goal: 'tour', mode: 'test', rnd: 'route', limit: 6,
        blocks: ['tw_forward', 'tw_toge', 'tw_cross', 'tw_each_route', 'tw_ifelse_yama', 'tw_ifelse_kawa'],
        spec: [['each', 'route', [['ifc', 'yama', ['toge'], [['ifc', 'kawa', ['cross'], ['f']]]]]]], fact: 6 }
    ],
    /* ----- やじるし（ていがくねん） ----- */
    jr: [
      { title: 'ステージ1　大鳥居へ いこう',
        en: { title: 'Stage 1: To the great torii', text: 'Go right ➡ 3 times and up ⬆ 2 times to the torii ⛩️.', hint: 'right ×3 → up ×2' },
        text: '「みぎへ ➡」を 3かい、「うえへ ⬆」を 2かい。大鳥居 ⛩️ まで いこう。',
        hint: 'みぎへ 3つ → うえへ 2つ',
        map: ['HHHGH', 'HHH.H', 'S...H', 'EEHHH', 'rrrrr'], goalArt: 'torii', dir: 1, goal: 'tour',
        blocks: ['tw_up', 'tw_goright'], spec: ['RT', 'RT', 'RT', 'U', 'U'], fact: 0 },
      { title: 'ステージ2　あんないばんを よもう',
        en: { title: 'Stage 2: Read the signs', text: 'Read 📜 the 3 signs, then go to the museum. Use a loop.', hint: 'repeat 3 (right → read the sign) → right' },
        text: '3つの あんないばん 📜 を よんで、ムゼウムまで いこう。くりかえしを つかおう。',
        hint: '3かい くりかえす（みぎへ → よむ）→ みぎへ',
        map: ['~~~~~', 'BBBBB', 'SnnnG', 'PPPPP', 'HHHHH'], goalArt: 'museum', dir: 1, goal: 'tour', limit: 4,
        blocks: ['tw_goright', 'tw_read', 'controls_repeat_ext'], spec: [['rep', 3, ['RT', 'read']], 'RT'], fact: 1 },
      { title: 'ステージ3　水路を とおって 水月湖へ',
        en: { title: 'Stage 3: Through the waterway to Lake Suigetsu', text: 'Take the boat along the waterway to Lake Suigetsu 🚩. Don’t go onto the land!', hint: 'right ×2 → up ×2 → right ×2' },
        text: 'ボートで 水路を とおって 水月湖 🚩 まで いこう。りくに あがらないでね。',
        hint: 'みぎへ 2つ → うえへ 2つ → みぎへ 2つ',
        map: ['vvvvv', 'vv==G', 'vv=vv', 'S==vv', 'vvvvv'], floor: '=', agent: 'rnboat', dir: 1, goal: 'tour',
        blocks: ['tw_up', 'tw_down', 'tw_goright', 'tw_goleft'], spec: ['RT', 'RT', 'U', 'U', 'RT', 'RT'], fact: 2 },
      { title: 'ステージ4　年縞を ほろう',
        en: { title: 'Stage 4: Dig into the varves', text: 'Go down ⬇ through the layers to the volcanic ash layer 🚩. Use a loop.', hint: 'repeat 4 (down)' },
        text: '「したへ ⬇」で 年縞の しまを ほりすすんで、火山灰の しま 🚩 まで いこう。くりかえしを つかおう。',
        hint: '4かい くりかえす（したへ）',
        map: ['QQSQQ', 'QQYQQ', 'QQYQQ', 'QQYQQ', 'QQGQQ'], floor: 'Y', agent: 'loupe', goalArt: 'ash', dir: 2, goal: 'tour', limit: 2,
        blocks: ['tw_down', 'tw_goright', 'controls_repeat_ext'], spec: [['rep', 4, ['D']]], fact: 3 },
      { title: 'ステージ5　貝がらで もよう',
        en: { title: 'Stage 5: A pattern of shells', text: 'Put shells 🐚 on the 4 dotted squares to make a staircase pattern. Use a loop.', hint: 'repeat 4 (right → up → put a shell)' },
        text: 'てんせんの 4つの ところに 貝がら 🐚 を おいて、かいだんの もようを つくろう。くりかえしを つかおう。',
        hint: '4かい くりかえす（みぎへ → うえへ → 貝がらを おく）',
        map: ['bbbbu', 'bbbub', 'bbubb', 'bubbb', 'Sbbbb'], floor: 'b', dir: 1, goal: 'tour', limit: 4,
        blocks: ['tw_up', 'tw_goright', 'tw_shell', 'controls_repeat_ext'], spec: [['rep', 4, ['RT', 'U', 'shell']]], fact: 4 }
    ]
  },
  py: [
    { title: 'ステージ1　forward() で 大鳥居へ',
      en: { title: 'Stage 1: forward() to the torii', text: 'Walk to the great torii of Kehi Shrine with forward(), turn_left() and turn_right().', hint: 'forward() ×5 → turn_left() → forward() ×4' },
      text: 'forward()・turn_left()・turn_right() で 氣比神宮の 大鳥居へ。', hint: 'forward() ×5 → turn_left() → forward() ×4',
      blocks: ['w_forward', 'w_turn_right', 'w_turn_left'], start: 'forward()\n', startEn: 'forward()\n' },
    { title: 'ステージ2　for で あんないばん',
      en: { title: 'Stage 2: for and the signs', text: 'read_sign() at the 3 signs. Put the part that repeats in a for loop.', hint: 'for i in range(3): forward(), forward(), read_sign() → forward()' },
      text: '3つの あんないばんで read_sign()。くりかえす ところを for で かこう。', hint: 'for i in range(3): の なかで forward() forward() read_sign() → さいごに forward()',
      blocks: ['w_forward', 'w_read_sign', 'w_repeat'], start: 'for i in range(3):\n    forward()\n', startEn: 'for i in range(3):\n    forward()\n' },
    { title: 'ステージ3　for lake in lakes:（リスト）',
      en: { title: 'Stage 3: for lake in lakes: (lists)', text: 'lakes is a list of lake names. for lake in lakes: takes them out one by one into lake. Use go_to(lake) and check_salt(). Tested on 20 lists!', hint: 'for lake in lakes: go_to(lake), check_salt()' },
      text: 'lakes は みずうみの なまえの いちらん（リスト）。for lake in lakes: で 1つずつ lake に とりだせるよ。go_to(lake) と check_salt() を つかおう。20の いちらんで テストするよ！', hint: 'for lake in lakes: の なかで go_to(lake) → check_salt()',
      blocks: ['w_foreach', 'w_go_to', 'w_check_salt'], start: 'for lake in lakes:\n    \n', startEn: 'for lake in lakes:\n    \n' },
    { title: 'ステージ4　break で ぬける',
      en: { title: 'Stage 4: Leaving with break', text: 'Add 1 to years at each layer. When is_ash() is true, leave the loop with break, then report(years). Tested on 20 samples!', hint: 'years = 0 → for i in range(7): forward(), years += 1, if is_ash(): break → report(years)' },
      text: '1だん すすむ たびに years を 1 ふやし、is_ash() が ほんとう なら break で くりかえしを ぬけよう。さいごに report(years)。20この サンプルで テストするよ！', hint: 'years = 0 → for i in range(7): の なかで forward()、years += 1、if is_ash(): break → report(years)',
      blocks: ['w_forward', 'w_repeat', 'w_set', 'w_add', 'w_if_is_ash', 'w_break', 'w_report'], start: 'years = 0\nfor i in range(7):\n    forward()\n', startEn: 'years = 0\nfor i in range(7):\n    forward()\n' },
    { title: 'ステージ5　range(1, 5) と range(i)',
      en: { title: 'Stage 5: range(1, 5) and range(i)', text: 'for i in range(1, 5): makes i = 1, 2, 3, 4. Inside it, for j in range(i): repeats i times. put_shell() and forward(), then next_row().', hint: 'for i in range(1, 5): for j in range(i): put_shell(), forward() → next_row()' },
      text: 'for i in range(1, 5): で i が 1、2、3、4 に なる。その なかの for j in range(i): は i かい くりかえすよ。put_shell() と forward()、そのあと next_row()。', hint: 'for i in range(1, 5): → for j in range(i): の なかで put_shell()、forward() → next_row()',
      blocks: ['w_forward', 'w_put_shell', 'w_next_row', 'w_repeat', 'controls_for', 'variables_get'], start: 'for i in range(1, 5):\n    \n', startEn: 'for i in range(1, 5):\n    \n' },
    { title: 'ステージ6　ならべかえ（バブルソート）',
      en: { title: 'Stage 6: Sorting (bubble sort)', text: 'If is_heavier() (heavier than the box on the right), swap(). Do it along the row, then go_home() and do it again. Tested on 20 markets!', hint: 'for i in range(4): go_home(), for j in range(4): if is_heavier(): swap() → forward()' },
      text: 'is_heavier()（みぎの はこより おもい）なら swap()。ならびに そって くりかえし、go_home() で もどって もういちど。20の いちばで テストするよ！', hint: 'for i in range(4): の なかで go_home()、for j in range(4): の なかで if is_heavier(): swap() → forward()',
      blocks: ['w_forward', 'w_repeat', 'w_go_home', 'w_if_is_heavier', 'w_swap'], start: 'for i in range(4):\n    go_home()\n', startEn: 'for i in range(4):\n    go_home()\n' },
    { title: 'ステージ7　for と ==（もじを くらべる）',
      en: { title: 'Stage 7: for and == (comparing words)', text: "Take each part from route. If part == 'mountain', climb(); elif part == 'river', cross(); else forward(). Tested on 20 routes!", hint: "for part in route: if part == 'mountain': climb()  elif part == 'river': cross()  else: forward()" },
      text: "route から 1つずつ part に とりだして、part == 'やま' なら climb()、part == 'かわ' なら cross()、でなければ forward()。20の みちで テストするよ！", hint: "for part in route: の なかで if part == 'やま': climb()  elif part == 'かわ': cross()  else: forward()",
      blocks: ['w_forward', 'w_climb', 'w_cross', 'w_foreach', 'w_if_eq', 'w_ifelse_eq'], start: 'for part in route:\n    \n', startEn: 'for part in route:\n    \n' }
  ]
};
// 鯖街道の ならび（スタートの みぎから ゴールまで）：'y' やま・'k' かわ・'m' みち
function rnRoute(map) {
  const row = map[ST.routeRow] || '';
  return row.slice(1).split('').map((c) => RN_PART[c] || 'm');
}
