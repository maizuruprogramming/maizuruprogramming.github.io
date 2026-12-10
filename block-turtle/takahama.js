/* =====================================================================
   ⛰️ たかはまの データ（ステージ・ことば・まめちしき・え）
   福井県高浜町を めぐる：佐伎治神社 → 和田海岸 → 青葉山ハーバルビレッジ → 青葉山。
   「もし〜なら／でなければ」「ひきすう つきの じぶんの ブロック」「〜まで くりかえす ＋ もし」を まなぶ。
   town-world.js の まえに よみこむ（GRADE：'sr'＝ふつう・'jr'＝やじるし）
   まめちしきの でどころ：ふくいドットコム・若狭高浜観光協会・京都府レッドデータブック2015 など（かいせつしょ の ほん に のせる）
   ===================================================================== */
// よこから みた やまの ちずを つくる（h＝れつごとの たかさ、goal＝さんちょうの れつ、peak＝しるしを たてる れつ）
function takahamaSide(h, goal, peak, size) {
  const n = size || 8, rows = [];
  for (let r = 0; r < n; r++) {
    let row = '';
    for (let c = 0; c < n; c++) {
      const top = n - 2 - h[c];   // たっている マス
      row += r > top ? 'M' : r < top ? 'a' : c === 0 ? 'S' : c === goal ? 'G' : c === peak ? 'P' : 'a';
    }
    rows.push(row);
  }
  return rows;
}
const TOWN = {
  id: 'takahama', icons: ['⛰️', '⛩️'], agent: 'walker', floor: 's', blocked: '.LHM', targets: 'JOgez',
  colour: '#2f7d4f', wsBg: '#132a3a', wsTool: '#1a3a4f', wsFly: '#234b63', pyDef: 'climb',
  str: {
    ja: {
      appTitle: typeof GRADE !== 'undefined' && GRADE === 'jr' ? 'やじるしで たかはま' : 'たかはま ぐるっと たんけん',
      pyTitle: 'Pythonで たかはま',
      bPray: '⛩️ おまいり する', bPick: '🗑 ゴミを ひろう', bHerb: '🌿 ハーブを つむ', bWeed: '🍂 ざっそうを ぬく',
      bIfTrash: 'もし ここに 🗑 ゴミが あったら', bIfHerb: 'もし ここが 🌿 ハーブ なら', bIfSlope: 'もし まえが ⛰️ のぼりざか なら', bElse: 'でなければ',
      bClimb: '⛰️ のぼる（1だん）', bDescend: '⛰️ くだる（1だん）', bTop: '🚩 さんちょうに つくまで くりかえす',
      bDefP: '⭐ じぶんの ブロック「%1」（だん）を つくる', bCallP: '⭐「%1」%2 だん', bRepN: '「だん」の かずだけ くりかえす', defName: 'のぼる',
      bDef: '⭐ じぶんの ブロック「%1」を つくる', bCall: '⭐ じぶんの ブロック「%1」',
      blocked_sea: '🌊 うみに はいっちゃう！ みちを すすもう', blocked_L: '🌲 もりには はいれないよ', blocked_H: '🏠 いえには はいれないよ', blocked_M: '⛰️ やまに ぶつかったよ',
      noPray: '⛩️ ここには おまいり する ところが ないよ', noTrash: '🗑 ここには ゴミが ないよ',
      noHerb: '🌿 ここには ハーブが ないよ', isWeed: '🍂 それは ざっそうだよ。ハーブだけ つもう', noWeed: '🍂 ここには ざっそうが ないよ', isHerbNot: '🌿 ハーブを ぬいちゃった！ ざっそうだけ ぬこう',
      slopeUp: '⛰️ のぼりざかだよ。「のぼる」を つかおう', slopeDown: '⛰️ くだりざかだよ。「くだる」を つかおう', flat: '⛰️ たいらな みちだよ。「まえに すすむ」で いこう',
      cliff: '⛰️ がけが たかすぎて のぼれないよ', tooDeep: '⛰️ ふかすぎて くだれないよ',
      left: (n) => `まだ のこって いる ところが ${n}こ あるよ`, notGoal: '🚩 まだ ゴールに ついて いないよ',
      grand: '🏆 どんな ばあいでも クリア！ たかはま マスター！'
    },
    en: {
      appTitle: typeof GRADE !== 'undefined' && GRADE === 'jr' ? 'Takahama with Arrows' : 'Takahama Explorer',
      pyTitle: 'Python Takahama',
      bPray: '⛩️ pray', bPick: '🗑 pick up trash', bHerb: '🌿 pick the herb', bWeed: '🍂 pull the weed',
      bIfTrash: 'if there is 🗑 trash here', bIfHerb: 'if this is a 🌿 herb', bIfSlope: 'if the path ahead goes ⛰️ up', bElse: 'else',
      bClimb: '⛰️ climb up (1 step)', bDescend: '⛰️ climb down (1 step)', bTop: '🚩 repeat until the summit',
      bDefP: '⭐ make my block “%1” (steps)', bCallP: '⭐ “%1” %2 steps', bRepN: 'repeat “steps” times', defName: 'climb',
      bDef: '⭐ make my block “%1”', bCall: '⭐ my block “%1”',
      blocked_sea: '🌊 That’s the sea! Stay on the path.', blocked_L: '🌲 You can’t go into the forest.', blocked_H: '🏠 You can’t go into a house.', blocked_M: '⛰️ You bumped into the mountain.',
      noPray: '⛩️ There is nowhere to pray here.', noTrash: '🗑 There is no trash here.',
      noHerb: '🌿 There is no herb here.', isWeed: '🍂 That’s a weed. Pick only the herbs.', noWeed: '🍂 There is no weed here.', isHerbNot: '🌿 Oops, you pulled out a herb! Pull only the weeds.',
      slopeUp: '⛰️ The path goes up. Use “climb up”.', slopeDown: '⛰️ The path goes down. Use “climb down”.', flat: '⛰️ The path is flat. Use “move forward”.',
      cliff: '⛰️ That cliff is too high to climb.', tooDeep: '⛰️ It’s too deep to climb down.',
      left: (n) => `${n} place${n > 1 ? 's are' : ' is'} still left.`, notGoal: '🚩 You haven’t reached the goal yet.',
      grand: '🏆 It works every time! Takahama master!'
    }
  },
  status(i) {
    const en = LANG === 'en';
    if (i.side) return (en ? `⛰️ Height: step ${i.level}` : `⛰️ たかさ：${i.level} だんめ`) + (i.test ? (en ? '　(the mountain changes every run)' : '　（やまの かたちは まいかい かわる）') : '');
    const s = en ? `✅ Done: ${i.done} / ${i.total}` : `✅ できた ところ：${i.done} / ${i.total}`;
    return s + (i.test ? (en ? '　(changes every run)' : '　（ばしょは まいかい かわる）') : '');
  },
  // テストの ステージ：ゴミ・ハーブの ばしょ、やまの かたちを かえる
  randomMap(st) {
    if (st.side) {   // さんちょうの ばしょ（4〜7れつめ）も かわる。さんちょうの さきは くだりざか
      const g = 4 + Math.floor(Math.random() * 4), h = [0];
      for (let c = 1; c <= g; c++) h.push(h[c - 1] + (c === g || (h[c - 1] < 4 && Math.random() < 0.6) ? 1 : 0));   // たかさは 5だんまで
      for (let c = g + 1; c < 8; c++) h.push(Math.max(0, h[c - 1] - 1));
      return takahamaSide(h, g);
    }
    return st.map.map((row) => {
      if (!row.startsWith('S')) return row;
      let cells = '';
      for (let c = 1; c < row.length; c++) cells += st.rnd === 'g' ? (Math.random() < 0.45 ? 'g' : 's') : (Math.random() < 0.5 ? 'e' : 'z');
      if (st.rnd === 'g' && !cells.includes('g')) cells = 'g' + cells.slice(1);
      return 'S' + cells;
    });
  },
  // え（1マス 10×10 ドット）。sprite / dot / seaTile / sandTile は town-world.js
  drawCell(x, y, ch, r, c) {
    const P = {
      tree: [['....GG....', '...GGGG...', '..GGGGGG..', '.GGGGGGGG.', '..GGGGGG..', '.GGGGGGGG.', 'GGGGGGGGGG', '....TT....', '....TT....', '..........'], { G: '#2f6b2c', T: '#6b4a2b' }],
      house: [['..........', '....RR....', '..RRRRRR..', '.RRRRRRRR.', '..WWWWWW..', '..WDWWWW..', '..WDWWBW..', '..WWWWBW..', '..WWWWWW..', '..........'], { R: '#7a4b3a', W: '#efe6d2', D: '#8cc3ee', B: '#7a4b3a' }],
      torii: [['RRRRRRRRRR', '.RRRRRRRR.', '..R....R..', 'RRRRRRRRRR', '..R....R..', '..R....R..', '..R....R..', '..R....R..', '..R....R..', '..........'], { R: '#c62828' }],
      lantern: [['....KK....', '...RRRR...', '..RYRRYR..', '..RRRRRR..', '..RYRRYR..', '..RRRRRR..', '...RRRR...', '....KK....', '..........', '..........'], { R: '#e53935', Y: '#ffcc80', K: '#333333' }],
      bottle: [['..........', '....GG....', '....CC....', '...CCCC...', '...CWCC...', '...CWCC...', '...CCCC...', '...CCCC...', '..........', '..........'], { G: '#2a8f5b', C: '#e8f6ff', W: '#ffffff' }],
      herb: [['....PP....', '....PP....', '..L.S.L...', '.LLLSLLL..', '..L.S.L...', '.LLLSLLL..', '....S.....', '....S.....', '..........', '..........'], { P: '#9575cd', L: '#66bb6a', S: '#2e7d32' }],
      weed: [['..........', '..........', '.B..B..B..', '..B.B.B...', '...BBB....', '.B.BBB.B..', '..BBBBB...', '...BBB....', '..........', '..........'], { B: '#8d6e2a' }],
      flag: [['..PBBBB...', '..PBBBBB..', '..PBBBB...', '..P.......', '..P.......', '..P.......', '..P.......', '.PPP......', '..........', '..........'], { P: '#333333', B: '#1e63b5' }],
      peak: [['..........', '..WWWWWW..', '..WKKKKW..', '..WWWWWW..', '....P.....', '....P.....', '....P.....', '...PPP....', '..........', '..........'], { W: '#ffffff', K: '#555555', P: '#6b4a2b' }]
    };
    const put = (k) => sprite(x, y, P[k][0], P[k][1]);
    const fill = (col) => { ctx.fillStyle = col; ctx.fillRect(x, y, CELL, CELL); };
    if (ST && ST.side) {   // よこから みた やま
      if (ch === 'M') {
        const top = r === 0 || view[key(r - 1, c)] !== 'M';
        fill('#7a5a3a');
        for (let k = 0; k < 5; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 4) * 10), '#6a4a2c');
        if (top) { ctx.fillStyle = '#5e9c3a'; ctx.fillRect(x, y, CELL, CELL * 0.3); }
        return;
      }
      fill('#bfe3f5');
      if (r < 2) for (let k = 0; k < 2; k++) dot(x, y, Math.floor(rand(r, c, k) * 9), Math.floor(rand(r, c, k + 2) * 9), '#ffffff');
      if (ch === 'G') put('flag');
      if (ch === 'P') put('peak');
      return;
    }
    if (ch === '.') { seaTile(x, y, r, c); return; }
    if (ch === 'L') { fill('#cfe3a8'); put('tree'); return; }
    if (ch === 'H') { fill('#d9ccae'); put('house'); return; }
    if ('ezEZ'.includes(ch)) { fill('#c9dc93'); for (let k = 0; k < 4; k++) dot(x, y, Math.floor(rand(r, c, k) * 10), Math.floor(rand(r, c, k + 5) * 10), '#a9c070'); }
    else sandTile(x, y, r, c);
    if ('Jj'.includes(ch)) put('torii');
    if ('Oo'.includes(ch)) put('lantern');
    if (ch === 'g') put('bottle');
    if ('eE'.includes(ch)) put('herb');
    if (ch === 'z') put('weed');
    if (ch === 'G') put('flag');
    if ('joEZx'.includes(ch)) ring(x, y, '#2e7d32', true);
  },
  facts: [
    { title: '佐伎治神社', text: '1000年 いじょう まえから あると いわれる、高浜の ふるい 神社。本殿の ちかくには「神が宿る岩」と よばれる 大きな 岩が ある。',
      en: { title: 'Sakichi Shrine', text: 'An old shrine in Takahama, said to be more than 1,000 years old. Near the main hall is a huge rock called “the rock where the gods dwell”.' } },
    { title: '高浜七年祭', text: '佐伎治神社の おまつり。6年ごと（かぞえて 7年め）に ひらかれ、東山・中ノ山・西山の 3つの みこしが まちを まわる。太刀振や 神楽も 奉納される、嶺南で いちばん 大きな おまつりの ひとつ。',
      en: { title: 'The Takahama Seven-Year Festival', text: 'The festival of Sakichi Shrine, held every six years (the seventh year, counting both ends). Three portable shrines go around the town, with sword dances and kagura. It is one of the biggest festivals in the Reinan area.' } },
    { title: 'ブルーフラッグの ビーチ', text: '若狭和田ビーチは 2016年、水の きれいさ・かんきょう・あんぜん などの きびしい きじゅんを みたす 国際的な 認証「ブルーフラッグ」を、アジアで はじめて 取得した ビーチの ひとつ。',
      en: { title: 'A Blue Flag beach', text: 'In 2016, Wakasa Wada Beach became one of the first beaches in Asia to receive the Blue Flag, an international award with strict rules on clean water, the environment and safety.' } },
    { title: '青葉山ハーバルビレッジ', text: '青葉山の ふもとに ある「健康長寿の里」。青葉山には たべられる 草や 薬に なる 草が たくさん 自生して いて、薬草茶づくり などが できる。',
      en: { title: 'Aobayama Herbal Village', text: 'A “village of healthy long life” at the foot of Mt. Aoba. Many edible and medicinal plants grow wild on the mountain, and you can try making herbal tea.' } },
    { title: '青葉山（若狭富士）', text: '高浜町と 京都府舞鶴市の さかいに ある、標高 693m の 山。ふじさんの ような かたちから「若狭富士」と よばれる。',
      en: { title: 'Mt. Aoba (Wakasa Fuji)', text: 'A 693 m mountain on the border of Takahama and Maizuru in Kyoto. Its shape, like Mt. Fuji, gives it the name “Wakasa Fuji”.' } },
    { title: '東峰と 西峰', text: '青葉山は、東峰（693m）と 西峰（692m）の ふたつの ピークが ある 山。むかしの 火山の はたらきで できたと されている。',
      en: { title: 'East Peak and West Peak', text: 'Mt. Aoba has two peaks: the East Peak (693 m) and the West Peak (692 m). It is thought to have been made by ancient volcanic activity.' } },
    { title: 'オオキンレイカ', text: '福井県と 京都府に しか ない めずらしい 花で、青葉山は その 数少ない 自生地の ひとつ。絶滅の おそれが あり、かってに とる ことは きんし されて いる。',
      en: { title: 'Ōkinreika', text: 'A rare flower found only in Fukui and Kyoto, and Mt. Aoba is one of the few places it grows wild. It is endangered, and picking it without permission is not allowed.' } }
  ],
  levels: {
    /* ----- ふつう（ブロック・まえに すすむ と むきを かえる） ----- */
    sr: [
      { title: 'ステージ1　佐伎治神社へ おまいり',
        en: { title: 'Stage 1: Visit Sakichi Shrine', text: 'Walk from the station to the shrine and “pray ⛩️” at the torii gate.', hint: 'forward ×3 → turn left → forward ×2 → pray' },
        text: 'えきから じんじゃまで あるいて、とりいの マスで「おまいり する ⛩️」。',
        hint: 'まえに すすむ 3かい → ひだりを むく → まえに すすむ 2かい → おまいり する',
        map: ['LLLLLLLL', 'LLLJLLLL', 'HHHsHHHH', 'Sssssss.', 'HHHHHHH.', '........', '........', '........'], dir: 1, goal: 'tour', limit: 7,
        blocks: ['tw_forward', 'tw_right', 'tw_left', 'tw_pray'], spec: ['f', 'f', 'f', 'l', 'f', 'f', 'pray'], fact: 0 },
      { title: 'ステージ2　七年祭の おたびしょ めぐり',
        en: { title: 'Stage 2: The festival stops', text: 'Walk with the portable shrine and “pray” at the 3 resting places 🏮. Find the part that repeats.', hint: 'repeat 3 (forward → forward → pray) → forward' },
        text: 'みこしと いっしょに あるき、3つの おたびしょ 🏮 で「おまいり する」。おなじ うごきを くりかえそう。',
        hint: '3かい くりかえす（すすむ → すすむ → おまいり）→ すすむ',
        map: ['LLLLLLLL', 'LLLLLLLL', 'HHHHHHHH', 'SsOsOsOG', 'HHHHHHHH', '........', '........', '........'], dir: 1, goal: 'tour', limit: 5,
        blocks: ['tw_forward', 'tw_right', 'tw_left', 'tw_pray', 'controls_repeat_ext'], spec: [['rep', 3, ['f', 'f', 'pray']], 'f'], fact: 1 },
      { title: 'ステージ3　和田海岸の ビーチクリーン',
        en: { title: 'Stage 3: Beach clean-up at Wada', text: 'Pick up the trash on the beach. The trash moves every time you run! Tested on 20 beaches.', hint: 'repeat 7 (forward → if there is trash: pick up)' },
        text: 'すなはまの ゴミを ひろおう。ゴミの ばしょは じっこう する たびに かわるよ。20この はまで テストするよ！',
        hint: '7かい くりかえす（すすむ → もし ゴミが あったら［ひろう］）',
        map: ['LLLLLLLL', 'LLLLLLLL', 'ssssssss', 'Ssgssgsg', 'ssssssss', '........', '........', '........'], dir: 1, goal: 'tour', mode: 'test', rnd: 'g', limit: 4,
        blocks: ['tw_forward', 'tw_pick', 'controls_repeat_ext', 'tw_if_trash'], spec: [['rep', 7, ['f', ['if', ['pick']]]]], fact: 2 },
      { title: 'ステージ4　ハーバルビレッジの はたけ',
        en: { title: 'Stage 4: The herb garden', text: 'Pick the herbs 🌿 and pull the weeds 🍂. You don’t know which comes next, so use “if … else”. Tested on 20 gardens!', hint: 'repeat 7 (forward → if herb: pick it, else: pull the weed)' },
        text: 'ハーブ 🌿 は「つむ」、ざっそう 🍂 は「ぬく」。どちらが くるか わからないので「もし 〜なら … でなければ …」を つかおう。20この はたけで テストするよ！',
        hint: '7かい くりかえす（すすむ → もし ハーブ なら［つむ］でなければ［ぬく］）',
        map: ['LLLLLLLL', 'LLLLLLLL', 'LLLLLLLL', 'Sezeezez', 'LLLLLLLL', 'LLLLLLLL', 'LLLLLLLL', 'LLLLLLLL'], dir: 1, goal: 'tour', mode: 'test', rnd: 'e', limit: 5,
        blocks: ['tw_forward', 'tw_herb', 'tw_weed', 'controls_repeat_ext', 'tw_if_herb', 'tw_ifelse_herb'], spec: [['rep', 7, ['f', ['ifelse', 'herb', ['herb'], ['weed']]]]], fact: 3 },
      { title: 'ステージ5　青葉山を のぼろう',
        en: { title: 'Stage 5: Climb Mt. Aoba', text: 'Make your own block “climb” that takes a number of steps, then use it with 2 and 2.', hint: 'In “make”: repeat “steps” times (climb up). Main: climb 2 → forward ×2 → climb 2 → forward' },
        text: '「のぼる（だん）」を じぶんの ブロックに しよう。2だん・2だん と かずを かえて つかえるよ。',
        hint: '「つくる」の なか：「だん」の かずだけ くりかえす（のぼる）。うごかす ほう：のぼる 2だん → すすむ 2かい → のぼる 2だん → すすむ',
        map: takahamaSide([0, 1, 2, 2, 2, 3, 4, 4], 7), side: true, dir: 1, goal: 'tour', limit: 8,
        blocks: ['tw_forward', 'tw_climb', 'tw_defp', 'tw_repn', 'tw_callp'], defp: true,
        def: [['repn', ['cu']]], spec: [['callp', 2], 'f', 'f', ['callp', 2], 'f'], fact: 4 },
      { title: 'ステージ6　ふたつの ピーク',
        en: { title: 'Stage 6: Two peaks', text: 'Climb to the West Peak, go down a little, then up to the East Peak 🚩.', hint: 'climb 4 → climb down → climb 1' },
        text: '西峰に のぼって、すこし くだって、東峰 🚩 へ。',
        hint: 'のぼる 4だん → くだる → のぼる 1だん',
        map: takahamaSide([0, 1, 2, 3, 4, 3, 4, 3], 6, 4), side: true, dir: 1, goal: 'tour', limit: 6,
        blocks: ['tw_forward', 'tw_climb', 'tw_descend', 'tw_defp', 'tw_repn', 'tw_callp'], defp: true,
        def: [['repn', ['cu']]], spec: [['callp', 4], 'cd', ['callp', 1]], fact: 5 },
      { title: 'ステージ7　どんな やまでも さんちょうへ',
        en: { title: 'Stage 7: Any mountain', text: 'The mountain changes every time. Use “repeat until the summit” and “if … else” so you can climb any mountain. Tested on 20 mountains!', hint: 'repeat until the summit (if the path ahead goes up: climb up, else: move forward)' },
        text: 'やまの かたちは じっこう する たびに かわる。「さんちょうに つくまで くりかえす」と「もし」で、どの やまでも のぼれる プログラムに しよう。20この やまで テストするよ！',
        hint: 'さんちょうに つくまで くりかえす（もし のぼりざか なら［のぼる］でなければ［すすむ］）',
        map: takahamaSide([0, 1, 1, 2, 3, 4, 5, 4], 6), side: true, dir: 1, goal: 'tour', mode: 'test', limit: 5,
        blocks: ['tw_forward', 'tw_climb', 'tw_until_top', 'tw_if_slope', 'tw_ifelse_slope'], spec: [['top', [['ifelse', 'slope', ['cu'], ['f']]]]], fact: 6 }
    ],
    /* ----- やじるし（ていがくねん） ----- */
    jr: [
      { title: 'ステージ1　じんじゃへ いこう',
        en: { title: 'Stage 1: To the shrine', text: 'Go right ➡ 2 times and up ⬆ 2 times, then pray ⛩️.', hint: 'right ×2 → up ×2 → pray' },
        text: '「みぎへ ➡」を 2かい、「うえへ ⬆」を 2かい。とりいで「おまいり ⛩️」。',
        hint: 'みぎへ 2つ → うえへ 2つ → おまいり',
        map: ['LLLLL', 'LLJLL', 'HHsHH', 'SssHH', '.....'], dir: 1, goal: 'tour',
        blocks: ['tw_up', 'tw_goright', 'tw_pray'], spec: ['RT', 'RT', 'U', 'U', 'pray'], fact: 0 },
      { title: 'ステージ2　おまつりの みち',
        en: { title: 'Stage 2: The festival road', text: 'Pray at the 2 resting places 🏮 and reach the flag. Use a loop.', hint: 'repeat 2 (right → pray → right)' },
        text: '2つの おたびしょ 🏮 で おまいり して、はたまで いこう。くりかえしを つかおう。',
        hint: '2かい くりかえす（みぎへ → おまいり → みぎへ）',
        map: ['LLLLL', 'HHHHH', 'SOsOG', 'HHHHH', '.....'], dir: 1, goal: 'tour', limit: 4,
        blocks: ['tw_goright', 'tw_pray', 'controls_repeat_ext'], spec: [['rep', 2, ['RT', 'pray', 'RT']]], fact: 1 },
      { title: 'ステージ3　はまべの ゴミひろい',
        en: { title: 'Stage 3: Beach clean-up', text: 'Pick up the trash 🗑 on the beach. Find the part that repeats.', hint: 'repeat 2 (right → pick up → right)' },
        text: 'すなはまの ゴミ 🗑 を ひろおう。おなじ うごきを みつけよう。',
        hint: '2かい くりかえす（みぎへ → ひろう → みぎへ）',
        map: ['LLLLL', 'sssss', 'Sgsgs', 'sssss', '.....'], dir: 1, goal: 'tour', limit: 4,
        blocks: ['tw_goright', 'tw_pick', 'controls_repeat_ext'], spec: [['rep', 2, ['RT', 'pick', 'RT']]], fact: 2 },
      { title: 'ステージ4　ハーブを つもう',
        en: { title: 'Stage 4: Pick the herbs', text: 'Pick all 4 herbs 🌿 with a loop.', hint: 'repeat 4 (right → pick the herb)' },
        text: 'ハーブ 🌿 を 4つ つもう。くりかえしで まとめよう。',
        hint: '4かい くりかえす（みぎへ → ハーブを つむ）',
        map: ['LLLLL', 'LLLLL', 'Seeee', 'LLLLL', 'LLLLL'], dir: 1, goal: 'tour', limit: 3,
        blocks: ['tw_goright', 'tw_herb', 'controls_repeat_ext'], spec: [['rep', 4, ['RT', 'herb']]], fact: 3 },
      { title: 'ステージ5　やまに のぼろう',
        en: { title: 'Stage 5: Up the mountain', text: 'Climb ⛰️ 3 steps, then go right ➡ to the flag 🚩.', hint: 'repeat 3 (climb up) → right' },
        text: '「のぼる ⛰️」で 3だん のぼって、「みぎへ ➡」で はた 🚩 まで。',
        hint: '3かい くりかえす（のぼる）→ みぎへ',
        map: takahamaSide([0, 1, 2, 3, 3], 4, -1, 5), side: true, dir: 1, goal: 'tour', limit: 3,
        blocks: ['tw_goright', 'tw_climb', 'controls_repeat_ext'], spec: [['rep', 3, ['cu']], 'RT'], fact: 4 }
    ]
  },
  py: [
    { title: 'ステージ1　forward() と pray()',
      en: { title: 'Stage 1: forward() and pray()', text: 'Walk to the shrine and pray().', hint: 'forward() ×3 → turn_left() → forward() ×2 → pray()' },
      text: 'じんじゃまで あるいて pray()。', hint: 'forward() ×3 → turn_left() → forward() ×2 → pray()',
      blocks: ['w_forward', 'w_turn_right', 'w_turn_left', 'w_pray'], start: 'forward()\n', startEn: 'forward()\n' },
    { title: 'ステージ2　for で おたびしょ',
      en: { title: 'Stage 2: for and the festival stops', text: 'pray() at the 3 resting places. Use for for the part that repeats.', hint: 'for i in range(3): forward(), forward(), pray() → forward()' },
      text: '3つの おたびしょで pray()。くりかえす ところを for で かこう。', hint: 'for i in range(3): の なかで forward() forward() pray() → さいごに forward()',
      blocks: ['w_forward', 'w_turn_right', 'w_turn_left', 'w_pray', 'w_repeat'], start: 'for i in range(3):\n    forward()\n', startEn: 'for i in range(3):\n    forward()\n' },
    { title: 'ステージ3　if is_trash():',
      en: { title: 'Stage 3: if is_trash():', text: 'Pick up the trash. It moves every run, so check with if. Tested on 20 beaches!', hint: 'for i in range(7): forward(), then if is_trash(): pick_up()' },
      text: 'ゴミを ひろおう。ばしょは まいかい かわるので if で しらべよう。20この はまで テストするよ！', hint: 'for i in range(7): の なかで forward()、そのあと if is_trash(): pick_up()',
      blocks: ['w_forward', 'w_pick_up', 'w_repeat', 'w_if_is_trash'], start: 'for i in range(7):\n    forward()\n', startEn: 'for i in range(7):\n    forward()\n' },
    { title: 'ステージ4　if ・ else',
      en: { title: 'Stage 4: if / else', text: 'If it is a herb, pick_herb(); else pull_weed(). Tested on 20 gardens!', hint: 'for i in range(7): forward(), if is_herb(): pick_herb()  else: pull_weed()' },
      text: 'ハーブ なら pick_herb()、そうで なければ pull_weed()。20この はたけで テストするよ！', hint: 'for i in range(7): の なかで forward()、if is_herb(): pick_herb()  else: pull_weed()',
      blocks: ['w_forward', 'w_pick_herb', 'w_pull_weed', 'w_repeat', 'w_if_is_herb', 'w_ifelse_is_herb'], start: 'for i in range(7):\n    forward()\n', startEn: 'for i in range(7):\n    forward()\n' },
    { title: 'ステージ5　def climb(n):',
      en: { title: 'Stage 5: def climb(n):', text: 'Make “def climb(n):” that climbs n steps, and use climb(2) twice.', hint: 'def climb(n): for i in range(n): climb_up(). Then climb(2) → forward() ×2 → climb(2) → forward()' },
      text: '「def climb(n):」で n だん のぼる めいれいを つくって、climb(2) を 2かい つかおう。', hint: 'def climb(n): の なかで for i in range(n): climb_up()。そのあと climb(2) → forward() ×2 → climb(2) → forward()',
      blocks: ['w_forward', 'w_climb_up', 'w_def', 'w_repeat_p', 'w_call'], start: 'def climb(n):\n    climb_up()\n\nclimb(2)\n', startEn: 'def climb(n):\n    climb_up()\n\nclimb(2)\n' },
    { title: 'ステージ6　ふたつの ピーク',
      en: { title: 'Stage 6: Two peaks', text: 'climb(4) to the West Peak, climb_down(), then climb(1) to the East Peak.', hint: 'def climb(n): … → climb(4) → climb_down() → climb(1)' },
      text: 'climb(4) で 西峰、climb_down() で くだって、climb(1) で 東峰へ。', hint: 'def climb(n): … → climb(4) → climb_down() → climb(1)',
      blocks: ['w_forward', 'w_climb_up', 'w_climb_down', 'w_def', 'w_repeat_p', 'w_call'], start: 'def climb(n):\n    for i in range(n):\n        climb_up()\n\n', startEn: 'def climb(n):\n    for i in range(n):\n        climb_up()\n\n' },
    { title: 'ステージ7　while not at_top():',
      en: { title: 'Stage 7: while not at_top():', text: 'The mountain changes every run. Repeat while you are not at the top: if is_slope() climb_up(), else forward(). Tested on 20 mountains!', hint: 'while not at_top(): if is_slope(): climb_up()  else: forward()' },
      text: 'やまの かたちは まいかい かわる。さんちょうで ない あいだ、is_slope() なら climb_up()、ちがえば forward()。20この やまで テストするよ！', hint: 'while not at_top(): の なかで if is_slope(): climb_up()  else: forward()',
      blocks: ['w_forward', 'w_climb_up', 'w_until', 'w_if_is_slope', 'w_ifelse_is_slope'], start: 'while not at_top():\n    \n', startEn: 'while not at_top():\n    \n' }
  ]
};
