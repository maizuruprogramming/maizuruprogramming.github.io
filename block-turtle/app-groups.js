// 📚 アプリの テーマわけ（かいせつしょ・どうがの ページで つかう）
// [アイコン, [にほんご, English], ブロック版の キー, Python版の キー, なかま]
// なかま：start＝はじめて／maze＝めいろ／world＝いろいろな せかい／home＝ふるさと
window.APP_GROUPS = [
  ['🐢', ['おえかき', 'Drawing'], ['draw'], ['pydraw'], 'start'],
  ['⛏️', ['めいろ', 'Maze'], ['maze'], ['python'], 'maze'],
  ['🧭', ['めいろの なかま', 'Maze family'], ['mazejr', 'mazekey', 'mazeenemy'], ['pymazejr', 'pymazekey', 'pymazeenemy'], 'maze'],
  ['🚀', ['うちゅう', 'Space'], ['space'], ['pyspace'], 'world'],
  ['🌱', ['はたけ', 'Farm'], ['farm'], ['pyfarm'], 'world'],
  ['🧱', ['こわす・おく', 'Break & Build'], ['craft'], ['pycraft'], 'world'],
  ['🚢', ['まいづる', 'Maizuru'], ['maizurujr', 'maizuru'], ['pymaizuru'], 'home'],
  ['🌉', ['みやづ', 'Miyazu'], ['miyazujr', 'miyazu'], ['pymiyazu'], 'home'],
  ['⛰️', ['たかはま', 'Takahama'], ['takahamajr', 'takahama'], ['pytakahama'], 'home'],
  ['🌾', ['とかち', 'Tokachi'], ['tokachijr', 'tokachi'], ['pytokachi'], 'home'],
  ['🌫️', ['くしろ', 'Kushiro'], ['kushirojr', 'kushiro'], ['pykushiro'], 'home'],
  ['⛩️', ['れいなん', 'Reinan'], ['reinanjr', 'reinan'], ['pyreinan'], 'home']
];
window.APP_FAMILIES = {
  start: ['🐢 はじめての プログラミング', '🐢 First steps'],
  maze: ['⛏️ めいろの せかい', '⛏️ Mazes'],
  world: ['🌍 いろいろな せかい', '🌍 More worlds'],
  home: ['🗾 ふるさと（ちいきの かだい）', '🗾 Hometown (local topics)']
};
// どうがの ファイルの なまえ（python.html の キーは python だが、どうがは pymaze）
window.videoKey = (k) => (k === 'python' ? 'pymaze' : k);
