# 🎬 かいせつ どうが ／ Explanation Videos

ステージごとの解説動画です（1280×720、30fps、字幕＋効果音、1本 20〜60秒）。日本語版と英語版があります。
ブラウザでは [videos.html](videos.html) からまとめて見られます（さがす・テーマで とぶ・つづけて みる。言語は ⚙ きのう で切り替え）。

Short explanation videos for every stage (1280×720, 30 fps, captions + sound effects). Watch them all at [videos.html](videos.html) (search, jump by theme, play next).

**動画の流れ / Structure**：タイトル（めあて）→ 盤面と問題 → ヒント → 解答ブロック（Python版はコード）を1つずつ並べる → 実行（いま動いているブロック・行が光る）→ クリア！とポイント → 次のステージの予告

ブロック版 20アプリ 124ステージ ＋ 🐍 Python版 14アプリ 90ステージ ＝ 214ステージ × 日英 428本（ほかに あそびかた・システムの しょうかい 各日英）。
動画を作り直したら `python3 tools/videos/build_meta.py` で、ながさ（videos/videos-meta.js）・サムネイル（videos/thumbs/）・この一覧を更新します。

## 🎮 はじめに ／ Start here

| 内容 | 日本語 | English | 長さ |
|---|---|---|---|
| 1分で わかる あそびかた | [あそびかた](videos/ja/howto.mp4) | [How to play](videos/en/howto.mp4) | 44秒 |
| この システムの しょうかい（先生・保護者向け） | [しょうかい](videos/ja/intro.mp4) | [System overview](videos/en/intro.mp4) | 120秒／140秒 |

## 🐢 ブロックでおえかき ／ Block Drawing

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [① 六角形（ろっかくけい） ★](videos/ja/draw-01.mp4) | [① Hexagon ★](videos/en/draw-01.mp4) | 24秒 |
| 2 | [② ほし ★★](videos/ja/draw-02.mp4) | [② Star ★★](videos/en/draw-02.mp4) | 25秒 |
| 3 | [③ まる ★★](videos/ja/draw-03.mp4) | [③ Circle ★★](videos/en/draw-03.mp4) | 25秒 |
| 4 | [④ まど ★★★](videos/ja/draw-04.mp4) | [④ Window ★★★](videos/en/draw-04.mp4) | 30秒 |
| 5 | [⑤ はな ★★★](videos/ja/draw-05.mp4) | [⑤ Flower ★★★](videos/en/draw-05.mp4) | 30秒 |
| 6 | [⑥ しかくい うずまき ★★★★](videos/ja/draw-06.mp4) | [⑥ Square spiral ★★★★](videos/en/draw-06.mp4) | 32秒 |
| 7 | [⑦ ならんだ たかくけい ★★★★](videos/ja/draw-07.mp4) | [⑦ Polygons in a row ★★★★](videos/en/draw-07.mp4) | 34秒 |
| 8 | [⑧ ゆきの けっしょう ★★★★★](videos/ja/draw-08.mp4) | [⑧ Snowflake ★★★★★](videos/en/draw-08.mp4) | 36秒 |
| 9 | [⑨ ほしの うずまき ★★★★★](videos/ja/draw-09.mp4) | [⑨ Star spiral ★★★★★](videos/en/draw-09.mp4) | 45秒 |

