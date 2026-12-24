# こたえ ／ Answer Key（先生・保護者向け / for teachers and parents）

- [日本語の こたえ](#日本語の-こたえ)
- [English answers](#english-answers)

---

# 日本語の こたえ

このファイルには、ブロックのアプリ（めいろの なかま を含む）と 🐍 Python版の解答をまとめています。
どの解答も、左が組むブロック、右が実行した結果の画像です（🐍 Python は解答のコード）。

- 🐢 **ブロックでおえかき**（index.html）：おだい ①〜⑨
- ⛏ **ブロックでめいろ**（maze.html）：ステージ 1〜8
- 🧭 **やじるしの めいろ**（maze-junior.html）：ステージ 1〜6、🗝 **かぎと とびらの めいろ**（maze-key.html）：ステージ 1〜4、👾 **てきを よける めいろ**（maze-enemy.html）：ステージ 1〜4
- 🚀 **うちゅうで ほしあつめ**（space.html）：ステージ 1〜7
- 🌱 **はたけで そだてよう**（farm.html）：ステージ 1〜7
- 🧱 **こわして つくる ぼうけん**（craft.html）：ステージ 1〜7
- 🐍 **Pythonで おえかき**（python-draw.html）：おだい ①〜⑨
- 🐍 **Pythonで めいろ**（python.html）：ステージ 1〜5
- 🐍 **Pythonで うちゅう**（python-space.html）：ステージ 1〜6
- 🐍 **Pythonで はたけ**（python-farm.html）：ステージ 1〜7
- 🐍 **Pythonで こわす・おく**（python-craft.html）：ステージ 1〜7
- 🚢 **ふねで めぐろう まいづるこう**（maizuru.html）：ステージ 1〜7、🧭 **やじるしで まいづるこう**（maizuru-junior.html）：ステージ 1〜5
- 🌉 **あるいて わたろう あまのはしだて**（miyazu.html）：ステージ 1〜7、🧭 **やじるしで あまのはしだて**（miyazu-junior.html）：ステージ 1〜5
- ⛰️ **たかはま ぐるっと たんけん**（takahama.html）：ステージ 1〜7、🧭 **やじるしで たかはま**（takahama-junior.html）：ステージ 1〜5、🐍 **Pythonで たかはま**（python-takahama.html）：ステージ 1〜7
- 🌾 **とかち ひろびろ たんけん**（tokachi.html）：ステージ 1〜7、🧭 **やじるしで とかち**（tokachi-junior.html）：ステージ 1〜5、🐍 **Pythonで とかち**（python-tokachi.html）：ステージ 1〜7
- 🌫️ **くしろ きりの なかの たんけん**（kushiro.html）：ステージ 1〜7、🧭 **やじるしで くしろ**（kushiro-junior.html）：ステージ 1〜5、🐍 **Pythonで くしろ**（python-kushiro.html）：ステージ 1〜7
- ⛩️ **れいなん みずうみと みちの たび**（reinan.html）：ステージ 1〜7、🧭 **やじるしで れいなん**（reinan-junior.html）：ステージ 1〜5、🐍 **Pythonで れいなん**（python-reinan.html）：ステージ 1〜7
- 🐍 **Pythonで まいづるこう・あまのはしだて**（python-maizuru.html ／ python-miyazu.html）：ステージ 1〜7・1〜7
- 🐍 **Pythonで やじるし めいろ・かぎと とびら・てきを よける**（python-maze-junior.html ／ python-maze-key.html ／ python-maze-enemy.html）：ステージ 1〜6・1〜4・1〜4

## 📖 先生モード（こたえをブロックで読み込む）

URL の最後に `?sensei` を付けて開くと、ヘッダーに「📖 こたえ」ボタンが出ます。

```
https://<ユーザー名>.github.io/<リポジトリ名>/index.html?sensei
https://<ユーザー名>.github.io/<リポジトリ名>/maze.html?sensei
https://<ユーザー名>.github.io/<リポジトリ名>/space.html?sensei
https://<ユーザー名>.github.io/<リポジトリ名>/craft.html?sensei
https://<ユーザー名>.github.io/<リポジトリ名>/python-draw.html?sensei
https://<ユーザー名>.github.io/<リポジトリ名>/python.html?sensei
https://<ユーザー名>.github.io/<リポジトリ名>/python-space.html?sensei
https://<ユーザー名>.github.io/<リポジトリ名>/python-craft.html?sensei
```

ボタンを押すと、選んでいるおだい（ステージ）の解答ブロックが読み込まれます。「▶ じっこう」で動きを確かめられるので、授業での解説に使えます。
読み込むと、そのおだい（ステージ）で組んでいたブロックは解答に置きかわります。

---

# 🐢 ブロックでおえかき

アプリの「おだい」を選ぶと、お手本がうすい灰色で表示されます。
「▶ じっこう」でかき終わると、お手本と線の位置をくらべて自動で判定します。
判定するのは線の形と位置だけです。色や太さは自由に変えてかまいません。
カメはまんなかから上を向いてスタートします。

| # | おだい | 学べること |
|---|---|---|
| ① | 六角形 | くりかえし、外角 = 360 ÷ 角の数 |
| ② | ほし | 2周（720°）まわる図形 |
| ③ | まる | 小さな直線で円を近似する |
| ④ | まど | 入れ子のくりかえし |
| ⑤ | はな | 入れ子のくりかえし + 回転対称 |
| ⑥ | しかくいうずまき | 変数（カウンター）を長さに使う |
| ⑦ | ならんだ多角形 | 変数 + 計算ブロック（360 ÷ n） |
| ⑧ | ゆきのけっしょう | 手順の分解、「もとの場所にもどる」考え方 |
| ⑨ | ほしのうずまき | 変数 × 計算 + 回転 |

---

### ① 六角形 ★
![① 六角形 ★ のこたえ](images/answers/odai1.png)

### ② ほし ★★
![② ほし ★★ のこたえ](images/answers/odai2.png)
5回で2周（720°）するので、1回あたり 720 ÷ 5 = 144° まわります。

### ③ まる ★★
![③ まる ★★ のこたえ](images/answers/odai3.png)

### ④ まど ★★★
![④ まど ★★★ のこたえ](images/answers/odai4.png)

### ⑤ はな ★★★
![⑤ はな ★★★ のこたえ](images/answers/odai5.png)

### ⑥ しかくい うずまき ★★★★
![⑥ しかくい うずまき ★★★★ のこたえ](images/answers/odai6.png)

### ⑦ ならんだ たかくけい ★★★★
![⑦ ならんだ たかくけい ★★★★ のこたえ](images/answers/odai7.png)
変数 n は「へんすう」カテゴリの「へんすうを作る」で作ります。

### ⑧ ゆきの けっしょう ★★★★★
![⑧ ゆきの けっしょう ★★★★★ のこたえ](images/answers/odai8.png)
1本の枝をかいたら、向きも位置も元にもどすのがポイントです。

### ⑨ ほしの うずまき ★★★★★
![⑨ ほしの うずまき ★★★★★ のこたえ](images/answers/odai9.png)
ループの中に「ペンのいろを ランダム にする」を入れると、カラフルになります。

---

### おだいを増やすには

`index.html` の `CHALLENGES` に1つ追加します。

```js
{ title: '⑩ ○○ ★★★',
  text: '子どもに見せる説明',
  hint: 'ヒント',
  answer: 'for(let k=0;k<3;k++){forward(100);turn(120);}' }
```

`answer` にはお手本をかくプログラムを書きます。使える命令は次のとおりです。

- `forward(ほ)`：マイナスの値で後ろにさがる
- `turn(ど)`：マイナスの値で左にまわる
- `pen(true/false)`：ペンをおろす／あげる
- `home()`：まんなかにもどる

解答ブロックを付けるときは、`ANSWER_BLOCKS` にも同じ順番で追加します。

---

# ⛏ ブロックでめいろ

たんけんか（キャラクター）は、ヘルメットのライトが照らしている方向が「まえ」です。
ステージ4〜7の「めやす」は、使うブロックの数です（数字の入力欄は数えません）。

| ステージ | 学べること | 解答のブロック数 |
|---|---|---|
| 1 まっすぐ すすもう | 順番に並べる（順次） | 4 |
| 2 まがってみよう | 向きの考え方 | 5 |
| 3 ながい みち | 長い手順を組み立てる | 12 |
| 4 くりかえしを つかおう | くりかえし | 5（めやす 5） |
| 5 かいだんを のぼろう | パターンを見つける | 5（めやす 5） |
| 6 もし〜なら | 条件分岐、条件つきのくりかえし | 4（めやす 4） |
| 7 みぎ？ ひだり？ | 条件分岐の入れ子 | 6（めやす 6） |
| 8 どんな めいろでも | 一般化（アルゴリズム） | 7 |

### ステージ1　まっすぐ すすもう
![ステージ1　まっすぐ すすもう のこたえ](images/answers/maze1.png)

### ステージ2　まがってみよう
![ステージ2　まがってみよう のこたえ](images/answers/maze2.png)
「むく」ではマスを動かず、向きだけが変わります。

### ステージ3　ながい みち
![ステージ3　ながい みち のこたえ](images/answers/maze3.png)
ブロックは全部で12個です。「長くて大変だった」という気づきが、次のステージのくりかえしにつながります。

### ステージ4　くりかえしを つかおう
![ステージ4　くりかえしを つかおう のこたえ](images/answers/maze4.png)

### ステージ5　かいだんを のぼろう
![ステージ5　かいだんを のぼろう のこたえ](images/answers/maze5.png)
4回目の途中でゴールに着き、そこでプログラムが止まります。くりかえす回数を5にしても正解になります。

### ステージ6　もし〜なら
![ステージ6　もし〜なら のこたえ](images/answers/maze6.png)
うずまきの道は右にしか曲がらないので、「前がだめなら右」だけで進めます。

### ステージ7　みぎ？ ひだり？
![ステージ7　みぎ？ ひだり？ のこたえ](images/answers/maze7.png)
ステージ6のプログラムのままだと、右に曲がった先で行き止まりになります。そのまま同じところを回り続けて、「うごきが おおすぎるよ」と出て止まります。

### ステージ8　どんな めいろでも ゴール！（右手法）
![ステージ8　どんな めいろでも ゴール！（右手法） のこたえ](images/answers/maze8.png)
右手を壁につけたまま歩く「右手法」です。スタートとゴールがどちらも外側の壁に接しているので、この迷路では必ずゴールに着きます。
ランダムな迷路900個で試して、すべてゴールできることを確かめています。

「みぎ」と「ひだり」を全部入れかえた「左手法」でも正解になります。ステージ7のプログラムは、迷路によっては同じところを回り続けてしまいます。なぜ失敗するのかを話し合うのもおすすめです。

### じゆうモード
ステージ8と同じプログラムで、どの迷路でもゴールできます。

---

# ⛏ めいろの なかま（やじるし・かぎと とびら・てき）

画像（左がブロック、右が実行した結果）と、ブロックの並びの文字（字下げは「くりかえす」「もし」の中）をのせています。先生モード（URL に `?sensei`）の「📖 こたえ」で、ブロックを読み込めます。

## 🧭 やじるしの めいろ（maze-junior.html）

「むき」を考えずに、うえ・した・ひだり・みぎ の矢印で1マスずつ動きます（低学年向け）。

| ステージ | こたえ | ブロック数 |
|---|---|---|
| 1 みぎへ すすもう | みぎへ ×3 | 3 |
| 2 したへ まがろう | みぎへ → したへ ×3 → みぎへ ×2 | 6 |
| 3 かいだん | みぎへ → したへ → みぎへ → したへ → みぎへ → したへ | 6 |
| 4 うえへ のぼろう | うえへ ×3 → みぎへ ×3 | 6 |
| 5 ぐるっと まわろう | みぎへ ×2 → したへ ×2 → ひだりへ ×2 | 6 |
| 6 くりかえしを つかおう | 4かい くりかえす（みぎへ → したへ） | 3（めやす 3） |

![ステージ1 のこたえ](images/answers/mazejr1.png)
![ステージ2 のこたえ](images/answers/mazejr2.png)
![ステージ3 のこたえ](images/answers/mazejr3.png)
![ステージ4 のこたえ](images/answers/mazejr4.png)
![ステージ5 のこたえ](images/answers/mazejr5.png)
![ステージ6 のこたえ](images/answers/mazejr6.png)

## 🗝 かぎと とびらの めいろ（maze-key.html）

かぎ 🔑 の上で「かぎを ひろう」、とびら 🚪 の前で「とびらを あける」。かぎ1つで、とびらが1つ開きます。

**ステージ1　かぎを ひろって とびらを あけよう**（6こ）

![ステージ1 のこたえ](images/answers/mazekey1.png)
```
まえに すすむ ×2 → かぎを ひろう → とびらを あける → まえに すすむ ×2
```
**ステージ2　かぎは どこ？**（16こ）

![ステージ2 のこたえ](images/answers/mazekey2.png)
```
まえに すすむ ×2 → みぎを むく → まえに すすむ ×2 → みぎを むく → まえに すすむ ×2
かぎを ひろう → みぎを むく ×2 → まえに すすむ ×2 → とびらを あける → まえに すすむ ×2
```
**ステージ3　とびらが 2つ**（7こ、めやす 7）

![ステージ3 のこたえ](images/answers/mazekey3.png)
```
2かい くりかえす
    まえに すすむ → かぎを ひろう → とびらを あける → まえに すすむ
みぎを むく → まえに すすむ
```
**ステージ4　じぶんで かんがえる たんけんか**（8こ、めやす 8）

![ステージ4 のこたえ](images/answers/mazekey4.png)
```
ゴールに つくまで くりかえす
    もし ここに かぎが ある なら
        かぎを ひろう
    もし まえが とびら なら
        とびらを あける
    もし まえ が あいていたら
        まえに すすむ
    そうでなければ
        みぎを むく
```
つまずき：かぎを持たずにとびらへ進むと「とびらが あかないよ。かぎは どこかな？」、持っているのに「あける」を忘れると「とびらに ぶつかった！」と出ます。

## 👾 てきを よける めいろ（maze-enemy.html）

スライムは、たんけんかが1回動く（すすむ・むく・まつ）たびに1マス動き、端で引き返します。「まえが あぶない」は、前のマスにスライムがいる、または次に前のマスへ来るとき。

**ステージ1　まって よけよう**（6こ）

![ステージ1 のこたえ](images/answers/mazeenemy1.png)
```
まえに すすむ → まつ ×2 → まえに すすむ ×3
```
**ステージ2　あぶなかったら まつ**（4こ、めやす 4）

![ステージ2 のこたえ](images/answers/mazeenemy2.png)
```
ゴールに つくまで くりかえす
    もし まえが あぶなかったら
        まつ
    そうでなければ
        まえに すすむ
```
**ステージ3　おおきな めいろ ／ ステージ4　うずまきの めいろ**（6こ、めやす 6）

![ステージ3 のこたえ](images/answers/mazeenemy3.png)
![ステージ4 のこたえ](images/answers/mazeenemy4.png)
```
ゴールに つくまで くりかえす
    もし まえが あぶなかったら
        まつ
    そうでなければ
        もし まえ が あいていたら
            まえに すすむ
        そうでなければ
            みぎを むく
```
「まつ」を使わずに進むと、どのステージでもスライムにつかまります（「スライムに つかまっちゃった！」）。

# 🚀 うちゅうで ほしあつめ

宇宙飛行士（たんけんか）が、星 ⭐ を全部拾ってからロケット 🚀 に乗り込むとクリアです。
- 星を全部集める前にロケットのマスを通っても、クリアにはなりません。そのまま進めます
- 星のないマスで「ほしを ひろう」を使うと、失敗になります（「ここには ほしが ないよ！」）

| ステージ | 学べること | 解答のブロック数 |
|---|---|---|
| 1 ほしを ひろおう | 順次＋「ひろう」という動作 | 5 |
| 2 まがって あつめよう | 向きと順番 | 8 |
| 3 くりかえしで あつめよう | くりかえし | 4（めやす 4） |
| 4 ほしの かいだん | パターンを見つけてくりかえす | 6（めやす 6） |
| 5 もし ほしが あったら | 条件分岐（その場を調べる） | 4（めやす 4） |
| 6 ミッション クリアまで | 条件つきのくりかえし＋条件分岐 | 6（めやす 6） |
| 7 どんな うちゅうでも！ | 一般化（右手法＋調べて拾う） | 9 |

### ステージ1　ほしを ひろおう
![ステージ1 のこたえ](images/answers/space1.png)

### ステージ2　まがって あつめよう
![ステージ2 のこたえ](images/answers/space2.png)

### ステージ3　くりかえしで あつめよう
![ステージ3 のこたえ](images/answers/space3.png)
3回目に拾ったあと、もう1マス進むとロケットに着きます。

### ステージ4　ほしの かいだん
![ステージ4 のこたえ](images/answers/space4.png)
4回目のくりかえしの途中でロケットに着き、その時点でクリアになります。

### ステージ5　もし ほしが あったら
![ステージ5 のこたえ](images/answers/space5.png)
「もし」を使わずに「すすむ → ひろう」をくりかえすと、星のないマスで失敗します。
このステージで、「調べてから行動する」ことの大切さに気づけます。

### ステージ6　ミッション クリアまで
![ステージ6 のこたえ](images/answers/space6.png)
くりかえすたびに、まず足元の星を調べてから進みます。うずまきの道は右にしか曲がらないので、「前がだめなら右」で進めます。

### ステージ7　どんな うちゅうでも！
![ステージ7 のこたえ](images/answers/space7.png)
迷路のステージ8で使った「右手法」に、「もし ほしが あったら ひろう」を足したプログラムです。
星を集め終わる前にロケットを通り過ぎても、壁に沿って歩き続けるので、最後は星を全部拾ってロケットに戻ってきます。
テストに使うランダムな宇宙は、星が右手法で通る道の上に置かれるように作っています。この解答で、ランダムな宇宙1000個がすべてクリアできることを確かめています。

ステージ6のプログラムのままだと、同じところを回り続けて「うごきが おおすぎるよ」で止まります。

### じゆうモード
ステージ7と同じプログラムで、どの宇宙でもクリアできます。


---

# 🌱 はたけで そだてよう

ロボットで たねを まき、みずを やり、みを とります。
- みずを やる まえに たねを まかないと「たねが まだ ないよ」で止まります（順序）
- ステージ5は「⭐ じぶんの ブロック」（関数）、ステージ7は「🔢 とれた かず」（変数）を使います。ステージ7は、実のなる場所が違う畑 20個でも自動テストします

### ステージ1　たねを まこう
![ステージ1　たねを まこう](images/answers/farm1.png)
**ポイント**：すすむ・まく・すすむ・まく… と、1マスずつ じゅんばんに。

### ステージ2　みずも やろう
![ステージ2　みずも やろう](images/answers/farm2.png)
**ポイント**：まく → みず の じゅん。おなじ ブロックでも ならべかたで けっかが かわる。

### ステージ3　くりかえしで 1れつ
![ステージ3　くりかえしで 1れつ](images/answers/farm3.png)
**ポイント**：3つの ブロックを 6かい くりかえす。ぜんぶで 4こ。

### ステージ4　2れつの はたけ
![ステージ4　2れつの はたけ](images/answers/farm4.png)
**ポイント**：はしの くさの マスに でてから、みぎ・すすむ・みぎ で となりの れつへ。

### ステージ5　じぶんの ブロック
![ステージ5　じぶんの ブロック](images/answers/farm5.png)
**ポイント**：よく つかう かたまりを「じぶんの ブロック」に すると、みじかく よみやすい。

### ステージ6　みのったら とる
![ステージ6　みのったら とる](images/answers/farm6.png)
**ポイント**：マスを しらべて、みが あれば とる、なければ みず。

### ステージ7　5こ とったら おわり
![ステージ7　5こ とったら おわり](images/answers/farm7.png)
**ポイント**：とった たびに 1 ふやし、5に なったら くりかえしが おわる。

# 🧱 こわして つくる ぼうけん

つるはしで石ブロックを「こわす」と、そのブロックが持ち物に入ります。持っているブロックを水の上に「おく」と、橋になって渡れます。たからばこに着くとクリアです。
- 黒いかたい岩はこわせません（「この いわは かたくて こわせない！」）
- 石ブロックや水に、そのまま進むと失敗します（「ぶつかった！」「みずに おちちゃった！」）
- ブロックを持っていないときに「おく」を使うと失敗します。持っている数は、盤面の上の「もっている ブロック」に表示されます

| ステージ | 学べること | 解答のブロック数 |
|---|---|---|
| 1 こわして すすもう | 「こわす」という動作 | 5 |
| 2 はしを かけよう | こわす → 持つ → おく、という手順 | 6 |
| 3 くりかえして こわそう | くりかえし | 4（めやす 4） |
| 4 ながい はし | 持っている数を使い切るくりかえし | 4（めやす 4） |
| 5 もし いしが あったら | 条件分岐（前を調べる） | 4（めやす 4） |
| 6 いしと みず | 2つの条件分岐、持っている数の増え減り | 6（めやす 6） |
| 7 うずまきの どうくつ | 条件つきのくりかえし＋3つの条件分岐 | 8（めやす 8） |

### ステージ1　こわして すすもう
![ステージ1 のこたえ](images/answers/craft1.png)

### ステージ2　はしを かけよう
![ステージ2 のこたえ](images/answers/craft2.png)
最初はブロックを持っていません。先に石をこわしてから水に置く、という順番に気づけるかがポイントです。

### ステージ3　くりかえして こわそう
![ステージ3 のこたえ](images/answers/craft3.png)

### ステージ4　ながい はし
![ステージ4 のこたえ](images/answers/craft4.png)
最初からブロックを3こ持っています。3回置くと、ちょうど0こになります。

### ステージ5　もし いしが あったら
![ステージ5 のこたえ](images/answers/craft5.png)
「もし」を使わずに「こわす → すすむ」をくりかえすと、石のないマスで失敗します。

### ステージ6　いしと みず
![ステージ6 のこたえ](images/answers/craft6.png)
石をこわすと持ち物が1こ増え、水に置くと1こ減ります（0 → 1 → 0 → 1）。

### ステージ7　うずまきの どうくつ
![ステージ7 のこたえ](images/answers/craft7.png)
くりかえすたびに、まず前が石ならこわし、水なら橋を置きます。そのあと前に進めれば進み、進めなければ（かたい岩や外の壁なら）右を向きます。
ステージ6のプログラムのままだと、曲がり角で進めずに「ゴールに つかなかったよ」になります。

### じゆうモード
ランダムな世界です。水の数（3こ）と同じ数のブロックを持ってスタートするので、どの世界でもクリアできます。決まった解答はないので、先生モードの「こたえ」は読み込めません。

---

# 🐍 Pythonで おえかき（python-draw.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ① 六角形（ろっかくけい） ★

**ポイント**：forward() と right() の () の なかに かずを かく。for の なかの 2ぎょうを 6かい くりかえすよ。

```python
for i in range(6):
    forward(80)
    right(60)
```

### ② ほし ★★

**ポイント**：5かいで 720ど（2しゅう）まわるから、1かいは 720 ÷ 5 = 144 ど。

```python
for i in range(5):
    forward(150)
    right(144)
```

### ③ まる ★★

**ポイント**：10ど ずつ 36かい まわると 360ど。ちいさな せんを たくさん つなぐと まるに 見えるよ。

```python
for i in range(36):
    forward(10)
    right(10)
```

### ④ まど ★★★

**ポイント**：なかの for は スペース 8つ じさげ。しかくを かいたら、そとの for の なかで right(90)。

```python
for i in range(4):
    for k in range(4):
        forward(60)
        right(90)
    right(90)
```

### ⑤ はな ★★★

**ポイント**：まる 1こが なかの for。そとの for で 360 ÷ 6 = 60 ど まわしながら 6かい。

```python
for i in range(6):
    for k in range(36):
        forward(5)
        right(10)
    right(60)
```

### ⑥ しかくい うずまき ★★★★

**ポイント**：range(10, 201, 10) は 10, 20, … 200。おわりの かずは ふくまない ので 201 に する。forward(i) で だんだん ながく。

```python
for i in range(10, 201, 10):
    forward(i)
    right(90)
```

### ⑦ ならんだ たかくけい ★★★★

**ポイント**：n かくけいの まわる かくどは 360 / n。range(3, 9) で n は 3〜8。

```python
for n in range(3, 9):
    for i in range(n):
        forward(50)
        right(360 / n)
```

### ⑧ ゆきの けっしょう ★★★★★

**ポイント**：えだ 1本は 10ぎょう。もとの ばしょと むきに もどるので、right(60) で つぎの えだへ。

```python
for i in range(6):
    forward(80)
    back(30)
    left(45)
    forward(25)
    back(25)
    right(90)
    forward(25)
    back(25)
    left(45)
    back(50)
    right(60)
```

### ⑨ ほしの うずまき ★★★★★

**ポイント**：すすむ ながさ i * 4 が 4ほ ずつ のびて、144ど まわると ほしの うずまきに なる。

```python
for i in range(1, 51):
    pen_color('random')
    forward(i * 4)
    right(144)
```

---

# 🐍 Pythonで めいろ（python.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　まっすぐ すすもう

**ポイント**：Python は うえの ぎょうから じゅんばんに うごく。ブロックの「まえに すすむ」＝ forward()

```python
forward()
forward()
forward()
forward()
```

### ステージ2　まがってみよう

**ポイント**：むきを かえても マスは うごかない。「_」（アンダーバー）も わすれずに。

```python
forward()
forward()
turn_right()
forward()
forward()
```

### ステージ3　for で くりかえそう

**ポイント**：「:」の つぎの ぎょうを じさげ すると、その ぎょうが くりかえしの なかみ に なる。じさげを もどすと くりかえしの そと。

```python
for i in range(4):
    forward()
turn_right()
for i in range(4):
    forward()
```

### ステージ4　while と if

**ポイント**：not は「〜でない」。while not at_goal() ＝「ゴールに ついていない あいだ くりかえす」。

```python
while not at_goal():
    if is_open('front'):
        forward()
    else:
        turn_right()
```

### ステージ5　elif で 3つに わけよう

**ポイント**：elif は「そうでなくて もし」。ブロックで「そうでなければ」の なかに「もし」を いれると、Python では elif に なるよ。

```python
while not at_goal():
    if is_open('front'):
        forward()
    elif is_open('right'):
        turn_right()
    else:
        turn_left()
```

---

# 🐍 Pythonで うちゅう（python-space.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　ほしを ひろおう

**ポイント**：pick_up() は いま いる マスの ほしを ひろう めいれい。ほしを ぜんぶ ひろってから ロケットへ！

```python
forward()
forward()
pick_up()
forward()
forward()
```

### ステージ2　まがって あつめよう

**ポイント**：turn_right() は その ばで むきを かえるだけ。まがる ばしょと ひろう ばしょの じゅんばんが だいじ。

```python
forward()
forward()
pick_up()
forward()
turn_right()
forward()
pick_up()
forward()
```

### ステージ3　for で あつめよう

**ポイント**：for の なかに 2ぎょう いれるには、どちらも スペース 4つ じさげ する。さいごの forward() は じさげ しない。

```python
for i in range(3):
    forward()
    pick_up()
forward()
```

### ステージ4　ほしの かいだん

**ポイント**：5ぎょうの セットを まるごと for の なかへ。4かいめの とちゅうで ロケットに つくと そこで おわるよ。

```python
for i in range(4):
    forward()
    turn_right()
    forward()
    pick_up()
    turn_left()
```

### ステージ5　if has_star():

**ポイント**：if の なかの ぎょうは、for より もう 1だん（ぜんぶで スペース 8つ）じさげ する。

```python
for i in range(4):
    forward()
    if has_star():
        pick_up()
```

### ステージ6　while not mission_done():

**ポイント**：mission_done() は「ほしを ぜんぶ ひろって ロケットに ついた」ときに True に なる。not で「まだの あいだ」くりかえす。

```python
while not mission_done():
    if has_star():
        pick_up()
    if is_open('front'):
        forward()
    else:
        turn_right()
```

---

# 🐍 Pythonで はたけ（python-farm.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　plant() で たねまき

**ポイント**：forward() と plant() を 1ぎょうずつ じゅんばんに かく。

```python
forward()
plant()
forward()
plant()
forward()
plant()
```

### ステージ2　water() で みずやり

**ポイント**：plant() → water() の じゅん。ぎょうの じゅんばんが じっこうの じゅんばん。

```python
forward()
plant()
water()
forward()
plant()
water()
forward()
plant()
water()
```

### ステージ3　for で 1れつ

**ポイント**：for の なかの 3ぎょうは スペース 4つ じさげ。

```python
for i in range(6):
    forward()
    plant()
    water()
```

### ステージ4　2れつの はたけ

**ポイント**：1れつめの for → まわる 4ぎょう → 2れつめの for。

```python
for i in range(4):
    forward()
    plant()
    water()
forward()
turn_right()
forward()
turn_right()
for i in range(4):
    forward()
    plant()
    water()
```

### ステージ5　def で じぶんの めいれい

**ポイント**：def plant_row(): の なかに for を かき、plant_row() で 3かい よぶ。def は よぶ ところより うえに かく。

```python
def plant_row():
    for i in range(4):
        forward()
        plant()
        water()

plant_row()
forward()
turn_right()
forward()
turn_right()
plant_row()
forward()
turn_left()
forward()
turn_left()
plant_row()
```

### ステージ6　if is_ripe(): と else:

**ポイント**：if is_ripe(): の なかで harvest()、else: の なかで water()。

```python
for i in range(6):
    forward()
    if is_ripe():
        harvest()
    else:
        water()
```

### ステージ7　while count < 5:

**ポイント**：count = 0 から はじめ、とるたびに count += 1。while count < 5: で 5こで とまる。

```python
count = 0
while count < 5:
    forward()
    if is_ripe():
        harvest()
        count += 1
```

# 🐍 Pythonで こわす・おく（python-craft.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　こわして すすもう

**ポイント**：mine() で まえの いしを こわすと、すすめる みちに なるよ。

```python
forward()
mine()
forward()
forward()
forward()
```

### ステージ2　はしを かけよう

**ポイント**：さいしょは ブロックを もっていない。mine() で 1こ もってから place() で はしを かける。

```python
mine()
forward()
place()
forward()
forward()
forward()
```

### ステージ3　for で こわそう

**ポイント**：「mine() → forward()」を 3かい。さいごの forward() は for の そと（じさげ しない）。

```python
for i in range(3):
    mine()
    forward()
forward()
```

### ステージ4　ながい はし

**ポイント**：3こ もっているから、3かい place() すると ちょうど 0こ。

```python
for i in range(3):
    place()
    forward()
forward()
```

### ステージ5　if front_is('stone'):

**ポイント**：front_is('stone') は まえが いしなら True。if の なかは もう 1だん じさげ。

```python
for i in range(4):
    if front_is('stone'):
        mine()
    forward()
```

### ステージ6　elif で いしと みず

**ポイント**：いし → mine()、そうでなくて みず → place()。こわすと 1こ ふえて、おくと 1こ へる（0 → 1 → 0 → 1）。

```python
for i in range(4):
    if front_is('stone'):
        mine()
    elif front_is('water'):
        place()
    forward()
```

### ステージ7　うずまきの どうくつ

**ポイント**：if・elif・elif・else で 4つの ばあいに わける。くりかえす たびに まえを しらべなおすよ。

```python
while not at_goal():
    if front_is('stone'):
        mine()
    elif front_is('water'):
        place()
    elif front_is('path'):
        forward()
    else:
        turn_right()
```

---
# 🐍 Pythonで やじるし めいろ（python-maze-junior.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　right() で すすもう
```python
right()
right()
right()
```

### ステージ2　down() で したへ
```python
right()
down()
down()
down()
right()
right()
```

### ステージ3　かいだん
```python
right()
down()
right()
down()
right()
down()
```

### ステージ4　up() で うえへ
```python
up()
up()
up()
right()
right()
right()
```

### ステージ5　left() も つかおう
```python
right()
right()
down()
down()
left()
left()
```

### ステージ6　for で くりかえそう
```python
for i in range(4):
    right()
    down()
```

# 🐍 Pythonで かぎと とびら（python-maze-key.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　pick_up() と open_door()
```python
forward()
forward()
pick_up()
open_door()
forward()
forward()
```

### ステージ2　かぎは どこ？
```python
forward()
forward()
turn_right()
forward()
forward()
turn_right()
forward()
forward()
pick_up()
turn_right()
turn_right()
forward()
forward()
open_door()
forward()
forward()
```

### ステージ3　for で とびら 2つ
```python
for i in range(2):
    forward()
    pick_up()
    open_door()
    forward()
turn_right()
forward()
```

### ステージ4　key_here() と door_ahead()
```python
while not at_goal():
    if key_here():
        pick_up()
    if door_ahead():
        open_door()
    if is_open('front'):
        forward()
    else:
        turn_right()
```

# 🐍 Pythonで てきを よける（python-maze-enemy.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　wait() で まとう
```python
forward()
wait()
wait()
forward()
forward()
forward()
```

### ステージ2　if danger_ahead():
```python
while not at_goal():
    if danger_ahead():
        wait()
    else:
        forward()
```

### ステージ3　elif で おおきな めいろ
```python
while not at_goal():
    if danger_ahead():
        wait()
    elif is_open('front'):
        forward()
    else:
        turn_right()
```

### ステージ4　うずまきの めいろ
```python
while not at_goal():
    if danger_ahead():
        wait()
    elif is_open('front'):
        forward()
    else:
        turn_right()
```

---

# 🧭 やじるしで まいづるこう（maizuru-junior.html）

やじるし（みぎへ・ひだりへ・うえへ・したへ）で ふねを うごかす 低学年向けの 5ステージです。

### ステージ1　みぎへ すすもう
![ステージ1　みぎへ すすもう](images/answers/maizurujr1.png)
**ポイント**：みぎへ ➡ を 3つ、そして スタンプ。

### ステージ2　したへも いこう
![ステージ2　したへも いこう](images/answers/maizurujr2.png)
**ポイント**：赤れんがで スタンプ → したへ 2つ → さんばしで スタンプ。

### ステージ3　スタンプを 3つ
![ステージ3　スタンプを 3つ](images/answers/maizurujr3.png)
**ポイント**：すすむ ばしょと スタンプを こうごに。

### ステージ4　くりかえしで しらべよう
![ステージ4　くりかえしで しらべよう](images/answers/maizurujr4.png)
**ポイント**：「みぎへ → しらべる」を 4かい くりかえす。

### ステージ5　ゴミを ひろおう
![ステージ5　ゴミを ひろおう](images/answers/maizurujr5.png)
**ポイント**：「みぎへ → ひろう」を 4かい。

# 🚢 ふねで めぐろう まいづるこう（maizuru.html）

ふねで 舞鶴湾を めぐり、めいしょで スタンプを おし、かきいかだを しらべ、うみの ゴミを ひろいます。クリアすると 舞鶴の「まめちしき」が ひらきます。
- ふねは りく（みどり）には すすめません（「りくには あがれないよ」）
- ステージ5は「⭐ じぶんの ブロック」（関数）、ステージ6は「もし ゴミが あったら」（条件分岐）、ステージ7は「🔢 ひろった かず」（変数）。ステージ7は、ゴミの ばしょが ちがう うみ 20こでも自動テストします

### ステージ1　赤れんがパークへ
![ステージ1　赤れんがパークへ](images/answers/maizuru1.png)
**ポイント**：すすむ を 4つ ならべて、さいごに スタンプ。

### ステージ2　3つの みなとを めぐろう
![ステージ2　3つの みなとを めぐろう](images/answers/maizuru2.png)
**ポイント**：さんばしの あとで みぎを むくと、フェリーのりばが まえに くる。

### ステージ3　かきいかだを みまわろう
![ステージ3　かきいかだを みまわろう](images/answers/maizuru3.png)
**ポイント**：「すすむ → しらべる」が 6かい。くりかえしの なかに 2つ いれる。

### ステージ4　2れつの いかだ
![ステージ4　2れつの いかだ](images/answers/maizuru4.png)
**ポイント**：1れつ → ぐるっと まわる → 1れつ。まわる ところは すすむ・みぎ・すすむ・みぎ。

### ステージ5　じぶんの ブロック
![ステージ5　じぶんの ブロック](images/answers/maizuru5.png)
**ポイント**：おなじ「1れつ みまわる」を 3かい つかう。つくる ブロックは 1つで いい。

### ステージ6　うみの ゴミひろい
![ステージ6　うみの ゴミひろい](images/answers/maizuru6.png)
**ポイント**：ゴミが ある ときだけ ひろう。ない マスでは なにも しない。

### ステージ7　ふくろが いっぱいに なるまで
![ステージ7　ふくろが いっぱいに なるまで](images/answers/maizuru7.png)
**ポイント**：ひろう たびに「ひろった かず」を 1 ふやし、5 に なったら くりかえしが おわる。

# 🧭 やじるしで あまのはしだて（miyazu-junior.html）

やじるしで 天橋立を あるく 低学年向けの 5ステージです（まつ・くりかえし・かえりみち）。

### ステージ1　はたまで あるこう
![ステージ1　はたまで あるこう](images/answers/miyazujr1.png)
**ポイント**：うえへ 2つ → みぎへ 3つ。

### ステージ2　はしが とじるまで まとう
![ステージ2　はしが とじるまで まとう](images/answers/miyazujr2.png)
**ポイント**：まつ ⏱ を 2つ。はしが とじてから みぎへ。

### ステージ3　松の なまえを しらべよう
![ステージ3　松の なまえを しらべよう](images/answers/miyazujr3.png)
**ポイント**：「みぎへ・みぎへ・しらべる」が 2かい。

### ステージ4　かいだんの みち
![ステージ4　かいだんの みち](images/answers/miyazujr4.png)
**ポイント**：「みぎへ → うえへ」を 4かい。

### ステージ5　かえりみち
![ステージ5　かえりみち](images/answers/miyazujr5.png)
**ポイント**：のぼりが「みぎ → うえ」なら、くだりは「した → ひだり」。

# 🌉 あるいて わたろう あまのはしだて（miyazu.html）

天橋立を あるいて わたります。ブロックを 1つ うごかすと じかんが 1 すすみ、廻旋橋は きめられた じかんまで まわっています（その あいだは わたれない）。
- ステージ2は「⏱ まつ」、ステージ5は「⭐ じぶんの ブロック」、ステージ6は「🌉 はしが とじるまで くりかえす」（とじる じかんが ちがう 8とおりで テスト）、ステージ7は ステージ4の みちを ぎゃくに たどります

### ステージ1　天橋立の 入口へ
![ステージ1　天橋立の 入口へ](images/answers/miyazu1.png)
**ポイント**：うえに 2マス、みぎを むいて 3マス。

### ステージ2　廻旋橋が とじるまで まとう
![ステージ2　廻旋橋が とじるまで まとう](images/answers/miyazu2.png)
**ポイント**：じかん 3 で はしが とじる。まつ を 3かい してから すすむ。

### ステージ3　なまえの ついた 松
![ステージ3　なまえの ついた 松](images/answers/miyazu3.png)
**ポイント**：「すすむ・すすむ・しらべる」が 3かい。さいごに すすむ で はたへ。

### ステージ4　ななめに のびる みち
![ステージ4　ななめに のびる みち](images/answers/miyazu4.png)
**ポイント**：すすむ・ひだり・すすむ・みぎ で 1だん。それが 4だん。

### ステージ5　じぶんの ブロック
![ステージ5　じぶんの ブロック](images/answers/miyazu5.png)
**ポイント**：ななめ 2だん → まっすぐ 2マス → ななめ 2だん。

### ステージ6　いつ とじるか わからない
![ステージ6　いつ とじるか わからない](images/answers/miyazu6.png)
**ポイント**：とじるまで「まつ」を くりかえすと、なんかい まてば いいか しらなくても わたれる。

### ステージ7　股のぞきで かえりみち
![ステージ7　股のぞきで かえりみち](images/answers/miyazu7.png)
**ポイント**：いきの プログラムを ぎゃくの じゅんばんに して、みぎ と ひだり を いれかえる。

# 🐍 Pythonで まいづるこう（python-maizuru.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　forward() と stamp()

**ポイント**：forward() を 4ぎょう、さいごに stamp()。

```python
forward()
forward()
forward()
forward()
stamp()
```

### ステージ2　turn_right() で まがる

**ポイント**：さんばしの あとで turn_right()。

```python
forward()
forward()
stamp()
forward()
forward()
forward()
stamp()
turn_right()
forward()
forward()
stamp()
```

### ステージ3　for で みまわり

**ポイント**：for の なかの 2ぎょうを スペース 4つで じさげ。

```python
for i in range(6):
    forward()
    check()
```

### ステージ4　2れつの いかだ

**ポイント**：for → まわる 4ぎょう → for。

```python
for i in range(4):
    forward()
    check()
forward()
turn_right()
forward()
turn_right()
for i in range(4):
    forward()
    check()
```

### ステージ5　def で じぶんの めいれい

**ポイント**：def check_row(): の なかに for を かく。つかう ときは check_row()。

```python
def check_row():
    for i in range(4):
        forward()
        check()

check_row()
forward()
turn_right()
forward()
turn_right()
check_row()
forward()
turn_left()
forward()
turn_left()
check_row()
```

### ステージ6　if is_trash():

**ポイント**：if is_trash(): の なかに pick_up()。

```python
for i in range(7):
    forward()
    if is_trash():
        pick_up()
```

### ステージ7　while count < 5:

**ポイント**：count = 0 → while count < 5: → ひろったら count += 1。

```python
count = 0
while count < 5:
    forward()
    if is_trash():
        pick_up()
        count += 1
```

# 🐍 Pythonで あまのはしだて（python-miyazu.html）

ブロックモードで組むと、下の Python と同じ動きになります。Python モードでは、このコードをそのまま書けば正解です。

### ステージ1　forward() と turn_right()

**ポイント**：forward() 2ぎょう → turn_right() → forward() 3ぎょう。

```python
forward()
forward()
turn_right()
forward()
forward()
forward()
```

### ステージ2　wait() で まつ

**ポイント**：wait() を 3ぎょう かいてから forward()。

```python
wait()
wait()
wait()
forward()
forward()
forward()
forward()
forward()
```

### ステージ3　for と read_sign()

**ポイント**：for の なかに forward() 2ぎょうと read_sign()。

```python
for i in range(3):
    forward()
    forward()
    read_sign()
forward()
```

### ステージ4　for で かいだん

**ポイント**：for の なかに 4ぎょう：forward・turn_left・forward・turn_right。

```python
for i in range(4):
    forward()
    turn_left()
    forward()
    turn_right()
```

### ステージ5　def step_up():

**ポイント**：step_up() を 2かい → forward() 2かい → step_up() を 2かい。

```python
def step_up():
    forward()
    turn_left()
    forward()
    turn_right()

step_up()
step_up()
forward()
forward()
step_up()
step_up()
```

### ステージ6　while not bridge_closed():

**ポイント**：while not bridge_closed(): の なかに wait()。とじたら つぎの ぎょうへ。

```python
while not bridge_closed():
    wait()
for i in range(5):
    forward()
```

### ステージ7　ぎゃくに たどる

**ポイント**：いきの 4ぎょうを したから よんで、left と right を いれかえる。

```python
for i in range(4):
    turn_left()
    forward()
    turn_right()
    forward()
```

# 🧭 やじるしで たかはま（takahama-junior.html）

やじるしで あるく、ていがくねん むけの たかはま。じゅんばん と くりかえし、さいごは やまのぼり。

### ステージ1　じんじゃへ いこう
![ステージ1　じんじゃへ いこう](images/answers/takahamajr1.png)
**ポイント**：みぎへ 2つ → うえへ 2つ → おまいり。

### ステージ2　おまつりの みち
![ステージ2　おまつりの みち](images/answers/takahamajr2.png)
**ポイント**：「みぎへ・おまいり・みぎへ」が 2かい。

### ステージ3　はまべの ゴミひろい
![ステージ3　はまべの ゴミひろい](images/answers/takahamajr3.png)
**ポイント**：「みぎへ・ひろう・みぎへ」が 2かい。

### ステージ4　ハーブを つもう
![ステージ4　ハーブを つもう](images/answers/takahamajr4.png)
**ポイント**：「みぎへ → つむ」を 4かい。

### ステージ5　やまに のぼろう
![ステージ5　やまに のぼろう](images/answers/takahamajr5.png)
**ポイント**：のぼる を 3かい くりかえして、みぎへ。

# ⛰️ たかはま ぐるっと たんけん（takahama.html）

福井県高浜町を めぐります。佐伎治神社で おまいり、和田海岸で ゴミひろい、ハーバルビレッジで ハーブつみ、そして 青葉山へ。「もし〜なら／でなければ」「かずを わたす じぶんの ブロック」「〜まで くりかえす ＋ もし」を まなびます。ステージ5〜7 は やまを よこから みた ばんめんです。

### ステージ1　佐伎治神社へ おまいり
![ステージ1　佐伎治神社へ おまいり](images/answers/takahama1.png)
**ポイント**：すすむ 3かい → ひだりを むく → すすむ 2かい → おまいり。

### ステージ2　七年祭の おたびしょ めぐり
![ステージ2　七年祭の おたびしょ めぐり](images/answers/takahama2.png)
**ポイント**：「すすむ・すすむ・おまいり」が 3かい。さいごに すすむ で はたへ。

### ステージ3　和田海岸の ビーチクリーン
![ステージ3　和田海岸の ビーチクリーン](images/answers/takahama3.png)
**ポイント**：くりかえしの なかで「すすむ」の あとに「もし ゴミが あったら［ひろう］」。

### ステージ4　ハーバルビレッジの はたけ
![ステージ4　ハーバルビレッジの はたけ](images/answers/takahama4.png)
**ポイント**：どの マスも ハーブ か ざっそう。「でなければ」で かならず どちらかを する。

### ステージ5　青葉山を のぼろう
![ステージ5　青葉山を のぼろう](images/answers/takahama5.png)
**ポイント**：「のぼる（だん）」の なかは「だん」の かずだけ くりかえす（のぼる）。つかう ときに 2 を いれる。

### ステージ6　ふたつの ピーク
![ステージ6　ふたつの ピーク](images/answers/takahama6.png)
**ポイント**：のぼる 4だん → くだる → のぼる 1だん。おなじ ブロックを ちがう かずで つかう。

### ステージ7　どんな やまでも さんちょうへ
![ステージ7　どんな やまでも さんちょうへ](images/answers/takahama7.png)
**ポイント**：さんちょうに つくまで くりかえす（もし のぼりざか なら のぼる、でなければ すすむ）。

# 🐍 Pythonで たかはま（python-takahama.html）

たかはまを Python で。if・else、ひきすう つきの def climb(n):、while not at_top(): を かきます。

### ステージ1　forward() と pray()

**ポイント**：forward() 3ぎょう → turn_left() → forward() 2ぎょう → pray()。

```python
forward()
forward()
forward()
turn_left()
forward()
forward()
pray()
```

### ステージ2　for で おたびしょ

**ポイント**：for の なかに forward() 2ぎょうと pray()。さいごの forward() は じさげ しない。

```python
for i in range(3):
    forward()
    forward()
    pray()
forward()
```

### ステージ3　if is_trash():

**ポイント**：for の なかで forward() の あとに if is_trash(): pick_up()。

```python
for i in range(7):
    forward()
    if is_trash():
        pick_up()
```

### ステージ4　if ・ else

**ポイント**：if is_herb(): pick_herb() と else: pull_weed()。else は if と おなじ じさげ。

```python
for i in range(7):
    forward()
    if is_herb():
        pick_herb()
    else:
        pull_weed()
```

### ステージ5　def climb(n):

**ポイント**：def climb(n): の なかで for i in range(n): climb_up()。つかう ときは climb(2)。

```python
def climb(n):
    for i in range(n):
        climb_up()

climb(2)
forward()
forward()
climb(2)
forward()
```

### ステージ6　ふたつの ピーク

**ポイント**：climb(4) → climb_down() → climb(1)。

```python
def climb(n):
    for i in range(n):
        climb_up()

climb(4)
climb_down()
climb(1)
```

### ステージ7　while not at_top():

**ポイント**：while not at_top(): の なかで if is_slope(): climb_up() else: forward()。

```python
while not at_top():
    if is_slope():
        climb_up()
    else:
        forward()
```

# 🧭 やじるしで とかち（tokachi-junior.html）

やじるしで うごく、ていがくねん むけの とかち。はたけ・なえぎ・ぼくじょうの うし・サケの 魚道・ジュエリーアイス。

### ステージ1　はたけへ いこう
![ステージ1　はたけへ いこう](images/answers/tokachijr1.png)
**ポイント**：みぎへ 2つ → うえへ 2つ。

### ステージ2　なえぎを うえよう
![ステージ2　なえぎを うえよう](images/answers/tokachijr2.png)
**ポイント**：「みぎへ → うえる」を 3かい、さいごに みぎへ。

### ステージ3　ぼくじょうの うし
![ステージ3　ぼくじょうの うし](images/answers/tokachijr3.png)
**ポイント**：「みぎへ・よぶ・みぎへ」が 2かい。

### ステージ4　サケの 魚道
![ステージ4　サケの 魚道](images/answers/tokachijr4.png)
**ポイント**：「のぼる → みぎへ」を 2かい。

### ステージ5　ジュエリーアイスを とろう
![ステージ5　ジュエリーアイスを とろう](images/answers/tokachijr5.png)
**ポイント**：「みぎへ → とる」を 4かい。

# 🌾 とかち ひろびろ たんけん（tokachi.html）

北海道 十勝地方を めぐります。帯広から トラクターで はたけへ、ぼうふうりんを うえ、パッチワークの はたけに たねまき、りんさく、十勝川の 魚道を のぼる サケ、ジュエリーアイス、そして 大樹町から ロケットの うちあげ。「くりかえしの なかの くりかえし」「もし … でなければ もし …」「へんすうを くらべる」「かつ」「カウントダウン」を まなびます。

### ステージ1　帯広から はたけへ
![ステージ1　帯広から はたけへ](images/answers/tokachi1.png)
**ポイント**：すすむ 3かい → ひだり → すすむ 2かい → みぎ → すすむ 2かい。

### ステージ2　ぼうふうりんの なえぎ
![ステージ2　ぼうふうりんの なえぎ](images/answers/tokachi2.png)
**ポイント**：「すすむ・うえる・すすむ」が 3かい。さいごに すすむ で はたへ。

### ステージ3　パッチワークの はたけ
![ステージ3　パッチワークの はたけ](images/answers/tokachi3.png)
**ポイント**：なかの くりかえし（6かい：すすむ・まく）で 1れつ。そとの くりかえし（3かい）で 3れつ。Uターン は なかの くりかえしの あと。

### ステージ4　りんさくで うえよう
![ステージ4　りんさくで うえよう](images/answers/tokachi4.png)
**ポイント**：きょねんが こむぎ・てんさい・まめ なら その つぎ、どれでも なければ（じゃがいも）こむぎ。「でなければ」の なかに また「もし」。

### ステージ5　サケの ぼうけん（十勝川の 魚道）
![ステージ5　サケの ぼうけん（十勝川の 魚道）](images/answers/tokachi5.png)
**ポイント**：ちからが 2より すくない ときだけ やすむ。たいら 1、だん 2 つかう。

### ステージ6　ジュエリーアイスを とろう
![ステージ6　ジュエリーアイスを とろう](images/answers/tokachi6.png)
**ポイント**：こおりが ある「かつ」はれ の ときだけ とる。どちらか 1つ では たりない。

### ステージ7　大樹町から うちあげ
![ステージ7　大樹町から うちあげ](images/answers/tokachi7.png)
**ポイント**：うちあげ するまで くりかえす。はれ かつ かぜ よわい 日に カウントを 5 に して、0 に なるまで 1 へらしてから うちあげ。でなければ つぎの 日へ。

# 🐍 Pythonで とかち（python-tokachi.html）

とかちを Python で。for の なかの for、if・elif・else、power() < 2、and、count -= 1 と while not launched(): を かきます。

### ステージ1　forward() で はたけへ

**ポイント**：forward() 3ぎょう → turn_left() → forward() 2ぎょう → turn_right() → forward() 2ぎょう。

```python
forward()
forward()
forward()
turn_left()
forward()
forward()
turn_right()
forward()
forward()
```

### ステージ2　for で なえぎ

**ポイント**：for の なかに forward()・plant_tree()・forward()。さいごの forward() は じさげ しない。

```python
for i in range(3):
    forward()
    plant_tree()
    forward()
forward()
```

### ステージ3　for の なかに for

**ポイント**：なかの for は スペース 8つ、u_turn() は スペース 4つ。

```python
for i in range(3):
    for i in range(6):
        forward()
        sow()
    u_turn()
```

### ステージ4　if ・ elif ・ else

**ポイント**：if last_year('wheat'): → elif … → else: plant('wheat')。elif は いくつでも つづけられる。

```python
for i in range(7):
    forward()
    if last_year('wheat'):
        plant('beet')
    elif last_year('beet'):
        plant('beans')
    elif last_year('beans'):
        plant('potato')
    else:
        plant('wheat')
```

### ステージ5　if power() < 2:

**ポイント**：if power() < 2: rest() の あとに swim()。swim() は if の そと。

```python
for i in range(7):
    if power() < 2:
        rest()
    swim()
```

### ステージ6　and（かつ）

**ポイント**：if is_ice() and is_sunny(): photo()。and は「どちらも ほんとう」。

```python
for i in range(7):
    forward()
    if is_ice() and is_sunny():
        photo()
```

### ステージ7　カウントダウン

**ポイント**：count = 5 → while count > 0: count -= 1 → launch()。そとがわは while not launched():。

```python
while not launched():
    if is_sunny() and is_calm():
        count = 5
        while count > 0:
            count -= 1
        launch()
    else:
        next_day()
```

# 🧭 やじるしで くしろ（kushiro-junior.html）

やじるしで うごく、ていがくねん むけの くしろ。幣舞橋・勝手丼・湿原の 木道・タンチョウ・阿寒湖の マリモ。

### ステージ1　幣舞橋へ いこう
![ステージ1　幣舞橋へ いこう](images/answers/kushirojr1.png)
**ポイント**：みぎへ 2つ → うえへ 2つ。

### ステージ2　勝手丼を つくろう
![ステージ2　勝手丼を つくろう](images/answers/kushirojr2.png)
**ポイント**：「みぎへ → のせる」を 3かい、さいごに みぎへ。

### ステージ3　湿原の 木道
![ステージ3　湿原の 木道](images/answers/kushirojr3.png)
**ポイント**：みぎへ → うえへ 2つ → みぎへ 2つ。

### ステージ4　タンチョウを みよう
![ステージ4　タンチョウを みよう](images/answers/kushirojr4.png)
**ポイント**：「みぎへ → みる」を 3かい。

### ステージ5　マリモを よけよう
![ステージ5　マリモを よけよう](images/answers/kushirojr5.png)
**ポイント**：みぎへ → うえへ → みぎへ 2つ → したへ → みぎへ。

# 🌫️ くしろ きりの なかの たんけん（kushiro.html）

北海道 釧路地方を めぐります。えきから 幣舞橋へ、和商市場で 勝手丼、きりの 釧路湿原を 木道で たんけん、鶴居村で タンチョウを かぞえ、阿寒湖では マリモを よけて、摩周湖で とうめいどを はかり、さいごは タンチョウの ダンス。「まわりを しらべて すすむ（センサー）」「へんすうで かぞえる」「または」「いちばん おおきい あたいを さがす」「じぶんの ブロックを くみあわせる」を まなびます。

### ステージ1　幣舞橋へ
![ステージ1　幣舞橋へ](images/answers/kushiro1.png)
**ポイント**：すすむ 4かい → ひだりを むく → すすむ 3かい。

### ステージ2　和商市場の 勝手丼
![ステージ2　和商市場の 勝手丼](images/answers/kushiro2.png)
**ポイント**：「すすむ・すすむ・のせる」が 3かい。さいごに すすむ で はたへ。

### ステージ3　きりの 釧路湿原
![ステージ3　きりの 釧路湿原](images/answers/kushiro3.png)
**ポイント**：「もし まえが 木道 なら すすむ、でなければ もし みぎが 木道 なら みぎ、でなければ ひだり」を ゴールまで くりかえす。みちの かたちを しらなくても すすめる。

### ステージ4　タンチョウを かぞえよう
![ステージ4　タンチョウを かぞえよう](images/answers/kushiro4.png)
**ポイント**：さいしょに カウントを 0 に して、タンチョウが いた ときだけ 1 ふやす。さいごに ほうこく。

### ステージ5　阿寒湖の マリモを まもろう
![ステージ5　阿寒湖の マリモを まもろう](images/answers/kushiro5.png)
**ポイント**：まえが マリモ「または」あさせ なら よける。どちらか 1つ でも ほんとう なら よける。

### ステージ6　摩周湖の とうめいど
![ステージ6　摩周湖の とうめいど](images/answers/kushiro6.png)
**ポイント**：さいこうを 0 に して、はかった あたいが さいこうより おおきい ときだけ いれかえる。さいごに さいこうを ほうこく。

### ステージ7　タンチョウの ダンス
![ステージ7　タンチョウの ダンス](images/answers/kushiro7.png)
**ポイント**：「ジャンプ・はばたく・ジャンプ」を「ステップ」に まとめ、「おじぎ → ステップ」を 2かい くりかえす。

# 🐍 Pythonで くしろ（python-kushiro.html）

くしろを Python で。is_path_ahead() などの しらべる めいれい、count += 1 と report(count)、or、d = measure() と さいだい、def step(): を かきます。

### ステージ1　forward() で 幣舞橋へ

**ポイント**：forward() 4ぎょう → turn_left() → forward() 3ぎょう。

```python
forward()
forward()
forward()
forward()
turn_left()
forward()
forward()
forward()
```

### ステージ2　for で 勝手丼

**ポイント**：for の なかに forward()・forward()・put()。さいごの forward() は じさげ しない。

```python
for i in range(3):
    forward()
    forward()
    put()
forward()
```

### ステージ3　センサーで すすむ

**ポイント**：while not at_goal(): の なかで if is_path_ahead(): forward() → elif is_path_right(): turn_right() → else: turn_left()。

```python
while not at_goal():
    if is_path_ahead():
        forward()
    elif is_path_right():
        turn_right()
    else:
        turn_left()
```

### ステージ4　count で かぞえる

**ポイント**：count = 0 → for の なかで if is_tancho(): count += 1 → さいごに report(count)。

```python
count = 0
for i in range(7):
    forward()
    if is_tancho():
        count += 1
report(count)
```

### ステージ5　or（または）

**ポイント**：if is_marimo() or is_shallow(): go_around()  else: forward()。or は「どちらか 1つ でも ほんとう」。

```python
while not at_goal():
    if is_marimo() or is_shallow():
        go_around()
    else:
        forward()
```

### ステージ6　いちばん おおきい あたい

**ポイント**：d = measure() で あたいを へんすうに いれ、if d > best: best = d。さいごに report(best)。

```python
best = 0
for i in range(7):
    forward()
    d = measure()
    if d > best:
        best = d
report(best)
```

### ステージ7　def step(): で ダンス

**ポイント**：def step(): の なかに jump()・flap()・jump()。for i in range(2): の なかで bow() → step()。

```python
def step():
    jump()
    flap()
    jump()

for i in range(2):
    bow()
    step()
```
# 🧭 やじるしで れいなん（reinan-junior.html）

やじるしで うごく、ていがくねん むけの れいなん。大鳥居・あんないばん・三方五湖の 水路・年縞・貝がらの もよう。

### ステージ1　大鳥居へ いこう
![ステージ1　大鳥居へ いこう](images/answers/reinanjr1.png)
**ポイント**：みぎへ 3つ → うえへ 2つ。

### ステージ2　あんないばんを よもう
![ステージ2　あんないばんを よもう](images/answers/reinanjr2.png)
**ポイント**：「みぎへ → よむ」を 3かい、さいごに みぎへ。

### ステージ3　水路を とおって 水月湖へ
![ステージ3　水路を とおって 水月湖へ](images/answers/reinanjr3.png)
**ポイント**：みぎへ 2つ → うえへ 2つ → みぎへ 2つ。

### ステージ4　年縞を ほろう
![ステージ4　年縞を ほろう](images/answers/reinanjr4.png)
**ポイント**：「したへ」を 4かい くりかえす。

### ステージ5　貝がらで もよう
![ステージ5　貝がらで もよう](images/answers/reinanjr5.png)
**ポイント**：「みぎへ → うえへ → おく」を 4かい。

# ⛩️ れいなん みずうみと みちの たび（reinan.html）

福井県 嶺南地方を めぐります。新幹線で 敦賀へ ついて 氣比神宮の 大鳥居、敦賀港の 人道の港で あんないばんを よみ、三方五湖の しおからさを しらべ、水月湖の 年縞を かぞえ、小浜で 若狭塗箸の もようを つくり、いちばで はこを ならべかえ、さいごは 鯖街道で 京都へ。「いちらん（リスト）を じゅんばんに つかう」「みつけたら くりかえしを ぬける」「くりかえしの かいすうを へんすう i で かえる」「となりと くらべて ならべかえる」「いちらん ＋ もし」を まなびます。

### ステージ1　新幹線で 敦賀へ
![ステージ1　新幹線で 敦賀へ](images/answers/reinan1.png)
**ポイント**：すすむ 5かい → ひだりを むく → すすむ 4かい。

### ステージ2　敦賀港の あんないばん
![ステージ2　敦賀港の あんないばん](images/answers/reinan2.png)
**ポイント**：「すすむ・すすむ・よむ」が 3かい。さいごに すすむ で ムゼウムへ。

### ステージ3　三方五湖を しらべよう
![ステージ3　三方五湖を しらべよう](images/answers/reinan3.png)
**ポイント**：いちらんから 1つずつ とりだして「その みずうみへ いく → しらべる」。いちらんの じゅんばんが かわっても おなじ プログラムで できる。

### ステージ4　水月湖の 年縞
![ステージ4　水月湖の 年縞](images/answers/reinan4.png)
**ポイント**：すすむ たびに ねんすうを 1 ふやし、火山灰の しま なら「くりかえしを ぬける」。ぬけたら ほうこく。

### ステージ5　若狭塗箸の もよう
![ステージ5　若狭塗箸の もよう](images/answers/reinan5.png)
**ポイント**：そとの くりかえしで i が 1・2・3・4 に なり、なかの「i かい くりかえす」で 1こ・2こ・3こ・4こ おく。

### ステージ6　小浜の いちば ならべかえ
![ステージ6　小浜の いちば ならべかえ](images/answers/reinan6.png)
**ポイント**：「みぎより おもければ いれかえる」を ならびに そって 4かい。それを はじめから 4かい くりかえすと かならず ならぶ（バブルソート）。

### ステージ7　鯖街道で 京都へ
![ステージ7　鯖街道で 京都へ](images/answers/reinan7.png)
**ポイント**：とりだした ものが やま なら とうげを こえる、でなければ かわ なら わたる、でなければ すすむ。

# 🐍 Pythonで れいなん（python-reinan.html）

れいなんを Python で。for lake in lakes:（リスト）、break、range(1, 5) と range(i)、is_heavier() と swap() の ならべかえ、part == 'やま' の もじの くらべ を かきます。

### ステージ1　forward() で 大鳥居へ

**ポイント**：forward() 5ぎょう → turn_left() → forward() 4ぎょう。

```python
forward()
forward()
forward()
forward()
forward()
turn_left()
forward()
forward()
forward()
forward()
```

### ステージ2　for で あんないばん

**ポイント**：for の なかに forward()・forward()・read_sign()。さいごの forward() は じさげ しない。

```python
for i in range(3):
    forward()
    forward()
    read_sign()
forward()
```

### ステージ3　for lake in lakes:（リスト）

**ポイント**：for lake in lakes: で lake に みずうみの なまえが 1つずつ はいる。go_to(lake) → check_salt()。

```python
for lake in lakes:
    go_to(lake)
    check_salt()
```

### ステージ4　break で ぬける

**ポイント**：if is_ash(): の なかに break。break は いちばん ちかい for を ぬける。さいごに report(years)。

```python
years = 0
for i in range(7):
    forward()
    years += 1
    if is_ash():
        break
report(years)
```

### ステージ5　range(1, 5) と range(i)

**ポイント**：range(1, 5) は 1・2・3・4（5 は はいらない）。なかの for j in range(i): は i かい。next_row() は なかの for の そと。

```python
for i in range(1, 5):
    for j in range(i):
        put_shell()
        forward()
    next_row()
```

### ステージ6　ならべかえ（バブルソート）

**ポイント**：for i in range(4): の なかで go_home() と、for j in range(4): の なかの if is_heavier(): swap() → forward()。

```python
for i in range(4):
    go_home()
    for j in range(4):
        if is_heavier():
            swap()
        forward()
```

### ステージ7　for と ==（もじを くらべる）

**ポイント**：if part == 'やま': → elif part == 'かわ': → else:。= は いれる、== は くらべる。

```python
for part in route:
    if part == 'やま':
        climb()
    elif part == 'かわ':
        cross()
    else:
        forward()
```

# English answers

This section has the answers for the four block apps and the four 🐍 Python apps. In every image, the blocks are on the left and the result is on the right (🐍 Python shows the answer code).
These images show the English block labels. To see the same blocks in the app, switch the language with **⚙ Settings → 🌐**.

- 🐢 **Block Drawing** (index.html): challenges ①–⑨
- ⛏ **Block Maze** (maze.html): stages 1–8
- 🚀 **Space Star Hunt** (space.html): stages 1–7
- 🌱 **Block Farm** (farm.html): stages 1–7
- 🧱 **Break & Build Quest** (craft.html): stages 1–7
- 🐍 **Python Drawing** (python-draw.html): challenges ①–⑨
- 🐍 **Python Maze** (python.html): stages 1–5
- 🐍 **Python Space** (python-space.html): stages 1–6
- 🐍 **Python Farm** (python-farm.html): stages 1–7
- 🐍 **Python Break & Build** (python-craft.html): stages 1–7
- 🚢 **Maizuru Port Boat Tour** (maizuru.html): stages 1–7, 🧭 **Maizuru Port with Arrows** (maizuru-junior.html): stages 1–5
- 🌉 **Walk Across Amanohashidate** (miyazu.html): stages 1–7, 🧭 **Amanohashidate with Arrows** (miyazu-junior.html): stages 1–5
- ⛰️ **Takahama Explorer** (takahama.html): stages 1–7, 🧭 **Takahama with Arrows** (takahama-junior.html): stages 1–5, 🐍 **Python Takahama** (python-takahama.html): stages 1–7
- 🌾 **Wide Tokachi Explorer** (tokachi.html): stages 1–7, 🧭 **Tokachi with Arrows** (tokachi-junior.html): stages 1–5, 🐍 **Python Tokachi** (python-tokachi.html): stages 1–7
- 🌫️ **Kushiro Through the Fog** (kushiro.html): stages 1–7, 🧭 **Kushiro with Arrows** (kushiro-junior.html): stages 1–5, 🐍 **Python Kushiro** (python-kushiro.html): stages 1–7
- ⛩️ **Reinan: Lakes and Old Roads** (reinan.html): stages 1–7, 🧭 **Reinan with Arrows** (reinan-junior.html): stages 1–5, 🐍 **Python Reinan** (python-reinan.html): stages 1–7
- 🐍 **Python Maizuru Port / Python Amanohashidate** (python-maizuru.html / python-miyazu.html): stages 1–7 each

## 📖 Teacher mode (load the answer blocks)

Add `?sensei` to the end of the URL. A "📖 Answer" button appears in the header.

```
https://<user>.github.io/<repository>/index.html?sensei&lang=en
https://<user>.github.io/<repository>/maze.html?sensei&lang=en
https://<user>.github.io/<repository>/space.html?sensei&lang=en
https://<user>.github.io/<repository>/craft.html?sensei&lang=en
https://<user>.github.io/<repository>/python-draw.html?sensei&lang=en
https://<user>.github.io/<repository>/python.html?sensei&lang=en
https://<user>.github.io/<repository>/python-space.html?sensei&lang=en
https://<user>.github.io/<repository>/python-craft.html?sensei&lang=en
```

Press the button to load the answer blocks for the selected challenge or stage. Then press "▶ Run" to show how it works in class.
Loading an answer replaces the blocks the student had built for that challenge or stage.

---

# 🐢 Block Drawing

When you choose a challenge, a light gray model drawing appears.
After "▶ Run" finishes, the app compares your lines with the model and checks the answer automatically.
Only the shape and position of the lines are checked. Colors and pen sizes can be anything.
The turtle starts in the center, facing up.

| # | Challenge | What students learn |
|---|---|---|
| ① | Hexagon | Repeat; exterior angle = 360 ÷ number of corners |
| ② | Star | A shape that turns around twice (720°) |
| ③ | Circle | Making a circle from many short lines |
| ④ | Window | A loop inside a loop (nested loops) |
| ⑤ | Flower | Nested loops + rotation symmetry |
| ⑥ | Square spiral | Using a variable (counter) as a length |
| ⑦ | Polygons in a row | Variable + math block (360 ÷ n) |
| ⑧ | Snowflake | Breaking a task into steps; "coming back to the start" |
| ⑨ | Star spiral | Variable × math + turning |

### ① Hexagon ★
![① Hexagon answer](images/answers/en/odai1.png)

### ② Star ★★
![② Star answer](images/answers/en/odai2.png)
The turtle turns around twice (720°) in 5 repeats, so each turn is 720 ÷ 5 = 144°.

### ③ Circle ★★
![③ Circle answer](images/answers/en/odai3.png)

### ④ Window ★★★
![④ Window answer](images/answers/en/odai4.png)

### ⑤ Flower ★★★
![⑤ Flower answer](images/answers/en/odai5.png)

### ⑥ Square spiral ★★★★
![⑥ Square spiral answer](images/answers/en/odai6.png)

### ⑦ Polygons in a row ★★★★
![⑦ Polygons in a row answer](images/answers/en/odai7.png)
Make the variable n with "Create variable…" in the Variables category.

### ⑧ Snowflake ★★★★★
![⑧ Snowflake answer](images/answers/en/odai8.png)
The key is to put both the position and the direction back after drawing each branch.

### ⑨ Star spiral ★★★★★
![⑨ Star spiral answer](images/answers/en/odai9.png)
Put "set pen color to random" inside the loop to make it colorful.

---

# ⛏ Block Maze

"Forward" is the way the explorer's helmet light is shining.
In stages 4–7, the "target" is the number of blocks used (number inputs are not counted).

| Stage | What students learn | Blocks in the answer |
|---|---|---|
| 1 Go straight | Putting steps in order (sequence) | 4 |
| 2 Let's turn | Thinking about direction | 5 |
| 3 A long path | Building a long sequence | 12 |
| 4 Use a loop | Loops | 5 (target 5) |
| 5 Climb the stairs | Finding a pattern | 5 (target 5) |
| 6 If… | Conditions; repeat until | 4 (target 4) |
| 7 Right? Left? | Nested conditions | 6 (target 6) |
| 8 Any maze! | Generalizing (an algorithm) | 7 |

### Stage 1: Go straight
![Stage 1 answer](images/answers/en/maze1.png)

### Stage 2: Let's turn
![Stage 2 answer](images/answers/en/maze2.png)
"Turn" changes only the direction. The explorer stays on the same square.

### Stage 3: A long path
![Stage 3 answer](images/answers/en/maze3.png)
This takes 12 blocks. Noticing "this is long and tiring" leads to loops in the next stage.

### Stage 4: Use a loop
![Stage 4 answer](images/answers/en/maze4.png)

### Stage 5: Climb the stairs
![Stage 5 answer](images/answers/en/maze5.png)
The explorer reaches the goal in the middle of the 4th repeat, and the program stops there. Repeating 5 times is also correct.

### Stage 6: If…
![Stage 6 answer](images/answers/en/maze6.png)
The spiral path only turns right, so "if the front is blocked, turn right" is enough.

### Stage 7: Right? Left?
![Stage 7 answer](images/answers/en/maze7.png)
With the Stage 6 program, the explorer reaches a dead end after turning right. It keeps going around in the same place and stops with "Too many moves".

### Stage 8: Any maze! (the right-hand rule)
![Stage 8 answer](images/answers/en/maze8.png)
This is the "right-hand rule": walk with your right hand touching the wall. In these mazes, the start and the goal both touch the outer wall, so it always reaches the goal.
We checked it on 900 random mazes, and it reached the goal every time.

Swapping every "right" and "left" (the left-hand rule) also works. The Stage 7 program can get stuck going around in circles in some mazes. Talking about why it fails is a good class discussion.

### Free mode
The Stage 8 program reaches the goal in any maze.

---

# ⛏ Maze family (Arrow / Keys & Doors / Slime)

Each picture shows the blocks (left) and the result (right). In teacher mode (`?sensei`), "📖 Answer" loads the blocks.

## 🧭 Arrow Maze (maze-junior.html)

| Stage | Answer | Blocks |
|---|---|---|
| 1 Go right | right ×3 | 3 |
| 2 Go down | right → down ×3 → right ×2 | 6 |
| 3 Stairs | right → down → right → down → right → down | 6 |
| 4 Go up | up ×3 → right ×3 | 6 |
| 5 Go around | right ×2 → down ×2 → left ×2 | 6 |
| 6 Use repeat | repeat 4 (right → down) | 3 (target 3) |

![Stage 1 answer](images/answers/en/mazejr1.png)
![Stage 2 answer](images/answers/en/mazejr2.png)
![Stage 3 answer](images/answers/en/mazejr3.png)
![Stage 4 answer](images/answers/en/mazejr4.png)
![Stage 5 answer](images/answers/en/mazejr5.png)
![Stage 6 answer](images/answers/en/mazejr6.png)

## 🗝 Keys & Doors Maze (maze-key.html)

1. forward ×2 → pick up key → open door → forward ×2 (6)
2. forward ×2 → turn right → forward ×2 → turn right → forward ×2 → pick up key → turn right ×2 → forward ×2 → open door → forward ×2 (16)
3. repeat 2 (forward → pick up key → open door → forward) → turn right → forward (7, target 7)
4. repeat until goal: if key here (pick up key); if door in front (open door); if front is open (forward) else (turn right) (8, target 8)

![Stage 1 answer](images/answers/en/mazekey1.png)
![Stage 2 answer](images/answers/en/mazekey2.png)
![Stage 3 answer](images/answers/en/mazekey3.png)
![Stage 4 answer](images/answers/en/mazekey4.png)

## 👾 Dodge the Slime Maze (maze-enemy.html)

1. forward → wait ×2 → forward ×3 (6)
2. repeat until goal: if danger ahead (wait) else (forward) (4, target 4)
3. and 4. repeat until goal: if danger ahead (wait) else (if front is open (forward) else (turn right)) (6, target 6)

![Stage 1 answer](images/answers/en/mazeenemy1.png)
![Stage 2 answer](images/answers/en/mazeenemy2.png)
![Stage 3 answer](images/answers/en/mazeenemy3.png)
![Stage 4 answer](images/answers/en/mazeenemy4.png)

# 🚀 Space Star Hunt

The astronaut must pick up every star ⭐ and then board the rocket 🚀.
- Passing over the rocket before collecting all the stars does not end the mission. The astronaut keeps going
- Using "pick up star" on a square with no star is a mistake ("There is no star here!")

| Stage | What students learn | Blocks in the answer |
|---|---|---|
| 1 Pick up a star | Sequence + the "pick up" action | 5 |
| 2 Turn and collect | Direction and order | 8 |
| 3 Collect with a loop | Loops | 4 (target 4) |
| 4 Star stairs | Finding a pattern to repeat | 6 (target 6) |
| 5 If there is a star | Conditions (checking the current square) | 4 (target 4) |
| 6 Until mission complete | Repeat until + conditions | 6 (target 6) |
| 7 Any space! | Generalizing (right-hand rule + check and pick up) | 9 |

### Stage 1: Pick up a star
![Stage 1 answer](images/answers/en/space1.png)

### Stage 2: Turn and collect
![Stage 2 answer](images/answers/en/space2.png)

### Stage 3: Collect with a loop
![Stage 3 answer](images/answers/en/space3.png)
After the 3rd pick-up, one more step reaches the rocket.

### Stage 4: Star stairs
![Stage 4 answer](images/answers/en/space4.png)
The astronaut reaches the rocket in the middle of the 4th repeat, and the mission is complete at that moment.

### Stage 5: If there is a star
![Stage 5 answer](images/answers/en/space5.png)
Without "if", repeating "move → pick up" fails on a square with no star.
This stage shows why it is important to check first and then act.

### Stage 6: Until mission complete
![Stage 6 answer](images/answers/en/space6.png)
Each time through the loop, the astronaut first checks for a star, then moves. The spiral only turns right, so "if the front is blocked, turn right" is enough.

### Stage 7: Any space!
![Stage 7 answer](images/answers/en/space7.png)
This is the right-hand rule from Maze Stage 8, plus "if there is a star here, pick it up".
Even if the astronaut passes the rocket before getting every star, it keeps following the walls. In the end it picks up all the stars and comes back to the rocket.
The random spaces used for the test always put the stars on squares that the right-hand rule walks over. We checked this answer on 1,000 random spaces, and it cleared every one.

With the Stage 6 program, the astronaut keeps going around in the same place and stops with "Too many moves".

### Free mode
The Stage 7 program clears any space.

---

# 🌱 Block Farm

The robot plants seeds, waters them and harvests.
- Watering before planting stops with “There is no seed yet.” (order matters)
- Stage 5 uses ⭐ your own block (a function); Stage 7 uses the 🔢 “harvested” variable and is also tested on 20 farms with different ripe spots.

### Stage 1: Plant seeds
![Stage 1: Plant seeds](images/answers/en/farm1.png)
**Point**: Move, plant, move, plant… one square at a time.

### Stage 2: Water them too
![Stage 2: Water them too](images/answers/en/farm2.png)
**Point**: Plant, then water. The same blocks give a different result in a different order.

### Stage 3: One row with a loop
![Stage 3: One row with a loop](images/answers/en/farm3.png)
**Point**: Repeat 3 blocks 6 times: 4 blocks in all.

### Stage 4: Two rows
![Stage 4: Two rows](images/answers/en/farm4.png)
**Point**: Step onto the grass at the end, then right, forward, right to the next row.

### Stage 5: Make your own block
![Stage 5: Make your own block](images/answers/en/farm5.png)
**Point**: Turning a set of blocks you use often into your own block makes the program short and easy to read.

### Stage 6: Harvest when ripe
![Stage 6: Harvest when ripe](images/answers/en/farm6.png)
**Point**: Check the square: harvest if ripe, otherwise water.

### Stage 7: Stop at 5
![Stage 7: Stop at 5](images/answers/en/farm7.png)
**Point**: Add 1 each time you harvest; the loop ends when it reaches 5.

# 🧱 Break & Build Quest

Use the pickaxe to **break** a stone block, and the block goes into your inventory. **Place** a block on water to make a bridge you can walk on. Reach the treasure chest to clear the stage.
- Dark, hard rock cannot be broken ("This rock is too hard to break!")
- Walking straight into stone or water is a mistake ("You bumped into…", "Splash!")
- Using "place" when you have no blocks is a mistake. The number of blocks you have is shown above the board ("Blocks you have")

| Stage | What students learn | Blocks in the answer |
|---|---|---|
| 1 Break and go | The "break" action | 5 |
| 2 Build a bridge | The steps: break → hold → place | 6 |
| 3 Break with a loop | Loops | 4 (target 4) |
| 4 A long bridge | A loop that uses up the blocks you have | 4 (target 4) |
| 5 If there is stone | Conditions (checking the front) | 4 (target 4) |
| 6 Stone and water | Two conditions; the block count going up and down | 6 (target 6) |
| 7 Spiral cave | Repeat until + three conditions | 8 (target 8) |

### Stage 1: Break and go
![Stage 1 answer](images/answers/en/craft1.png)

### Stage 2: Build a bridge
![Stage 2 answer](images/answers/en/craft2.png)
You start with no blocks. The key is noticing that you must break the stone first, then place the block on the water.

### Stage 3: Break with a loop
![Stage 3 answer](images/answers/en/craft3.png)

### Stage 4: A long bridge
![Stage 4 answer](images/answers/en/craft4.png)
You start with 3 blocks. After placing 3, you have exactly 0 left.

### Stage 5: If there is stone
![Stage 5 answer](images/answers/en/craft5.png)
Without "if", repeating "break → move" fails on a square with no stone.

### Stage 6: Stone and water
![Stage 6 answer](images/answers/en/craft6.png)
Breaking stone adds 1 block, and placing on water uses 1 (0 → 1 → 0 → 1).

### Stage 7: Spiral cave
![Stage 7 answer](images/answers/en/craft7.png)
Each time through the loop: if the front is stone, break it; if it is water, place a bridge. Then move if the front is an open path; otherwise (hard rock or the outer wall) turn right.
With the Stage 6 program, the explorer cannot get around the corners and ends with "You didn't reach the goal."

### Free mode
Random worlds. You start with as many blocks as there are water squares (3), so every world can be cleared. There is no fixed answer, so the teacher-mode "Answer" button does not load one.

---

---

---

# 🐍 Python Drawing (python-draw.html)

Building these in block mode gives the same Python shown below. In Python mode, type the code as it is.

### ① Hexagon ★

**Key point**: Write numbers inside forward() and right(). The 2 lines inside for repeat 6 times.

```python
for i in range(6):
    forward(80)
    right(60)
```

### ② Star ★★

**Key point**: 5 turns make 720 degrees (twice around), so each turn is 720 ÷ 5 = 144.

```python
for i in range(5):
    forward(150)
    right(144)
```

### ③ Circle ★★

**Key point**: 36 turns of 10 degrees make 360. Many short lines look like a circle.

```python
for i in range(36):
    forward(10)
    right(10)
```

### ④ Window ★★★

**Key point**: The inner for is indented 8 spaces. After a square, right(90) inside the outer for.

```python
for i in range(4):
    for k in range(4):
        forward(60)
        right(90)
    right(90)
```

### ⑤ Flower ★★★

**Key point**: One circle is the inner for. The outer for turns 360 ÷ 6 = 60 degrees, 6 times.

```python
for i in range(6):
    for k in range(36):
        forward(5)
        right(10)
    right(60)
```

### ⑥ Square spiral ★★★★

**Key point**: range(10, 201, 10) gives 10, 20, … 200. The end is not included, so use 201. forward(i) gets longer each time.

```python
for i in range(10, 201, 10):
    forward(i)
    right(90)
```

### ⑦ Polygons in a row ★★★★

**Key point**: An n-sided shape turns 360 / n. range(3, 9) gives n = 3 to 8.

```python
for n in range(3, 9):
    for i in range(n):
        forward(50)
        right(360 / n)
```

### ⑧ Snowflake ★★★★★

**Key point**: One branch is 10 lines. It returns to the start, so right(60) moves to the next branch.

```python
for i in range(6):
    forward(80)
    back(30)
    left(45)
    forward(25)
    back(25)
    right(90)
    forward(25)
    back(25)
    left(45)
    back(50)
    right(60)
```

### ⑨ Star spiral ★★★★★

**Key point**: The length i * 4 grows by 4 each time, and turning 144 makes a star spiral.

```python
for i in range(1, 51):
    pen_color('random')
    forward(i * 4)
    right(144)
```

---

# 🐍 Python Maze (python.html)

Building these in block mode gives the same Python shown below. In Python mode, type the code as it is.

### Stage 1: Go straight

**Key point**: Python runs from the top line down. The “move forward” block = forward()

```python
forward()
forward()
forward()
forward()
```

### Stage 2: Let's turn

**Key point**: Turning does not move you. Don’t forget the “_” (underscore).

```python
forward()
forward()
turn_right()
forward()
forward()
```

### Stage 3: Repeat with for

**Key point**: Lines indented after “:” are inside the loop. Un-indent to leave the loop.

```python
for i in range(4):
    forward()
turn_right()
for i in range(4):
    forward()
```

### Stage 4: while and if

**Key point**: not means “is not”. while not at_goal() = “repeat while you are not at the goal”.

```python
while not at_goal():
    if is_open('front'):
        forward()
    else:
        turn_right()
```

### Stage 5: Three choices with elif

**Key point**: elif means “else if”. Putting an “if” block inside “else” becomes elif in Python.

```python
while not at_goal():
    if is_open('front'):
        forward()
    elif is_open('right'):
        turn_right()
    else:
        turn_left()
```

---

# 🐍 Python Space (python-space.html)

Building these in block mode gives the same Python shown below. In Python mode, type the code as it is.

### Stage 1: Pick up a star

**Key point**: pick_up() picks up the star on your square. Collect them all, then go to the rocket!

```python
forward()
forward()
pick_up()
forward()
forward()
```

### Stage 2: Turn and collect

**Key point**: turn_right() only changes direction. The order of turning and picking up matters.

```python
forward()
forward()
pick_up()
forward()
turn_right()
forward()
pick_up()
forward()
```

### Stage 3: Collect with for

**Key point**: To put 2 lines inside for, indent both by 4 spaces. The last forward() is not indented.

```python
for i in range(3):
    forward()
    pick_up()
forward()
```

### Stage 4: Star stairs

**Key point**: Put the whole 5-line set inside for. You reach the rocket during the 4th repeat, and it ends there.

```python
for i in range(4):
    forward()
    turn_right()
    forward()
    pick_up()
    turn_left()
```

### Stage 5: if has_star():

**Key point**: Lines inside if are indented one more level (8 spaces in total).

```python
for i in range(4):
    forward()
    if has_star():
        pick_up()
```

### Stage 6: while not mission_done():

**Key point**: mission_done() becomes True when you have every star and are at the rocket. not repeats “while it is not done yet”.

```python
while not mission_done():
    if has_star():
        pick_up()
    if is_open('front'):
        forward()
    else:
        turn_right()
```

---

# 🐍 Python Farm (python-farm.html)

Building with blocks gives the same Python as below. In Python mode, typing this code clears the stage.

### Stage 1: Planting with plant()

**Point**: Write forward() and plant() one line at a time, in order.

```python
forward()
plant()
forward()
plant()
forward()
plant()
```

### Stage 2: Watering with water()

**Point**: plant() then water(). The order of the lines is the order they run.

```python
forward()
plant()
water()
forward()
plant()
water()
forward()
plant()
water()
```

### Stage 3: One row with for

**Point**: Indent the 3 lines inside for by 4 spaces.

```python
for i in range(6):
    forward()
    plant()
    water()
```

### Stage 4: Two rows

**Point**: First for → 4 lines to turn → second for.

```python
for i in range(4):
    forward()
    plant()
    water()
forward()
turn_right()
forward()
turn_right()
for i in range(4):
    forward()
    plant()
    water()
```

### Stage 5: Your own command with def

**Point**: Put the for loop inside def plant_row(): and call plant_row() 3 times. Write def above where you call it.

```python
def plant_row():
    for i in range(4):
        forward()
        plant()
        water()

plant_row()
forward()
turn_right()
forward()
turn_right()
plant_row()
forward()
turn_left()
forward()
turn_left()
plant_row()
```

### Stage 6: if is_ripe(): and else:

**Point**: harvest() inside if is_ripe():, water() inside else:.

```python
for i in range(6):
    forward()
    if is_ripe():
        harvest()
    else:
        water()
```

### Stage 7: while count < 5:

**Point**: Start with count = 0 and add count += 1 each harvest. while count < 5: stops at 5.

```python
count = 0
while count < 5:
    forward()
    if is_ripe():
        harvest()
        count += 1
```

# 🐍 Python Break & Build (python-craft.html)

Building these in block mode gives the same Python shown below. In Python mode, type the code as it is.

### Stage 1: Break and go

**Key point**: mine() breaks the stone in front, and it becomes a path.

```python
forward()
mine()
forward()
forward()
forward()
```

### Stage 2: Build a bridge

**Key point**: You start with no blocks. mine() to get one, then place() to build a bridge.

```python
mine()
forward()
place()
forward()
forward()
forward()
```

### Stage 3: Break with for

**Key point**: “mine() → forward()” 3 times. The last forward() is outside the for (not indented).

```python
for i in range(3):
    mine()
    forward()
forward()
```

### Stage 4: A long bridge

**Key point**: You have 3 blocks, so after 3 place() calls you have exactly 0.

```python
for i in range(3):
    place()
    forward()
forward()
```

### Stage 5: if front_is('stone'):

**Key point**: front_is('stone') is True if the front is stone. Indent one more level inside if.

```python
for i in range(4):
    if front_is('stone'):
        mine()
    forward()
```

### Stage 6: Stone and water with elif

**Key point**: Stone → mine(), else if water → place(). Breaking adds one and placing uses one (0 → 1 → 0 → 1).

```python
for i in range(4):
    if front_is('stone'):
        mine()
    elif front_is('water'):
        place()
    forward()
```

### Stage 7: Spiral cave

**Key point**: if, elif, elif and else split it into 4 cases. You check the front again on every loop.

```python
while not at_goal():
    if front_is('stone'):
        mine()
    elif front_is('water'):
        place()
    elif front_is('path'):
        forward()
    else:
        turn_right()
```

# 🐍 Python Arrow Maze (python-maze-junior.html)

In block mode, the blocks become the same Python. In Python mode, writing this code is the answer.

### Stage 1: Go with right()
```python
right()
right()
right()
```

### Stage 2: Go down with down()
```python
right()
down()
down()
down()
right()
right()
```

### Stage 3: Stairs
```python
right()
down()
right()
down()
right()
down()
```

### Stage 4: Go up with up()
```python
up()
up()
up()
right()
right()
right()
```

### Stage 5: Use left() too
```python
right()
right()
down()
down()
left()
left()
```

### Stage 6: Repeat with for
```python
for i in range(4):
    right()
    down()
```

# 🐍 Python Keys & Doors (python-maze-key.html)

In block mode, the blocks become the same Python. In Python mode, writing this code is the answer.

### Stage 1: pick_up() and open_door()
```python
forward()
forward()
pick_up()
open_door()
forward()
forward()
```

### Stage 2: Where is the key?
```python
forward()
forward()
turn_right()
forward()
forward()
turn_right()
forward()
forward()
pick_up()
turn_right()
turn_right()
forward()
forward()
open_door()
forward()
forward()
```

### Stage 3: Two doors with for
```python
for i in range(2):
    forward()
    pick_up()
    open_door()
    forward()
turn_right()
forward()
```

### Stage 4: key_here() and door_ahead()
```python
while not at_goal():
    if key_here():
        pick_up()
    if door_ahead():
        open_door()
    if is_open('front'):
        forward()
    else:
        turn_right()
```

# 🐍 Python Slime Maze (python-maze-enemy.html)

In block mode, the blocks become the same Python. In Python mode, writing this code is the answer.

### Stage 1: wait()
```python
forward()
wait()
wait()
forward()
forward()
forward()
```

### Stage 2: if danger_ahead():
```python
while not at_goal():
    if danger_ahead():
        wait()
    else:
        forward()
```

### Stage 3: A bigger maze with elif
```python
while not at_goal():
    if danger_ahead():
        wait()
    elif is_open('front'):
        forward()
    else:
        turn_right()
```

### Stage 4: The spiral maze
```python
while not at_goal():
    if danger_ahead():
        wait()
    elif is_open('front'):
        forward()
    else:
        turn_right()
```

# 🧭 Maizuru Port with Arrows (maizuru-junior.html)

Five stages for younger children, moving the boat with arrows (right, left, up, down).

### Stage 1: Go right
![Stage 1: Go right](images/answers/en/maizurujr1.png)
**Point**: Three “right ➡”, then stamp.

### Stage 2: Go down too
![Stage 2: Go down too](images/answers/en/maizurujr2.png)
**Point**: Stamp at the bricks → down twice → stamp at the pier.

### Stage 3: Three stamps
![Stage 3: Three stamps](images/answers/en/maizurujr3.png)
**Point**: Alternate moving and stamping.

### Stage 4: Check with a loop
![Stage 4: Check with a loop](images/answers/en/maizurujr4.png)
**Point**: Repeat “right → check” 4 times.

### Stage 5: Pick up trash
![Stage 5: Pick up trash](images/answers/en/maizurujr5.png)
**Point**: Repeat “right → pick up” 4 times.

# 🚢 Maizuru Port Boat Tour (maizuru.html)

Tour Maizuru Bay by boat: stamp at landmarks, check oyster rafts and pick up sea trash. Each clear opens a fact about Maizuru.
- The boat cannot go onto land (green)
- Stage 5 uses ⭐ your own block (a function), stage 6 “if there is trash”, and stage 7 the 🔢 “picked” variable; stage 7 is also tested on 20 seas with trash in different places.

### Stage 1: To the Red Brick Park
![Stage 1: To the Red Brick Park](images/answers/en/maizuru1.png)
**Point**: Four “move forward” blocks, then stamp.

### Stage 2: Three stops
![Stage 2: Three stops](images/answers/en/maizuru2.png)
**Point**: After the pier, turn right and the ferry terminal is ahead.

### Stage 3: Check the oyster rafts
![Stage 3: Check the oyster rafts](images/answers/en/maizuru3.png)
**Point**: “Forward → check” 6 times: put both inside the loop.

### Stage 4: Two rows of rafts
![Stage 4: Two rows of rafts](images/answers/en/maizuru4.png)
**Point**: A row, turn around, another row. Turning is forward, right, forward, right.

### Stage 5: Make your own block
![Stage 5: Make your own block](images/answers/en/maizuru5.png)
**Point**: Use the same “check a row” 3 times. You only make it once.

### Stage 6: Beach clean-up at sea
![Stage 6: Beach clean-up at sea](images/answers/en/maizuru6.png)
**Point**: Pick up only when there is trash. Do nothing on empty squares.

### Stage 7: Until the bag is full
![Stage 7: Until the bag is full](images/answers/en/maizuru7.png)
**Point**: Add 1 each time you pick up; the loop ends at 5.

# 🧭 Amanohashidate with Arrows (miyazu-junior.html)

Five stages for younger children on Amanohashidate with arrows (waiting, loops, the way back).

### Stage 1: Walk to the flag
![Stage 1: Walk to the flag](images/answers/en/miyazujr1.png)
**Point**: Up twice → right three times.

### Stage 2: Wait for the bridge
![Stage 2: Wait for the bridge](images/answers/en/miyazujr2.png)
**Point**: Wait ⏱ twice. Go right after the bridge closes.

### Stage 3: Read the pines
![Stage 3: Read the pines](images/answers/en/miyazujr3.png)
**Point**: “Right, right, read” twice.

### Stage 4: Stairs
![Stage 4: Stairs](images/answers/en/miyazujr4.png)
**Point**: Repeat “right → up” 4 times.

### Stage 5: The way back
![Stage 5: The way back](images/answers/en/miyazujr5.png)
**Point**: If going up was “right → up”, coming down is “down → left”.

# 🌉 Walk Across Amanohashidate (miyazu.html)

Walk across Amanohashidate. Each block moves time forward by 1, and the swing bridge stays open (turned) until a set time.
- Stage 2 uses ⏱ wait, stage 5 ⭐ your own block, stage 6 “🌉 repeat until the bridge closes” (tested with 8 closing times), and stage 7 retraces stage 4 backwards.

### Stage 1: To the entrance
![Stage 1: To the entrance](images/answers/en/miyazu1.png)
**Point**: Two squares up, turn right, three squares.

### Stage 2: Wait for the swing bridge
![Stage 2: Wait for the swing bridge](images/answers/en/miyazu2.png)
**Point**: The bridge closes at time 3. Wait 3 times, then go.

### Stage 3: Named pines
![Stage 3: Named pines](images/answers/en/miyazu3.png)
**Point**: “Forward, forward, read” 3 times, then forward to the flag.

### Stage 4: The diagonal path
![Stage 4: The diagonal path](images/answers/en/miyazu4.png)
**Point**: Forward, left, forward, right is one step. Four steps.

### Stage 5: Make your own block
![Stage 5: Make your own block](images/answers/en/miyazu5.png)
**Point**: Two diagonal steps → two straight → two diagonal.

### Stage 6: When will it close?
![Stage 6: When will it close?](images/answers/en/miyazu6.png)
**Point**: Waiting until it closes works without knowing how long.

### Stage 7: Back the other way
![Stage 7: Back the other way](images/answers/en/miyazu7.png)
**Point**: Reverse the order and swap left and right.

# 🐍 Python Maizuru Port (python-maizuru.html)

Building in block mode gives the same moves as the Python below. In Python mode, this code is a correct answer.

### Stage 1: forward() and stamp()

**Point**: Four forward() lines, then stamp().

```python
forward()
forward()
forward()
forward()
stamp()
```

### Stage 2: Turning with turn_right()

**Point**: turn_right() after the pier.

```python
forward()
forward()
stamp()
forward()
forward()
forward()
stamp()
turn_right()
forward()
forward()
stamp()
```

### Stage 3: Patrol with for

**Point**: Indent both lines inside for by 4 spaces.

```python
for i in range(6):
    forward()
    check()
```

### Stage 4: Two rows

**Point**: for → four turning lines → for.

```python
for i in range(4):
    forward()
    check()
forward()
turn_right()
forward()
turn_right()
for i in range(4):
    forward()
    check()
```

### Stage 5: Your own command with def

**Point**: Put the for loop inside def check_row(): and call check_row().

```python
def check_row():
    for i in range(4):
        forward()
        check()

check_row()
forward()
turn_right()
forward()
turn_right()
check_row()
forward()
turn_left()
forward()
turn_left()
check_row()
```

### Stage 6: if is_trash():

**Point**: pick_up() inside if is_trash():.

```python
for i in range(7):
    forward()
    if is_trash():
        pick_up()
```

### Stage 7: while count < 5:

**Point**: count = 0 → while count < 5: → count += 1 after picking.

```python
count = 0
while count < 5:
    forward()
    if is_trash():
        pick_up()
        count += 1
```

# 🐍 Python Amanohashidate (python-miyazu.html)

Building in block mode gives the same moves as the Python below. In Python mode, this code is a correct answer.

### Stage 1: forward() and turn_right()

**Point**: Two forward(), turn_right(), three forward().

```python
forward()
forward()
turn_right()
forward()
forward()
forward()
```

### Stage 2: wait()

**Point**: Write wait() three times, then forward().

```python
wait()
wait()
wait()
forward()
forward()
forward()
forward()
forward()
```

### Stage 3: for and read_sign()

**Point**: Two forward() and read_sign() inside for.

```python
for i in range(3):
    forward()
    forward()
    read_sign()
forward()
```

### Stage 4: Stairs with for

**Point**: Four lines inside for: forward, turn_left, forward, turn_right.

```python
for i in range(4):
    forward()
    turn_left()
    forward()
    turn_right()
```

### Stage 5: def step_up():

**Point**: step_up() twice → forward() twice → step_up() twice.

```python
def step_up():
    forward()
    turn_left()
    forward()
    turn_right()

step_up()
step_up()
forward()
forward()
step_up()
step_up()
```

### Stage 6: while not bridge_closed():

**Point**: wait() inside while not bridge_closed():. When it closes, the next line runs.

```python
while not bridge_closed():
    wait()
for i in range(5):
    forward()
```

### Stage 7: Trace it backwards

**Point**: Read the 4 lines bottom-up and swap left and right.

```python
for i in range(4):
    turn_left()
    forward()
    turn_right()
    forward()
```

# 🧭 Takahama with Arrows (takahama-junior.html)

Takahama for younger kids, with arrows: order and loops, ending with a mountain climb.

### Stage 1: To the shrine
![Stage 1: To the shrine](images/answers/en/takahamajr1.png)
**Point**: Right ×2 → up ×2 → pray.

### Stage 2: The festival road
![Stage 2: The festival road](images/answers/en/takahamajr2.png)
**Point**: “Right, pray, right” twice.

### Stage 3: Beach clean-up
![Stage 3: Beach clean-up](images/answers/en/takahamajr3.png)
**Point**: “Right, pick up, right” twice.

### Stage 4: Pick the herbs
![Stage 4: Pick the herbs](images/answers/en/takahamajr4.png)
**Point**: Repeat “right → pick” 4 times.

### Stage 5: Up the mountain
![Stage 5: Up the mountain](images/answers/en/takahamajr5.png)
**Point**: Repeat “climb up” 3 times, then right.

# ⛰️ Takahama Explorer (takahama.html)

Explore Takahama in Fukui: pray at Sakichi Shrine, clean up Wada Beach, pick herbs at the Herbal Village, then climb Mt. Aoba. Learn “if … else”, blocks that take a number, and “repeat until” with “if”. Stages 5–7 show the mountain from the side.

### Stage 1: Visit Sakichi Shrine
![Stage 1: Visit Sakichi Shrine](images/answers/en/takahama1.png)
**Point**: Forward ×3 → turn left → forward ×2 → pray.

### Stage 2: The festival stops
![Stage 2: The festival stops](images/answers/en/takahama2.png)
**Point**: “Forward, forward, pray” 3 times, then one more forward to the flag.

### Stage 3: Beach clean-up at Wada
![Stage 3: Beach clean-up at Wada](images/answers/en/takahama3.png)
**Point**: Inside the loop: forward, then “if there is trash: pick up”.

### Stage 4: The herb garden
![Stage 4: The herb garden](images/answers/en/takahama4.png)
**Point**: Every square is a herb or a weed, so “else” always does one of the two.

### Stage 5: Climb Mt. Aoba
![Stage 5: Climb Mt. Aoba](images/answers/en/takahama5.png)
**Point**: Inside “climb (steps)”: repeat “steps” times (climb up). Put 2 in when you use it.

### Stage 6: Two peaks
![Stage 6: Two peaks](images/answers/en/takahama6.png)
**Point**: Climb 4 → climb down → climb 1: the same block with different numbers.

### Stage 7: Any mountain
![Stage 7: Any mountain](images/answers/en/takahama7.png)
**Point**: Repeat until the summit (if the path goes up: climb up, else: forward).

# 🐍 Python Takahama (python-takahama.html)

Takahama in Python: if / else, def climb(n): with a parameter, and while not at_top():.

### Stage 1: forward() and pray()

**Point**: Three forward(), turn_left(), two forward(), pray().

```python
forward()
forward()
forward()
turn_left()
forward()
forward()
pray()
```

### Stage 2: for and the festival stops

**Point**: Two forward() and pray() inside for; the last forward() is not indented.

```python
for i in range(3):
    forward()
    forward()
    pray()
forward()
```

### Stage 3: if is_trash():

**Point**: Inside for: forward(), then if is_trash(): pick_up().

```python
for i in range(7):
    forward()
    if is_trash():
        pick_up()
```

### Stage 4: if / else

**Point**: if is_herb(): pick_herb() and else: pull_weed(). else has the same indent as if.

```python
for i in range(7):
    forward()
    if is_herb():
        pick_herb()
    else:
        pull_weed()
```

### Stage 5: def climb(n):

**Point**: Inside def climb(n): for i in range(n): climb_up(). Call it as climb(2).

```python
def climb(n):
    for i in range(n):
        climb_up()

climb(2)
forward()
forward()
climb(2)
forward()
```

### Stage 6: Two peaks

**Point**: climb(4) → climb_down() → climb(1).

```python
def climb(n):
    for i in range(n):
        climb_up()

climb(4)
climb_down()
climb(1)
```

### Stage 7: while not at_top():

**Point**: Inside while not at_top(): if is_slope(): climb_up() else: forward().

```python
while not at_top():
    if is_slope():
        climb_up()
    else:
        forward()
```

# 🧭 Tokachi with Arrows (tokachi-junior.html)

Tokachi for younger kids, with arrows: the farm, saplings, cows at the ranch, the salmon fish ladder and Jewelry Ice.

### Stage 1: To the farm
![Stage 1: To the farm](images/answers/en/tokachijr1.png)
**Point**: Right ×2 → up ×2.

### Stage 2: Plant saplings
![Stage 2: Plant saplings](images/answers/en/tokachijr2.png)
**Point**: Repeat “right → plant” 3 times, then right.

### Stage 3: Cows at the ranch
![Stage 3: Cows at the ranch](images/answers/en/tokachijr3.png)
**Point**: “Right, call, right” twice.

### Stage 4: The fish ladder
![Stage 4: The fish ladder](images/answers/en/tokachijr4.png)
**Point**: Repeat “climb → right” twice.

### Stage 5: Jewelry Ice
![Stage 5: Jewelry Ice](images/answers/en/tokachijr5.png)
**Point**: Repeat “right → photo” 4 times.

# 🌾 Wide Tokachi Explorer (tokachi.html)

Explore the Tokachi region of Hokkaido: drive a tractor from Obihiro to the farm, plant a windbreak, sow a patchwork field, rotate crops, help salmon up the Tokachi River fish ladder, photograph Jewelry Ice, and launch a rocket from Taiki. Learn loops inside loops, “else if”, comparing a variable, “and”, and counting down.

### Stage 1: From Obihiro to the farm
![Stage 1: From Obihiro to the farm](images/answers/en/tokachi1.png)
**Point**: Forward ×3 → left → forward ×2 → right → forward ×2.

### Stage 2: Windbreak saplings
![Stage 2: Windbreak saplings](images/answers/en/tokachi2.png)
**Point**: “Forward, plant, forward” 3 times, then forward to the flag.

### Stage 3: The patchwork field
![Stage 3: The patchwork field](images/answers/en/tokachi3.png)
**Point**: The inner loop (6: forward, sow) does one row; the outer loop (3) does three rows. The U-turn comes after the inner loop.

### Stage 4: Crop rotation
![Stage 4: Crop rotation](images/answers/en/tokachi4.png)
**Point**: If last year was wheat, beet or beans, plant the next; otherwise (potatoes) plant wheat. Put another “if” inside “else”.

### Stage 5: Salmon on the fish ladder
![Stage 5: Salmon on the fish ladder](images/answers/en/tokachi5.png)
**Point**: Rest only when power is less than 2. Flat uses 1, a step uses 2.

### Stage 6: Photograph the Jewelry Ice
![Stage 6: Photograph the Jewelry Ice](images/answers/en/tokachi6.png)
**Point**: Take a photo only when there is ice AND it is sunny. One of them is not enough.

### Stage 7: Launch from Taiki
![Stage 7: Launch from Taiki](images/answers/en/tokachi7.png)
**Point**: Repeat until launched. On a sunny and calm day, set the count to 5, count down to 0, then launch; otherwise go to the next day.

# 🐍 Python Tokachi (python-tokachi.html)

Tokachi in Python: for inside for, if / elif / else, power() < 2, and, count -= 1, and while not launched():.

### Stage 1: forward() to the farm

**Point**: Three forward(), turn_left(), two forward(), turn_right(), two forward().

```python
forward()
forward()
forward()
turn_left()
forward()
forward()
turn_right()
forward()
forward()
```

### Stage 2: for and saplings

**Point**: forward(), plant_tree(), forward() inside for; the last forward() is not indented.

```python
for i in range(3):
    forward()
    plant_tree()
    forward()
forward()
```

### Stage 3: for inside for

**Point**: The inner for body has 8 spaces; u_turn() has 4.

```python
for i in range(3):
    for i in range(6):
        forward()
        sow()
    u_turn()
```

### Stage 4: if / elif / else

**Point**: if last_year('wheat'): → elif … → else: plant('wheat'). You can chain as many elif as you need.

```python
for i in range(7):
    forward()
    if last_year('wheat'):
        plant('beet')
    elif last_year('beet'):
        plant('beans')
    elif last_year('beans'):
        plant('potato')
    else:
        plant('wheat')
```

### Stage 5: if power() < 2:

**Point**: if power() < 2: rest(), then swim() outside the if.

```python
for i in range(7):
    if power() < 2:
        rest()
    swim()
```

### Stage 6: and

**Point**: if is_ice() and is_sunny(): photo(). and means both are true.

```python
for i in range(7):
    forward()
    if is_ice() and is_sunny():
        photo()
```

### Stage 7: Countdown

**Point**: count = 5 → while count > 0: count -= 1 → launch(), inside while not launched():.

```python
while not launched():
    if is_sunny() and is_calm():
        count = 5
        while count > 0:
            count -= 1
        launch()
    else:
        next_day()
```

# 🧭 Kushiro with Arrows (kushiro-junior.html)

Kushiro for younger kids, with arrows: Nusamai Bridge, katte-don, the marsh boardwalk, red-crowned cranes and the marimo of Lake Akan.

### Stage 1: To the bridge
![Stage 1: To the bridge](images/answers/en/kushirojr1.png)
**Point**: Right ×2 → up ×2.

### Stage 2: Make a katte-don
![Stage 2: Make a katte-don](images/answers/en/kushirojr2.png)
**Point**: Repeat “right → add a topping” 3 times, then right.

### Stage 3: The marsh boardwalk
![Stage 3: The marsh boardwalk](images/answers/en/kushirojr3.png)
**Point**: Right → up ×2 → right ×2.

### Stage 4: Watch the cranes
![Stage 4: Watch the cranes](images/answers/en/kushirojr4.png)
**Point**: Repeat “right → look” 3 times.

### Stage 5: Go around the marimo
![Stage 5: Go around the marimo](images/answers/en/kushirojr5.png)
**Point**: Right → up → right ×2 → down → right.

# 🌫️ Kushiro Through the Fog (kushiro.html)

Explore the Kushiro region of Hokkaido: walk to Nusamai Bridge, build a katte-don at Washō Market, cross the foggy Kushiro Marsh on the boardwalk, count red-crowned cranes in Tsurui, steer around the marimo of Lake Akan, measure the clearness of Lake Mashū, and dance like a crane. Learn moving by sensing, counting with a variable, “or”, finding the biggest value, and combining your own blocks.

### Stage 1: To Nusamai Bridge
![Stage 1: To Nusamai Bridge](images/answers/en/kushiro1.png)
**Point**: Forward ×4 → turn left → forward ×3.

### Stage 2: Katte-don at Washō Market
![Stage 2: Katte-don at Washō Market](images/answers/en/kushiro2.png)
**Point**: “Forward, forward, add a topping” 3 times, then forward to the flag.

### Stage 3: Kushiro Marsh in the fog
![Stage 3: Kushiro Marsh in the fog](images/answers/en/kushiro3.png)
**Point**: Repeat “if the boardwalk goes ahead, move; else if it goes right, turn right; else turn left” until the goal. You can move without knowing the shape of the path.

### Stage 4: Count the cranes
![Stage 4: Count the cranes](images/answers/en/kushiro4.png)
**Point**: Set the count to 0 first, add 1 only when there is a crane, then report it at the end.

### Stage 5: Protect the marimo of Lake Akan
![Stage 5: Protect the marimo of Lake Akan](images/answers/en/kushiro5.png)
**Point**: Go around when there is marimo OR a shallow ahead. If either one is true, go around.

### Stage 6: How clear is Lake Mashū?
![Stage 6: How clear is Lake Mashū?](images/answers/en/kushiro6.png)
**Point**: Set best to 0, and replace it only when the measured value is bigger. Report the best at the end.

### Stage 7: The cranes’ dance
![Stage 7: The cranes’ dance](images/answers/en/kushiro7.png)
**Point**: Put “jump, flap, jump” into “step”, then repeat “bow → step” twice.

# 🐍 Python Kushiro (python-kushiro.html)

Kushiro in Python: sensor commands such as is_path_ahead(), count += 1 and report(count), or, d = measure() and the maximum, and def step():.

### Stage 1: forward() to the bridge

**Point**: Four forward(), turn_left(), three forward().

```python
forward()
forward()
forward()
forward()
turn_left()
forward()
forward()
forward()
```

### Stage 2: for and katte-don

**Point**: forward(), forward(), put() inside for; the last forward() is not indented.

```python
for i in range(3):
    forward()
    forward()
    put()
forward()
```

### Stage 3: Moving with sensors

**Point**: Inside while not at_goal(): if is_path_ahead(): forward() → elif is_path_right(): turn_right() → else: turn_left().

```python
while not at_goal():
    if is_path_ahead():
        forward()
    elif is_path_right():
        turn_right()
    else:
        turn_left()
```

### Stage 4: Counting with count

**Point**: count = 0 → inside for: if is_tancho(): count += 1 → report(count) at the end.

```python
count = 0
for i in range(7):
    forward()
    if is_tancho():
        count += 1
report(count)
```

### Stage 5: or

**Point**: if is_marimo() or is_shallow(): go_around()  else: forward(). or means at least one is true.

```python
while not at_goal():
    if is_marimo() or is_shallow():
        go_around()
    else:
        forward()
```

### Stage 6: The biggest value

**Point**: d = measure() puts the value in a variable; if d > best: best = d. Then report(best).

```python
best = 0
for i in range(7):
    forward()
    d = measure()
    if d > best:
        best = d
report(best)
```

### Stage 7: Dance with def step():

**Point**: Inside def step(): jump(), flap(), jump(). Inside for i in range(2): bow() → step().

```python
def step():
    jump()
    flap()
    jump()

for i in range(2):
    bow()
    step()
```

# 🧭 Reinan with Arrows (reinan-junior.html)

Reinan for younger kids, with arrows: the great torii, the signs, the waterway of the Five Lakes, the varves and a pattern of shells.

### Stage 1: To the great torii
![Stage 1: To the great torii](images/answers/en/reinanjr1.png)
**Point**: Right ×3 → up ×2.

### Stage 2: Read the signs
![Stage 2: Read the signs](images/answers/en/reinanjr2.png)
**Point**: Repeat “right → read” 3 times, then right.

### Stage 3: Through the waterway to Lake Suigetsu
![Stage 3: Through the waterway to Lake Suigetsu](images/answers/en/reinanjr3.png)
**Point**: Right ×2 → up ×2 → right ×2.

### Stage 4: Dig into the varves
![Stage 4: Dig into the varves](images/answers/en/reinanjr4.png)
**Point**: Repeat “down” 4 times.

### Stage 5: A pattern of shells
![Stage 5: A pattern of shells](images/answers/en/reinanjr5.png)
**Point**: Repeat “right → up → put a shell” 4 times.

# ⛩️ Reinan: Lakes and Old Roads (reinan.html)

Explore the Reinan region of Fukui: arrive at Tsuruga by Shinkansen and walk to the great torii of Kehi Shrine, read the signs at the Port of Humanity, check the saltiness of the Five Lakes of Mikata, count the varves of Lake Suigetsu, make a Wakasa chopstick pattern in Obama, sort boxes at the market, and travel the Saba Kaidō to Kyoto. Learn using a list in order, leaving a loop when you find something, changing how many times a loop runs with i, sorting by comparing neighbours, and lists with “if”.

### Stage 1: By Shinkansen to Tsuruga
![Stage 1: By Shinkansen to Tsuruga](images/answers/en/reinan1.png)
**Point**: Forward ×5 → turn left → forward ×4.

### Stage 2: The signs at Tsuruga Port
![Stage 2: The signs at Tsuruga Port](images/answers/en/reinan2.png)
**Point**: “Forward, forward, read” 3 times, then forward to the museum.

### Stage 3: Check the Five Lakes
![Stage 3: Check the Five Lakes](images/answers/en/reinan3.png)
**Point**: Take the lakes out of the list one by one: go to that lake, then check. The same program works whatever the order of the list.

### Stage 4: The varves of Lake Suigetsu
![Stage 4: The varves of Lake Suigetsu](images/answers/en/reinan4.png)
**Point**: Add 1 to the years at each step, and leave the loop at the ash layer. Then report.

### Stage 5: Wakasa chopstick pattern
![Stage 5: Wakasa chopstick pattern](images/answers/en/reinan5.png)
**Point**: The outer loop makes i = 1, 2, 3, 4, and the inner “repeat i times” puts 1, 2, 3, 4 shells.

### Stage 6: Sorting at Obama market
![Stage 6: Sorting at Obama market](images/answers/en/reinan6.png)
**Point**: Do “swap if heavier than the right” 4 times along the row; doing the whole row 4 times always sorts it (bubble sort).

### Stage 7: Along the Saba Kaidō to Kyoto
![Stage 7: Along the Saba Kaidō to Kyoto](images/answers/en/reinan7.png)
**Point**: If the item is a mountain, climb over the pass; else if it is a river, cross it; else move forward.

# 🐍 Python Reinan (python-reinan.html)

Reinan in Python: for lake in lakes: (lists), break, range(1, 5) and range(i), sorting with is_heavier() and swap(), and comparing words with part == 'mountain'.

### Stage 1: forward() to the torii

**Point**: Five forward(), turn_left(), four forward().

```python
forward()
forward()
forward()
forward()
forward()
turn_left()
forward()
forward()
forward()
forward()
```

### Stage 2: for and the signs

**Point**: forward(), forward(), read_sign() inside for; the last forward() is not indented.

```python
for i in range(3):
    forward()
    forward()
    read_sign()
forward()
```

### Stage 3: for lake in lakes: (lists)

**Point**: for lake in lakes: puts each lake name into lake. go_to(lake) → check_salt().

```python
for lake in lakes:
    go_to(lake)
    check_salt()
```

### Stage 4: Leaving with break

**Point**: Put break inside if is_ash():. break leaves the nearest for loop. Then report(years).

```python
years = 0
for i in range(7):
    forward()
    years += 1
    if is_ash():
        break
report(years)
```

### Stage 5: range(1, 5) and range(i)

**Point**: range(1, 5) is 1, 2, 3, 4 (not 5). The inner for j in range(i): runs i times. next_row() is outside the inner for.

```python
for i in range(1, 5):
    for j in range(i):
        put_shell()
        forward()
    next_row()
```

### Stage 6: Sorting (bubble sort)

**Point**: Inside for i in range(4): go_home(), then for j in range(4): if is_heavier(): swap() → forward().

```python
for i in range(4):
    go_home()
    for j in range(4):
        if is_heavier():
            swap()
        forward()
```

### Stage 7: for and == (comparing words)

**Point**: if part == 'mountain': → elif part == 'river': → else:. = puts a value in, == compares.

```python
for part in route:
    if part == 'mountain':
        climb()
    elif part == 'river':
        cross()
    else:
        forward()
```
