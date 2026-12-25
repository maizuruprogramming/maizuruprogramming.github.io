# 🎬 かいせつ どうがを つくる どうぐ

ほんものの Blockly は ネットから よむので、ここでは ちいさな かわり（miniblockly.js）で ページを うごかし、ブロックは vidkit.js が じぶんで かきます。
Python と playwright（chromium）、ffmpeg、numpy が いります。

| どうぐ | つくる もの |
|---|---|
| `python3 make_videos.py videos KEYS ja,en` | ふるさと（maizuru・miyazu・takahama・tokachi・kushiro と jr・py）の どうが。`images` で こたえの がぞう |
| `python3 film.py videos KEYS ja,en` | ほかの アプリ（draw・maze・mazejr・mazekey・mazeenemy・space・farm・craft と Python版。python は pymaze-NN.mp4） |
| `python3 howto_video.py ja,en` | 1ぷんで わかる あそびかた（howto.mp4） |
| `python3 ../slides/intro_video.py ja|en スライド.pptx スライド.pdf` | この システムの しょうかい（intro.mp4） |
| `python3 build_meta.py` | ながさ（videos/videos-meta.js）・サムネイル（videos/thumbs/）・VIDEOS.md |

- `preview` に すると、いくつかの コマを /tmp/preview に のこすだけ（どうがは つくらない）。4つめの ひきすうで ステージを えらべる（れい：`3,5`）
- `SKIP=1` を つけると、もう ある どうがは とばす
- いくつか どうじに うごかしても だいじょうぶ（さぎょうばしょは プロセスごと）