## ⛏️ ブロックでめいろ ／ Block Maze

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [まっすぐ すすもう](videos/ja/maze-01.mp4) | [Go straight](videos/en/maze-01.mp4) | 29秒 |
| 2 | [まがってみよう](videos/ja/maze-02.mp4) | [Let's turn](videos/en/maze-02.mp4) | 28秒 |
| 3 | [ながい みち](videos/ja/maze-03.mp4) | [A long path](videos/en/maze-03.mp4) | 35秒 |
| 4 | [くりかえしを つかおう](videos/ja/maze-04.mp4) | [Use a loop](videos/en/maze-04.mp4) | 32秒 |
| 5 | [かいだんを のぼろう](videos/ja/maze-05.mp4) | [Climb the stairs](videos/en/maze-05.mp4) | 34秒 |
| 6 | [もし〜なら](videos/ja/maze-06.mp4) | [If…](videos/en/maze-06.mp4) | 37秒 |
| 7 | [みぎ？ ひだり？](videos/ja/maze-07.mp4) | [Right? Left?](videos/en/maze-07.mp4) | 36秒 |
| 8 | [どんな めいろでも ゴール！](videos/ja/maze-08.mp4) | [Any maze!](videos/en/maze-08.mp4) | 36秒 |

## 🧭 やじるしの めいろ ／ Arrow Maze

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [みぎへ すすもう](videos/ja/mazejr-01.mp4) | [Go right](videos/en/mazejr-01.mp4) | 24秒 |
| 2 | [したへ まがろう](videos/ja/mazejr-02.mp4) | [Go down](videos/en/mazejr-02.mp4) | 27秒 |
| 3 | [かいだん](videos/ja/mazejr-03.mp4) | [Stairs](videos/en/mazejr-03.mp4) | 27秒 |
| 4 | [うえへ のぼろう](videos/ja/mazejr-04.mp4) | [Go up](videos/en/mazejr-04.mp4) | 26秒 |
| 5 | [ぐるっと まわろう](videos/ja/mazejr-05.mp4) | [Go around](videos/en/mazejr-05.mp4) | 26秒 |
| 6 | [くりかえしを つかおう](videos/ja/mazejr-06.mp4) | [Use repeat](videos/en/mazejr-06.mp4) | 27秒 |

## 🗝 かぎと とびらの めいろ ／ Keys & Doors Maze

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [かぎを ひろって とびらを あけよう](videos/ja/mazekey-01.mp4) | [Pick up the key, open the door](videos/en/mazekey-01.mp4) | 30秒 |
| 2 | [かぎは どこ？](videos/ja/mazekey-02.mp4) | [Where is the key?](videos/en/mazekey-02.mp4) | 35秒 |
| 3 | [とびらが 2つ](videos/ja/mazekey-03.mp4) | [Two doors](videos/en/mazekey-03.mp4) | 33秒 |
| 4 | [じぶんで かんがえる たんけんか](videos/ja/mazekey-04.mp4) | [A thinking explorer](videos/en/mazekey-04.mp4) | 42秒 |

## 👾 てきを よける めいろ ／ Dodge the Slime Maze

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [まって よけよう](videos/ja/mazeenemy-01.mp4) | [Wait and dodge](videos/en/mazeenemy-01.mp4) | 30秒 |
| 2 | [あぶなかったら まつ](videos/ja/mazeenemy-02.mp4) | [Wait if it is dangerous](videos/en/mazeenemy-02.mp4) | 30秒 |
| 3 | [おおきな めいろ](videos/ja/mazeenemy-03.mp4) | [A bigger maze](videos/en/mazeenemy-03.mp4) | 36秒 |
| 4 | [うずまきの めいろ](videos/ja/mazeenemy-04.mp4) | [The spiral maze](videos/en/mazeenemy-04.mp4) | 48秒 |

## 🚀 うちゅうで ほしあつめ ／ Space Star Hunt

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [ほしを ひろおう](videos/ja/space-01.mp4) | [Pick up a star](videos/en/space-01.mp4) | 28秒 |
| 2 | [まがって あつめよう](videos/ja/space-02.mp4) | [Turn and collect](videos/en/space-02.mp4) | 30秒 |
| 3 | [くりかえしで あつめよう](videos/ja/space-03.mp4) | [Collect with a loop](videos/en/space-03.mp4) | 28秒 |
| 4 | [ほしの かいだん](videos/ja/space-04.mp4) | [Star stairs](videos/en/space-04.mp4) | 35秒 |
| 5 | [もし ほしが あったら](videos/ja/space-05.mp4) | [If there is a star](videos/en/space-05.mp4) | 28秒 |
| 6 | [ミッション クリアまで](videos/ja/space-06.mp4) | [Until mission complete](videos/en/space-06.mp4) | 38秒 |
| 7 | [どんな うちゅうでも！](videos/ja/space-07.mp4) | [Any space!](videos/en/space-07.mp4) | 55秒 |

## 🌱 はたけで そだてよう ／ Block Farm

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [たねを まこう](videos/ja/farm-01.mp4) | [Plant seeds](videos/en/farm-01.mp4) | 29秒 |
| 2 | [みずも やろう](videos/ja/farm-02.mp4) | [Water them too](videos/en/farm-02.mp4) | 33秒 |
| 3 | [くりかえしで 1れつ](videos/ja/farm-03.mp4) | [One row with a loop](videos/en/farm-03.mp4) | 34秒 |
| 4 | [2れつの はたけ](videos/ja/farm-04.mp4) | [Two rows](videos/en/farm-04.mp4) | 42秒 |
| 5 | [じぶんの ブロック](videos/ja/farm-05.mp4) | [Make your own block](videos/en/farm-05.mp4) | 53秒 |
| 6 | [みのったら とる](videos/ja/farm-06.mp4) | [Harvest when ripe](videos/en/farm-06.mp4) | 33秒 |
| 7 | [5こ とったら おわり](videos/ja/farm-07.mp4) | [Stop at 5](videos/en/farm-07.mp4) | 38秒 |

## 🧱 こわして つくる ぼうけん ／ Break & Build Quest

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [こわして すすもう](videos/ja/craft-01.mp4) | [Break and go](videos/en/craft-01.mp4) | 28秒 |
| 2 | [はしを かけよう](videos/ja/craft-02.mp4) | [Build a bridge](videos/en/craft-02.mp4) | 30秒 |
| 3 | [くりかえして こわそう](videos/ja/craft-03.mp4) | [Break with a loop](videos/en/craft-03.mp4) | 28秒 |
| 4 | [ながい はし](videos/ja/craft-04.mp4) | [A long bridge](videos/en/craft-04.mp4) | 27秒 |
| 5 | [もし いしが あったら](videos/ja/craft-05.mp4) | [If there is stone](videos/en/craft-05.mp4) | 30秒 |
| 6 | [いしと みず](videos/ja/craft-06.mp4) | [Stone and water](videos/en/craft-06.mp4) | 32秒 |
| 7 | [うずまきの どうくつ](videos/ja/craft-07.mp4) | [Spiral cave](videos/en/craft-07.mp4) | 41秒 |

## 🚢 ふねで めぐろう まいづるこう ／ Maizuru Port Boat Tour

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [赤れんがパークへ](videos/ja/maizuru-01.mp4) | [To the Red Brick Park](videos/en/maizuru-01.mp4) | 25秒 |
| 2 | [3つの みなとを めぐろう](videos/ja/maizuru-02.mp4) | [Three stops](videos/en/maizuru-02.mp4) | 34秒 |
| 3 | [かきいかだを あるいて みまわろう](videos/ja/maizuru-03.mp4) | [Walk the oyster rafts](videos/en/maizuru-03.mp4) | 31秒 |
| 4 | [2れつの いかだ](videos/ja/maizuru-04.mp4) | [Two rows of rafts](videos/en/maizuru-04.mp4) | 39秒 |
| 5 | [じぶんの ブロック](videos/ja/maizuru-05.mp4) | [Make your own block](videos/en/maizuru-05.mp4) | 42秒 |
| 6 | [うみの ゴミひろい](videos/ja/maizuru-06.mp4) | [Beach clean-up at sea](videos/en/maizuru-06.mp4) | 28秒 |
| 7 | [ふくろが いっぱいに なるまで](videos/ja/maizuru-07.mp4) | [Until the bag is full](videos/en/maizuru-07.mp4) | 41秒 |

## 🧭 やじるしで まいづるこう ／ Maizuru Port with Arrows

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [みぎへ すすもう](videos/ja/maizurujr-01.mp4) | [Go right](videos/en/maizurujr-01.mp4) | 24秒 |
| 2 | [したへも いこう](videos/ja/maizurujr-02.mp4) | [Go down too](videos/en/maizurujr-02.mp4) | 27秒 |
| 3 | [スタンプを 3つ](videos/ja/maizurujr-03.mp4) | [Three stamps](videos/en/maizurujr-03.mp4) | 30秒 |
| 4 | [くりかえしで しらべよう](videos/ja/maizurujr-04.mp4) | [Check with a loop](videos/en/maizurujr-04.mp4) | 28秒 |
| 5 | [ゴミを ひろおう](videos/ja/maizurujr-05.mp4) | [Pick up trash](videos/en/maizurujr-05.mp4) | 26秒 |

## 🌉 あるいて わたろう あまのはしだて ／ Walk Across Amanohashidate

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [天橋立の 入口へ](videos/ja/miyazu-01.mp4) | [To the entrance](videos/en/miyazu-01.mp4) | 27秒 |
| 2 | [廻旋橋が とじるまで まとう](videos/ja/miyazu-02.mp4) | [Wait for the swing bridge](videos/en/miyazu-02.mp4) | 30秒 |
| 3 | [なまえの ついた 松](videos/ja/miyazu-03.mp4) | [Named pines](videos/en/miyazu-03.mp4) | 29秒 |
| 4 | [ななめに のびる みち](videos/ja/miyazu-04.mp4) | [The diagonal path](videos/en/miyazu-04.mp4) | 32秒 |
| 5 | [じぶんの ブロック](videos/ja/miyazu-05.mp4) | [Make your own block](videos/en/miyazu-05.mp4) | 38秒 |
| 6 | [いつ とじるか わからない](videos/ja/miyazu-06.mp4) | [When will it close?](videos/en/miyazu-06.mp4) | 32秒 |
| 7 | [股のぞきで かえりみち](videos/ja/miyazu-07.mp4) | [Back the other way](videos/en/miyazu-07.mp4) | 33秒 |

## 🧭 やじるしで あまのはしだて ／ Amanohashidate with Arrows

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [はたまで あるこう](videos/ja/miyazujr-01.mp4) | [Walk to the flag](videos/en/miyazujr-01.mp4) | 25秒 |
| 2 | [はしが とじるまで まとう](videos/ja/miyazujr-02.mp4) | [Wait for the bridge](videos/en/miyazujr-02.mp4) | 27秒 |
| 3 | [松の なまえを しらべよう](videos/ja/miyazujr-03.mp4) | [Read the pines](videos/en/miyazujr-03.mp4) | 26秒 |
| 4 | [かいだんの みち](videos/ja/miyazujr-04.mp4) | [Stairs](videos/en/miyazujr-04.mp4) | 25秒 |
| 5 | [かえりみち](videos/ja/miyazujr-05.mp4) | [The way back](videos/en/miyazujr-05.mp4) | 26秒 |

## ⛰️ たかはま ぐるっと たんけん ／ Takahama Explorer

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [佐伎治神社へ おまいり](videos/ja/takahama-01.mp4) | [Visit Sakichi Shrine](videos/en/takahama-01.mp4) | 29秒 |
| 2 | [七年祭の おたびしょ めぐり](videos/ja/takahama-02.mp4) | [The festival stops](videos/en/takahama-02.mp4) | 30秒 |
| 3 | [和田海岸の ビーチクリーン](videos/ja/takahama-03.mp4) | [Beach clean-up at Wada](videos/en/takahama-03.mp4) | 32秒 |
| 4 | [ハーバルビレッジの はたけ](videos/ja/takahama-04.mp4) | [The herb garden](videos/en/takahama-04.mp4) | 36秒 |
| 5 | [青葉山を のぼろう](videos/ja/takahama-05.mp4) | [Climb Mt. Aoba](videos/en/takahama-05.mp4) | 33秒 |
| 6 | [ふたつの ピーク](videos/ja/takahama-06.mp4) | [Two peaks](videos/en/takahama-06.mp4) | 27秒 |
| 7 | [どんな やまでも さんちょうへ](videos/ja/takahama-07.mp4) | [Any mountain](videos/en/takahama-07.mp4) | 34秒 |

## 🧭 やじるしで たかはま ／ Takahama with Arrows

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [じんじゃへ いこう](videos/ja/takahamajr-01.mp4) | [To the shrine](videos/en/takahamajr-01.mp4) | 26秒 |
| 2 | [おまつりの みち](videos/ja/takahamajr-02.mp4) | [The festival road](videos/en/takahamajr-02.mp4) | 26秒 |
| 3 | [はまべの ゴミひろい](videos/ja/takahamajr-03.mp4) | [Beach clean-up](videos/en/takahamajr-03.mp4) | 25秒 |
| 4 | [ハーブを つもう](videos/ja/takahamajr-04.mp4) | [Pick the herbs](videos/en/takahamajr-04.mp4) | 25秒 |
| 5 | [やまに のぼろう](videos/ja/takahamajr-05.mp4) | [Up the mountain](videos/en/takahamajr-05.mp4) | 24秒 |

## 🌾 とかち ひろびろ たんけん ／ Wide Tokachi Explorer

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [帯広から はたけへ](videos/ja/tokachi-01.mp4) | [From Obihiro to the farm](videos/en/tokachi-01.mp4) | 33秒 |
| 2 | [ぼうふうりんの なえぎ](videos/ja/tokachi-02.mp4) | [Windbreak saplings](videos/en/tokachi-02.mp4) | 29秒 |
| 3 | [パッチワークの はたけ](videos/ja/tokachi-03.mp4) | [The patchwork field](videos/en/tokachi-03.mp4) | 41秒 |
| 4 | [りんさくで うえよう](videos/ja/tokachi-04.mp4) | [Crop rotation](videos/en/tokachi-04.mp4) | 44秒 |
| 5 | [サケの ぼうけん（十勝川の 魚道）](videos/ja/tokachi-05.mp4) | [Salmon on the fish ladder](videos/en/tokachi-05.mp4) | 33秒 |
| 6 | [ジュエリーアイスを とろう](videos/ja/tokachi-06.mp4) | [Photograph the Jewelry Ice](videos/en/tokachi-06.mp4) | 35秒 |
| 7 | [大樹町から うちあげ](videos/ja/tokachi-07.mp4) | [Launch from Taiki](videos/en/tokachi-07.mp4) | 44秒 |

## 🧭 やじるしで とかち ／ Tokachi with Arrows

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [はたけへ いこう](videos/ja/tokachijr-01.mp4) | [To the farm](videos/en/tokachijr-01.mp4) | 24秒 |
| 2 | [なえぎを うえよう](videos/ja/tokachijr-02.mp4) | [Plant saplings](videos/en/tokachijr-02.mp4) | 26秒 |
| 3 | [ぼくじょうの うし](videos/ja/tokachijr-03.mp4) | [Cows at the ranch](videos/en/tokachijr-03.mp4) | 26秒 |
| 4 | [サケの 魚道](videos/ja/tokachijr-04.mp4) | [The fish ladder](videos/en/tokachijr-04.mp4) | 24秒 |
| 5 | [ジュエリーアイスを とろう](videos/ja/tokachijr-05.mp4) | [Jewelry Ice](videos/en/tokachijr-05.mp4) | 26秒 |

## 🌫️ くしろ きりの なかの たんけん ／ Kushiro Through the Fog

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [幣舞橋へ](videos/ja/kushiro-01.mp4) | [To Nusamai Bridge](videos/en/kushiro-01.mp4) | 30秒 |
| 2 | [和商市場の 勝手丼](videos/ja/kushiro-02.mp4) | [Katte-don at Washō Market](videos/en/kushiro-02.mp4) | 30秒 |
| 3 | [きりの 釧路湿原](videos/ja/kushiro-03.mp4) | [Kushiro Marsh in the fog](videos/en/kushiro-03.mp4) | 44秒 |
| 4 | [タンチョウを かぞえよう](videos/ja/kushiro-04.mp4) | [Count the cranes](videos/en/kushiro-04.mp4) | 40秒 |
| 5 | [阿寒湖の マリモを まもろう](videos/ja/kushiro-05.mp4) | [Protect the marimo of Lake Akan](videos/en/kushiro-05.mp4) | 36秒 |
| 6 | [摩周湖の とうめいど](videos/ja/kushiro-06.mp4) | [How clear is Lake Mashū?](videos/en/kushiro-06.mp4) | 44秒 |
| 7 | [タンチョウの ダンス](videos/ja/kushiro-07.mp4) | [The cranes’ dance](videos/en/kushiro-07.mp4) | 34秒 |

## 🧭 やじるしで くしろ ／ Kushiro with Arrows

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [幣舞橋へ いこう](videos/ja/kushirojr-01.mp4) | [To the bridge](videos/en/kushirojr-01.mp4) | 24秒 |
| 2 | [勝手丼を つくろう](videos/ja/kushirojr-02.mp4) | [Make a katte-don](videos/en/kushirojr-02.mp4) | 26秒 |
| 3 | [湿原の 木道](videos/ja/kushirojr-03.mp4) | [The marsh boardwalk](videos/en/kushirojr-03.mp4) | 25秒 |
| 4 | [タンチョウを みよう](videos/ja/kushirojr-04.mp4) | [Watch the cranes](videos/en/kushirojr-04.mp4) | 24秒 |
| 5 | [マリモを よけよう](videos/ja/kushirojr-05.mp4) | [Go around the marimo](videos/en/kushirojr-05.mp4) | 27秒 |

## ⛩️ れいなん みずうみと みちの たび ／ Reinan: Lakes and Old Roads

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [新幹線で 敦賀へ](videos/ja/reinan-01.mp4) | [By Shinkansen to Tsuruga](videos/en/reinan-01.mp4) | 32秒 |
| 2 | [敦賀港の あんないばん](videos/ja/reinan-02.mp4) | [The signs at Tsuruga Port](videos/en/reinan-02.mp4) | 30秒 |
| 3 | [三方五湖を しらべよう](videos/ja/reinan-03.mp4) | [Check the Five Lakes](videos/en/reinan-03.mp4) | 41秒 |
| 4 | [水月湖の 年縞](videos/ja/reinan-04.mp4) | [The varves of Lake Suigetsu](videos/en/reinan-04.mp4) | 40秒 |
| 5 | [若狭塗箸の もよう](videos/ja/reinan-05.mp4) | [Wakasa chopstick pattern](videos/en/reinan-05.mp4) | 45秒 |
| 6 | [小浜の いちば ならべかえ](videos/ja/reinan-06.mp4) | [Sorting at Obama market](videos/en/reinan-06.mp4) | 47秒 |
| 7 | [鯖街道で 京都へ](videos/ja/reinan-07.mp4) | [Along the Saba Kaidō to Kyoto](videos/en/reinan-07.mp4) | 42秒 |

## 🧭 やじるしで れいなん ／ Reinan with Arrows

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [大鳥居へ いこう](videos/ja/reinanjr-01.mp4) | [To the great torii](videos/en/reinanjr-01.mp4) | 25秒 |
| 2 | [あんないばんを よもう](videos/ja/reinanjr-02.mp4) | [Read the signs](videos/en/reinanjr-02.mp4) | 26秒 |
| 3 | [水路を とおって 水月湖へ](videos/ja/reinanjr-03.mp4) | [Through the waterway to Lake Suigetsu](videos/en/reinanjr-03.mp4) | 27秒 |
| 4 | [年縞を ほろう](videos/ja/reinanjr-04.mp4) | [Dig into the varves](videos/en/reinanjr-04.mp4) | 24秒 |
| 5 | [貝がらで もよう](videos/ja/reinanjr-05.mp4) | [A pattern of shells](videos/en/reinanjr-05.mp4) | 29秒 |

## 🐍 Pythonで おえかき ／ Python Drawing

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [① 六角形（ろっかくけい） ★](videos/ja/pydraw-01.mp4) | [① Hexagon ★](videos/en/pydraw-01.mp4) | 30秒 |
| 2 | [② ほし ★★](videos/ja/pydraw-02.mp4) | [② Star ★★](videos/en/pydraw-02.mp4) | 27秒 |
| 3 | [③ まる ★★](videos/ja/pydraw-03.mp4) | [③ Circle ★★](videos/en/pydraw-03.mp4) | 31秒 |
| 4 | [④ まど ★★★](videos/ja/pydraw-04.mp4) | [④ Window ★★★](videos/en/pydraw-04.mp4) | 32秒 |
| 5 | [⑤ はな ★★★](videos/ja/pydraw-05.mp4) | [⑤ Flower ★★★](videos/en/pydraw-05.mp4) | 53秒 |
| 6 | [⑥ しかくい うずまき ★★★★](videos/ja/pydraw-06.mp4) | [⑥ Square spiral ★★★★](videos/en/pydraw-06.mp4) | 34秒 |
| 7 | [⑦ ならんだ たかくけい ★★★★](videos/ja/pydraw-07.mp4) | [⑦ Polygons in a row ★★★★](videos/en/pydraw-07.mp4) | 34秒 |
| 8 | [⑧ ゆきの けっしょう ★★★★★](videos/ja/pydraw-08.mp4) | [⑧ Snowflake ★★★★★](videos/en/pydraw-08.mp4) | 41秒 |
| 9 | [⑨ ほしの うずまき ★★★★★](videos/ja/pydraw-09.mp4) | [⑨ Star spiral ★★★★★](videos/en/pydraw-09.mp4) | 35秒 |

## 🐍 Pythonで めいろ ／ Python Maze

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [まっすぐ すすもう](videos/ja/pymaze-01.mp4) | [Go straight](videos/en/pymaze-01.mp4) | 27秒 |
| 2 | [まがってみよう](videos/ja/pymaze-02.mp4) | [Let's turn](videos/en/pymaze-02.mp4) | 30秒 |
| 3 | [for で くりかえそう](videos/ja/pymaze-03.mp4) | [Repeat with for](videos/en/pymaze-03.mp4) | 34秒 |
| 4 | [while と if](videos/ja/pymaze-04.mp4) | [while and if](videos/en/pymaze-04.mp4) | 40秒 |
| 5 | [elif で 3つに わけよう](videos/ja/pymaze-05.mp4) | [Three choices with elif](videos/en/pymaze-05.mp4) | 37秒 |

## 🐍 Pythonで うちゅう ／ Python Space

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [ほしを ひろおう](videos/ja/pyspace-01.mp4) | [Pick up a star](videos/en/pyspace-01.mp4) | 29秒 |
| 2 | [まがって あつめよう](videos/ja/pyspace-02.mp4) | [Turn and collect](videos/en/pyspace-02.mp4) | 34秒 |
| 3 | [for で あつめよう](videos/ja/pyspace-03.mp4) | [Collect with for](videos/en/pyspace-03.mp4) | 32秒 |
| 4 | [ほしの かいだん](videos/ja/pyspace-04.mp4) | [Star stairs](videos/en/pyspace-04.mp4) | 36秒 |
| 5 | [if has_star():](videos/ja/pyspace-05.mp4) | [if has_star():](videos/en/pyspace-05.mp4) | 31秒 |
| 6 | [while not mission_done():](videos/ja/pyspace-06.mp4) | [while not mission_done():](videos/en/pyspace-06.mp4) | 41秒 |

## 🐍 Pythonで はたけ ／ Python Farm

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [plant() で たねまき](videos/ja/pyfarm-01.mp4) | [Planting with plant()](videos/en/pyfarm-01.mp4) | 29秒 |
| 2 | [water() で みずやり](videos/ja/pyfarm-02.mp4) | [Watering with water()](videos/en/pyfarm-02.mp4) | 32秒 |
| 3 | [for で 1れつ](videos/ja/pyfarm-03.mp4) | [One row with for](videos/en/pyfarm-03.mp4) | 35秒 |
| 4 | [2れつの はたけ](videos/ja/pyfarm-04.mp4) | [Two rows](videos/en/pyfarm-04.mp4) | 42秒 |
| 5 | [def で じぶんの めいれい](videos/ja/pyfarm-05.mp4) | [Your own command with def](videos/en/pyfarm-05.mp4) | 54秒 |
| 6 | [if is_ripe(): と else:](videos/ja/pyfarm-06.mp4) | [if is_ripe(): and else:](videos/en/pyfarm-06.mp4) | 35秒 |
| 7 | [while count < 5:](videos/ja/pyfarm-07.mp4) | [while count < 5:](videos/en/pyfarm-07.mp4) | 36秒 |

## 🐍 Pythonで こわす・おく ／ Python Break & Build

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [こわして すすもう](videos/ja/pycraft-01.mp4) | [Break and go](videos/en/pycraft-01.mp4) | 28秒 |
| 2 | [はしを かけよう](videos/ja/pycraft-02.mp4) | [Build a bridge](videos/en/pycraft-02.mp4) | 31秒 |
| 3 | [for で こわそう](videos/ja/pycraft-03.mp4) | [Break with for](videos/en/pycraft-03.mp4) | 31秒 |
| 4 | [ながい はし](videos/ja/pycraft-04.mp4) | [A long bridge](videos/en/pycraft-04.mp4) | 30秒 |
| 5 | [if front_is('stone'):](videos/ja/pycraft-05.mp4) | [if front_is('stone'):](videos/en/pycraft-05.mp4) | 32秒 |
| 6 | [elif で いしと みず](videos/ja/pycraft-06.mp4) | [Stone and water with elif](videos/en/pycraft-06.mp4) | 36秒 |
| 7 | [うずまきの どうくつ](videos/ja/pycraft-07.mp4) | [Spiral cave](videos/en/pycraft-07.mp4) | 46秒 |

## 🐍 Pythonで やじるし めいろ ／ Python Arrow Maze

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [right() で すすもう](videos/ja/pymazejr-01.mp4) | [Go with right()](videos/en/pymazejr-01.mp4) | 26秒 |
| 2 | [down() で したへ](videos/ja/pymazejr-02.mp4) | [Go down with down()](videos/en/pymazejr-02.mp4) | 27秒 |
| 3 | [かいだん](videos/ja/pymazejr-03.mp4) | [Stairs](videos/en/pymazejr-03.mp4) | 28秒 |
| 4 | [up() で うえへ](videos/ja/pymazejr-04.mp4) | [Go up with up()](videos/en/pymazejr-04.mp4) | 26秒 |
| 5 | [left() も つかおう](videos/ja/pymazejr-05.mp4) | [Use left() too](videos/en/pymazejr-05.mp4) | 28秒 |
| 6 | [for で くりかえそう](videos/ja/pymazejr-06.mp4) | [Repeat with for](videos/en/pymazejr-06.mp4) | 30秒 |

## 🐍 Pythonで かぎと とびら ／ Python Keys & Doors

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [pick_up() と open_door()](videos/ja/pymazekey-01.mp4) | [pick_up() and open_door()](videos/en/pymazekey-01.mp4) | 31秒 |
| 2 | [かぎは どこ？](videos/ja/pymazekey-02.mp4) | [Where is the key?](videos/en/pymazekey-02.mp4) | 36秒 |
| 3 | [for で とびら 2つ](videos/ja/pymazekey-03.mp4) | [Two doors with for](videos/en/pymazekey-03.mp4) | 34秒 |
| 4 | [key_here() と door_ahead()](videos/ja/pymazekey-04.mp4) | [key_here() and door_ahead()](videos/en/pymazekey-04.mp4) | 46秒 |

## 🐍 Pythonで てきを よける ／ Python Slime Maze

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [wait() で まとう](videos/ja/pymazeenemy-01.mp4) | [wait()](videos/en/pymazeenemy-01.mp4) | 29秒 |
| 2 | [if danger_ahead():](videos/ja/pymazeenemy-02.mp4) | [if danger_ahead():](videos/en/pymazeenemy-02.mp4) | 34秒 |
| 3 | [elif で おおきな めいろ](videos/ja/pymazeenemy-03.mp4) | [A bigger maze with elif](videos/en/pymazeenemy-03.mp4) | 38秒 |
| 4 | [うずまきの めいろ](videos/ja/pymazeenemy-04.mp4) | [The spiral maze](videos/en/pymazeenemy-04.mp4) | 43秒 |

## 🐍 Pythonで まいづるこう ／ Python Maizuru Port

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [forward() と stamp()](videos/ja/pymaizuru-01.mp4) | [forward() and stamp()](videos/en/pymaizuru-01.mp4) | 26秒 |
| 2 | [turn_right() で まがる](videos/ja/pymaizuru-02.mp4) | [Turning with turn_right()](videos/en/pymaizuru-02.mp4) | 36秒 |
| 3 | [for で みまわり](videos/ja/pymaizuru-03.mp4) | [Patrol with for](videos/en/pymaizuru-03.mp4) | 32秒 |
| 4 | [2れつの いかだ](videos/ja/pymaizuru-04.mp4) | [Two rows](videos/en/pymaizuru-04.mp4) | 39秒 |
| 5 | [def で じぶんの めいれい](videos/ja/pymaizuru-05.mp4) | [Your own command with def](videos/en/pymaizuru-05.mp4) | 48秒 |
| 6 | [if is_trash():](videos/ja/pymaizuru-06.mp4) | [if is_trash():](videos/en/pymaizuru-06.mp4) | 31秒 |
| 7 | [while count < 5:](videos/ja/pymaizuru-07.mp4) | [while count < 5:](videos/en/pymaizuru-07.mp4) | 40秒 |

## 🐍 Pythonで あまのはしだて ／ Python Amanohashidate

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [forward() と turn_right()](videos/ja/pymiyazu-01.mp4) | [forward() and turn_right()](videos/en/pymiyazu-01.mp4) | 29秒 |
| 2 | [wait() で まつ](videos/ja/pymiyazu-02.mp4) | [wait()](videos/en/pymiyazu-02.mp4) | 29秒 |
| 3 | [for と read_sign()](videos/ja/pymiyazu-03.mp4) | [for and read_sign()](videos/en/pymiyazu-03.mp4) | 32秒 |
| 4 | [for で かいだん](videos/ja/pymiyazu-04.mp4) | [Stairs with for](videos/en/pymiyazu-04.mp4) | 35秒 |
| 5 | [def step_up():](videos/ja/pymiyazu-05.mp4) | [def step_up():](videos/en/pymiyazu-05.mp4) | 42秒 |
| 6 | [while not bridge_closed():](videos/ja/pymiyazu-06.mp4) | [while not bridge_closed():](videos/en/pymiyazu-06.mp4) | 35秒 |
| 7 | [ぎゃくに たどる](videos/ja/pymiyazu-07.mp4) | [Trace it backwards](videos/en/pymiyazu-07.mp4) | 35秒 |

## 🐍 Pythonで たかはま ／ Python Takahama

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [forward() と pray()](videos/ja/pytakahama-01.mp4) | [forward() and pray()](videos/en/pytakahama-01.mp4) | 30秒 |
| 2 | [for で おたびしょ](videos/ja/pytakahama-02.mp4) | [for and the festival stops](videos/en/pytakahama-02.mp4) | 32秒 |
| 3 | [if is_trash():](videos/ja/pytakahama-03.mp4) | [if is_trash():](videos/en/pytakahama-03.mp4) | 34秒 |
| 4 | [if ・ else](videos/ja/pytakahama-04.mp4) | [if / else](videos/en/pytakahama-04.mp4) | 39秒 |
| 5 | [def climb(n):](videos/ja/pytakahama-05.mp4) | [def climb(n):](videos/en/pytakahama-05.mp4) | 36秒 |
| 6 | [ふたつの ピーク](videos/ja/pytakahama-06.mp4) | [Two peaks](videos/en/pytakahama-06.mp4) | 30秒 |
| 7 | [while not at_top():](videos/ja/pytakahama-07.mp4) | [while not at_top():](videos/en/pytakahama-07.mp4) | 36秒 |

## 🐍 Pythonで とかち ／ Python Tokachi

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [forward() で はたけへ](videos/ja/pytokachi-01.mp4) | [forward() to the farm](videos/en/pytokachi-01.mp4) | 35秒 |
| 2 | [for で なえぎ](videos/ja/pytokachi-02.mp4) | [for and saplings](videos/en/pytokachi-02.mp4) | 33秒 |
| 3 | [for の なかに for](videos/ja/pytokachi-03.mp4) | [for inside for](videos/en/pytokachi-03.mp4) | 42秒 |
| 4 | [if ・ elif ・ else](videos/ja/pytokachi-04.mp4) | [if / elif / else](videos/en/pytokachi-04.mp4) | 48秒 |
| 5 | [if power() < 2:](videos/ja/pytokachi-05.mp4) | [if power() < 2:](videos/en/pytokachi-05.mp4) | 32秒 |
| 6 | [and（かつ）](videos/ja/pytokachi-06.mp4) | [and](videos/en/pytokachi-06.mp4) | 35秒 |
| 7 | [カウントダウン](videos/ja/pytokachi-07.mp4) | [Countdown](videos/en/pytokachi-07.mp4) | 45秒 |

## 🐍 Pythonで れいなん ／ Python Reinan

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [forward() で 大鳥居へ](videos/ja/pyreinan-01.mp4) | [forward() to the torii](videos/en/pyreinan-01.mp4) | 33秒 |
| 2 | [for で あんないばん](videos/ja/pyreinan-02.mp4) | [for and the signs](videos/en/pyreinan-02.mp4) | 33秒 |
| 3 | [for lake in lakes:（リスト）](videos/ja/pyreinan-03.mp4) | [for lake in lakes: (lists)](videos/en/pyreinan-03.mp4) | 43秒 |
| 4 | [break で ぬける](videos/ja/pyreinan-04.mp4) | [Leaving with break](videos/en/pyreinan-04.mp4) | 42秒 |
| 5 | [range(1, 5) と range(i)](videos/ja/pyreinan-05.mp4) | [range(1, 5) and range(i)](videos/en/pyreinan-05.mp4) | 48秒 |
| 6 | [ならべかえ（バブルソート）](videos/ja/pyreinan-06.mp4) | [Sorting (bubble sort)](videos/en/pyreinan-06.mp4) | 49秒 |
| 7 | [for と ==（もじを くらべる）](videos/ja/pyreinan-07.mp4) | [for and == (comparing words)](videos/en/pyreinan-07.mp4) | 43秒 |

## 🐍 Pythonで くしろ ／ Python Kushiro

| ステージ | 日本語 | English | 長さ |
|---|---|---|---|
| 1 | [forward() で 幣舞橋へ](videos/ja/pykushiro-01.mp4) | [forward() to the bridge](videos/en/pykushiro-01.mp4) | 31秒 |
| 2 | [for で 勝手丼](videos/ja/pykushiro-02.mp4) | [for and katte-don](videos/en/pykushiro-02.mp4) | 32秒 |
| 3 | [センサーで すすむ](videos/ja/pykushiro-03.mp4) | [Moving with sensors](videos/en/pykushiro-03.mp4) | 45秒 |
| 4 | [count で かぞえる](videos/ja/pykushiro-04.mp4) | [Counting with count](videos/en/pykushiro-04.mp4) | 40秒 |
| 5 | [or（または）](videos/ja/pykushiro-05.mp4) | [or](videos/en/pykushiro-05.mp4) | 40秒 |
| 6 | [いちばん おおきい あたい](videos/ja/pykushiro-06.mp4) | [The biggest value](videos/en/pykushiro-06.mp4) | 44秒 |
| 7 | [def step(): で ダンス](videos/ja/pykushiro-07.mp4) | [Dance with def step():](videos/en/pykushiro-07.mp4) | 36秒 |
