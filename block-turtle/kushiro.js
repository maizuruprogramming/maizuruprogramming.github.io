/* =====================================================================
   🌫️ くしろの データ（ステージ・ことば・まめちしき・え）
   北海道 釧路地方を めぐる：幣舞橋 → 和商市場 → 釧路湿原 → 鶴居村 → 阿寒湖 → 摩周湖 → タンチョウの ダンス。
   「まわりを しらべて すすむ（センサー）」「へんすうで かぞえる」「または」「さいだいを さがす」「じぶんの ブロックを くみあわせる」を まなぶ。
   town-world.js の まえに よみこむ（GRADE：'sr'＝ふつう・'jr'＝やじるし）
   まめちしきの でどころ：観光庁 多言語解説文データベース・環境省（釧路湿原国立公園・阿寒摩周国立公園・タンチョウ）・
     ILEC（世界湖沼データベース 摩周湖）・釧路市・和商市場・北海道新聞 など（かいせつしょ の ほん に のせる）
   ちずの きごう：
     .=みち  S=スタート  G=ゴール  H=たてもの  r=釧路川  c=おみせの カウンター  n=ネタの おみせ（のせると N）
     m=しつげん（はいれない）  w=木道
     T=もり  s=ゆきの はら  p=ゆきの こみち  t=タンチョウ  k=ハクチョウ  q=みる タンチョウ（やじるし。みると Q）
     l=みずうみ  o=マリモ  a=あさせ  d=とうめいどを はかる ところ（ふかさは map.depths）
     いちばん うえの れつ（ダンス）：b=おじぎ  j=ジャンプ  f=はばたく
   ===================================================================== */
