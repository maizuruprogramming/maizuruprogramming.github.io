# 中学理科「電気」シリーズ

中学校理科 第2学年「電流とその利用」を、さわって・予想して・確かめて学ぶためのウェブアプリ集です。ブラウザだけで動き、インストールやログインは要りません。

## 中身

| ページ | ファイル |
|---|---|
| トップページ | `index.html` |
| 1. 回路シミュレーター＋計器練習 | `apps/circuit.html` |
| 2. オームの法則「水流モデル」 | `apps/ohm.html` |
| 3. 予想→実験→説明クイズ | `apps/predict.html` |
| 4. 電流と磁界・電磁誘導ラボ | `apps/magnet.html` |
| 使い方 | `guide/usage.html` |
| 学習指導要領との対応 | `guide/curriculum.html` |
| 学習指導案（例） | `guide/lesson.html` |
| 使い方動画 | `guide/videos.html`（動画は `videos/`） |

`assets/` にはトップページのサムネイル画像、`.nojekyll` はGitHub Pagesでそのまま公開するためのファイルです。

## GitHub Pages で公開する手順

1. GitHub で新しいリポジトリを作ります（例：`chugaku-rika-denki`、Public）。
2. このフォルダの中身をすべて（`.nojekyll` も含めて）リポジトリのいちばん上にアップロードします。
   - ブラウザの場合：リポジトリの「Add file」→「Upload files」に、フォルダの中身をまとめてドラッグします。
   - 隠しファイルの `.nojekyll` がドラッグできないときは、「Add file」→「Create new file」で `.nojekyll` という名前の空のファイルを作ります。
3. リポジトリの「Settings」→「Pages」を開き、「Build and deployment」の Source を「Deploy from a branch」、Branch を `main`、フォルダを `/ (root)` にして「Save」を押します。
4. 1〜2分待つと、`https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます。

## 手元で使う

フォルダをそのままパソコンや学校のサーバーにコピーし、`index.html` をブラウザで開けば使えます。インターネットにつながっていないと文字の形（Webフォント）だけが変わります。

## 注意

- 計算は、豆電球の抵抗が変わらない・電源に内部抵抗がない、という簡単にしたモデルで行っています。
- 成績や記録はどこにも送信・保存されません。
- ライセンスは未設定です。公開する前に、必要に応じて `LICENSE` ファイルを追加してください（教材なら CC BY 4.0 などがよく使われます）。