// きりの 湿原：みぎへ すすみながら、たての みちが となりの れつに ならない 木道を つくる
function kushiroPath(n) {
  const R = (k) => Math.floor(Math.random() * k);
  let r = R(n), x = 0, need = 1;
  const p = [[r, 0]];
  while (x < n - 1) {
    const k = Math.min(need + (Math.random() < 0.5 ? 1 : 0), n - 1 - x);
    for (let i = 0; i < k; i++) { x++; p.push([r, x]); }
    need = 2;
    if (x < n - 1 && x <= n - 3 && Math.random() < 0.75) {
      let r2; do { r2 = R(n); } while (r2 === r);
      const st = r2 > r ? 1 : -1;
      while (r !== r2) { r += st; p.push([r, x]); }
    }
  }
  const m = Array.from({ length: n }, () => Array(n).fill('m'));
  p.forEach(([rr, cc], k) => { m[rr][cc] = k === 0 ? 'S' : k === p.length - 1 ? 'G' : 'w'; });
  return m.map((row) => row.join(''));
}
const KS_DEPTHS = [0, 22, 35, 28, 41, 19, 33, 26];
const KS_POSE = { b: 'bow', j: 'jump', f: 'flap' };
const TOWN = {
  id: 'kushiro', icons: ['🌫️', '🦢'], agent: 'walker', floor: '.', blocked: 'HrcmTostka', targets: 'nq',
  colour: '#2f7d6b', wsBg: '#17303a', wsTool: '#1f3f4c', wsFly: '#284e5e', pyDef: 'step',
  done: { n: 'N', q: 'Q' },
  pyCmd: { put: 'put()', around: 'go_around()', bow: 'bow()', jump: 'jump()', flap: 'flap()', look: 'look()',
    cset0: 'count = 0', report: 'report(count)', best0: 'best = 0', measure: 'd = measure()', setbest: 'best = d', reportbest: 'report(best)' },
  jsCmd: { put: 'put()', around: 'goAround()', bow: 'bow()', jump: 'jump()', flap: 'flap()', look: 'look()',
    cset0: 'setCount(0)', report: 'reportCount()', best0: 'bestZero()', measure: 'measureIt()', setbest: 'setBest()', reportbest: 'reportBest()' },
  pyCond: { ahead: 'is_path_ahead()', right: 'is_path_right()', goal: 'at_goal()', tancho: 'is_tancho()', obst: 'is_marimo() or is_shallow()', deeper: 'd > best' },
  jsCond: { ahead: 'isPathAhead()', right: 'isPathRight()', goal: 'atGoal()', tancho: 'isTancho()', obst: '(isMarimo() || isShallow())', deeper: 'isDeeper()' },
  str: {
    ja: {
      appTitle: typeof GRADE !== 'undefined' && GRADE === 'jr' ? 'やじるしで くしろ' : 'くしろ きりの なかの たんけん',
      pyTitle: 'Pythonで くしろ',
      poses: { b: 'おじぎ', j: 'ジャンプ', f: 'はばたく' },
      bPut: '🍣 ネタを のせる', bLook: '🔭 タンチョウを みる', bAround: '↪ よける（まわりみち）',
      bUntilGoal: '🚩 ゴールに つくまで くりかえす', bIfAhead: 'もし まえが 木道 なら', bIfRight: 'もし みぎが 木道 なら', bElse: 'でなければ',
      bIfTancho: 'もし となりに タンチョウが いたら', bCset: '🔢 カウント を %1 に する', bInc: '🔢 カウント を 1 ふやす', bReport: '📣 カウントを ほうこく する',
      bIfObst: 'もし まえが マリモ または あさせ なら', bIfMarimo: 'もし まえが マリモ なら', bIfShallow: 'もし まえが あさせ なら',
      bBest0: '🏆 さいこう を 0 に する', bMeasure: '📏 とうめいどを はかる', bIfDeeper: 'もし はかった あたい ＞ さいこう なら',
      bSetBest: '🏆 さいこう を はかった あたいに する', bReportBest: '📣 さいこうを ほうこく する',
      bBow: '🙇 おじぎ', bJump: '⤴ ジャンプ', bFlap: '🪶 はばたく', bReportVar: '📣 %1 を ほうこく する',
      defName: 'ステップ', bDef: '⭐ じぶんの ブロック「%1」を つくる', bCall: '⭐ じぶんの ブロック「%1」',
      blocked_H: '🏠 たてものには はいれないよ', blocked_r: '🌊 川に おちちゃう！', blocked_c: '🐟 おみせの カウンターだよ',
      blocked_m: '🌾 しつげんに はいっちゃう！ 木道を すすもう', blocked_T: '🌲 もりには はいれないよ', blocked_o: '🟢 マリモに ぶつかっちゃう！',
      blocked_a: '🪨 あさせで うごけなく なっちゃった！', blocked_s: '❄ ゆきの なかには はいれないよ', blocked_t: '🦩 タンチョウに ちかづきすぎ！',
      blocked_k: '🦢 ハクチョウに ちかづきすぎ！',
      noShop: '🍣 ここには ネタの おみせが ないよ', putDone: '🍣 ここは もう のせたよ', noBird: '🔭 ここからは タンチョウが みえないよ',
      noObst: '↪ まえに よける ものが ないよ', noMeasure: '📏 ここでは はかれないよ', noBest: '🏆 さきに「さいこう を 0 に する」を しよう',
      noReport: '📣 かずを ほうこく して いないよ', wrongCount: (n, real) => `📣 ほうこくした かず（${n}）が ちがうよ。ほんとうは ${real}わ`,
      noReportBest: '📣 さいこうを ほうこく して いないよ', wrongBest: (n) => `📣 ほうこくした あたい（${n}m）は いちばん ふかく ないよ`,
      danceMore: '💃 おてほんより おおく おどって いるよ', wrongPose: (k, p) => `💃 おてほんと ちがう うごきだよ（${k}ばんめは「${p}」）`,
      danceLeft: (n) => `💃 ダンスが まだ とちゅうだよ（あと ${n}こ）`,
      left: (n) => `まだ ネタを のせて いない おみせが ${n}つ あるよ`, notGoal: '🚩 まだ ゴールに ついて いないよ',
      grand: '🏆 どんな ばあいでも クリア！ くしろ マスター！'
    },
    en: {
      appTitle: typeof GRADE !== 'undefined' && GRADE === 'jr' ? 'Kushiro with Arrows' : 'Kushiro Through the Fog',
      pyTitle: 'Python Kushiro',
      poses: { b: 'bow', j: 'jump', f: 'flap' },
      bPut: '🍣 add a topping', bLook: '🔭 look at the crane', bAround: '↪ go around',
      bUntilGoal: '🚩 repeat until the goal', bIfAhead: 'if the boardwalk goes ahead', bIfRight: 'if the boardwalk goes right', bElse: 'else',
      bIfTancho: 'if a red-crowned crane is next to you', bCset: '🔢 set count to %1', bInc: '🔢 count up by 1', bReport: '📣 report the count',
      bIfObst: 'if there is marimo or a shallow ahead', bIfMarimo: 'if there is marimo ahead', bIfShallow: 'if there is a shallow ahead',
      bBest0: '🏆 set best to 0', bMeasure: '📏 measure the clearness', bIfDeeper: 'if the measured value > best',
      bSetBest: '🏆 set best to the measured value', bReportBest: '📣 report the best',
      bBow: '🙇 bow', bJump: '⤴ jump', bFlap: '🪶 flap', bReportVar: '📣 report %1',
      defName: 'step', bDef: '⭐ make my block “%1”', bCall: '⭐ my block “%1”',
      blocked_H: '🏠 You can’t go into a building.', blocked_r: '🌊 You’ll fall into the river!', blocked_c: '🐟 That’s the shop counter.',
      blocked_m: '🌾 You stepped into the marsh! Stay on the boardwalk.', blocked_T: '🌲 You can’t go into the forest.', blocked_o: '🟢 You hit the marimo!',
      blocked_a: '🪨 The boat got stuck in the shallows!', blocked_s: '❄ You can’t go into the deep snow.', blocked_t: '🦩 Too close to the crane!',
      blocked_k: '🦢 Too close to the swan!',
      noShop: '🍣 There is no topping shop here.', putDone: '🍣 You already got a topping here.', noBird: '🔭 You can’t see a crane from here.',
      noObst: '↪ There is nothing to go around.', noMeasure: '📏 You can’t measure here.', noBest: '🏆 First “set best to 0”.',
      noReport: '📣 You haven’t reported the count.', wrongCount: (n, real) => `📣 You reported ${n}, but there ${real > 1 ? 'are' : 'is'} really ${real}.`,
      noReportBest: '📣 You haven’t reported the best.', wrongBest: (n) => `📣 ${n} m is not the deepest.`,
      danceMore: '💃 You danced more than the model.', wrongPose: (k, p) => `💃 That move is different from the model (move ${k} is “${p}”).`,
      danceLeft: (n) => `💃 The dance isn’t finished (${n} more).`,
      left: (n) => `${n} shop${n > 1 ? 's' : ''} still left.`, notGoal: '🚩 You haven’t reached the goal yet.',
      grand: '🏆 It works every time! Kushiro master!'
    }
  },
  status(i) {
    const en = LANG === 'en', k = i.tk || {}, test = i.test ? (en ? '　(changes every run)' : '　（まいかい かわる）') : '';
    if (ST && ST.dance) return (en ? '💃 Moves danced: ' : '💃 おどった かず：') + (k.poses || '').length + ' / ' + N;
    if (ST && ST.check === 'tancho') return (en ? `🔢 Count: ${i.v2}　📣 Reported: ` : `🔢 カウント：${i.v2}　📣 ほうこく：`) + (k.reported == null ? 'ー' : k.reported) + test;
    if (ST && ST.check === 'depth') return (en ? '📏 Measured: ' : '📏 はかった：') + (k.last == null ? 'ー' : k.last + 'm') + (en ? '　🏆 Best: ' : '　🏆 さいこう：') + (k.best == null ? 'ー' : k.best + 'm') + test;
    if (ST && ST.fog) return (en ? '🌫️ In the fog you can see only 1 square around you' : '🌫️ きりで まわり 1マスしか みえない') + test;
    if (!i.total) return test ? test.trim() : (en ? '🚩 Go to the goal' : '🚩 ゴールを めざそう');
    return (en ? `✅ Done: ${i.done} / ${i.total}` : `✅ できた ところ：${i.done} / ${i.total}`) + test;
  },
  // けっかの しらべ（かぞえた かず・さいこう・ダンス）。もんだい なければ null
  check(st, orig, tk, map) {
    if (st.dance) { const n = tk.poses.length; return n < N ? t('danceLeft', N - n) : null; }
    if (st.check === 'tancho') {
      const real = orig.filter((c) => c === 't').length;
      if (tk.reported == null) return t('noReport');
      if (tk.reported !== real) return t('wrongCount', tk.reported, real);
    }
    if (st.check === 'depth') {
      const mx = Math.max(...(map.depths || st.depths).slice(1));
      if (tk.reported == null) return t('noReportBest');
      if (tk.reported !== mx) return t('wrongBest', tk.reported);
    }
    return null;
  },
  // テストの ステージ：木道の かたち・とりの ならび・マリモと あさせ・とうめいどを かえる
  randomMap(st) {
    const R = (n) => Math.floor(Math.random() * n);
    if (st.rnd === 'path') return kushiroPath(st.map.length);
    const rows = st.map.map((r) => r.split('')), sr = st.map.findIndex((r) => r.includes('S')), n = st.map.length;
    if (st.rnd === 'birds') {
      const b = rows[sr - 1];
      for (let x = 1; x < n; x++) b[x] = 'tks'[R(3)];
      if (!b.includes('t')) b[1 + R(n - 1)] = 't';
    }
    if (st.rnd === 'lake') {
      const w = rows[sr];
      for (let x = 1; x < n - 1; x++) w[x] = 'l';
      let x = 2; while (x <= n - 2) { if (Math.random() < 0.5) { w[x] = Math.random() < 0.5 ? 'o' : 'a'; x += 2; } else x++; }
      if (!w.includes('o')) { const k = w.indexOf('a'); w[k > 0 ? k : 2] = 'o'; }
      if (!w.includes('a')) {
        const c = [3, 4, 5, 6].find((k) => k < n - 1 && w[k] === 'l' && !'oa'.includes(w[k - 1]) && !'oa'.includes(w[k + 1]));
        if (c) w[c] = 'a';
      }
    }
    const out = rows.map((r) => r.join(''));
    if (st.rnd === 'depth') out.depths = [0, ...Array.from({ length: n - 1 }, () => 15 + R(27))];
    return out;
  },
  agents: {
    crane: ['....R.....', '....KK....', '....K.....', '....K.....', '...AAAA...', '..AAAAAK..', '..AAAAKK..', '...AAA....', '....K.K...', '....K.K...'],
    crane_b: ['..........', '..........', '..........', '.RKK......', '...KAAA...', '...AAAAAK.', '...AAAAKK.', '....AAA...', '....K.K...', '....K.K...'],
    crane_j: ['....R.....', '....KK....', '....K.....', '...AAAA...', '..AAAAAK..', '..AAAAKK..', '...AAA....', '...K..K...', '..........', '..........'],
    crane_f: ['....R.....', '....KK....', 'A...K....A', 'AA..K...AA', 'AAAAAAAAAA', '.AAAAAAAK.', '...AAAKK..', '...AAA....', '....K.K...', '....K.K...']
  },
  // ダンスの ステージでは ポーズで えが かわる
  agentFor(kind) { return kind === 'crane' && viewTk && viewTk.pose ? 'crane_' + viewTk.pose : kind; },
  // え（1マス 10×10 ドット）。sprite / dot / seaTile / ring は town-world.js
  drawCell(x, y, ch, r, c) {
    const P = {
      house: [['..........', '....RR....', '..RRRRRR..', '.RRRRRRRR.', '..WWWWWW..', '..WDWWDW..', '..WDWWDW..', '..WWWWWW..', '..WWBBWW..', '..........'], { R: '#8a4b3a', W: '#efe9dc', D: '#8cc3ee', B: '#5b4636' }],
      tree: [['....GG....', '...GGGG...', '..GGGGGG..', '...GGGG...', '..GGGGGG..', '.GGGGGGGG.', 'GGGGGGGGGG', '....TT....', '....TT....', '..........'], { G: '#2f6b3a', T: '#6b4a2b' }],
      snowtree: [['....WW....', '...GGGG...', '..WWGGWW..', '...GGGG...', '..GWWGGG..', '.GGGGWWGG.', 'WWGGGGGGWW', '....TT....', '....TT....', '..........'], { G: '#2f6b3a', T: '#6b4a2b', W: '#ffffff' }],
      flag: [['..PBBBB...', '..PBBBBB..', '..PBBBB...', '..P.......', '..P.......', '..P.......', '..P.......', '.PPP......', '..........', '..........'], { P: '#333333', B: '#e53935' }],
      fish: [['..........', '..........', '..........', '.O..OOOO..', '.OOOOWOOO.', '.O..OOOO..', '..........', '..........', '..........', '..........'], { O: '#f08a5d', W: '#ffffff' }],
      bowl: [['..........', '..........', '..........', '..........', '..ROGRYO..', '.WWWWWWWW.', '.KKKKKKKK.', '..KKKKKK..', '...KKKK...', '..........'], { R: '#e05a47', O: '#f5a35c', G: '#6fbf73', Y: '#f2d14b', W: '#ffffff', K: '#3a3a3a' }],
      tower: [['...RRRR...', '..RRRRRR..', '...BBBB...', '...B..B...', '...BBBB...', '...B..B...', '..BBBBBB..', '..B....B..', '..B....B..', '..........'], { R: '#8a5a2b', B: '#6b4a2b' }],
      tancho: [['...R......', '...KK.....', '...K......', '...K......', '..AAAA....', '.AAAAAKK..', '..AAAAK...', '...AA.....', '...K.K....', '...K.K....'], { R: '#e53935', K: '#222222', A: '#ffffff' }],
      swan: [['..........', '...AA.....', '..YKA.....', '....A.....', '....A.....', '...AAAA...', '..AAAAAAA.', '...AAAAA..', '...K..K...', '..........'], { A: '#ffffff', K: '#222222', Y: '#f2d14b' }],
      marimo: [['..........', '..........', '...GGGG...', '..GgGGGG..', '.GGGGgGGG.', '.GgGGGGGG.', '.GGGGGgGG.', '..GGgGGG..', '...GGGG...', '..........'], { G: '#3e8f3a', g: '#7cc46a' }],
      rocks: [['..........', '..........', '.BB.......', 'BBBB...BB.', '.BB...BBBB', '.....BBB..', '..BB......', '.BBBB.....', '..BB......', '..........'], { B: '#8d8677' }],
      buoy: [['..........', '....R.....', '....R.....', '...WWW....', '...RRR....', '...WWW....', '..KKKKK...', '..........', '..........', '..........'], { R: '#e53935', W: '#ffffff', K: '#2c3e50' }]
    };
    const put = (k, a) => { if (a != null) ctx.globalAlpha = a; sprite(x, y, P[k][0], P[k][1]); ctx.globalAlpha = 1; };
    const fill = (col) => { ctx.fillStyle = col; ctx.fillRect(x, y, CELL, CELL); };
    const specks = (n, col, s) => { for (let k = 0; k < n; k++) dot(x, y, Math.floor(rand(r, c, k + (s || 0)) * 10), Math.floor(rand(r, c, k + 5 + (s || 0)) * 10), col); };
    const label = (txt, col, bg) => {
      ctx.font = `bold ${Math.max(9, Math.round(CELL / 4))}px sans-serif`; ctx.textAlign = 'center';
      if (bg) { const w = ctx.measureText(txt).width + 6; ctx.fillStyle = bg; ctx.fillRect(x + CELL / 2 - w / 2, y + CELL * 0.62, w, CELL * 0.3); }
      ctx.fillStyle = col; ctx.fillText(txt, x + CELL / 2, y + CELL * 0.86); ctx.textAlign = 'start';
    };
    const winter = !!(ST && ST.floor && 'ps'.includes(ST.floor));
    const water = (deep) => { fill(deep ? '#1f5fa8' : '#3d8fc6'); for (let k = 0; k < 3; k++) { const px = Math.floor(rand(r, c, k) * 8), py = Math.floor(rand(r, c, k + 9) * 10); dot(x, y, px, py, deep ? '#4f86c6' : '#6fb3e0'); dot(x, y, px + 1, py, deep ? '#4f86c6' : '#6fb3e0'); } };
    // きり：まだ とおって いない、となりより とおい マス
    if (ST && ST.fog && viewTk && !viewTk.seen.includes(',' + key(r, c) + ',') && Math.abs(r - agent.r) + Math.abs(c - agent.c) > 1) {
      fill('#c8d2da'); specks(5, '#e4eaef'); specks(3, '#b3bfc9', 11); return;
    }
    if (ST && ST.dance && r === 0) {   // おてほんの ダンス
      const k = viewTk ? viewTk.poses.length : 0, done = c < k;
      fill(done ? '#d7f0c8' : '#eef3f7');
      sprite(x, y, AGENT['crane_' + ch], { A: '#ffffff', K: '#222222', R: '#e53935' });
      ctx.fillStyle = '#0b2238'; ctx.font = `bold ${Math.max(8, Math.round(CELL / 5))}px sans-serif`; ctx.textAlign = 'center'; ctx.fillText(String(c + 1), x + CELL * 0.14, y + CELL * 0.22); ctx.textAlign = 'start';
      if (done) ring(x, y, '#2e7d32', true);
      if (c === k) { ctx.strokeStyle = '#ffd400'; ctx.lineWidth = Math.max(3, CELL / 12); ctx.strokeRect(x + 2, y + 2, CELL - 4, CELL - 4); }
      return;
    }
    if (ch === 'r') { water(false); return; }
    if (ch === 'H') { fill('#cfc8b8'); put('house'); return; }
    if (ch === 'c') { fill('#a8743f'); ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x, y + CELL * 0.7, CELL, CELL * 0.3); put('fish', 0.9); return; }
    if (ch === 'm') { fill('#8a9a5b'); for (let k = 0; k < 4; k++) { const px = Math.floor(rand(r, c, k) * 9); for (let h = 2; h < 6; h++) dot(x, y, px, 3 + h, '#5e7a3a'); } specks(2, '#6f9fc0', 20); return; }
    if (ch === 'w' || (ch === 'G' && ST && ST.floor === 'w')) {
      fill('#8a9a5b'); ctx.fillStyle = '#c08a52'; ctx.fillRect(x + CELL * 0.1, y + CELL * 0.1, CELL * 0.8, CELL * 0.8);
      ctx.fillStyle = '#8a5e34'; for (let k = 3; k < 10; k += 3) ctx.fillRect(x + CELL * 0.1, y + k * PX, CELL * 0.8, Math.ceil(PX / 2));
      if (ch === 'G') put('tower');
      return;
    }
    if (ch === 'T') { if (winter) { fill('#eef3f7'); put('snowtree'); } else { fill('#7aa860'); put('tree'); } return; }
    if ('stkqQ'.includes(ch)) {
      fill('#f4f7fa'); specks(4, '#d5e1ec');
      if ('tqQ'.includes(ch)) put('tancho');
      if (ch === 'k') put('swan');
      if (ch === 'Q') ring(x, y, '#2e7d32', true);
      return;
    }
    if (ch === 'p') { fill('#e3e9ef'); specks(3, '#c9d3dd'); return; }
    const lakeStage = ST && ST.floor === 'l';
    if (ch === 'l' || ((ch === 'G' || ch === '.') && lakeStage)) {
      water(ST && ST.check === 'depth');
      if (ch === 'G') { ctx.fillStyle = '#c9b98a'; ctx.fillRect(x + CELL * 0.6, y, CELL * 0.4, CELL); put('flag'); }
      return;
    }
    if (ch === 'o') { water(false); put('marimo'); return; }
    if (ch === 'a') { water(false); ctx.globalAlpha = 0.45; fill('#d9c99a'); ctx.globalAlpha = 1; put('rocks'); return; }
    if (ch === 'd') {
      water(true); put('buoy');
      const seen = viewTk && viewTk.measured.includes(',' + c + ',');
      const dp = (TMAP.depths || ST.depths || KS_DEPTHS)[c];
      label(seen ? dp + 'm' : '？', '#ffffff', 'rgba(11,34,56,.7)');
      if (seen && viewTk.best === dp) ring(x, y, '#2e7d32', true);
      return;
    }
    if (ch === 'G' && TMAP.some((row) => row.includes('r')) && TMAP[r].includes('r')) {   // 幣舞橋
      water(false);
      ctx.fillStyle = '#b9b2a3'; ctx.fillRect(x + CELL * 0.18, y, CELL * 0.64, CELL);
      ctx.fillStyle = '#6b6457'; ctx.fillRect(x + CELL * 0.18, y, PX, CELL); ctx.fillRect(x + CELL * 0.82 - PX, y, PX, CELL);
      ctx.fillStyle = '#3e5a4a'; [0.15, 0.85].forEach((fx) => [0.12, 0.88].forEach((fy) => ctx.fillRect(x + CELL * fx - PX, y + CELL * fy - PX, PX * 2, PX * 2)));
      put('flag');
      return;
    }
    // みち
    fill('#cfc8b8'); specks(3, '#bdb5a3');
    if (ch === 'n' || ch === 'N') put('fish');
    if (ch === 'N') { put('bowl'); ring(x, y, '#2e7d32', true); }
    if (ch === 'G') put('flag');
  },
  facts: [
    { title: '幣舞橋', text: '釧路川の 河口ちかくに かかる 橋。北海道の 三大名橋の ひとつで、らんかんには 四季を あらわす 4つの ブロンズ像「四季の像」が ある。橋の うえに 彫刻を おいたのは 日本で はじめて。',
      en: { title: 'Nusamai Bridge', text: 'This bridge crosses the Kushiro River near its mouth. It is one of the three famous bridges of Hokkaido. On its railings stand four bronze statues of the four seasons — the first bridge in Japan to have sculptures on it.' } },
    { title: '和商市場と 勝手丼', text: '1954年に できた 釧路の 市場で、やく 60の おみせが ある。名物の「勝手丼」は、ごはんを かって、すきな ネタを おみせで のせて もらう、じぶんだけの 海鮮丼。',
      en: { title: 'Washō Market and Katte-don', text: 'This Kushiro market opened in 1954 and has about 60 shops. Its famous “katte-don” is a seafood bowl you make yourself: buy a bowl of rice, then have each shop add the toppings you like.' } },
    { title: '釧路湿原', text: '日本で いちばん ひろい 湿原。1980年に 日本で はじめての ラムサール条約の 湿地に なり、1987年7月31日に 国立公園に なった。タンチョウや キタサンショウウオも くらして いる。',
      en: { title: 'Kushiro Marsh', text: 'The largest marsh in Japan. In 1980 it became Japan’s first wetland under the Ramsar Convention, and on 31 July 1987 it became a national park. Red-crowned cranes and Siberian salamanders live there.' } },
    { title: 'タンチョウ', text: 'むかし 日本では いなく なったと おもわれて いたが、1924年に 釧路湿原で 十数羽が みつかった。冬の えさやりなどの ほごで、やく 1,800羽まで ふえた。国の 特別天然記念物。',
      en: { title: 'Red-crowned cranes', text: 'People once thought they had died out in Japan, but in 1924 a dozen or so were found in Kushiro Marsh. Thanks to protection such as winter feeding, there are now about 1,800. They are a Special Natural Monument of Japan.' } },
    { title: '阿寒湖の マリモ', text: '阿寒湖は、まるく 大きく そだつ マリモが あつまって くらす、せかいでも めずらしい 湖。1952年に 国の 特別天然記念物に なり、いまは さわる ことも きんし されて いる。',
      en: { title: 'Marimo of Lake Akan', text: 'Lake Akan is one of the few lakes in the world where marimo grow into large round balls and live together. They became a Special Natural Monument in 1952, and now even touching them is not allowed.' } },
    { title: '摩周湖', text: '水が とても すんだ 湖。1931年に 41.6m の ふかさまで みえる とうめいどを はかり、そのころの せかい一 だった。きりが でる ことが おおい 湖でも ある。',
      en: { title: 'Lake Mashū', text: 'A lake with very clear water. In 1931 its clearness was measured at 41.6 m — the clearest in the world at that time. It is also a lake that is often covered in fog.' } },
    { title: 'タンチョウの ダンス', text: 'タンチョウは 冬に、つがいで おどる ような「求愛ダンス」を 見せる。タンチョウは 日本で ひなを そだてる ただ 1しゅるいの ツルで、北海道の 東では 1年じゅう くらして いる。',
      en: { title: 'The cranes’ dance', text: 'In winter, red-crowned crane pairs show a “courtship dance”. They are the only crane that raises chicks in Japan, and in eastern Hokkaido they live all year round.' } }
  ],
  levels: {
    /* ----- ふつう ----- */
    sr: [
      { title: 'ステージ1　幣舞橋へ',
        en: { title: 'Stage 1: To Nusamai Bridge', text: 'Walk from the station to Nusamai Bridge 🚩 over the Kushiro River. Follow the road in order.', hint: 'forward ×4 → turn left → forward ×3' },
        text: 'えきから あるいて、釧路川に かかる 幣舞橋 🚩 へ。みちを じゅんばんに すすもう。',
        hint: 'まえに すすむ 4かい → ひだりを むく → まえに すすむ 3かい',
        map: ['HHHH.HHH', 'HHHH.HHH', 'rrrrGrrr', 'HHHH.HHH', 'HHHH.HHH', 'S....HHH', 'HHHHHHHH', 'HHHHHHHH'], dir: 1, goal: 'tour', limit: 8,
        blocks: ['tw_forward', 'tw_right', 'tw_left'], spec: ['f', 'f', 'f', 'f', 'l', 'f', 'f', 'f'], fact: 0 },
      { title: 'ステージ2　和商市場の 勝手丼',
        en: { title: 'Stage 2: Katte-don at Washō Market', text: 'Carry your bowl of rice through the market and get a topping 🍣 at each of the 3 shops. Find the part that repeats.', hint: 'repeat 3 (forward → forward → add a topping) → forward' },
        text: 'ごはんを もって 市場を あるき、3つの おみせで ネタ 🍣 を「のせる」。おなじ うごきを くりかえそう。',
        hint: '3かい くりかえす（すすむ → すすむ → のせる）→ すすむ',
        map: ['HHHHHHHH', 'HHHHHHHH', 'cccccccc', 'S.n.n.nG', 'cccccccc', 'HHHHHHHH', 'HHHHHHHH', 'HHHHHHHH'], dir: 1, goal: 'tour', limit: 5,
        blocks: ['tw_forward', 'tw_put', 'controls_repeat_ext'], spec: [['rep', 3, ['f', 'f', 'put']], 'f'], fact: 1 },
      { title: 'ステージ3　きりの 釧路湿原',
        en: { title: 'Stage 3: Kushiro Marsh in the fog', text: 'In the fog you can only see 1 square ahead. “If the boardwalk goes ahead, move; else if it goes right, turn right; else turn left” — repeat until the lookout 🗼. The boardwalk changes every run. Tested on 20 marshes!', hint: 'repeat until the goal (if ahead: forward  else: if right: turn right  else: turn left)' },
        text: 'きりで 1マス さきしか みえない。「もし まえが 木道 なら すすむ、でなければ もし みぎが 木道 なら みぎを むく、でなければ ひだりを むく」を くりかえして 展望台 🗼 まで。木道の かたちは まいかい かわるよ。20この 湿原で テストするよ！',
        hint: 'ゴールに つくまで くりかえす（もし まえが 木道 なら［すすむ］でなければ［もし みぎが 木道 なら［みぎを むく］でなければ［ひだりを むく］］）',
        map: ['mmmmmmmm', 'mmmmmmmm', 'mmmmmmmm', 'mmwwwmmm', 'Swwmwmmm', 'mmmmwwwG', 'mmmmmmmm', 'mmmmmmmm'], fog: true, floor: 'w', dir: 1, goal: 'tour', mode: 'test', rnd: 'path', limit: 6,
        blocks: ['tw_forward', 'tw_right', 'tw_left', 'tw_until_goal', 'tw_ifelse_ahead', 'tw_ifelse_right'],
        spec: [['untilc', 'goal', [['ifc', 'ahead', ['f'], [['ifc', 'right', ['r'], ['l']]]]]]], fact: 2 },
      { title: 'ステージ4　タンチョウを かぞえよう',
        en: { title: 'Stage 4: Count the cranes', text: 'Walk across the snow in Tsurui and count only the red-crowned cranes 🦩 next to you (not the swans 🦢). At the end, report the count. The birds change every run. Tested on 20 fields!', hint: 'set count to 0 → repeat 7 (forward → if a crane is next to you: count up by 1) → report the count' },
        text: '鶴居村の ゆきの はらを あるいて、となりに いる タンチョウ 🦩 だけを かぞえ、さいごに かずを ほうこく しよう。ハクチョウ 🦢 は かぞえない。ならびは まいかい かわるよ。20この はらで テストするよ！',
        hint: 'カウントを 0 に する → 7かい くりかえす（すすむ → もし となりに タンチョウが いたら［カウントを 1 ふやす］）→ ほうこく する',
        map: ['TTTTTTTT', 'TTTTTTTT', 'stsktkts', 'Sppppppp', 'ssssssss', 'ssssssss', 'TTTTTTTT', 'TTTTTTTT'], floor: 'p', check: 'tancho', dir: 1, goal: 'tour', mode: 'test', rnd: 'birds', limit: 6,
        blocks: ['tw_forward', 'controls_repeat_ext', 'tw_cset', 'tw_inc', 'tw_if_tancho', 'tw_report'],
        spec: ['cset0', ['rep', 7, ['f', ['ifn', 'tancho', ['inc']]]], 'report'], fact: 3 },
      { title: 'ステージ5　阿寒湖の マリモを まもろう',
        en: { title: 'Stage 5: Protect the marimo of Lake Akan', text: 'Take the boat to the far shore 🚩. If there is marimo OR a shallow ahead, go around it; else go straight. Their places change every run. Tested on 20 lakes!', hint: 'repeat until the goal (if there is marimo or a shallow ahead: go around  else: forward)' },
        text: 'ボートで むこうぎし 🚩 へ。まえが マリモ「または」あさせ なら よけて（まわりみち）、でなければ まっすぐ。ばしょは まいかい かわるよ。20この 湖で テストするよ！',
        hint: 'ゴールに つくまで くりかえす（もし まえが マリモ または あさせ なら［よける］でなければ［すすむ］）',
        map: ['TTTTTTTT', 'TTTTTTTT', 'llllllll', 'SlollalG', 'llllllll', 'llllllll', 'TTTTTTTT', 'TTTTTTTT'], floor: 'l', agent: 'boat', dir: 1, goal: 'tour', mode: 'test', rnd: 'lake', limit: 4,
        blocks: ['tw_forward', 'tw_around', 'tw_until_goal', 'tw_ifelse_obst'],
        spec: [['untilc', 'goal', [['ifc', 'obst', ['around'], ['f']]]]], fact: 4 },
      { title: 'ステージ6　摩周湖の とうめいど',
        en: { title: 'Stage 6: How clear is Lake Mashū?', text: 'Measure the clearness of the water at 7 places 📏. Keep the deepest value as “best” and report it at the end. The values change every run. Tested on 20 days!', hint: 'set best to 0 → repeat 7 (forward → measure → if the measured value > best: set best to it) → report the best' },
        text: '7か所で 水の とうめいど 📏 を はかり、いちばん ふかく みえた あたいを「さいこう」に のこして、さいごに ほうこく しよう。あたいは まいかい かわるよ。20にちで テストするよ！',
        hint: 'さいこうを 0 に する → 7かい くりかえす（すすむ → はかる → もし はかった あたい ＞ さいこう なら［さいこうを はかった あたいに する］）→ さいこうを ほうこく する',
        map: ['TTTTTTTT', 'TTTTTTTT', 'llllllll', 'Sddddddd', 'llllllll', 'llllllll', 'TTTTTTTT', 'TTTTTTTT'], depths: KS_DEPTHS, floor: 'l', agent: 'boat', check: 'depth', dir: 1, goal: 'tour', mode: 'test', rnd: 'depth', limit: 7,
        blocks: ['tw_forward', 'controls_repeat_ext', 'tw_best0', 'tw_measure', 'tw_if_deeper', 'tw_setbest', 'tw_reportbest'],
        spec: ['best0', ['rep', 7, ['f', 'measure', ['ifn', 'deeper', ['setbest']]]], 'reportbest'], fact: 5 },
      { title: 'ステージ7　タンチョウの ダンス',
        en: { title: 'Stage 7: The cranes’ dance', text: 'Dance like the model in the top row. Put the part that repeats into your own block “step”, then combine it with the other moves.', hint: 'make my block “step” (jump → flap → jump);  repeat 2 (bow → step)' },
        text: 'おてほんの ダンス（いちばん うえの れつ）を おどろう。くりかえす ぶぶんを じぶんの ブロック「ステップ」に まとめて、くみあわせて つかおう。',
        hint: 'じぶんの ブロック「ステップ」を つくる（ジャンプ → はばたく → ジャンプ）、2かい くりかえす（おじぎ → ステップ）',
        map: ['bjfjbjfj', 'ssssssss', 'ssssssss', 'ssssssss', 'sssSssss', 'ssssssss', 'TTTTTTTT', 'TTTTTTTT'], floor: 's', dance: true, agent: 'crane', dir: 0, goal: 'tour', limit: 7,
        blocks: ['tw_bow', 'tw_jump', 'tw_flap', 'controls_repeat_ext', 'tw_def', 'tw_call'],
        def: ['jump', 'flap', 'jump'], spec: [['rep', 2, ['bow', 'call']]], fact: 6 }
    ],
    /* ----- やじるし（ていがくねん） ----- */
    jr: [
      { title: 'ステージ1　幣舞橋へ いこう',
        en: { title: 'Stage 1: To the bridge', text: 'Go right ➡ 2 times and up ⬆ 2 times to the bridge 🚩.', hint: 'right ×2 → up ×2' },
        text: '「みぎへ ➡」を 2かい、「うえへ ⬆」を 2かい。はし 🚩 まで いこう。',
        hint: 'みぎへ 2つ → うえへ 2つ',
        map: ['HH.HH', 'rrGrr', 'HH.HH', 'S..HH', 'HHHHH'], dir: 1, goal: 'tour',
        blocks: ['tw_up', 'tw_goright'], spec: ['RT', 'RT', 'U', 'U'], fact: 0 },
      { title: 'ステージ2　勝手丼を つくろう',
        en: { title: 'Stage 2: Make a katte-don', text: 'Get a topping 🍣 at each of the 3 shops, then go to the flag. Use a loop.', hint: 'repeat 3 (right → add a topping) → right' },
        text: '3つの おみせで ネタ 🍣 を のせて、はたまで いこう。くりかえしを つかおう。',
        hint: '3かい くりかえす（みぎへ → のせる）→ みぎへ',
        map: ['HHHHH', 'ccccc', 'SnnnG', 'ccccc', 'HHHHH'], dir: 1, goal: 'tour', limit: 4,
        blocks: ['tw_goright', 'tw_put', 'controls_repeat_ext'], spec: [['rep', 3, ['RT', 'put']], 'RT'], fact: 1 },
      { title: 'ステージ3　湿原の 木道',
        en: { title: 'Stage 3: The marsh boardwalk', text: 'Walk only on the boardwalk to the lookout 🗼. Don’t step into the marsh!', hint: 'right → up ×2 → right ×2' },
        text: '木道だけを あるいて 展望台 🗼 まで。しつげんに はいらないでね。',
        hint: 'みぎへ → うえへ 2つ → みぎへ 2つ',
        map: ['mmmmm', 'mwwGm', 'mwmmm', 'Swmmm', 'mmmmm'], floor: 'w', dir: 1, goal: 'tour',
        blocks: ['tw_up', 'tw_down', 'tw_goright', 'tw_goleft'], spec: ['RT', 'U', 'U', 'RT', 'RT'], fact: 2 },
      { title: 'ステージ4　タンチョウを みよう',
        en: { title: 'Stage 4: Watch the cranes', text: 'Look at 🔭 each of the 3 red-crowned cranes with a loop.', hint: 'repeat 3 (right → look)' },
        text: '3わの タンチョウを 🔭 みよう。くりかえしで まとめよう。',
        hint: '3かい くりかえす（みぎへ → みる）',
        map: ['TTTTT', 'sqqqs', 'Spppp', 'sssss', 'TTTTT'], floor: 'p', dir: 1, goal: 'tour', limit: 3,
        blocks: ['tw_goright', 'tw_look', 'controls_repeat_ext'], spec: [['rep', 3, ['RT', 'look']]], fact: 3 },
      { title: 'ステージ5　マリモを よけよう',
        en: { title: 'Stage 5: Go around the marimo', text: 'Take the boat to the flag 🚩 without touching the marimo 🟢.', hint: 'right → up → right ×2 → down → right' },
        text: 'マリモ 🟢 に さわらないように、ボートで はた 🚩 まで いこう。',
        hint: 'みぎへ → うえへ → みぎへ 2つ → したへ → みぎへ',
        map: ['TTTTT', 'lllll', 'SlolG', 'lllll', 'TTTTT'], floor: 'l', agent: 'boat', dir: 1, goal: 'tour',
        blocks: ['tw_up', 'tw_down', 'tw_goright', 'tw_goleft'], spec: ['RT', 'U', 'RT', 'RT', 'D', 'RT'], fact: 4 }
    ]
  },
  py: [
    { title: 'ステージ1　forward() で 幣舞橋へ',
      en: { title: 'Stage 1: forward() to the bridge', text: 'Walk to Nusamai Bridge with forward(), turn_left() and turn_right().', hint: 'forward() ×4 → turn_left() → forward() ×3' },
      text: 'forward()・turn_left()・turn_right() で 幣舞橋へ。', hint: 'forward() ×4 → turn_left() → forward() ×3',
      blocks: ['w_forward', 'w_turn_right', 'w_turn_left'], start: 'forward()\n', startEn: 'forward()\n' },
    { title: 'ステージ2　for で 勝手丼',
      en: { title: 'Stage 2: for and katte-don', text: 'put() a topping at the 3 shops. Use for for the part that repeats.', hint: 'for i in range(3): forward(), forward(), put() → forward()' },
      text: '3つの おみせで put()。くりかえす ところを for で かこう。', hint: 'for i in range(3): の なかで forward() forward() put() → さいごに forward()',
      blocks: ['w_forward', 'w_put', 'w_repeat'], start: 'for i in range(3):\n    forward()\n', startEn: 'for i in range(3):\n    forward()\n' },
    { title: 'ステージ3　センサーで すすむ',
      en: { title: 'Stage 3: Moving with sensors', text: 'Use is_path_ahead() and is_path_right() to decide each move, until at_goal(). Tested on 20 marshes!', hint: 'while not at_goal(): if is_path_ahead(): forward()  elif is_path_right(): turn_right()  else: turn_left()' },
      text: 'is_path_ahead() と is_path_right() で つぎの うごきを きめて、at_goal() まで くりかえそう。20この 湿原で テストするよ！', hint: 'while not at_goal(): の なかで if is_path_ahead(): forward()  elif is_path_right(): turn_right()  else: turn_left()',
      blocks: ['w_forward', 'w_turn_right', 'w_turn_left', 'w_until', 'w_if_is_path_ahead', 'w_ifelse_is_path_ahead', 'w_ifelse_is_path_right'], start: 'while not at_goal():\n    \n', startEn: 'while not at_goal():\n    \n' },
    { title: 'ステージ4　count で かぞえる',
      en: { title: 'Stage 4: Counting with count', text: 'Start with count = 0. Add 1 with count += 1 each time is_tancho() is true, then report(count). Tested on 20 fields!', hint: 'count = 0 → for i in range(7): forward(), if is_tancho(): count += 1 → report(count)' },
      text: 'count = 0 から はじめて、is_tancho() の ときに count += 1。さいごに report(count)。20この はらで テストするよ！', hint: 'count = 0 → for i in range(7): の なかで forward()、if is_tancho(): count += 1 → report(count)',
      blocks: ['w_forward', 'w_repeat', 'w_set', 'w_add', 'w_if_is_tancho', 'w_report'], start: 'count = 0\nfor i in range(7):\n    forward()\n', startEn: 'count = 0\nfor i in range(7):\n    forward()\n' },
    { title: 'ステージ5　or（または）',
      en: { title: 'Stage 5: or', text: 'go_around() when is_marimo() or is_shallow() is true; otherwise forward(). Tested on 20 lakes!', hint: 'while not at_goal(): if is_marimo() or is_shallow(): go_around()  else: forward()' },
      text: 'is_marimo() か is_shallow() の どちらかが ほんとうなら go_around()、でなければ forward()。20この 湖で テストするよ！', hint: 'while not at_goal(): の なかで if is_marimo() or is_shallow(): go_around()  else: forward()',
      blocks: ['w_forward', 'w_go_around', 'w_until', 'w_ifelse_marimo_or_shallow', 'w_if_is_marimo', 'w_if_is_shallow'], start: 'while not at_goal():\n    \n', startEn: 'while not at_goal():\n    \n' },
    { title: 'ステージ6　いちばん おおきい あたい',
      en: { title: 'Stage 6: The biggest value', text: 'd = measure() gives the value. If d > best, keep it with best = d. At the end, report(best). Tested on 20 days!', hint: 'best = 0 → for i in range(7): forward(), d = measure(), if d > best: best = d → report(best)' },
      text: 'd = measure() で あたいを はかり、d > best なら best = d で のこそう。さいごに report(best)。20にちで テストするよ！', hint: 'best = 0 → for i in range(7): の なかで forward()、d = measure()、if d > best: best = d → report(best)',
      blocks: ['w_forward', 'w_repeat', 'w_set', 'w_setcall', 'w_copy', 'w_if_cmp', 'w_report'], start: 'best = 0\nfor i in range(7):\n    forward()\n', startEn: 'best = 0\nfor i in range(7):\n    forward()\n' },
    { title: 'ステージ7　def step(): で ダンス',
      en: { title: 'Stage 7: Dance with def step():', text: 'Make step() with def (jump, flap, jump), then combine it with bow() in a for loop.', hint: 'def step(): jump(), flap(), jump()  →  for i in range(2): bow(), step()' },
      text: 'def で step()（jump() flap() jump()）を つくって、bow() と くみあわせて for で くりかえそう。', hint: 'def step(): の なかに jump() flap() jump() → for i in range(2): bow() step()',
      blocks: ['w_bow', 'w_jump', 'w_flap', 'w_repeat', 'w_def', 'w_call'], start: 'def step():\n    jump()\n\n', startEn: 'def step():\n    jump()\n\n' }
  ]
};
