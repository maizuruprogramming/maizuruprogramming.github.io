/* かいせつしょ（guide.html）の データ：アプリの ステージ・おだいから じどうで つくった もの */
window.GUIDE = {
 "concepts": {
  "seq": {
   "ja": "じゅんばん（順次）",
   "en": "Sequence"
  },
  "dir": {
   "ja": "むき",
   "en": "Direction"
  },
  "loop": {
   "ja": "くりかえし（反復）",
   "en": "Loops"
  },
  "nest": {
   "ja": "いれこ",
   "en": "Nesting"
  },
  "pattern": {
   "ja": "パターン",
   "en": "Patterns"
  },
  "if": {
   "ja": "もし（条件分岐）",
   "en": "Conditions"
  },
  "until": {
   "ja": "〜まで くりかえす",
   "en": "Repeat until"
  },
  "var": {
   "ja": "へんすう（変数）",
   "en": "Variables"
  },
  "math": {
   "ja": "けいさん",
   "en": "Math"
  },
  "decomp": {
   "ja": "てじゅんを わける（分解）",
   "en": "Decomposition"
  },
  "algo": {
   "ja": "どんな ばあいでも（一般化）",
   "en": "Generalization"
  },
  "count": {
   "ja": "かずを かぞえる",
   "en": "Counting"
  },
  "angle": {
   "ja": "かくど",
   "en": "Angles"
  },
  "py": {
   "ja": "Pythonの かきかた（コロン・じさげ）",
   "en": "Python syntax (colon & indent)"
  },
  "state": {
   "ja": "じょうたい（もっている もの）",
   "en": "State"
  },
  "timing": {
   "ja": "タイミング",
   "en": "Timing"
  },
  "func": {
   "ja": "じぶんの ブロック（関数）",
   "en": "Functions (your own blocks)"
  },
  "rev": {
   "ja": "ぎゃくに たどる",
   "en": "Reversing"
  },
  "param": {
   "ja": "ひきすう（ブロックに かずを わたす）",
   "en": "Parameters"
  },
  "elif": {
   "ja": "いくつかに わかれる（もし … でなければ もし）",
   "en": "Many branches (else if)"
  },
  "cmp": {
   "ja": "くらべる（＜）",
   "en": "Comparing (<)"
  },
  "and": {
   "ja": "かつ（2つの じょうけん）",
   "en": "And (two conditions)"
  },
  "sense": {
   "ja": "まわりを しらべる（センサー）",
   "en": "Sensing"
  },
  "or": {
   "ja": "または",
   "en": "Or"
  },
  "max": {
   "ja": "いちばん おおきい ものを さがす",
   "en": "Finding the biggest"
  },
  "list": {
   "ja": "いちらん（リスト）",
   "en": "Lists"
  },
  "brk": {
   "ja": "くりかえしを ぬける（break）",
   "en": "Leaving a loop (break)"
  }
 },
 "apps": [
  {
   "key": "draw",
   "file": "index.html",
   "icon": "🐢",
   "name": {
    "ja": "ブロックでおえかき",
    "en": "Block Drawing"
   },
   "intro": {
    "ja": "カメ（タートル）を うごかして せんを かきます。お手本と おなじ 図形が かけたら せいかいです。角度・くりかえし・へんすうを まなびます。",
    "en": "Move the turtle to draw lines. Match the model drawing to get it right. Learn angles, loops, and variables."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "loop",
      "angle"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai1.png",
      "en": "images/answers/en/odai1.png"
     },
     "video": {
      "ja": "videos/ja/draw-01.mp4",
      "en": "videos/en/draw-01.mp4"
     },
     "title": {
      "ja": "① 六角形（ろっかくけい） ★",
      "en": "① Hexagon ★"
     },
     "text": {
      "ja": "1つの へんが 80ほの 六角形を かこう。",
      "en": "Draw a hexagon with sides of 80 steps."
     },
     "hint": {
      "ja": "6かい くりかえすよ。まわる かくどは 360 ÷ 6 = ？",
      "en": "Repeat 6 times. How many degrees to turn? 360 ÷ 6 = ?"
     },
     "goal": {
      "ja": "くりかえしで 正多角形を かこう",
      "en": "Draw a regular polygon with a loop"
     },
     "point": {
      "ja": "6かい くりかえして、1かいに 60ど まわる。360 ÷ 6 = 60 だね。",
      "en": "Repeat 6 times and turn 60° each time: 360 ÷ 6 = 60."
     },
     "mistake": {
      "ja": "まわる かどを 120ど（内がわの かど）に してしまう。カメが まわるのは 外がわの かど だよ。",
      "en": "Turning 120° (the inside angle). The turtle turns the outside angle."
     }
    },
    {
     "n": 2,
     "tags": [
      "loop",
      "angle"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai2.png",
      "en": "images/answers/en/odai2.png"
     },
     "video": {
      "ja": "videos/ja/draw-02.mp4",
      "en": "videos/en/draw-02.mp4"
     },
     "title": {
      "ja": "② ほし ★★",
      "en": "② Star ★★"
     },
     "text": {
      "ja": "1つの せんが 150ほの ほしを かこう。",
      "en": "Draw a star with lines of 150 steps."
     },
     "hint": {
      "ja": "5かい くりかえすと、カメは 2しゅう（720ど）まわるよ。720 ÷ 5 = ？",
      "en": "After 5 repeats the turtle turns around twice (720 degrees). 720 ÷ 5 = ?"
     },
     "goal": {
      "ja": "2しゅう まわる 図形を かこう",
      "en": "Draw a shape that turns around twice"
     },
     "point": {
      "ja": "5かいで 720ど（2しゅう）まわるから、1かいは 720 ÷ 5 = 144ど。",
      "en": "It turns 720° (twice around) in 5 repeats, so each turn is 720 ÷ 5 = 144°."
     },
     "mistake": {
      "ja": "72ど（360 ÷ 5）に すると、ほしではなく 五角形に なるよ。",
      "en": "Using 72° (360 ÷ 5) draws a pentagon, not a star."
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "angle"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai3.png",
      "en": "images/answers/en/odai3.png"
     },
     "video": {
      "ja": "videos/ja/draw-03.mp4",
      "en": "videos/en/draw-03.mp4"
     },
     "title": {
      "ja": "③ まる ★★",
      "en": "③ Circle ★★"
     },
     "text": {
      "ja": "10ほ すすんで すこし まわる、を くりかえして まるを かこう。",
      "en": "Draw a circle by repeating: move 10 steps, then turn a little."
     },
     "hint": {
      "ja": "1しゅうは 360ど。10どずつ まわるなら なんかい くりかえす？",
      "en": "One full turn is 360 degrees. If you turn 10 degrees each time, how many repeats do you need?"
     },
     "goal": {
      "ja": "みじかい 直線で まるを つくろう",
      "en": "Make a circle from short lines"
     },
     "point": {
      "ja": "10ほ すすんで 10ど まわる を 36かい。ちいさな まがりを たくさん つなぐと まるに 見えるよ。",
      "en": "Move 10 and turn 10°, 36 times. Many small turns look like a circle."
     },
     "mistake": {
      "ja": "くりかえす かいすうが たりないと、まるが とちゅうで とまるよ（360 ÷ 10 = 36）。",
      "en": "Too few repeats and the circle stops partway (360 ÷ 10 = 36)."
     }
    },
    {
     "n": 4,
     "tags": [
      "nest"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai4.png",
      "en": "images/answers/en/odai4.png"
     },
     "video": {
      "ja": "videos/ja/draw-04.mp4",
      "en": "videos/en/draw-04.mp4"
     },
     "title": {
      "ja": "④ まど ★★★",
      "en": "④ Window ★★★"
     },
     "text": {
      "ja": "1つの へんが 60ほの しかくを 4つ くっつけて、まどの かたちを かこう。",
      "en": "Draw 4 squares (sides of 60 steps) next to each other to make a window."
     },
     "hint": {
      "ja": "「しかくを かく」を 4かい くりかえす。しかくを 1つ かいたら みぎに 90ど まわろう。くりかえしの なかに くりかえしを いれるよ。",
      "en": "Repeat \"draw a square\" 4 times. After each square, turn right 90 degrees. Put a repeat inside a repeat!"
     },
     "goal": {
      "ja": "くりかえしの なかに くりかえし",
      "en": "Put a loop inside a loop"
     },
     "point": {
      "ja": "しかくを かく くりかえしを、さらに 4かい くりかえすよ。",
      "en": "Repeat the square-drawing loop 4 more times."
     },
     "mistake": {
      "ja": "しかくを かいた あとの「みぎに 90ど」を わすれると、しかくが かさなって 1つに 見えるよ。",
      "en": "Forget “turn right 90” after each square, and the squares overlap into one."
     }
    },
    {
     "n": 5,
     "tags": [
      "nest",
      "angle"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai5.png",
      "en": "images/answers/en/odai5.png"
     },
     "video": {
      "ja": "videos/ja/draw-05.mp4",
      "en": "videos/en/draw-05.mp4"
     },
     "title": {
      "ja": "⑤ はな ★★★",
      "en": "⑤ Flower ★★★"
     },
     "text": {
      "ja": "まるを まわしながら 6こ かいて、はなを かこう。（まるは 5ほ・10ど を 36かい）",
      "en": "Draw 6 circles, turning between them, to make a flower. (Circle: 5 steps and 10 degrees, 36 times)"
     },
     "hint": {
      "ja": "まるを 1こ かいたら、360 ÷ 6 = 60ど まわる。これを 6かい くりかえす。",
      "en": "After each circle, turn 360 ÷ 6 = 60 degrees. Repeat this 6 times."
     },
     "goal": {
      "ja": "いれこ ＋ くるっと まわす",
      "en": "Nesting + rotating"
     },
     "point": {
      "ja": "まるを 1こ かいたら 60ど まわる。これを 6かい くりかえすよ。",
      "en": "After each circle, turn 60°. Do this 6 times."
     },
     "mistake": {
      "ja": "まわる かくどが 60ど でないと、はなびらが かたよるよ。",
      "en": "If the turn is not 60°, the petals are uneven."
     }
    },
    {
     "n": 6,
     "tags": [
      "var",
      "loop"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai6.png",
      "en": "images/answers/en/odai6.png"
     },
     "video": {
      "ja": "videos/ja/draw-06.mp4",
      "en": "videos/en/draw-06.mp4"
     },
     "title": {
      "ja": "⑥ しかくい うずまき ★★★★",
      "en": "⑥ Square spiral ★★★★"
     },
     "text": {
      "ja": "すすむ ながさを 10ほ、20ほ、30ほ…と 200ほまで のばしながら、みぎに 90どずつ まわろう。",
      "en": "Move 10, 20, 30 … up to 200 steps, turning right 90 degrees each time."
     },
     "hint": {
      "ja": "「くりかえし」の「i を 10 から 200 まで 10ずつ」を つかう。「すすむ」の かずに へんすう i を いれよう。",
      "en": "Use the loop \"count with i from 10 to 200 by 10\". Put the variable i into the \"move\" block."
     },
     "goal": {
      "ja": "へんすうを ながさに つかおう",
      "en": "Use a variable as a length"
     },
     "point": {
      "ja": "i が 10、20、30…と かわるので、すすむ ながさが だんだん のびていくよ。",
      "en": "i changes to 10, 20, 30…, so the line gets longer and longer."
     },
     "mistake": {
      "ja": "「すすむ」に かずを いれたままだと ながさが かわらない。へんすう i を いれよう。",
      "en": "With a fixed number in “move”, the length never changes. Put the variable i in."
     }
    },
    {
     "n": 7,
     "tags": [
      "var",
      "math",
      "nest"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai7.png",
      "en": "images/answers/en/odai7.png"
     },
     "video": {
      "ja": "videos/ja/draw-07.mp4",
      "en": "videos/en/draw-07.mp4"
     },
     "title": {
      "ja": "⑦ ならんだ たかくけい ★★★★",
      "en": "⑦ Polygons in a row ★★★★"
     },
     "text": {
      "ja": "三角形・四角形・五角形…八角形まで、1つの へんが 50ほの かたちを おなじ ばしょから かこう。",
      "en": "From the same spot, draw a triangle, square, pentagon … up to an octagon, each with sides of 50 steps."
     },
     "hint": {
      "ja": "n を 3 から 8 まで かえながら、「n かい くりかえす：50ほ すすむ、360 ÷ n ど まわる」。けいさんブロックを つかおう。",
      "en": "Change n from 3 to 8: \"repeat n times: move 50 steps, turn right 360 ÷ n degrees\". Use the math block!"
     },
     "goal": {
      "ja": "へんすう ＋ けいさん",
      "en": "Variable + math"
     },
     "point": {
      "ja": "n かくけいの まわる かくどは 360 ÷ n。n を 3〜8 に かえて 6つの かたちを かくよ。",
      "en": "An n-sided shape turns 360 ÷ n each time. Change n from 3 to 8 to draw 6 shapes."
     },
     "mistake": {
      "ja": "まわる かくどを かず（例：60）の ままに すると、ぜんぶ おなじ かたちに なるよ。",
      "en": "With a fixed turn (like 60), every shape is the same."
     }
    },
    {
     "n": 8,
     "tags": [
      "decomp",
      "loop"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai8.png",
      "en": "images/answers/en/odai8.png"
     },
     "video": {
      "ja": "videos/ja/draw-08.mp4",
      "en": "videos/en/draw-08.mp4"
     },
     "title": {
      "ja": "⑧ ゆきの けっしょう ★★★★★",
      "en": "⑧ Snowflake ★★★★★"
     },
     "text": {
      "ja": "1本の えだを かいて もとの ばしょに もどり、60ど まわる。これを 6かい くりかえそう。",
      "en": "Draw one branch, come back to where you started, and turn 60 degrees. Repeat this 6 times."
     },
     "hint": {
      "ja": "えだ：80ほ すすむ → 30ほ さがる → ひだり45ど → 25ほ すすむ → 25ほ さがる → みぎ90ど → 25ほ すすむ → 25ほ さがる → ひだり45ど → 50ほ さがる。",
      "en": "Branch: forward 80 → back 30 → left 45 → forward 25 → back 25 → right 90 → forward 25 → back 25 → left 45 → back 50."
     },
     "goal": {
      "ja": "てじゅんを わけて かんがえよう",
      "en": "Break the task into steps"
     },
     "point": {
      "ja": "1本の えだを かいたら、いちも むきも もとに もどすのが コツ。",
      "en": "The trick: after each branch, put the position and the direction back."
     },
     "mistake": {
      "ja": "さいごの「50ほ さがる」を わすれると、えだが ずれていくよ。",
      "en": "Forget the final “move back 50”, and the branches drift."
     }
    },
    {
     "n": 9,
     "tags": [
      "var",
      "math"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/odai9.png",
      "en": "images/answers/en/odai9.png"
     },
     "video": {
      "ja": "videos/ja/draw-09.mp4",
      "en": "videos/en/draw-09.mp4"
     },
     "title": {
      "ja": "⑨ ほしの うずまき ★★★★★",
      "en": "⑨ Star spiral ★★★★★"
     },
     "text": {
      "ja": "すすむ ながさを 4ほ、8ほ、12ほ…と 4ほずつ のばしながら（50かい）、みぎに 144どずつ まわろう。",
      "en": "Move 4, 8, 12 … steps (4 more each time, 50 times), turning right 144 degrees."
     },
     "hint": {
      "ja": "i を 1 から 50 まで 1ずつ。すすむ ながさは i × 4 だよ。いろを「ランダム」に すると きれい！",
      "en": "Count i from 1 to 50 by 1. Move i × 4 steps. Try a \"random\" pen color!"
     },
     "goal": {
      "ja": "へんすう × けいさん ＋ 回転",
      "en": "Variable × math + turning"
     },
     "point": {
      "ja": "すすむ ながさ i × 4 が だんだん のびて、144ど ずつ まわる ほしが うずまきに なるよ。",
      "en": "The length i × 4 grows, and turning 144° each time makes a star spiral."
     },
     "mistake": {
      "ja": "かけざんブロックに へんすう i を いれないと、ながさが のびないよ。",
      "en": "Without the variable i in the multiply block, the length does not grow."
     }
    }
   ]
  },
  {
   "key": "maze",
   "file": "maze.html",
   "icon": "⛏️",
   "name": {
    "ja": "ブロックでめいろ",
    "en": "Block Maze"
   },
   "intro": {
    "ja": "たんけんかを ゴールの ダイヤまで うごかします。じゅんばん → くりかえし → もし → どんな めいろでも とける ほうほう へと すすみます。",
    "en": "Move the explorer to the diamond. Go from sequence → loops → “if” → a way to solve any maze."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maze1.png",
      "en": "images/answers/en/maze1.png"
     },
     "video": {
      "ja": "videos/ja/maze-01.mp4",
      "en": "videos/en/maze-01.mp4"
     },
     "title": {
      "ja": "ステージ1　まっすぐ すすもう",
      "en": "Stage 1: Go straight"
     },
     "text": {
      "ja": "たんけんかを ゴールの ダイヤ 💎 まで うごかそう。「まえに すすむ」ブロックを ひだりから ひっぱってきて、たてに つなげてね。",
      "en": "Move the explorer to the diamond 💎. Drag \"move forward\" blocks from the left and stack them."
     },
     "hint": {
      "ja": "ゴールまで なんマス あるかな？ その かずだけ「まえに すすむ」を つなげよう。",
      "en": "How many squares to the goal? Stack that many \"move forward\" blocks."
     },
     "goal": {
      "ja": "じゅんばんに ならべよう",
      "en": "Put the steps in order"
     },
     "point": {
      "ja": "めいれいは うえから じゅんばんに うごくよ。「まえに すすむ」を 4こ つなげたね。",
      "en": "Commands run in order from top to bottom. You stacked four “move forward” blocks."
     },
     "mistake": {
      "ja": "ブロックを たてに つなげずに はなして おくと、うごかないよ。",
      "en": "Blocks that are not connected do not run."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maze2.png",
      "en": "images/answers/en/maze2.png"
     },
     "video": {
      "ja": "videos/ja/maze-02.mp4",
      "en": "videos/en/maze-02.mp4"
     },
     "title": {
      "ja": "ステージ2　まがってみよう",
      "en": "Stage 2: Let's turn"
     },
     "text": {
      "ja": "とちゅうで まがるよ。たんけんかの ライト（きいろい ひかり）が てらしている ほうが「まえ」だよ。",
      "en": "You turn on the way. \"Forward\" is where the explorer's light (yellow beam) is shining."
     },
     "hint": {
      "ja": "2マス すすんだら「みぎを むく」。むきを かえても マスは うごかないよ。",
      "en": "After 2 squares, \"turn right\". Turning does not move you to another square."
     },
     "goal": {
      "ja": "むきを かんがえよう",
      "en": "Think about direction"
     },
     "point": {
      "ja": "「むく」は その ばで むきを かえるだけ。マスは うごかないよ。",
      "en": "“Turn” only changes the direction. The explorer stays on the same square."
     },
     "mistake": {
      "ja": "「みぎを むく」だけでは すすまない。むいた あとに「すすむ」が ひつようだよ。",
      "en": "Turning alone does not move you. Add “move forward” after turning."
     }
    },
    {
     "n": 3,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maze3.png",
      "en": "images/answers/en/maze3.png"
     },
     "video": {
      "ja": "videos/ja/maze-03.mp4",
      "en": "videos/en/maze-03.mp4"
     },
     "title": {
      "ja": "ステージ3　ながい みち",
      "en": "Stage 3: A long path"
     },
     "text": {
      "ja": "ながい みちを すすもう。たんけんかに なったつもりで、どっちに まがるか かんがえよう。",
      "en": "Walk the long path. Pretend you are the explorer and think about which way to turn."
     },
     "hint": {
      "ja": "4マス すすむ → みぎを むく → 2マス すすむ → みぎを むく → 4マス すすむ",
      "en": "Forward 4 → turn right → forward 2 → turn right → forward 4"
     },
     "goal": {
      "ja": "ながい てじゅんを くみたてよう",
      "en": "Build a long set of steps"
     },
     "point": {
      "ja": "12こも つかって たいへん！ つぎは もっと みじかく する ほうほうを まなぶよ。",
      "en": "That took 12 blocks! Next, you will learn a way to make it shorter."
     },
     "mistake": {
      "ja": "まがる むきを まちがえやすい。たんけんかに なったつもりで かんがえよう。",
      "en": "It is easy to mix up left and right. Imagine you are the explorer."
     }
    },
    {
     "n": 4,
     "tags": [
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/maze4.png",
      "en": "images/answers/en/maze4.png"
     },
     "video": {
      "ja": "videos/ja/maze-04.mp4",
      "en": "videos/en/maze-04.mp4"
     },
     "title": {
      "ja": "ステージ4　くりかえしを つかおう",
      "en": "Stage 4: Use a loop"
     },
     "text": {
      "ja": "おなじ ブロックを なんども ならべるのは たいへん。「〇かい くりかえす」の なかに ブロックを いれると、まとめて くりかえせるよ。",
      "en": "Stacking the same block again and again is hard work. Put blocks inside \"repeat\" to repeat them."
     },
     "hint": {
      "ja": "「4かい くりかえす（まえに すすむ）」→「みぎを むく」→「4かい くりかえす（まえに すすむ）」",
      "en": "\"repeat 4 (move forward)\" → \"turn right\" → \"repeat 4 (move forward)\""
     },
     "goal": {
      "ja": "くりかえしで みじかく しよう",
      "en": "Make it shorter with a loop"
     },
     "point": {
      "ja": "おなじ ブロックの くりかえしは「〇かい くりかえす」で まとめられるよ。",
      "en": "Repeated blocks can be grouped with “repeat __ times”."
     },
     "mistake": {
      "ja": "くりかえしの なかに「みぎを むく」まで いれると、ちがう うごきに なるよ。",
      "en": "Putting “turn right” inside the loop changes the movement."
     }
    },
    {
     "n": 5,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/maze5.png",
      "en": "images/answers/en/maze5.png"
     },
     "video": {
      "ja": "videos/ja/maze-05.mp4",
      "en": "videos/en/maze-05.mp4"
     },
     "title": {
      "ja": "ステージ5　かいだんを のぼろう",
      "en": "Stage 5: Climb the stairs"
     },
     "text": {
      "ja": "かいだんの かたちを よく みてみよう。おなじ うごきの セットが くりかえされて いるよ。",
      "en": "Look closely at the stairs. The same set of moves repeats."
     },
     "hint": {
      "ja": "「すすむ → みぎを むく → すすむ → ひだりを むく」が 1セット。これを なんかい くりかえす？",
      "en": "One set is \"forward → turn right → forward → turn left\". How many times should it repeat?"
     },
     "goal": {
      "ja": "くりかえす パターンを みつけよう",
      "en": "Find the pattern that repeats"
     },
     "point": {
      "ja": "「すすむ・みぎ・すすむ・ひだり」が 1セット。ゴールに ついたら そこで とまるよ。",
      "en": "One set is forward, right, forward, left. The program stops when it reaches the goal."
     },
     "mistake": {
      "ja": "1セットの じゅんばん（すすむ → みぎ → すすむ → ひだり）を まちがえやすいよ。",
      "en": "It is easy to get the order of the set wrong (forward → right → forward → left)."
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "until"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/maze6.png",
      "en": "images/answers/en/maze6.png"
     },
     "video": {
      "ja": "videos/ja/maze-06.mp4",
      "en": "videos/en/maze-06.mp4"
     },
     "title": {
      "ja": "ステージ6　もし〜なら",
      "en": "Stage 6: If…"
     },
     "text": {
      "ja": "「ゴールに つくまで くりかえす」と「もし まえが あいていたら」を つかってみよう。たんけんかが じぶんで まえを みて、すすむか まがるかを きめるよ。",
      "en": "Try \"repeat until goal\" and \"if front is open\". The explorer looks ahead and decides to move or turn by itself."
     },
     "hint": {
      "ja": "ゴールに つくまで くりかえす：もし まえ が あいていたら「すすむ」、そうでなければ「みぎを むく」",
      "en": "Repeat until goal: if front is open \"move forward\", else \"turn right\"."
     },
     "goal": {
      "ja": "「もし」で じぶんで きめさせよう",
      "en": "Let the explorer decide with “if”"
     },
     "point": {
      "ja": "まえが あいていたら すすむ、だめなら みぎ。たんけんかが じぶんで きめたね。",
      "en": "If the front is open, move. If not, turn right. The explorer decided by itself!"
     },
     "mistake": {
      "ja": "「もし」を くりかえしの そとに おくと、1かいしか しらべないよ。",
      "en": "If the “if” is outside the loop, it only checks once."
     }
    },
    {
     "n": 7,
     "tags": [
      "if",
      "nest"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/maze7.png",
      "en": "images/answers/en/maze7.png"
     },
     "video": {
      "ja": "videos/ja/maze-07.mp4",
      "en": "videos/en/maze-07.mp4"
     },
     "title": {
      "ja": "ステージ7　みぎ？ ひだり？",
      "en": "Stage 7: Right? Left?"
     },
     "text": {
      "ja": "こんどは みぎにも ひだりにも まがるよ。まえが ふさがっていたら、みぎを しらべて、それも だめなら ひだりを むこう。",
      "en": "Now you turn both right and left. If the front is blocked, check the right. If that is blocked too, turn left."
     },
     "hint": {
      "ja": "「そうでなければ」の なかに、もう1つ「もし みぎ が あいていたら」を いれよう。",
      "en": "Put another \"if right is open\" inside \"else\"."
     },
     "goal": {
      "ja": "「もし」の なかに「もし」を いれよう",
      "en": "Put an “if” inside an “if”"
     },
     "point": {
      "ja": "「そうでなければ」の なかに もう 1つ「もし」。みぎ も ひだり も えらべるよ。",
      "en": "Another “if” inside “else” lets it choose right or left."
     },
     "mistake": {
      "ja": "ステージ6の プログラムのままだと、まがった さきで いきどまりに なるよ。",
      "en": "With the Stage 6 program, you hit a dead end after turning."
     }
    },
    {
     "n": 8,
     "tags": [
      "algo",
      "if",
      "until"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maze8.png",
      "en": "images/answers/en/maze8.png"
     },
     "video": {
      "ja": "videos/ja/maze-08.mp4",
      "en": "videos/en/maze-08.mp4"
     },
     "title": {
      "ja": "ステージ8　どんな めいろでも ゴール！",
      "en": "Stage 8: Any maze!"
     },
     "text": {
      "ja": "さいごの ちょうせん！ じっこうすると、ランダムな めいろ 30こで プログラムを テストするよ。ぜんぶ ゴールできたら クリア！",
      "en": "Final challenge! Your program is tested on 30 random mazes. Reach the goal in all of them to clear!"
     },
     "hint": {
      "ja": "「みぎての ほうそく」：みぎてを かべに つけたまま あるくと、かならず ゴールに つくよ。みぎが あいていたら、まず みぎを むいて すすもう。",
      "en": "The \"right-hand rule\": keep your right hand on the wall and you always reach the goal. If the right is open, turn right first, then move."
     },
     "goal": {
      "ja": "どんな めいろでも とける ほうほう",
      "en": "A way to solve any maze"
     },
     "point": {
      "ja": "みぎてを かべに つけて あるく「みぎての ほうそく」。どんな めいろでも ゴールできる！",
      "en": "The “right-hand rule”: keep your right hand on the wall, and you can solve any maze!"
     },
     "mistake": {
      "ja": "ステージ7の プログラムでは、めいろに よっては おなじ ところを まわりつづけるよ。",
      "en": "The Stage 7 program can keep going in circles in some mazes."
     }
    }
   ]
  },
  {
   "key": "mazejr",
   "file": "maze-junior.html",
   "icon": "🧭",
   "name": {
    "ja": "やじるしの めいろ",
    "en": "Arrow Maze"
   },
   "intro": {
    "ja": "ていがくねん むけ。うえ・した・ひだり・みぎ の やじるしで、たんけんかを ダイヤまで うごかします。「むき」を かんがえずに、じゅんばんを まなびます。",
    "en": "For younger kids. Move the explorer to the diamond with up, down, left and right arrows. Learn about order without thinking about directions."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/mazejr1.png",
      "en": "images/answers/en/mazejr1.png"
     },
     "video": {
      "ja": "videos/ja/mazejr-01.mp4",
      "en": "videos/en/mazejr-01.mp4"
     },
     "title": {
      "ja": "ステージ1　みぎへ すすもう",
      "en": "Stage 1: Go right"
     },
     "text": {
      "ja": "「みぎへ ➡」を 3つ つなげて、ダイヤ 💎 まで いこう。",
      "en": "Stack three \"right ➡\" arrows and go to the diamond 💎."
     },
     "hint": {
      "ja": "ダイヤまで 3マス だよ。",
      "en": "The diamond is 3 squares away."
     },
     "goal": {
      "ja": "やじるしを ならべて すすもう",
      "en": "Line up arrows to move"
     },
     "point": {
      "ja": "やじるし 1つで 1マス。ダイヤまでの マスを かぞえて、その かずだけ つなげよう。",
      "en": "One arrow moves one square. Count the squares to the diamond and stack that many."
     },
     "mistake": {
      "ja": "やじるしが 2つだと とどかない、4つだと くさむらに ぶつかるよ。",
      "en": "With 2 arrows you fall short; with 4 you bump into the bushes."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/mazejr2.png",
      "en": "images/answers/en/mazejr2.png"
     },
     "video": {
      "ja": "videos/ja/mazejr-02.mp4",
      "en": "videos/en/mazejr-02.mp4"
     },
     "title": {
      "ja": "ステージ2　したへ まがろう",
      "en": "Stage 2: Go down"
     },
     "text": {
      "ja": "「みぎへ ➡」と「したへ ⬇」を つかおう。",
      "en": "Use \"right ➡\" and \"down ⬇\"."
     },
     "hint": {
      "ja": "みぎへ 1つ、したへ 3つ、みぎへ 2つ。",
      "en": "right, then down 3 times, then right 2 times."
     },
     "goal": {
      "ja": "2しゅるいの やじるしを つかおう",
      "en": "Use two kinds of arrows"
     },
     "point": {
      "ja": "みぎへ → したへ → みぎへ。いく じゅんばんに やじるしを ならべるよ。",
      "en": "Right → down → right. Put the arrows in the order you go."
     },
     "mistake": {
      "ja": "「したへ」の かずを まちがえると、くさむらに ぶつかるよ。",
      "en": "If you use the wrong number of “down” arrows, you bump into the bushes."
     }
    },
    {
     "n": 3,
     "tags": [
      "seq",
      "pattern"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/mazejr3.png",
      "en": "images/answers/en/mazejr3.png"
     },
     "video": {
      "ja": "videos/ja/mazejr-03.mp4",
      "en": "videos/en/mazejr-03.mp4"
     },
     "title": {
      "ja": "ステージ3　かいだん",
      "en": "Stage 3: Stairs"
     },
     "text": {
      "ja": "みぎ と した を じゅんばんに。",
      "en": "Right and down, one after the other."
     },
     "hint": {
      "ja": "みぎ → した → みぎ → した → みぎ → した",
      "en": "right, down, right, down, right, down"
     },
     "goal": {
      "ja": "こうごの ならびを みつけよう",
      "en": "Find the alternating pattern"
     },
     "point": {
      "ja": "みぎ・した・みぎ・した…と、おなじ ならびが つづいているね。",
      "en": "Right, down, right, down… the same pair keeps going."
     },
     "mistake": {
      "ja": "みぎを 2かい つづけると くさむらに ぶつかるよ。",
      "en": "Two “right” arrows in a row bump into the bushes."
     }
    },
    {
     "n": 4,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/mazejr4.png",
      "en": "images/answers/en/mazejr4.png"
     },
     "video": {
      "ja": "videos/ja/mazejr-04.mp4",
      "en": "videos/en/mazejr-04.mp4"
     },
     "title": {
      "ja": "ステージ4　うえへ のぼろう",
      "en": "Stage 4: Go up"
     },
     "text": {
      "ja": "こんどは「うえへ ⬆」も つかうよ。",
      "en": "Now use \"up ⬆\" too."
     },
     "hint": {
      "ja": "うえへ 3つ、みぎへ 3つ。",
      "en": "up 3 times, then right 3 times."
     },
     "goal": {
      "ja": "うえへ も つかおう",
      "en": "Use “up” too"
     },
     "point": {
      "ja": "スタートは ひだりした。さきに うえへ 3つ、それから みぎへ 3つ。",
      "en": "You start at the bottom left. First up 3, then right 3."
     },
     "mistake": {
      "ja": "「みぎへ」から はじめると、すぐ くさむらに ぶつかるよ。",
      "en": "If you start with “right”, you bump into the bushes right away."
     }
    },
    {
     "n": 5,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/mazejr5.png",
      "en": "images/answers/en/mazejr5.png"
     },
     "video": {
      "ja": "videos/ja/mazejr-05.mp4",
      "en": "videos/en/mazejr-05.mp4"
     },
     "title": {
      "ja": "ステージ5　ぐるっと まわろう",
      "en": "Stage 5: Go around"
     },
     "text": {
      "ja": "4つの やじるしを ぜんぶ つかおう。",
      "en": "Use all four arrows."
     },
     "hint": {
      "ja": "みぎへ 2つ、したへ 2つ、ひだりへ 2つ。",
      "en": "right 2, down 2, left 2."
     },
     "goal": {
      "ja": "4つの やじるしを ぜんぶ つかおう",
      "en": "Use all four arrows"
     },
     "point": {
      "ja": "みぎ → した → ひだり。ぐるっと まわって ダイヤへ。",
      "en": "Right → down → left. Go around to the diamond."
     },
     "mistake": {
      "ja": "「ひだりへ」と「みぎへ」を まちがえやすいよ。たんけんかから みて ではなく、がめんの ひだり・みぎ。",
      "en": "“Left” and “right” are easy to mix up. They mean left and right on the screen."
     }
    },
    {
     "n": 6,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/mazejr6.png",
      "en": "images/answers/en/mazejr6.png"
     },
     "video": {
      "ja": "videos/ja/mazejr-06.mp4",
      "en": "videos/en/mazejr-06.mp4"
     },
     "title": {
      "ja": "ステージ6　くりかえしを つかおう",
      "en": "Stage 6: Use repeat"
     },
     "text": {
      "ja": "ながい かいだん！「みぎへ ➡ したへ ⬇」を「くりかえす」の なかに いれよう。",
      "en": "A long staircase! Put \"right ➡ down ⬇\" inside \"repeat\"."
     },
     "hint": {
      "ja": "「4かい くりかえす」の なかに「みぎへ」「したへ」。",
      "en": "repeat 4 times: right, down"
     },
     "goal": {
      "ja": "くりかえしで みじかく しよう",
      "en": "Make it shorter with repeat"
     },
     "point": {
      "ja": "「みぎへ・したへ」の セットを 4かい。ブロック 3こで かけるね。",
      "en": "Repeat the “right, down” set 4 times. Just 3 blocks!"
     },
     "mistake": {
      "ja": "くりかえしの かずが 3だと、ダイヤの てまえで とまるよ。",
      "en": "With 3 repeats you stop just before the diamond."
     }
    }
   ]
  },
  {
   "key": "mazekey",
   "file": "maze-key.html",
   "icon": "🗝",
   "name": {
    "ja": "かぎと とびらの めいろ",
    "en": "Keys & Doors Maze"
   },
   "intro": {
    "ja": "かぎを ひろって とびらを あけながら すすみます。「いま なにを もっているか」（じょうたい）を おぼえて かんがえる れんしゅうです。",
    "en": "Pick up keys and open doors as you go. Practice remembering what you are carrying (state)."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "state"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/mazekey1.png",
      "en": "images/answers/en/mazekey1.png"
     },
     "video": {
      "ja": "videos/ja/mazekey-01.mp4",
      "en": "videos/en/mazekey-01.mp4"
     },
     "title": {
      "ja": "ステージ1　かぎを ひろって とびらを あけよう",
      "en": "Stage 1: Pick up the key, open the door"
     },
     "text": {
      "ja": "かぎ 🔑 の うえで「かぎを ひろう」。とびら 🚪 の まえで「とびらを あける」と、とおれるように なるよ。",
      "en": "Move onto the key 🔑 and use \"pick up key\". In front of the door 🚪, use \"open door\" and you can go through."
     },
     "hint": {
      "ja": "すすむ → すすむ → かぎを ひろう → とびらを あける → すすむ → すすむ",
      "en": "forward → forward → pick up key → open door → forward → forward"
     },
     "goal": {
      "ja": "かぎを ひろって とびらを あけよう",
      "en": "Pick up the key and open the door"
     },
     "point": {
      "ja": "「かぎを ひろう」で もちものが 1こに なり、「とびらを あける」で 0こに もどる。",
      "en": "“Pick up key” makes your key count 1, and “open door” brings it back to 0."
     },
     "mistake": {
      "ja": "かぎの うえに いないのに ひろうと「ここには かぎが ないよ」。すすむ かずを たしかめよう。",
      "en": "Picking up when you are not on the key gives “There is no key here.” Check how far you move."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "state",
      "decomp"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/mazekey2.png",
      "en": "images/answers/en/mazekey2.png"
     },
     "video": {
      "ja": "videos/ja/mazekey-02.mp4",
      "en": "videos/en/mazekey-02.mp4"
     },
     "title": {
      "ja": "ステージ2　かぎは どこ？",
      "en": "Stage 2: Where is the key?"
     },
     "text": {
      "ja": "とびらの むこうに ダイヤが あるよ。さきに かぎを ひろいに いこう。かぎが ないと とびらは あかないよ。",
      "en": "The diamond is behind the door. Go and get the key first. Without a key, the door will not open."
     },
     "hint": {
      "ja": "かぎまで いって ひろったら、みぎを 2かい むいて もどろう。",
      "en": "Walk to the key and pick it up. Then turn right twice and go back."
     },
     "goal": {
      "ja": "さきに かぎを とりに いこう",
      "en": "Get the key first"
     },
     "point": {
      "ja": "ゴールの まえに より道。「かぎを とる」と「とびらへ もどる」に わけて かんがえよう。",
      "en": "Take a side trip before the goal. Think of it as “get the key” and “go back to the door”."
     },
     "mistake": {
      "ja": "かぎを もたずに とびらへ すすむと「とびらが あかないよ。かぎは どこかな？」。",
      "en": "Going to the door without a key gives “The door is locked. Where is the key?”"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "pattern",
      "state"
     ],
     "limit": 7,
     "img": {
      "ja": "images/answers/mazekey3.png",
      "en": "images/answers/en/mazekey3.png"
     },
     "video": {
      "ja": "videos/ja/mazekey-03.mp4",
      "en": "videos/en/mazekey-03.mp4"
     },
     "title": {
      "ja": "ステージ3　とびらが 2つ",
      "en": "Stage 3: Two doors"
     },
     "text": {
      "ja": "かぎと とびらが ならんでいるよ。おなじ うごきの セットを みつけて「くりかえす」で まとめよう。",
      "en": "Keys and doors are in a row. Find the set of moves that repeats and use \"repeat\"."
     },
     "hint": {
      "ja": "「すすむ → かぎを ひろう → とびらを あける → すすむ」を 2かい。さいごに みぎを むいて すすむ。",
      "en": "Repeat 2 times: forward → pick up key → open door → forward. Then turn right and move forward."
     },
     "goal": {
      "ja": "おなじ セットを くりかえそう",
      "en": "Repeat the same set"
     },
     "point": {
      "ja": "かぎ → とびら が 2かい ならんでいる。4つの ブロックを まとめて 2かい。",
      "en": "Key → door appears twice. Repeat the 4 blocks 2 times."
     },
     "mistake": {
      "ja": "「とびらを あける」の あとの「まえに すすむ」を わすれると、つぎの かぎに とどかないよ。",
      "en": "If you forget “move forward” after “open door”, you never reach the next key."
     }
    },
    {
     "n": 4,
     "tags": [
      "if",
      "until",
      "state",
      "algo"
     ],
     "limit": 8,
     "img": {
      "ja": "images/answers/mazekey4.png",
      "en": "images/answers/en/mazekey4.png"
     },
     "video": {
      "ja": "videos/ja/mazekey-04.mp4",
      "en": "videos/en/mazekey-04.mp4"
     },
     "title": {
      "ja": "ステージ4　じぶんで かんがえる たんけんか",
      "en": "Stage 4: A thinking explorer"
     },
     "text": {
      "ja": "「ゴールに つくまで くりかえす」と「もし 〜なら」で、かぎを みつけたら ひろい、とびらが あったら あける プログラムに しよう。",
      "en": "Use \"repeat until goal\" and \"if\". Make a program that picks up a key when it finds one and opens a door when there is one."
     },
     "hint": {
      "ja": "くりかえしの なかで：もし ここに かぎが ある なら ひろう → もし まえが とびら なら あける → もし まえが あいていたら すすむ、そうでなければ みぎを むく",
      "en": "Inside the loop: if key here → pick up key; if door in front → open door; if front is open → forward, else → turn right."
     },
     "goal": {
      "ja": "しらべながら じぶんで きめよう",
      "en": "Check and decide by yourself"
     },
     "point": {
      "ja": "かぎを みつけたら ひろう、とびらが あったら あける、あとは まえ か みぎ。この 3つを まいかい しらべるよ。",
      "en": "Pick up a key when you find one, open a door when there is one, and then go forward or turn right. Check all three every time."
     },
     "mistake": {
      "ja": "「もし まえが とびら」より さきに「もし まえ が あいていたら」を おくと、とびらの まえで まわって しまうよ。",
      "en": "If “if front is open” comes before “if door in front”, you turn around at the door."
     }
    }
   ]
  },
  {
   "key": "mazeenemy",
   "file": "maze-enemy.html",
   "icon": "👾",
   "name": {
    "ja": "てきを よける めいろ",
    "en": "Dodge the Slime Maze"
   },
   "intro": {
    "ja": "きまった みちを いったり きたり する スライムを、「まつ」で よけて すすみます。タイミングと「もし」を まなびます。",
    "en": "Dodge slimes that move back and forth by waiting. Learn about timing and “if”."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "timing"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/mazeenemy1.png",
      "en": "images/answers/en/mazeenemy1.png"
     },
     "video": {
      "ja": "videos/ja/mazeenemy-01.mp4",
      "en": "videos/en/mazeenemy-01.mp4"
     },
     "title": {
      "ja": "ステージ1　まって よけよう",
      "en": "Stage 1: Wait and dodge"
     },
     "text": {
      "ja": "スライムが うえと したに いったり きたり しているよ。ぶつからないように「まつ」で タイミングを あわせよう。",
      "en": "The slime goes up and down. Use \"wait\" to time your move so you do not bump into it."
     },
     "hint": {
      "ja": "1マス すすんだら、スライムが とおりすぎるまで 2かい まつ。それから 3マス すすもう。",
      "en": "Move 1 square, then wait 2 times until the slime passes. Then move 3 squares."
     },
     "goal": {
      "ja": "まって タイミングを あわせよう",
      "en": "Wait to time your move"
     },
     "point": {
      "ja": "スライムは 1かいごとに 1マス。とおりすぎるまで「まつ」を 2かい。",
      "en": "The slime moves one square each turn. Wait 2 times until it passes."
     },
     "mistake": {
      "ja": "「まつ」が 1かいだと、ちょうど スライムに ぶつかるよ。",
      "en": "With only one “wait”, you walk right into the slime."
     }
    },
    {
     "n": 2,
     "tags": [
      "if",
      "until",
      "timing"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/mazeenemy2.png",
      "en": "images/answers/en/mazeenemy2.png"
     },
     "video": {
      "ja": "videos/ja/mazeenemy-02.mp4",
      "en": "videos/en/mazeenemy-02.mp4"
     },
     "title": {
      "ja": "ステージ2　あぶなかったら まつ",
      "en": "Stage 2: Wait if it is dangerous"
     },
     "text": {
      "ja": "「もし まえが あぶなかったら」を つかおう。スライムが まえに いる ときや、つぎに まえに くる ときは「あぶない」だよ。",
      "en": "Use \"if danger ahead\". It is dangerous when a slime is in front of you, or will move in front of you next."
     },
     "hint": {
      "ja": "ゴールに つくまで くりかえす：もし まえが あぶなかったら まつ、そうでなければ すすむ",
      "en": "Repeat until goal: if danger ahead → wait, else → move forward."
     },
     "goal": {
      "ja": "あぶなかったら まとう",
      "en": "Wait when it is dangerous"
     },
     "point": {
      "ja": "「あぶない」は、まえに スライムが いる か、つぎに まえに くる とき。そう なら まつ、ちがえば すすむ。",
      "en": "“Danger” means a slime is in front or will come there next. If so, wait; if not, move."
     },
     "mistake": {
      "ja": "「もし」を くりかえしの そとに おくと、さいしょの 1かいしか しらべないよ。",
      "en": "If the “if” is outside the loop, it checks only once."
     }
    },
    {
     "n": 3,
     "tags": [
      "if",
      "nest",
      "until",
      "timing"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/mazeenemy3.png",
      "en": "images/answers/en/mazeenemy3.png"
     },
     "video": {
      "ja": "videos/ja/mazeenemy-03.mp4",
      "en": "videos/en/mazeenemy-03.mp4"
     },
     "title": {
      "ja": "ステージ3　おおきな めいろ",
      "en": "Stage 3: A bigger maze"
     },
     "text": {
      "ja": "めいろが おおきく なったよ。あぶなかったら まつ。そうでなければ、まえが あいていたら すすむ、ふさがっていたら みぎを むく。",
      "en": "The maze is bigger. If it is dangerous, wait. If not: move forward when the front is open, turn right when it is blocked."
     },
     "hint": {
      "ja": "ゴールに つくまで くりかえす：もし まえが あぶなかったら まつ、そうでなければ（もし まえが あいていたら すすむ、そうでなければ みぎを むく）",
      "en": "Repeat until goal: if danger ahead → wait, else → (if front is open → forward, else → turn right)."
     },
     "goal": {
      "ja": "もしの なかに もし",
      "en": "An if inside an if"
     },
     "point": {
      "ja": "まず あぶないか しらべる。あぶなく なければ、まえが あいているか しらべる。じゅんばんが だいじ。",
      "en": "First check for danger. If it is safe, check if the front is open. The order matters."
     },
     "mistake": {
      "ja": "「あぶない」を しらべないで すすむと、とちゅうで スライムに つかまるよ。",
      "en": "If you move without checking for danger, a slime catches you on the way."
     }
    },
    {
     "n": 4,
     "tags": [
      "algo",
      "until",
      "timing"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/mazeenemy4.png",
      "en": "images/answers/en/mazeenemy4.png"
     },
     "video": {
      "ja": "videos/ja/mazeenemy-04.mp4",
      "en": "videos/en/mazeenemy-04.mp4"
     },
     "title": {
      "ja": "ステージ4　うずまきの めいろ",
      "en": "Stage 4: The spiral maze"
     },
     "text": {
      "ja": "さいごは 10×10 の うずまき。スライムが 3びき いるよ。ステージ3の プログラムで ゴール できるかな？",
      "en": "Last one: a 10×10 spiral with three slimes. Can the program from Stage 3 reach the goal?"
     },
     "hint": {
      "ja": "ステージ3と おなじ プログラムで いけるよ。スライムは みちを よこぎるので、まいかい「あぶない」を しらべよう。",
      "en": "Use the same program as Stage 3. The slimes cross the path, so check for danger every time."
     },
     "goal": {
      "ja": "おなじ プログラムで おおきな めいろ",
      "en": "The same program, a bigger maze"
     },
     "point": {
      "ja": "ステージ3の プログラムが そのまま つかえる。いつでも つかえる やりかた（一般化）だね。",
      "en": "The Stage 3 program works as it is. That is a method that works anywhere (generalization)."
     },
     "mistake": {
      "ja": "「まつ」を ぬくと、3びきの どれかに つかまるよ。",
      "en": "Without “wait”, one of the three slimes catches you."
     }
    }
   ]
  },
  {
   "key": "space",
   "file": "space.html",
   "icon": "🚀",
   "name": {
    "ja": "うちゅうで ほしあつめ",
    "en": "Space Star Hunt"
   },
   "intro": {
    "ja": "ほしを ぜんぶ ひろってから ロケットに のります。「その ばを しらべてから うごく」ことを まなびます。",
    "en": "Pick up every star, then board the rocket. Learn to check first, then act."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/space1.png",
      "en": "images/answers/en/space1.png"
     },
     "video": {
      "ja": "videos/ja/space-01.mp4",
      "en": "videos/en/space-01.mp4"
     },
     "title": {
      "ja": "ステージ1　ほしを ひろおう",
      "en": "Stage 1: Pick up a star"
     },
     "text": {
      "ja": "ほし ⭐ を ぜんぶ ひろってから、ロケット 🚀 に のりこもう！ ほしの マスで「ほしを ひろう」を つかうよ。",
      "en": "Pick up every star ⭐, then board the rocket 🚀! Use \"pick up star\" on a star square."
     },
     "hint": {
      "ja": "2マス すすむ → ほしを ひろう → 2マス すすむ",
      "en": "Forward 2 → pick up star → forward 2"
     },
     "goal": {
      "ja": "「ひろう」を つかおう",
      "en": "Use “pick up”"
     },
     "point": {
      "ja": "ほしの マスで「ひろう」。ぜんぶ あつめてから ロケットへ！",
      "en": "Use “pick up” on the star square. Collect them all, then go to the rocket!"
     },
     "mistake": {
      "ja": "ほしの ない マスで「ひろう」と しっぱい。どの マスで ひろうか かぞえよう。",
      "en": "Picking up on a square with no star fails. Count where to pick up."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/space2.png",
      "en": "images/answers/en/space2.png"
     },
     "video": {
      "ja": "videos/ja/space-02.mp4",
      "en": "videos/en/space-02.mp4"
     },
     "title": {
      "ja": "ステージ2　まがって あつめよう",
      "en": "Stage 2: Turn and collect"
     },
     "text": {
      "ja": "ほしが 2こ あるよ。まがる ところに きを つけよう。",
      "en": "There are 2 stars. Be careful where you turn."
     },
     "hint": {
      "ja": "2マス すすんで ひろう → 1マス すすむ → みぎを むく → 1マス すすんで ひろう → 1マス すすむ",
      "en": "Forward 2 and pick up → forward 1 → turn right → forward 1 and pick up → forward 1"
     },
     "goal": {
      "ja": "まがって じゅんばんに あつめよう",
      "en": "Turn and collect in order"
     },
     "point": {
      "ja": "まがる ばしょと ひろう ばしょの じゅんばんが だいじだよ。",
      "en": "The order of turning and picking up is important."
     },
     "mistake": {
      "ja": "まがる まえに ひろうか、まがった あとに ひろうか、じゅんばんに ちゅうい。",
      "en": "Watch the order: pick up before or after turning?"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/space3.png",
      "en": "images/answers/en/space3.png"
     },
     "video": {
      "ja": "videos/ja/space-03.mp4",
      "en": "videos/en/space-03.mp4"
     },
     "title": {
      "ja": "ステージ3　くりかえしで あつめよう",
      "en": "Stage 3: Collect with a loop"
     },
     "text": {
      "ja": "ほしが ならんでいるよ。「すすむ → ひろう」を くりかえしで まとめよう。",
      "en": "The stars are in a row. Put \"move → pick up\" into a loop."
     },
     "hint": {
      "ja": "「3かい くりかえす（まえに すすむ → ほしを ひろう）」→「まえに すすむ」",
      "en": "\"repeat 3 (move forward → pick up star)\" → \"move forward\""
     },
     "goal": {
      "ja": "くりかえしで あつめよう",
      "en": "Collect with a loop"
     },
     "point": {
      "ja": "「すすむ → ひろう」を 3かい くりかえして、さいごに 1マス すすむよ。",
      "en": "Repeat “move → pick up” 3 times, then move one more square."
     },
     "mistake": {
      "ja": "さいごの「すすむ」を わすれると、ロケットに つかないよ。",
      "en": "Forget the last “move” and you will not reach the rocket."
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/space4.png",
      "en": "images/answers/en/space4.png"
     },
     "video": {
      "ja": "videos/ja/space-04.mp4",
      "en": "videos/en/space-04.mp4"
     },
     "title": {
      "ja": "ステージ4　ほしの かいだん",
      "en": "Stage 4: Star stairs"
     },
     "text": {
      "ja": "かいだんの とちゅうに ほしが あるよ。くりかえす セットを みつけよう。",
      "en": "There are stars on the stairs. Find the set of moves that repeats."
     },
     "hint": {
      "ja": "「すすむ → みぎを むく → すすむ → ひろう → ひだりを むく」を くりかえす。さいごは ロケットに ついた ところで おわるよ。",
      "en": "Repeat \"forward → turn right → forward → pick up → turn left\". You finish when you reach the rocket."
     },
     "goal": {
      "ja": "パターンを みつけて くりかえそう",
      "en": "Find the pattern and repeat it"
     },
     "point": {
      "ja": "かいだんの 1だんが 1セット。4かいめの とちゅうで ロケットに つくよ。",
      "en": "Each step of the stairs is one set. You reach the rocket during the 4th repeat."
     },
     "mistake": {
      "ja": "「ひろう」を いれる ばしょが ずれると、ほしの ない マスで ひろって しまうよ。",
      "en": "If “pick up” is in the wrong place, you pick up where there is no star."
     }
    },
    {
     "n": 5,
     "tags": [
      "if",
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/space5.png",
      "en": "images/answers/en/space5.png"
     },
     "video": {
      "ja": "videos/ja/space-05.mp4",
      "en": "videos/en/space-05.mp4"
     },
     "title": {
      "ja": "ステージ5　もし ほしが あったら",
      "en": "Stage 5: If there is a star"
     },
     "text": {
      "ja": "ほしが ある マスと ない マスが あるよ。ない ところで「ひろう」と しっぱい！ たんけんかに しらべさせよう。",
      "en": "Some squares have stars and some don't. Picking up where there is no star is a mistake! Let the explorer check first."
     },
     "hint": {
      "ja": "「4かい くりかえす：まえに すすむ → もし ここに ほしが あったら ひろう」",
      "en": "\"repeat 4: move forward → if there is a star here, pick it up\""
     },
     "goal": {
      "ja": "しらべてから うごこう（もし）",
      "en": "Check first, then act (if)"
     },
     "point": {
      "ja": "ほしが ある ときだけ ひろう。「もし」で しらべてから うごこう。",
      "en": "Pick up only when there is a star. Check with “if” before you act."
     },
     "mistake": {
      "ja": "「もし」を つかわずに まいかい「ひろう」と、ほしの ない マスで しっぱい。",
      "en": "Picking up every time without “if” fails on empty squares."
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "until"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/space6.png",
      "en": "images/answers/en/space6.png"
     },
     "video": {
      "ja": "videos/ja/space-06.mp4",
      "en": "videos/en/space-06.mp4"
     },
     "title": {
      "ja": "ステージ6　ミッション クリアまで",
      "en": "Stage 6: Until mission complete"
     },
     "text": {
      "ja": "うずまきの うちゅうに ほしが ちらばっているよ。「ミッション クリアまで くりかえす」で、しらべながら すすもう。",
      "en": "Stars are scattered around a spiral. Use \"repeat until mission complete\" and check as you go."
     },
     "hint": {
      "ja": "くりかえしの なかで：もし ほしが あったら ひろう → もし まえが あいていたら すすむ、そうでなければ みぎを むく",
      "en": "Inside the loop: if there is a star, pick it up → if front is open, move forward, else turn right"
     },
     "goal": {
      "ja": "ミッション クリアまで くりかえそう",
      "en": "Repeat until the mission is complete"
     },
     "point": {
      "ja": "まいかい、まず あしもとを しらべてから すすむよ。",
      "en": "Each time, first check under your feet, then move."
     },
     "mistake": {
      "ja": "まがる ところで ほしを しらべ わすれると、とりのこしが でるよ。",
      "en": "Forgetting to check at the corners leaves stars behind."
     }
    },
    {
     "n": 7,
     "tags": [
      "algo",
      "if",
      "until"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/space7.png",
      "en": "images/answers/en/space7.png"
     },
     "video": {
      "ja": "videos/ja/space-07.mp4",
      "en": "videos/en/space-07.mp4"
     },
     "title": {
      "ja": "ステージ7　どんな うちゅうでも！",
      "en": "Stage 7: Any space!"
     },
     "text": {
      "ja": "さいごの ちょうせん！ ランダムな うちゅう 30こで テストするよ。ほしを ぜんぶ あつめて ロケットに のれたら クリア！",
      "en": "Final challenge! Your program is tested in 30 random spaces. Collect all the stars and board the rocket to clear!"
     },
     "hint": {
      "ja": "「みぎての ほうそく」で かべに そって すすみながら、ほしが あったら ひろおう。ロケットを とおりすぎても だいじょうぶ。ほしを ぜんぶ ひろうまで あるきつづけよう。",
      "en": "Use the \"right-hand rule\" to follow the walls, and pick up stars when you find them. It's OK to pass the rocket — keep walking until you have every star."
     },
     "goal": {
      "ja": "どんな うちゅうでも クリアしよう",
      "en": "Clear any space"
     },
     "point": {
      "ja": "みぎての ほうそく ＋ ほしを ひろう。ロケットを とおりすぎても だいじょうぶ！",
      "en": "Right-hand rule + pick up stars. It is OK to pass the rocket!"
     },
     "mistake": {
      "ja": "ロケットに ついたら とまる と おもいがち。ほしが のこっていたら あるきつづけるよ。",
      "en": "You may think it stops at the rocket — it keeps going until every star is collected."
     }
    }
   ]
  },
  {
   "key": "farm",
   "file": "farm.html",
   "icon": "🌱",
   "name": {
    "ja": "はたけで そだてよう",
    "en": "Block Farm"
   },
   "intro": {
    "ja": "たねを まき、みずを やり、みを とります。よく つかう てじゅんに なまえを つける「じぶんの ブロック」と、かずを おぼえる「へんすう」を まなびます。",
    "en": "Plant seeds, water them and harvest. Learn to name steps you use often (your own blocks) and to count with a variable."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/farm1.png",
      "en": "images/answers/en/farm1.png"
     },
     "title": {
      "ja": "ステージ1　たねを まこう",
      "en": "Stage 1: Plant seeds"
     },
     "text": {
      "ja": "3つの つちの マスに たね 🌱 を まこう。「まえに すすむ → たねを まく」を 3かい。",
      "en": "Plant a seed 🌱 on all 3 soil squares. Move forward, then plant — 3 times."
     },
     "hint": {
      "ja": "まえに すすむ → たねを まく を 3かい ならべよう",
      "en": "move forward → plant a seed, three times"
     },
     "goal": {
      "ja": "じゅんばんに ならべよう",
      "en": "Put blocks in order"
     },
     "point": {
      "ja": "すすむ・まく・すすむ・まく… と、1マスずつ じゅんばんに。",
      "en": "Move, plant, move, plant… one square at a time."
     },
     "mistake": {
      "ja": "すすまないで「まく」と、くさの マスに まいて しっぱい。",
      "en": "Planting before moving puts the seed on grass and fails."
     },
     "video": {
      "ja": "videos/ja/farm-01.mp4",
      "en": "videos/en/farm-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/farm2.png",
      "en": "images/answers/en/farm2.png"
     },
     "title": {
      "ja": "ステージ2　みずも やろう",
      "en": "Stage 2: Water them too"
     },
     "text": {
      "ja": "たねに みず 💧 を やると めが でるよ。まいてから みず。じゅんばんを かえると どうなるかな？",
      "en": "A sprout comes up when you water a seed 💧. Plant first, then water. What happens if you swap the order?"
     },
     "hint": {
      "ja": "まえに すすむ → たねを まく → みずを やる を 3かい",
      "en": "move forward → plant a seed → water, three times"
     },
     "goal": {
      "ja": "じゅんばんの たいせつさを しろう",
      "en": "See why order matters"
     },
     "point": {
      "ja": "まく → みず の じゅん。おなじ ブロックでも ならべかたで けっかが かわる。",
      "en": "Plant, then water. The same blocks give a different result in a different order."
     },
     "mistake": {
      "ja": "みずを さきに やると「たねが まだ ないよ」で とまる。",
      "en": "Watering first stops with “There is no seed yet.”"
     },
     "video": {
      "ja": "videos/ja/farm-02.mp4",
      "en": "videos/en/farm-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/farm3.png",
      "en": "images/answers/en/farm3.png"
     },
     "title": {
      "ja": "ステージ3　くりかえしで 1れつ",
      "en": "Stage 3: One row with a loop"
     },
     "text": {
      "ja": "つちの マスが 6つ ならんでいるよ。「すすむ → まく → みず」を くりかえしで まとめよう。",
      "en": "Six soil squares in a row. Put \"move → plant → water\" inside a loop."
     },
     "hint": {
      "ja": "6かい くりかえす（まえに すすむ → たねを まく → みずを やる）",
      "en": "repeat 6 (move forward → plant a seed → water)"
     },
     "goal": {
      "ja": "くりかえしで みじかく しよう",
      "en": "Make it shorter with a loop"
     },
     "point": {
      "ja": "3つの ブロックを 6かい くりかえす。ぜんぶで 4こ。",
      "en": "Repeat 3 blocks 6 times: 4 blocks in all."
     },
     "mistake": {
      "ja": "「すすむ」を くりかえしの そとに だすと、おなじ マスに 2かい まいて しっぱい。",
      "en": "Putting “move” outside the loop plants twice on one square."
     },
     "video": {
      "ja": "videos/ja/farm-03.mp4",
      "en": "videos/en/farm-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern",
      "dir"
     ],
     "limit": 12,
     "img": {
      "ja": "images/answers/farm4.png",
      "en": "images/answers/en/farm4.png"
     },
     "title": {
      "ja": "ステージ4　2れつの はたけ",
      "en": "Stage 4: Two rows"
     },
     "text": {
      "ja": "はしまで いったら ぐるっと まわって、となりの れつも うえよう。",
      "en": "When you reach the end of a row, turn around and plant the next row too."
     },
     "hint": {
      "ja": "4かい くりかえす（…）→ すすむ → みぎを むく → すすむ → みぎを むく → 4かい くりかえす（…）",
      "en": "repeat 4 (…) → forward → turn right → forward → turn right → repeat 4 (…)"
     },
     "goal": {
      "ja": "れつを かえる うごきを かんがえよう",
      "en": "Plan the turn to the next row"
     },
     "point": {
      "ja": "はしの くさの マスに でてから、みぎ・すすむ・みぎ で となりの れつへ。",
      "en": "Step onto the grass at the end, then right, forward, right to the next row."
     },
     "mistake": {
      "ja": "まがる まえに 1マス すすむのを わすれると、うえた マスに もどって しまう。",
      "en": "Forgetting to step forward before turning puts you back on a planted square."
     },
     "video": {
      "ja": "videos/ja/farm-04.mp4",
      "en": "videos/en/farm-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "func",
      "decomp",
      "pattern"
     ],
     "limit": 16,
     "img": {
      "ja": "images/answers/farm5.png",
      "en": "images/answers/en/farm5.png"
     },
     "title": {
      "ja": "ステージ5　じぶんの ブロック",
      "en": "Stage 5: Make your own block"
     },
     "text": {
      "ja": "3れつの はたけ。「1れつ うえる」を じぶんの ブロックに して、3かい つかおう。おなじ ものを 3かい くむと ブロックが おおすぎるよ。",
      "en": "Three rows! Make your own block \"plant a row\" and use it 3 times. Building the same thing 3 times is too many blocks."
     },
     "hint": {
      "ja": "「つくる」の なか：4かい くりかえす（すすむ → まく → みず）。うごかす ほう：1れつ うえる → すすむ → みぎ → すすむ → みぎ → 1れつ うえる → すすむ → ひだり → すすむ → ひだり → 1れつ うえる",
      "en": "In \"make my block\": repeat 4 (forward → plant → water). Main: my block → forward → right → forward → right → my block → forward → left → forward → left → my block"
     },
     "goal": {
      "ja": "てじゅんに なまえを つけて つかおう",
      "en": "Name a set of steps and reuse it"
     },
     "point": {
      "ja": "よく つかう かたまりを「じぶんの ブロック」に すると、みじかく よみやすい。",
      "en": "Turning a set of blocks you use often into your own block makes the program short and easy to read."
     },
     "mistake": {
      "ja": "「つくる」ブロックの なかを からっぽに すると、よんでも なにも おきない。",
      "en": "If “make my block” is empty, calling it does nothing."
     },
     "video": {
      "ja": "videos/ja/farm-05.mp4",
      "en": "videos/en/farm-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/farm6.png",
      "en": "images/answers/en/farm6.png"
     },
     "title": {
      "ja": "ステージ6　みのったら とる",
      "en": "Stage 6: Harvest when ripe"
     },
     "text": {
      "ja": "みが なっている ところ 🍅 と、まだ みどりの ところが あるよ。みが なっていたら とる、でなければ みずを やろう。",
      "en": "Some plants are ripe 🍅 and some are still green. Harvest the ripe ones, and water the green ones."
     },
     "hint": {
      "ja": "6かい くりかえす（すすむ → もし みが なっていたら とる ／ でなければ みずを やる）",
      "en": "repeat 6 (forward → if ripe: harvest / else: water)"
     },
     "goal": {
      "ja": "もし〜なら・でなければ で わけよう",
      "en": "Choose with if / else"
     },
     "point": {
      "ja": "マスを しらべて、みが あれば とる、なければ みず。",
      "en": "Check the square: harvest if ripe, otherwise water."
     },
     "mistake": {
      "ja": "「でなければ」を つかわずに、まいかい「とる」と、みどりの マスで しっぱい。",
      "en": "Harvesting every time without “else” fails on a green plant."
     },
     "video": {
      "ja": "videos/ja/farm-06.mp4",
      "en": "videos/en/farm-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "var",
      "until",
      "count",
      "algo"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/farm7.png",
      "en": "images/answers/en/farm7.png"
     },
     "title": {
      "ja": "ステージ7　5こ とったら おわり",
      "en": "Stage 7: Stop at 5"
     },
     "text": {
      "ja": "かご 🧺 には 5こ しか はいらない。「とれた かず」で かぞえて、ちょうど 5こで とめよう。みの ばしょが ちがう はたけ 20こでも テストするよ！",
      "en": "The basket 🧺 holds only 5. Count with \"harvested\" and stop at exactly 5. Your program is tested on 20 farms where the ripe spots change!"
     },
     "hint": {
      "ja": "とれた かず を 0 に する → とれた かず が 5 より すくない あいだ くりかえす（すすむ → もし みが なっていたら：とる → とれた かず を 1 ふやす）",
      "en": "set harvested to 0 → repeat while harvested < 5 (forward → if ripe: harvest → add 1 to harvested)"
     },
     "goal": {
      "ja": "へんすうで かぞえて とめよう",
      "en": "Count with a variable and stop"
     },
     "point": {
      "ja": "とった たびに 1 ふやし、5に なったら くりかえしが おわる。",
      "en": "Add 1 each time you harvest; the loop ends when it reaches 5."
     },
     "mistake": {
      "ja": "「7かい くりかえす」だけだと、みが 6こ いじょう ある はたけで かごが いっぱいに なる。",
      "en": "“Repeat 7” alone overfills the basket on farms with 6 or more ripe plants."
     },
     "video": {
      "ja": "videos/ja/farm-07.mp4",
      "en": "videos/en/farm-07.mp4"
     }
    }
   ]
  },
  {
   "key": "craft",
   "file": "craft.html",
   "icon": "🧱",
   "name": {
    "ja": "こわして つくる ぼうけん",
    "en": "Break & Build Quest"
   },
   "intro": {
    "ja": "いしを こわして もち、みずに おいて はしを かけます。「もっている かず」を かんがえながら てじゅんを くみたてます。",
    "en": "Break stone to hold blocks, and place them on water to make bridges. Plan while keeping track of how many blocks you have."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/craft1.png",
      "en": "images/answers/en/craft1.png"
     },
     "video": {
      "ja": "videos/ja/craft-01.mp4",
      "en": "videos/en/craft-01.mp4"
     },
     "title": {
      "ja": "ステージ1　こわして すすもう",
      "en": "Stage 1: Break and go"
     },
     "text": {
      "ja": "いしブロックが じゃまを しているよ。「⛏ まえの ブロックを こわす」で こわして、たからばこまで すすもう！",
      "en": "A stone block is in the way. Break it with \"⛏ break the block in front\", then go to the treasure chest!"
     },
     "hint": {
      "ja": "1マス すすむ → こわす → 3マス すすむ",
      "en": "Forward 1 → break → forward 3"
     },
     "goal": {
      "ja": "「こわす」を つかおう",
      "en": "Use “break”"
     },
     "point": {
      "ja": "まえの いしを こわすと、すすめる みちに なるよ。",
      "en": "Break the stone in front, and it becomes a path."
     },
     "mistake": {
      "ja": "こわさずに すすむと、いしに ぶつかるよ。",
      "en": "Moving without breaking bumps into the stone."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "count"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/craft2.png",
      "en": "images/answers/en/craft2.png"
     },
     "video": {
      "ja": "videos/ja/craft-02.mp4",
      "en": "videos/en/craft-02.mp4"
     },
     "title": {
      "ja": "ステージ2　はしを かけよう",
      "en": "Stage 2: Build a bridge"
     },
     "text": {
      "ja": "みずが あるよ。はしを つくるには ブロックが ひつよう。まず いしを こわすと、ブロックが 1こ もてるよ！",
      "en": "There is water ahead. You need a block to make a bridge. Break the stone first — then you will have a block!"
     },
     "hint": {
      "ja": "こわす → すすむ → おく → 3マス すすむ",
      "en": "Break → forward → place → forward 3"
     },
     "goal": {
      "ja": "こわす → もつ → おく",
      "en": "Break → hold → place"
     },
     "point": {
      "ja": "さいしょは ブロックを もっていない。さきに こわしてから おこう。",
      "en": "You start with no blocks. Break first, then place."
     },
     "mistake": {
      "ja": "さきに「おく」と、ブロックを もっていなくて しっぱい。",
      "en": "Placing first fails because you have no blocks yet."
     }
    },
    {
     "n": 3,
     "tags": [
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/craft3.png",
      "en": "images/answers/en/craft3.png"
     },
     "video": {
      "ja": "videos/ja/craft-03.mp4",
      "en": "videos/en/craft-03.mp4"
     },
     "title": {
      "ja": "ステージ3　くりかえして こわそう",
      "en": "Stage 3: Break with a loop"
     },
     "text": {
      "ja": "いしブロックが ならんでいるよ。「こわす → すすむ」を くりかえしで まとめよう。",
      "en": "Stone blocks in a row! Put \"break → move\" into a loop."
     },
     "hint": {
      "ja": "「3かい くりかえす（こわす → すすむ）」→「すすむ」",
      "en": "\"repeat 3 (break → move forward)\" → \"move forward\""
     },
     "goal": {
      "ja": "くりかえしで こわそう",
      "en": "Break with a loop"
     },
     "point": {
      "ja": "「こわす → すすむ」を 3かい くりかえしたね。",
      "en": "You repeated “break → move” 3 times."
     },
     "mistake": {
      "ja": "「すすむ」を さきに すると いしに ぶつかる。「こわす」が さきだよ。",
      "en": "Moving first bumps into stone. Break first."
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "count"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/craft4.png",
      "en": "images/answers/en/craft4.png"
     },
     "video": {
      "ja": "videos/ja/craft-04.mp4",
      "en": "videos/en/craft-04.mp4"
     },
     "title": {
      "ja": "ステージ4　ながい はし",
      "en": "Stage 4: A long bridge"
     },
     "text": {
      "ja": "ブロックを 3こ もっているよ。かわに ながい はしを つくろう。",
      "en": "You have 3 blocks. Make a long bridge over the river."
     },
     "hint": {
      "ja": "「3かい くりかえす（おく → すすむ）」→「すすむ」",
      "en": "\"repeat 3 (place → move forward)\" → \"move forward\""
     },
     "goal": {
      "ja": "もっている かずを つかいきろう",
      "en": "Use up the blocks you have"
     },
     "point": {
      "ja": "3こ もっていたから、3かい おくと ちょうど 0こ。",
      "en": "You had 3 blocks. After placing 3, you have exactly 0."
     },
     "mistake": {
      "ja": "おく まえに すすむと、みずに おちるよ。",
      "en": "Moving before placing drops you into the water."
     }
    },
    {
     "n": 5,
     "tags": [
      "if",
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/craft5.png",
      "en": "images/answers/en/craft5.png"
     },
     "video": {
      "ja": "videos/ja/craft-05.mp4",
      "en": "videos/en/craft-05.mp4"
     },
     "title": {
      "ja": "ステージ5　もし いしが あったら",
      "en": "Stage 5: If there is stone"
     },
     "text": {
      "ja": "いしが ある ところと ない ところが あるよ。ない ところで こわそうと すると しっぱい！「もし」で しらべよう。",
      "en": "Some squares have stone and some don't. Breaking where there is no stone is a mistake! Use \"if\" to check first."
     },
     "hint": {
      "ja": "「4かい くりかえす：もし まえが いしブロック だったら こわす → すすむ」",
      "en": "\"repeat 4: if the front is a stone block, break it → move forward\""
     },
     "goal": {
      "ja": "しらべてから こわそう（もし）",
      "en": "Check first, then break (if)"
     },
     "point": {
      "ja": "いしが ある ときだけ こわす。ない ところで こわすと しっぱい！",
      "en": "Break only when there is stone. Breaking where there is none is a mistake!"
     },
     "mistake": {
      "ja": "いしが ない ときにも こわそうと すると しっぱい。",
      "en": "Trying to break when there is no stone fails."
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "count"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/craft6.png",
      "en": "images/answers/en/craft6.png"
     },
     "video": {
      "ja": "videos/ja/craft-06.mp4",
      "en": "videos/en/craft-06.mp4"
     },
     "title": {
      "ja": "ステージ6　いしと みず",
      "en": "Stage 6: Stone and water"
     },
     "text": {
      "ja": "いしと みずが まざっているよ。いしは こわす、みずには おく。こわすと ブロックが ふえて、おくと へるよ。もっている かずに ちゅうい！",
      "en": "Stone and water are mixed. Break stone, bridge water. Breaking stone gives you a block, and placing one uses it up. Watch how many you have!"
     },
     "hint": {
      "ja": "4かい くりかえす：もし いしなら こわす ／ もし みずなら おく ／ すすむ",
      "en": "Repeat 4 times: if stone → break / if water → place / move forward"
     },
     "goal": {
      "ja": "いしと みず、2つの「もし」",
      "en": "Stone and water: two “if”s"
     },
     "point": {
      "ja": "こわすと ふえて、おくと へる。0 → 1 → 0 → 1 だね。",
      "en": "Breaking adds one, placing uses one: 0 → 1 → 0 → 1."
     },
     "mistake": {
      "ja": "「もし みず」の しらべを わすれると、みずに おちるよ。",
      "en": "Forgetting to check for water makes you fall in."
     }
    },
    {
     "n": 7,
     "tags": [
      "if",
      "until",
      "nest"
     ],
     "limit": 8,
     "img": {
      "ja": "images/answers/craft7.png",
      "en": "images/answers/en/craft7.png"
     },
     "video": {
      "ja": "videos/ja/craft-07.mp4",
      "en": "videos/en/craft-07.mp4"
     },
     "title": {
      "ja": "ステージ7　うずまきの どうくつ",
      "en": "Stage 7: Spiral cave"
     },
     "text": {
      "ja": "いしと みずの ある うずまきの どうくつ。「ゴールに つくまで くりかえす」で、まえを しらべながら すすもう。",
      "en": "A spiral cave full of stone and water. Use \"repeat until goal\" and decide what to do by checking the front."
     },
     "hint": {
      "ja": "くりかえしの なかで：もし いしなら こわす ／ もし みずなら おく ／ もし すすめる みちなら すすむ、そうでなければ みぎを むく",
      "en": "Inside the loop: if stone → break / if water → place / if the front is an open path → move, else turn right"
     },
     "goal": {
      "ja": "まえを しらべながら すすもう",
      "en": "Check the front as you go"
     },
     "point": {
      "ja": "いし なら こわす、みず なら おく、すすめたら すすむ、だめなら みぎ！",
      "en": "Stone? Break. Water? Place. Open? Move. Otherwise, turn right!"
     },
     "mistake": {
      "ja": "かたい いわ（くろ）は こわせない。すすめない ときは みぎを むこう。",
      "en": "Hard dark rock cannot be broken. If you cannot move, turn right."
     }
    }
   ]
  },
  {
   "key": "pydraw",
   "file": "python-draw.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで おえかき",
    "en": "Python Drawing"
   },
   "intro": {
    "ja": "おえかきを Python で。forward(80)・right(60) のように () の なかに かずを かき、for i in range(10, 201, 10): の へんすうや 360 / n の けいさんも つかって、お手本と おなじ かたちを かく。",
    "en": "Drawing with Python. Write numbers inside () like forward(80) and right(60), and use variables (for i in range(10, 201, 10):) and math (360 / n) to match the model."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "loop",
      "angle",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(6):\n    forward(80)\n    right(60)",
     "video": {
      "ja": "videos/ja/pydraw-01.mp4",
      "en": "videos/en/pydraw-01.mp4"
     },
     "title": {
      "ja": "① 六角形（ろっかくけい） ★",
      "en": "① Hexagon ★"
     },
     "text": {
      "ja": "forward(80) で 80ほ すすみ、right(60) で 60ど まわる。これを 6かい くりかえして 六角形を かこう。",
      "en": "forward(80) moves 80 steps and right(60) turns 60 degrees. Repeat them 6 times to draw a hexagon."
     },
     "hint": {
      "ja": "for i in range(6): の なかに forward(80) と right(60)。360 ÷ 6 = 60",
      "en": "Put forward(80) and right(60) inside for i in range(6):. 360 ÷ 6 = 60"
     },
     "goal": {
      "ja": "for で 正多角形を かこう",
      "en": "Draw a regular polygon with for"
     },
     "point": {
      "ja": "forward() と right() の () の なかに かずを かく。for の なかの 2ぎょうを 6かい くりかえすよ。",
      "en": "Write numbers inside forward() and right(). The 2 lines inside for repeat 6 times."
     },
     "mistake": {
      "ja": "right(60) の じさげを わすれると、まわるのが 1かいだけに なって まっすぐな せんに なるよ。",
      "en": "If right(60) is not indented, it turns only once and draws a straight line."
     }
    },
    {
     "n": 2,
     "tags": [
      "loop",
      "angle",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(5):\n    forward(150)\n    right(144)",
     "video": {
      "ja": "videos/ja/pydraw-02.mp4",
      "en": "videos/en/pydraw-02.mp4"
     },
     "title": {
      "ja": "② ほし ★★",
      "en": "② Star ★★"
     },
     "text": {
      "ja": "1つの せんが 150ほの ほしを かこう。forward(150) と right(144) を 5かい くりかえすよ。",
      "en": "Draw a star with lines of 150 steps: repeat forward(150) and right(144) 5 times."
     },
     "hint": {
      "ja": "カメは 2しゅう（720ど）まわるよ。720 ÷ 5 = 144",
      "en": "The turtle turns around twice (720 degrees). 720 ÷ 5 = 144"
     },
     "goal": {
      "ja": "2しゅう まわる かくどを かんがえよう",
      "en": "Think about turning around twice"
     },
     "point": {
      "ja": "5かいで 720ど（2しゅう）まわるから、1かいは 720 ÷ 5 = 144 ど。",
      "en": "5 turns make 720 degrees (twice around), so each turn is 720 ÷ 5 = 144."
     },
     "mistake": {
      "ja": "right(72)（360 ÷ 5）に すると、ほしでは なく 五角形に なるよ。",
      "en": "right(72) (360 ÷ 5) makes a pentagon, not a star."
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "angle",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(36):\n    forward(10)\n    right(10)",
     "video": {
      "ja": "videos/ja/pydraw-03.mp4",
      "en": "videos/en/pydraw-03.mp4"
     },
     "title": {
      "ja": "③ まる ★★",
      "en": "③ Circle ★★"
     },
     "text": {
      "ja": "forward(10) と right(10) を くりかえして まるを かこう。",
      "en": "Draw a circle by repeating forward(10) and right(10)."
     },
     "hint": {
      "ja": "1しゅうは 360ど。360 ÷ 10 = 36 だから range(36)",
      "en": "One full turn is 360 degrees. 360 ÷ 10 = 36, so use range(36)."
     },
     "goal": {
      "ja": "みじかい 直線で まるを つくろう",
      "en": "Make a circle from short lines"
     },
     "point": {
      "ja": "10ど ずつ 36かい まわると 360ど。ちいさな せんを たくさん つなぐと まるに 見えるよ。",
      "en": "36 turns of 10 degrees make 360. Many short lines look like a circle."
     },
     "mistake": {
      "ja": "range(35) だと まるが すこし あいて しまう。360 ÷ 10 = 36 を たしかめよう。",
      "en": "range(35) leaves a small gap. Check 360 ÷ 10 = 36."
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "nest",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    for k in range(4):\n        forward(60)\n        right(90)\n    right(90)",
     "video": {
      "ja": "videos/ja/pydraw-04.mp4",
      "en": "videos/en/pydraw-04.mp4"
     },
     "title": {
      "ja": "④ まど ★★★",
      "en": "④ Window ★★★"
     },
     "text": {
      "ja": "1つの へんが 60ほの しかくを 4つ くっつけて、まどを かこう。for の なかに for を いれるよ。",
      "en": "Draw 4 squares (sides of 60 steps) to make a window. Put a for loop inside a for loop."
     },
     "hint": {
      "ja": "そとの for で 4かい：なかの for k in range(4): で しかくを かいて、そのあと right(90)。",
      "en": "Outer loop 4 times: the inner for k in range(4): draws a square, then right(90)."
     },
     "goal": {
      "ja": "for の なかに for を いれよう",
      "en": "Put a for inside a for"
     },
     "point": {
      "ja": "なかの for は スペース 8つ じさげ。しかくを かいたら、そとの for の なかで right(90)。",
      "en": "The inner for is indented 8 spaces. After a square, right(90) inside the outer for."
     },
     "mistake": {
      "ja": "さいごの right(90) を なかの for と おなじ ふかさに すると、しかくが かさなって 1つに みえるよ。",
      "en": "If the last right(90) is at the inner for’s depth, the squares overlap and look like one."
     }
    },
    {
     "n": 5,
     "tags": [
      "loop",
      "nest",
      "angle",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(6):\n    for k in range(36):\n        forward(5)\n        right(10)\n    right(60)",
     "video": {
      "ja": "videos/ja/pydraw-05.mp4",
      "en": "videos/en/pydraw-05.mp4"
     },
     "title": {
      "ja": "⑤ はな ★★★",
      "en": "⑤ Flower ★★★"
     },
     "text": {
      "ja": "まる（forward(5) と right(10) を 36かい）を、60どずつ まわしながら 6こ かいて はなに しよう。",
      "en": "Draw 6 circles (forward(5) and right(10), 36 times), turning 60 degrees between them, to make a flower."
     },
     "hint": {
      "ja": "for i in range(6): → なかで for k in range(36): forward(5) と right(10) → right(60)",
      "en": "for i in range(6): → for k in range(36): forward(5), right(10) → right(60)"
     },
     "goal": {
      "ja": "いれこ ＋ くるっと まわす",
      "en": "Nesting + turning around"
     },
     "point": {
      "ja": "まる 1こが なかの for。そとの for で 360 ÷ 6 = 60 ど まわしながら 6かい。",
      "en": "One circle is the inner for. The outer for turns 360 ÷ 6 = 60 degrees, 6 times."
     },
     "mistake": {
      "ja": "まわす かくどが 60 で ないと、はなびらが かたよるよ。",
      "en": "If the turn is not 60, the petals are uneven."
     }
    },
    {
     "n": 6,
     "tags": [
      "var",
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(10, 201, 10):\n    forward(i)\n    right(90)",
     "video": {
      "ja": "videos/ja/pydraw-06.mp4",
      "en": "videos/en/pydraw-06.mp4"
     },
     "title": {
      "ja": "⑥ しかくい うずまき ★★★★",
      "en": "⑥ Square spiral ★★★★"
     },
     "text": {
      "ja": "for i in range(10, 201, 10): で i を 10, 20, 30 … 200 と ふやしながら、forward(i) と right(90) で うずまきを かこう。",
      "en": "Use for i in range(10, 201, 10): so i becomes 10, 20, 30 … 200, and draw a spiral with forward(i) and right(90)."
     },
     "hint": {
      "ja": "range(はじめ, おわり, ふやす かず)。おわりの かずは ふくまないので 201 に するよ。",
      "en": "range(start, end, step). The end number is not included, so use 201."
     },
     "goal": {
      "ja": "へんすう i を ながさに つかおう",
      "en": "Use the variable i as the length"
     },
     "point": {
      "ja": "range(10, 201, 10) は 10, 20, … 200。おわりの かずは ふくまない ので 201 に する。forward(i) で だんだん ながく。",
      "en": "range(10, 201, 10) gives 10, 20, … 200. The end is not included, so use 201. forward(i) gets longer each time."
     },
     "mistake": {
      "ja": "range(10, 200, 10) だと 190 で おわって しまうよ。",
      "en": "range(10, 200, 10) stops at 190."
     }
    },
    {
     "n": 7,
     "tags": [
      "var",
      "math",
      "nest",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for n in range(3, 9):\n    for i in range(n):\n        forward(50)\n        right(360 / n)",
     "video": {
      "ja": "videos/ja/pydraw-07.mp4",
      "en": "videos/en/pydraw-07.mp4"
     },
     "title": {
      "ja": "⑦ ならんだ たかくけい ★★★★",
      "en": "⑦ Polygons in a row ★★★★"
     },
     "text": {
      "ja": "for n in range(3, 9): で n を 3〜8 に かえながら、n かくけい（1つの へんは 50ほ）を おなじ ばしょから かこう。",
      "en": "Use for n in range(3, 9): to change n from 3 to 8, and draw an n-sided shape (sides of 50 steps) from the same spot."
     },
     "hint": {
      "ja": "なかで for i in range(n): forward(50) と right(360 / n)。/ は わりざん。",
      "en": "Inside, for i in range(n): forward(50) and right(360 / n). / means divide."
     },
     "goal": {
      "ja": "へんすう と わりざん",
      "en": "Variables and division"
     },
     "point": {
      "ja": "n かくけいの まわる かくどは 360 / n。range(3, 9) で n は 3〜8。",
      "en": "An n-sided shape turns 360 / n. range(3, 9) gives n = 3 to 8."
     },
     "mistake": {
      "ja": "360 // n（きりすて）は ブロックに できないよ。わりざんは / を つかおう。",
      "en": "360 // n (floor division) has no block. Use / for division."
     }
    },
    {
     "n": 8,
     "tags": [
      "seq",
      "decomp",
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(6):\n    forward(80)\n    back(30)\n    left(45)\n    forward(25)\n    back(25)\n    right(90)\n    forward(25)\n    back(25)\n    left(45)\n    back(50)\n    right(60)",
     "video": {
      "ja": "videos/ja/pydraw-08.mp4",
      "en": "videos/en/pydraw-08.mp4"
     },
     "title": {
      "ja": "⑧ ゆきの けっしょう ★★★★★",
      "en": "⑧ Snowflake ★★★★★"
     },
     "text": {
      "ja": "えだを 1本 かいて もとの ばしょに もどり、right(60)。これを 6かい くりかえして ゆきの けっしょうを かこう。",
      "en": "Draw one branch, come back, and right(60). Repeat this 6 times to draw a snowflake."
     },
     "hint": {
      "ja": "えだ：forward(80) → back(30) → left(45) → forward(25) → back(25) → right(90) → forward(25) → back(25) → left(45) → back(50)",
      "en": "Branch: forward(80) → back(30) → left(45) → forward(25) → back(25) → right(90) → forward(25) → back(25) → left(45) → back(50)"
     },
     "goal": {
      "ja": "てじゅんを わけて かんがえよう",
      "en": "Break the steps into parts"
     },
     "point": {
      "ja": "えだ 1本は 10ぎょう。もとの ばしょと むきに もどるので、right(60) で つぎの えだへ。",
      "en": "One branch is 10 lines. It returns to the start, so right(60) moves to the next branch."
     },
     "mistake": {
      "ja": "さいごの back(50) を わすれると、えだが ずれて いくよ。",
      "en": "Forgetting the last back(50) shifts each branch."
     }
    },
    {
     "n": 9,
     "tags": [
      "var",
      "math",
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(1, 51):\n    pen_color('random')\n    forward(i * 4)\n    right(144)",
     "video": {
      "ja": "videos/ja/pydraw-09.mp4",
      "en": "videos/en/pydraw-09.mp4"
     },
     "title": {
      "ja": "⑨ ほしの うずまき ★★★★★",
      "en": "⑨ Star spiral ★★★★★"
     },
     "text": {
      "ja": "for i in range(1, 51): で i を 1〜50 に して、forward(i * 4) と right(144)。pen_color('random') で いろを かえよう。",
      "en": "Use for i in range(1, 51): (i from 1 to 50), then forward(i * 4) and right(144). Change colors with pen_color('random')."
     },
     "hint": {
      "ja": "* は かけざん。すすむ ながさが 4ほずつ のびるよ。",
      "en": "* means multiply. The line gets 4 steps longer each time."
     },
     "goal": {
      "ja": "へんすう × けいさん ＋ かいてん",
      "en": "Variable × math + turning"
     },
     "point": {
      "ja": "すすむ ながさ i * 4 が 4ほ ずつ のびて、144ど まわると ほしの うずまきに なる。",
      "en": "The length i * 4 grows by 4 each time, and turning 144 makes a star spiral."
     },
     "mistake": {
      "ja": "range(1, 50) だと 49かいで おわる。50かい かくには range(1, 51)。",
      "en": "range(1, 50) stops after 49. Use range(1, 51) for 50 times."
     }
    }
   ]
  },
  {
   "key": "python",
   "file": "python.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで めいろ",
    "en": "Python Maze"
   },
   "intro": {
    "ja": "めいろを Python で とく。ブロックで くむと おなじ うごきの Python が したに でて、「🐍 Python」タブで じぶんで かきかえられる。forward() から、for・while・if・elif まで すすむ。",
    "en": "Solve the maze with Python. Blocks you build appear below as Python, and you can edit it in the “🐍 Python” tab. Go from forward() to for, while, if and elif."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nforward()\nforward()",
     "video": {
      "ja": "videos/ja/pymaze-01.mp4",
      "en": "videos/en/pymaze-01.mp4"
     },
     "title": {
      "ja": "ステージ1　まっすぐ すすもう",
      "en": "Stage 1: Go straight"
     },
     "text": {
      "ja": "forward() と かくと、たんけんかが 1マス すすむよ。ダイヤ 💎 まで すすもう。",
      "en": "Type forward() to move the explorer to the diamond 💎. One line moves one square."
     },
     "hint": {
      "ja": "forward() を 4ぎょう かこう。",
      "en": "Write forward() 4 times, one per line."
     },
     "goal": {
      "ja": "Python の めいれいを 1ぎょうずつ かこう",
      "en": "Write Python commands one line at a time"
     },
     "point": {
      "ja": "Python は うえの ぎょうから じゅんばんに うごく。ブロックの「まえに すすむ」＝ forward()",
      "en": "Python runs from the top line down. The “move forward” block = forward()"
     },
     "mistake": {
      "ja": "「()」を わすれて forward だけに すると エラーに なるよ。",
      "en": "Writing forward without “()” causes an error."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nturn_right()\nforward()\nforward()",
     "video": {
      "ja": "videos/ja/pymaze-02.mp4",
      "en": "videos/en/pymaze-02.mp4"
     },
     "title": {
      "ja": "ステージ2　まがってみよう",
      "en": "Stage 2: Let's turn"
     },
     "text": {
      "ja": "turn_right() で みぎを、turn_left() で ひだりを むくよ。むいても マスは うごかないよ。",
      "en": "turn_right() turns right, turn_left() turns left. Turning does not move you."
     },
     "hint": {
      "ja": "forward() を 2かい → turn_right() → forward() を 2かい",
      "en": "forward() ×2 → turn_right() → forward() ×2"
     },
     "goal": {
      "ja": "むきを かえる めいれいを つかおう",
      "en": "Use commands that change direction"
     },
     "point": {
      "ja": "むきを かえても マスは うごかない。「_」（アンダーバー）も わすれずに。",
      "en": "Turning does not move you. Don’t forget the “_” (underscore)."
     },
     "mistake": {
      "ja": "turn right（スペース）や Turn_right（おおもじ）は ちがう なまえに なるよ。",
      "en": "“turn right” (space) or “Turn_right” (capital) are different names."
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    forward()\nturn_right()\nfor i in range(4):\n    forward()",
     "video": {
      "ja": "videos/ja/pymaze-03.mp4",
      "en": "videos/en/pymaze-03.mp4"
     },
     "title": {
      "ja": "ステージ3　for で くりかえそう",
      "en": "Stage 3: Repeat with for"
     },
     "text": {
      "ja": "「for i in range(4):」と かくと、したの ぎょうを 4かい くりかえすよ。くりかえす ぎょうは スペース 4つ じさげ しよう。",
      "en": "“for i in range(4):” repeats the lines under it 4 times. Indent those lines with 4 spaces!"
     },
     "hint": {
      "ja": "for i in range(4): → （じさげ）forward() → turn_right() → もう いちど おなじ くりかえし",
      "en": "for i in range(4): → forward() (indented) → turn_right() → the same loop again"
     },
     "goal": {
      "ja": "for と じさげで くりかえしを かこう",
      "en": "Write a loop with for and indentation"
     },
     "point": {
      "ja": "「:」の つぎの ぎょうを じさげ すると、その ぎょうが くりかえしの なかみ に なる。じさげを もどすと くりかえしの そと。",
      "en": "Lines indented after “:” are inside the loop. Un-indent to leave the loop."
     },
     "mistake": {
      "ja": "さいごの「:」を わすれる。turn_right() まで じさげ すると、まがる のも 4かい くりかえして しまう。",
      "en": "Forgetting the final “:”. Indenting turn_right() too makes it turn 4 times."
     }
    },
    {
     "n": 4,
     "tags": [
      "if",
      "until",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if is_open('front'):\n        forward()\n    else:\n        turn_right()",
     "video": {
      "ja": "videos/ja/pymaze-04.mp4",
      "en": "videos/en/pymaze-04.mp4"
     },
     "title": {
      "ja": "ステージ4　while と if",
      "en": "Stage 4: while and if"
     },
     "text": {
      "ja": "「while not at_goal():」で ゴールまで くりかえし、「if is_open('front'):」で まえが あいているか しらべよう。だめなら else の なかが うごくよ。",
      "en": "Repeat with “while not at_goal():” and decide with “if is_open('front'):”. else runs when the front is blocked."
     },
     "hint": {
      "ja": "while not at_goal(): → if is_open('front'): forward() → else: turn_right()",
      "en": "while not at_goal(): → if is_open('front'): forward() → else: turn_right()"
     },
     "goal": {
      "ja": "while と if / else を くみあわせよう",
      "en": "Combine while with if / else"
     },
     "point": {
      "ja": "not は「〜でない」。while not at_goal() ＝「ゴールに ついていない あいだ くりかえす」。",
      "en": "not means “is not”. while not at_goal() = “repeat while you are not at the goal”."
     },
     "mistake": {
      "ja": "if と else の じさげが ずれると エラーに なるよ。else: は if と おなじ ふかさに かこう。",
      "en": "Misaligned if/else causes an error. Write else: at the same depth as if."
     }
    },
    {
     "n": 5,
     "tags": [
      "if",
      "until",
      "nest",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if is_open('front'):\n        forward()\n    elif is_open('right'):\n        turn_right()\n    else:\n        turn_left()",
     "video": {
      "ja": "videos/ja/pymaze-05.mp4",
      "en": "videos/en/pymaze-05.mp4"
     },
     "title": {
      "ja": "ステージ5　elif で 3つに わけよう",
      "en": "Stage 5: Three choices with elif"
     },
     "text": {
      "ja": "Python には elif（そうでなくて もし）が あるよ。まえ → みぎ の じゅんに しらべて、どちらも だめなら ひだりを むこう。",
      "en": "Python has elif (“else if”). Check the front, then the right, and otherwise turn left."
     },
     "hint": {
      "ja": "if is_open('front'): … elif is_open('right'): … else: …",
      "en": "if is_open('front'): … elif is_open('right'): … else: …"
     },
     "goal": {
      "ja": "elif で 3つの ばあいに わけよう",
      "en": "Split into three cases with elif"
     },
     "point": {
      "ja": "elif は「そうでなくて もし」。ブロックで「そうでなければ」の なかに「もし」を いれると、Python では elif に なるよ。",
      "en": "elif means “else if”. Putting an “if” block inside “else” becomes elif in Python."
     },
     "mistake": {
      "ja": "elif を else if と かくと Python では エラー。じゅんばんを かえると ちがう みちに すすむよ。",
      "en": "Writing “else if” is an error in Python. Changing the order takes a different path."
     }
    }
   ]
  },
  {
   "key": "pyspace",
   "file": "python-space.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで うちゅう",
    "en": "Python Space"
   },
   "intro": {
    "ja": "ほしあつめを Python で。pick_up()・has_star()・mission_done() を つかって、ほしを ぜんぶ ひろって ロケットへ。",
    "en": "Star hunting with Python. Use pick_up(), has_star() and mission_done() to collect every star and reach the rocket."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\npick_up()\nforward()\nforward()",
     "video": {
      "ja": "videos/ja/pyspace-01.mp4",
      "en": "videos/en/pyspace-01.mp4"
     },
     "title": {
      "ja": "ステージ1　ほしを ひろおう",
      "en": "Stage 1: Pick up a star"
     },
     "text": {
      "ja": "ほし ⭐ の マスで pick_up() を つかって ひろってから、ロケット 🚀 まで すすもう。",
      "en": "Pick up the star ⭐ with pick_up(), then go to the rocket 🚀. pick_up() works only on a star square."
     },
     "hint": {
      "ja": "forward() を 2かい → pick_up() → forward() を 2かい",
      "en": "forward() ×2 → pick_up() → forward() ×2"
     },
     "goal": {
      "ja": "pick_up() を つかおう",
      "en": "Use pick_up()"
     },
     "point": {
      "ja": "pick_up() は いま いる マスの ほしを ひろう めいれい。ほしを ぜんぶ ひろってから ロケットへ！",
      "en": "pick_up() picks up the star on your square. Collect them all, then go to the rocket!"
     },
     "mistake": {
      "ja": "pickup() や pick up() と かくと NameError。「_」を わすれずに。",
      "en": "Writing pickup() or pick up() causes a NameError. Don’t forget the “_”."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\npick_up()\nforward()\nturn_right()\nforward()\npick_up()\nforward()",
     "video": {
      "ja": "videos/ja/pyspace-02.mp4",
      "en": "videos/en/pyspace-02.mp4"
     },
     "title": {
      "ja": "ステージ2　まがって あつめよう",
      "en": "Stage 2: Turn and collect"
     },
     "text": {
      "ja": "ほしが 2こ あるよ。みちが まがる ところで turn_right() を つかおう。",
      "en": "There are 2 stars. Use turn_right() where the path turns."
     },
     "hint": {
      "ja": "forward() ×2 と pick_up() → forward() → turn_right() → forward() と pick_up() → forward()",
      "en": "forward() ×2, pick_up() → forward() → turn_right() → forward(), pick_up() → forward()"
     },
     "goal": {
      "ja": "まがって じゅんばんに あつめよう",
      "en": "Turn and collect in order"
     },
     "point": {
      "ja": "turn_right() は その ばで むきを かえるだけ。まがる ばしょと ひろう ばしょの じゅんばんが だいじ。",
      "en": "turn_right() only changes direction. The order of turning and picking up matters."
     },
     "mistake": {
      "ja": "ほしの ない マスで pick_up() すると しっぱい。どの マスで ひろうか たしかめよう。",
      "en": "pick_up() on an empty square fails. Check which square has the star."
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(3):\n    forward()\n    pick_up()\nforward()",
     "video": {
      "ja": "videos/ja/pyspace-03.mp4",
      "en": "videos/en/pyspace-03.mp4"
     },
     "title": {
      "ja": "ステージ3　for で あつめよう",
      "en": "Stage 3: Collect with for"
     },
     "text": {
      "ja": "ほしが ならんでいるよ。「forward() → pick_up()」を for で くりかえそう。くりかえす ぎょうは スペース 4つ じさげ。",
      "en": "The stars are in a row. Repeat “forward() → pick_up()” with for. Indent the lines inside the loop by 4 spaces."
     },
     "hint": {
      "ja": "for i in range(3): → （じさげ）forward() と pick_up() → さいごに forward()",
      "en": "for i in range(3): → (indented) forward() and pick_up() → forward()"
     },
     "goal": {
      "ja": "for で くりかえそう",
      "en": "Repeat with for"
     },
     "point": {
      "ja": "for の なかに 2ぎょう いれるには、どちらも スペース 4つ じさげ する。さいごの forward() は じさげ しない。",
      "en": "To put 2 lines inside for, indent both by 4 spaces. The last forward() is not indented."
     },
     "mistake": {
      "ja": "pick_up() の じさげを わすれると、ひろうのが 1かいだけに なるよ。",
      "en": "If you forget to indent pick_up(), it runs only once."
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    forward()\n    turn_right()\n    forward()\n    pick_up()\n    turn_left()",
     "video": {
      "ja": "videos/ja/pyspace-04.mp4",
      "en": "videos/en/pyspace-04.mp4"
     },
     "title": {
      "ja": "ステージ4　ほしの かいだん",
      "en": "Stage 4: Star stairs"
     },
     "text": {
      "ja": "かいだんで くりかえす うごきの セットを みつけて、ぜんぶ for の なかに いれよう。",
      "en": "Find the set of moves that repeats on the stairs and put all of it inside the for loop."
     },
     "hint": {
      "ja": "for i in range(4): の なかに forward() → turn_right() → forward() → pick_up() → turn_left()",
      "en": "for i in range(4): forward(), turn_right(), forward(), pick_up(), turn_left()"
     },
     "goal": {
      "ja": "くりかえす セットを みつけよう",
      "en": "Find the set that repeats"
     },
     "point": {
      "ja": "5ぎょうの セットを まるごと for の なかへ。4かいめの とちゅうで ロケットに つくと そこで おわるよ。",
      "en": "Put the whole 5-line set inside for. You reach the rocket during the 4th repeat, and it ends there."
     },
     "mistake": {
      "ja": "turn_left() を わすれると、むきが どんどん かわって いんせきに ぶつかるよ。",
      "en": "Forgetting turn_left() keeps changing your direction and you hit an asteroid."
     }
    },
    {
     "n": 5,
     "tags": [
      "if",
      "loop",
      "nest",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    forward()\n    if has_star():\n        pick_up()",
     "video": {
      "ja": "videos/ja/pyspace-05.mp4",
      "en": "videos/en/pyspace-05.mp4"
     },
     "title": {
      "ja": "ステージ5　if has_star():",
      "en": "Stage 5: if has_star():"
     },
     "text": {
      "ja": "ほしが ある マスと ない マスが あるよ。has_star() で いまの マスを しらべて、if で ほしが ある ときだけ ひろおう。",
      "en": "Some squares have stars and some don’t. has_star() checks the square you are on. Use if so you only pick up where there is a star."
     },
     "hint": {
      "ja": "for i in range(4): の なかで forward() → if has_star(): → （もっと じさげ）pick_up()",
      "en": "for i in range(4): forward() → if has_star(): → (indent more) pick_up()"
     },
     "goal": {
      "ja": "if で しらべてから うごこう",
      "en": "Check with if before you act"
     },
     "point": {
      "ja": "if の なかの ぎょうは、for より もう 1だん（ぜんぶで スペース 8つ）じさげ する。",
      "en": "Lines inside if are indented one more level (8 spaces in total)."
     },
     "mistake": {
      "ja": "if has_star() の さいごの「:」を わすれると SyntaxError。",
      "en": "Forgetting the “:” after if has_star() causes a SyntaxError."
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "until",
      "nest",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not mission_done():\n    if has_star():\n        pick_up()\n    if is_open('front'):\n        forward()\n    else:\n        turn_right()",
     "video": {
      "ja": "videos/ja/pyspace-06.mp4",
      "en": "videos/en/pyspace-06.mp4"
     },
     "title": {
      "ja": "ステージ6　while not mission_done():",
      "en": "Stage 6: while not mission_done():"
     },
     "text": {
      "ja": "うずまきの うちゅうに ほしが ちらばっているよ。「while not mission_done():」で くりかえして、しらべながら すすもう。",
      "en": "Stars are scattered around a spiral. Repeat with “while not mission_done():” and check as you go."
     },
     "hint": {
      "ja": "while の なかで：if has_star(): pick_up() → if is_open('front'): forward() → else: turn_right()",
      "en": "Inside while: if has_star(): pick_up() → if is_open('front'): forward() else: turn_right()"
     },
     "goal": {
      "ja": "while not mission_done(): で くりかえそう",
      "en": "Repeat with while not mission_done():"
     },
     "point": {
      "ja": "mission_done() は「ほしを ぜんぶ ひろって ロケットに ついた」ときに True に なる。not で「まだの あいだ」くりかえす。",
      "en": "mission_done() becomes True when you have every star and are at the rocket. not repeats “while it is not done yet”."
     },
     "mistake": {
      "ja": "2つの if を elif で つなぐと、ほしを ひろった ときに すすまなく なるよ（それでも クリアは できる）。",
      "en": "If you join the two ifs with elif, you will not move on the turn you pick up a star (it can still clear)."
     }
    }
   ]
  },
  {
   "key": "pyfarm",
   "file": "python-farm.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで はたけ",
    "en": "Python Farm"
   },
   "intro": {
    "ja": "はたけを Python で。plant()・water()・harvest()・is_ripe() に くわえて、def で じぶんの めいれいを つくり、へんすう count で かぞえます。",
    "en": "The farm in Python. Besides plant(), water(), harvest() and is_ripe(), make your own command with def and count with the variable count."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nplant()\nforward()\nplant()\nforward()\nplant()",
     "title": {
      "ja": "ステージ1　plant() で たねまき",
      "en": "Stage 1: Planting with plant()"
     },
     "text": {
      "ja": "forward() で すすんで、plant() で たねを まこう。3つの つちの マス ぜんぶに まくよ。",
      "en": "Move with forward() and plant a seed with plant() on all 3 soil squares."
     },
     "hint": {
      "ja": "forward() → plant() を 3かい",
      "en": "forward() → plant(), three times"
     },
     "goal": {
      "ja": "つちの マスで plant()",
      "en": "Use plant() on soil"
     },
     "point": {
      "ja": "forward() と plant() を 1ぎょうずつ じゅんばんに かく。",
      "en": "Write forward() and plant() one line at a time, in order."
     },
     "mistake": {
      "ja": "plant を Plant と かくと NameError（おおもじ・こもじは べつ）。",
      "en": "Writing Plant instead of plant causes a NameError (capitals matter)."
     },
     "video": {
      "ja": "videos/ja/pyfarm-01.mp4",
      "en": "videos/en/pyfarm-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nplant()\nwater()\nforward()\nplant()\nwater()\nforward()\nplant()\nwater()",
     "title": {
      "ja": "ステージ2　water() で みずやり",
      "en": "Stage 2: Watering with water()"
     },
     "text": {
      "ja": "たねに water() で みずを やると めが でるよ。plant() の あとに water() を かこう。",
      "en": "A sprout comes up when you water() a seed. Write plant() first, then water()."
     },
     "hint": {
      "ja": "forward() → plant() → water() を 3かい",
      "en": "forward() → plant() → water(), three times"
     },
     "goal": {
      "ja": "plant() の あとに water()",
      "en": "water() after plant()"
     },
     "point": {
      "ja": "plant() → water() の じゅん。ぎょうの じゅんばんが じっこうの じゅんばん。",
      "en": "plant() then water(). The order of the lines is the order they run."
     },
     "mistake": {
      "ja": "water() を さきに かくと「たねが まだ ないよ」で とまる。",
      "en": "Writing water() first stops with “There is no seed yet.”"
     },
     "video": {
      "ja": "videos/ja/pyfarm-02.mp4",
      "en": "videos/en/pyfarm-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(6):\n    forward()\n    plant()\n    water()",
     "title": {
      "ja": "ステージ3　for で 1れつ",
      "en": "Stage 3: One row with for"
     },
     "text": {
      "ja": "つちが 6マス ならんでいるよ。「forward() → plant() → water()」を for で くりかえそう。なかの ぎょうは スペース 4つ じさげ。",
      "en": "Six soil squares in a row. Repeat “forward() → plant() → water()” with for. Indent the lines inside by 4 spaces."
     },
     "hint": {
      "ja": "for i in range(6): → （じさげ）forward() と plant() と water()",
      "en": "for i in range(6): → (indented) forward(), plant(), water()"
     },
     "goal": {
      "ja": "for で 1れつ",
      "en": "One row with for"
     },
     "point": {
      "ja": "for の なかの 3ぎょうは スペース 4つ じさげ。",
      "en": "Indent the 3 lines inside for by 4 spaces."
     },
     "mistake": {
      "ja": "じさげ しない ぎょうは for の そとに なり、1かいしか うごかない。",
      "en": "A line without indent is outside the loop and runs only once."
     },
     "video": {
      "ja": "videos/ja/pyfarm-03.mp4",
      "en": "videos/en/pyfarm-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    forward()\n    plant()\n    water()\nforward()\nturn_right()\nforward()\nturn_right()\nfor i in range(4):\n    forward()\n    plant()\n    water()",
     "title": {
      "ja": "ステージ4　2れつの はたけ",
      "en": "Stage 4: Two rows"
     },
     "text": {
      "ja": "はしまで いったら ぐるっと まわって、となりの れつも うえよう。",
      "en": "At the end of the row, turn around and plant the next row too."
     },
     "hint": {
      "ja": "for i in range(4): … → forward() → turn_right() → forward() → turn_right() → for i in range(4): …",
      "en": "for (4) → forward(), turn_right(), forward(), turn_right() → for (4)"
     },
     "goal": {
      "ja": "for を 2つ つかおう",
      "en": "Use two for loops"
     },
     "point": {
      "ja": "1れつめの for → まわる 4ぎょう → 2れつめの for。",
      "en": "First for → 4 lines to turn → second for."
     },
     "mistake": {
      "ja": "まわる ぎょうを じさげ すると、まいかい まわって しまう。",
      "en": "Indenting the turning lines makes you turn every time."
     },
     "video": {
      "ja": "videos/ja/pyfarm-04.mp4",
      "en": "videos/en/pyfarm-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "func",
      "decomp",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "def plant_row():\n    for i in range(4):\n        forward()\n        plant()\n        water()\n\nplant_row()\nforward()\nturn_right()\nforward()\nturn_right()\nplant_row()\nforward()\nturn_left()\nforward()\nturn_left()\nplant_row()",
     "title": {
      "ja": "ステージ5　def で じぶんの めいれい",
      "en": "Stage 5: Your own command with def"
     },
     "text": {
      "ja": "3れつの はたけ。「def plant_row():」で じぶんの めいれいを つくって、plant_row() を 3かい つかおう。def は つかう ところより うえに かくよ。",
      "en": "Three rows! Make your own command with “def plant_row():” and call plant_row() 3 times. Write def above the place you use it."
     },
     "hint": {
      "ja": "def plant_row(): → （じさげ）for i in range(4): forward() plant() water()。そのあと plant_row() → まわる → plant_row() → まわる → plant_row()",
      "en": "def plant_row(): → (indented) for i in range(4): forward(), plant(), water(). Then plant_row() → turn → plant_row() → turn → plant_row()"
     },
     "goal": {
      "ja": "def で めいれいを つくろう",
      "en": "Make a command with def"
     },
     "point": {
      "ja": "def plant_row(): の なかに for を かき、plant_row() で 3かい よぶ。def は よぶ ところより うえに かく。",
      "en": "Put the for loop inside def plant_row(): and call plant_row() 3 times. Write def above where you call it."
     },
     "mistake": {
      "ja": "plant_row() を def より うえで よぶと NameError。def の さいごの「:」を わすれると SyntaxError。",
      "en": "Calling plant_row() above the def causes a NameError. Forgetting the “:” after def causes a SyntaxError."
     },
     "video": {
      "ja": "videos/ja/pyfarm-05.mp4",
      "en": "videos/en/pyfarm-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "loop",
      "nest",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(6):\n    forward()\n    if is_ripe():\n        harvest()\n    else:\n        water()",
     "title": {
      "ja": "ステージ6　if is_ripe(): と else:",
      "en": "Stage 6: if is_ripe(): and else:"
     },
     "text": {
      "ja": "is_ripe() で いまの マスに みが なっているか しらべられるよ。なっていたら harvest()、そうでなければ water()。",
      "en": "is_ripe() checks whether a 🍅 is ripe on your square. harvest() if it is, else water() the green plant."
     },
     "hint": {
      "ja": "for i in range(6): の なかで forward() → if is_ripe(): harvest() → else: water()",
      "en": "for i in range(6): forward() → if is_ripe(): harvest() → else: water()"
     },
     "goal": {
      "ja": "if と else で わけよう",
      "en": "Choose with if and else"
     },
     "point": {
      "ja": "if is_ripe(): の なかで harvest()、else: の なかで water()。",
      "en": "harvest() inside if is_ripe():, water() inside else:."
     },
     "mistake": {
      "ja": "else: の じさげを if と そろえないと IndentationError。",
      "en": "If else: is not lined up with if, you get an IndentationError."
     },
     "video": {
      "ja": "videos/ja/pyfarm-06.mp4",
      "en": "videos/en/pyfarm-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "var",
      "until",
      "count",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "count = 0\nwhile count < 5:\n    forward()\n    if is_ripe():\n        harvest()\n        count += 1",
     "title": {
      "ja": "ステージ7　while count < 5:",
      "en": "Stage 7: while count < 5:"
     },
     "text": {
      "ja": "かご 🧺 には 5こ しか はいらない。へんすう count で かぞえて、ちょうど 5こで とめよう。みの ばしょが ちがう はたけ 20こでも テストするよ！",
      "en": "The basket 🧺 holds only 5. Count with the variable count and stop at exactly 5. Tested on 20 farms where the ripe spots change!"
     },
     "hint": {
      "ja": "count = 0 → while count < 5: の なかで forward() → if is_ripe(): harvest() と count += 1",
      "en": "count = 0 → while count < 5: forward() → if is_ripe(): harvest() and count += 1"
     },
     "goal": {
      "ja": "へんすうで かぞえよう",
      "en": "Count with a variable"
     },
     "point": {
      "ja": "count = 0 から はじめ、とるたびに count += 1。while count < 5: で 5こで とまる。",
      "en": "Start with count = 0 and add count += 1 each harvest. while count < 5: stops at 5."
     },
     "mistake": {
      "ja": "count += 1 を if の そとに かくと、とらなくても かずが ふえる。",
      "en": "Writing count += 1 outside the if adds to the count even when you did not harvest."
     },
     "video": {
      "ja": "videos/ja/pyfarm-07.mp4",
      "en": "videos/en/pyfarm-07.mp4"
     }
    }
   ]
  },
  {
   "key": "pycraft",
   "file": "python-craft.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで こわす・おく",
    "en": "Python Break & Build"
   },
   "intro": {
    "ja": "こわす・おく を Python で。mine()・place()・front_is('stone') を つかって、いしを こわし、みずに はしを かける。elif で 3つ いじょうに わける。",
    "en": "Break & Build with Python. Use mine(), place() and front_is('stone') to break stone and bridge water. Split into 3 or more cases with elif."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nmine()\nforward()\nforward()\nforward()",
     "video": {
      "ja": "videos/ja/pycraft-01.mp4",
      "en": "videos/en/pycraft-01.mp4"
     },
     "title": {
      "ja": "ステージ1　こわして すすもう",
      "en": "Stage 1: Break and go"
     },
     "text": {
      "ja": "いしブロックが じゃまを しているよ。mine() で まえの ブロックを こわして、たからばこまで すすもう！",
      "en": "A stone block is in the way. mine() breaks the block in front of you. Break it and go to the treasure chest!"
     },
     "hint": {
      "ja": "forward() → mine() → forward() を 3かい",
      "en": "forward() → mine() → forward() ×3"
     },
     "goal": {
      "ja": "mine() を つかおう",
      "en": "Use mine()"
     },
     "point": {
      "ja": "mine() で まえの いしを こわすと、すすめる みちに なるよ。",
      "en": "mine() breaks the stone in front, and it becomes a path."
     },
     "mistake": {
      "ja": "いしの ない ところで mine() すると しっぱい。forward() を 1かい してから こわそう。",
      "en": "mine() where there is no stone fails. Move forward once before breaking."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "mine()\nforward()\nplace()\nforward()\nforward()\nforward()",
     "video": {
      "ja": "videos/ja/pycraft-02.mp4",
      "en": "videos/en/pycraft-02.mp4"
     },
     "title": {
      "ja": "ステージ2　はしを かけよう",
      "en": "Stage 2: Build a bridge"
     },
     "text": {
      "ja": "place() で まえに ブロックを おくよ。みずに おくと はしに なる。まず いしを こわして ブロックを てに いれよう！",
      "en": "place() puts a block in front of you. On water it becomes a bridge. Break the stone first to get a block!"
     },
     "hint": {
      "ja": "mine() → forward() → place() → forward() を 3かい",
      "en": "mine() → forward() → place() → forward() ×3"
     },
     "goal": {
      "ja": "mine() → place() の じゅんばん",
      "en": "The order: mine() → place()"
     },
     "point": {
      "ja": "さいしょは ブロックを もっていない。mine() で 1こ もってから place() で はしを かける。",
      "en": "You start with no blocks. mine() to get one, then place() to build a bridge."
     },
     "mistake": {
      "ja": "さきに forward() すると いしに ぶつかる。place() の まえに みずの てまえまで すすもう。",
      "en": "forward() first bumps into the stone. Move to just before the water before place()."
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(3):\n    mine()\n    forward()\nforward()",
     "video": {
      "ja": "videos/ja/pycraft-03.mp4",
      "en": "videos/en/pycraft-03.mp4"
     },
     "title": {
      "ja": "ステージ3　for で こわそう",
      "en": "Stage 3: Break with for"
     },
     "text": {
      "ja": "いしブロックが ならんでいるよ。「mine() → forward()」を for で くりかえそう。",
      "en": "Stone blocks in a row! Repeat “mine() → forward()” with for."
     },
     "hint": {
      "ja": "for i in range(3): の なかに mine() と forward() → さいごに forward()",
      "en": "for i in range(3): mine(), forward() → forward()"
     },
     "goal": {
      "ja": "for で こわそう",
      "en": "Break with for"
     },
     "point": {
      "ja": "「mine() → forward()」を 3かい。さいごの forward() は for の そと（じさげ しない）。",
      "en": "“mine() → forward()” 3 times. The last forward() is outside the for (not indented)."
     },
     "mistake": {
      "ja": "forward() を じさげ しないと、こわすのが 3かい つづいて しっぱい するよ。",
      "en": "If forward() is not indented, mine() runs 3 times in a row and fails."
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "count",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(3):\n    place()\n    forward()\nforward()",
     "video": {
      "ja": "videos/ja/pycraft-04.mp4",
      "en": "videos/en/pycraft-04.mp4"
     },
     "title": {
      "ja": "ステージ4　ながい はし",
      "en": "Stage 4: A long bridge"
     },
     "text": {
      "ja": "ブロックを 3こ もっているよ。「place() → forward()」を くりかえして ながい はしを つくろう。",
      "en": "You have 3 blocks. Repeat “place() → forward()” to make a long bridge."
     },
     "hint": {
      "ja": "for i in range(3): の なかに place() と forward() → さいごに forward()",
      "en": "for i in range(3): place(), forward() → forward()"
     },
     "goal": {
      "ja": "もっている かずを つかいきろう",
      "en": "Use up the blocks you have"
     },
     "point": {
      "ja": "3こ もっているから、3かい place() すると ちょうど 0こ。",
      "en": "You have 3 blocks, so after 3 place() calls you have exactly 0."
     },
     "mistake": {
      "ja": "range(4) に すると、4かいめの place() で ブロックが たりなくなるよ。",
      "en": "With range(4), the 4th place() runs out of blocks."
     }
    },
    {
     "n": 5,
     "tags": [
      "if",
      "loop",
      "nest",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    if front_is('stone'):\n        mine()\n    forward()",
     "video": {
      "ja": "videos/ja/pycraft-05.mp4",
      "en": "videos/en/pycraft-05.mp4"
     },
     "title": {
      "ja": "ステージ5　if front_is('stone'):",
      "en": "Stage 5: if front_is('stone'):"
     },
     "text": {
      "ja": "front_is('stone') で まえが いしブロックか しらべられるよ。if で いしの ときだけ こわそう。",
      "en": "front_is('stone') checks if the front is a stone block. Use if so you only break where there is stone."
     },
     "hint": {
      "ja": "for i in range(4): の なかで if front_is('stone'): → （じさげ）mine() → forward()",
      "en": "for i in range(4): if front_is('stone'): mine() → forward()"
     },
     "goal": {
      "ja": "if front_is('stone'): で しらべよう",
      "en": "Check with if front_is('stone'):"
     },
     "point": {
      "ja": "front_is('stone') は まえが いしなら True。if の なかは もう 1だん じさげ。",
      "en": "front_is('stone') is True if the front is stone. Indent one more level inside if."
     },
     "mistake": {
      "ja": "'stone' を \"stone\" と かいても OK。でも 'rock' など ちがう ことばは ValueError。",
      "en": "\"stone\" with double quotes is OK, but other words like 'rock' cause a ValueError."
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "loop",
      "nest",
      "count",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    if front_is('stone'):\n        mine()\n    elif front_is('water'):\n        place()\n    forward()",
     "video": {
      "ja": "videos/ja/pycraft-06.mp4",
      "en": "videos/en/pycraft-06.mp4"
     },
     "title": {
      "ja": "ステージ6　elif で いしと みず",
      "en": "Stage 6: Stone and water with elif"
     },
     "text": {
      "ja": "いしと みずが まざっているよ。いしなら mine()、そうでなくて みずなら（elif）place()。こわすと ブロックが ふえて、おくと へるよ。",
      "en": "Stone and water are mixed. If it is stone, mine(); elif it is water, place(). Breaking gives you a block, and placing uses one."
     },
     "hint": {
      "ja": "for i in range(4): の なかで if front_is('stone'): mine() → elif front_is('water'): place() → forward()",
      "en": "for i in range(4): if front_is('stone'): mine() / elif front_is('water'): place() / forward()"
     },
     "goal": {
      "ja": "elif で 2つの ばあいに わけよう",
      "en": "Split into two cases with elif"
     },
     "point": {
      "ja": "いし → mine()、そうでなくて みず → place()。こわすと 1こ ふえて、おくと 1こ へる（0 → 1 → 0 → 1）。",
      "en": "Stone → mine(), else if water → place(). Breaking adds one and placing uses one (0 → 1 → 0 → 1)."
     },
     "mistake": {
      "ja": "elif を else if と かくと SyntaxError。elif は if と おなじ ふかさに かこう。",
      "en": "Writing “else if” causes a SyntaxError. Write elif at the same depth as if."
     }
    },
    {
     "n": 7,
     "tags": [
      "if",
      "until",
      "nest",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if front_is('stone'):\n        mine()\n    elif front_is('water'):\n        place()\n    elif front_is('path'):\n        forward()\n    else:\n        turn_right()",
     "video": {
      "ja": "videos/ja/pycraft-07.mp4",
      "en": "videos/en/pycraft-07.mp4"
     },
     "title": {
      "ja": "ステージ7　うずまきの どうくつ",
      "en": "Stage 7: Spiral cave"
     },
     "text": {
      "ja": "「while not at_goal():」で くりかえして、まえを しらべて きめよう：いし → mine()、みず → place()、みち → forward()、どれでもなければ turn_right()。",
      "en": "Use “while not at_goal():” and decide by checking the front: stone → mine(), water → place(), path → forward(), otherwise turn_right()."
     },
     "hint": {
      "ja": "while not at_goal(): の なかで if front_is('stone') … elif front_is('water') … elif front_is('path') … else: turn_right()",
      "en": "while not at_goal(): if front_is('stone') … elif front_is('water') … elif front_is('path') … else: turn_right()"
     },
     "goal": {
      "ja": "まえを しらべながら すすもう",
      "en": "Check the front as you go"
     },
     "point": {
      "ja": "if・elif・elif・else で 4つの ばあいに わける。くりかえす たびに まえを しらべなおすよ。",
      "en": "if, elif, elif and else split it into 4 cases. You check the front again on every loop."
     },
     "mistake": {
      "ja": "かたい いわ（くろ）は front_is では 'stone' に ならない。すすめない ときは else で turn_right()。",
      "en": "Hard dark rock is not 'stone' for front_is. When you cannot move, else turns right."
     }
    }
   ]
  },
  {
   "key": "pymazejr",
   "file": "python-maze-junior.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで やじるし めいろ",
    "en": "Python Arrow Maze"
   },
   "intro": {
    "ja": "やじるしの めいろを Python で。up()・down()・left()・right() の 4つの めいれいと for を つかいます。",
    "en": "The Arrow Maze in Python. Use the four commands up(), down(), left(), right() and for."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "right()\nright()\nright()",
     "video": {
      "ja": "videos/ja/pymazejr-01.mp4",
      "en": "videos/en/pymazejr-01.mp4"
     },
     "title": {
      "ja": "ステージ1　right() で すすもう",
      "en": "Stage 1: Go with right()"
     },
     "text": {
      "ja": "right() と かくと みぎへ 1マス すすむよ。3ぎょう かいて ダイヤ 💎 まで いこう。",
      "en": "right() moves one square to the right. Write it 3 times, one per line, to reach the diamond 💎."
     },
     "hint": {
      "ja": "right() を 3ぎょう。",
      "en": "right() on 3 lines."
     },
     "goal": {
      "ja": "right() を かこう",
      "en": "Write right()"
     },
     "point": {
      "ja": "Python は 1ぎょうに 1つの めいれい。right() を 3ぎょう かくと 3マス すすむ。",
      "en": "Python has one command per line. Three lines of right() move 3 squares."
     },
     "mistake": {
      "ja": "「()」を わすれて right だけに すると SyntaxError。",
      "en": "Writing just right without “()” causes a SyntaxError."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "right()\ndown()\ndown()\ndown()\nright()\nright()",
     "video": {
      "ja": "videos/ja/pymazejr-02.mp4",
      "en": "videos/en/pymazejr-02.mp4"
     },
     "title": {
      "ja": "ステージ2　down() で したへ",
      "en": "Stage 2: Go down with down()"
     },
     "text": {
      "ja": "down() で したへ 1マス すすむよ。",
      "en": "down() moves one square down."
     },
     "hint": {
      "ja": "right() → down() を 3つ → right() を 2つ",
      "en": "right() → down() ×3 → right() ×2"
     },
     "goal": {
      "ja": "down() も つかおう",
      "en": "Use down() too"
     },
     "point": {
      "ja": "right() と down() を いく じゅんばんに かくよ。",
      "en": "Write right() and down() in the order you go."
     },
     "mistake": {
      "ja": "Down() のように おおもじに すると NameError。Python は おおもじと こもじを くべつするよ。",
      "en": "Down() with a capital letter causes a NameError. Python cares about capital letters."
     }
    },
    {
     "n": 3,
     "tags": [
      "seq",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "right()\ndown()\nright()\ndown()\nright()\ndown()",
     "video": {
      "ja": "videos/ja/pymazejr-03.mp4",
      "en": "videos/en/pymazejr-03.mp4"
     },
     "title": {
      "ja": "ステージ3　かいだん",
      "en": "Stage 3: Stairs"
     },
     "text": {
      "ja": "right() と down() を じゅんばんに かこう。",
      "en": "right() and down(), one after the other."
     },
     "hint": {
      "ja": "right() → down() → right() → down() → right() → down()",
      "en": "right() down() right() down() right() down()"
     },
     "goal": {
      "ja": "こうごに かこう",
      "en": "Write them alternately"
     },
     "point": {
      "ja": "right() と down() を 3かいずつ、こうごに。",
      "en": "right() and down(), 3 times each, one after the other."
     },
     "mistake": {
      "ja": "じゅんばんが いれかわると くさむらに ぶつかるよ。",
      "en": "If the order is swapped, you bump into the bushes."
     }
    },
    {
     "n": 4,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "up()\nup()\nup()\nright()\nright()\nright()",
     "video": {
      "ja": "videos/ja/pymazejr-04.mp4",
      "en": "videos/en/pymazejr-04.mp4"
     },
     "title": {
      "ja": "ステージ4　up() で うえへ",
      "en": "Stage 4: Go up with up()"
     },
     "text": {
      "ja": "up() で うえへ 1マス すすむよ。",
      "en": "up() moves one square up."
     },
     "hint": {
      "ja": "up() を 3つ → right() を 3つ",
      "en": "up() ×3 → right() ×3"
     },
     "goal": {
      "ja": "up() で うえへ",
      "en": "Go up with up()"
     },
     "point": {
      "ja": "up() を 3ぎょう、それから right() を 3ぎょう。",
      "en": "Three lines of up(), then three lines of right()."
     },
     "mistake": {
      "ja": "ぎょうの はじめに スペースを いれると IndentationError。for の なか いがいは じさげ しないよ。",
      "en": "A space at the start of a line causes an IndentationError. Only lines inside for are indented."
     }
    },
    {
     "n": 5,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "right()\nright()\ndown()\ndown()\nleft()\nleft()",
     "video": {
      "ja": "videos/ja/pymazejr-05.mp4",
      "en": "videos/en/pymazejr-05.mp4"
     },
     "title": {
      "ja": "ステージ5　left() も つかおう",
      "en": "Stage 5: Use left() too"
     },
     "text": {
      "ja": "left() で ひだりへ 1マス。4つ ぜんぶ つかおう。",
      "en": "left() moves one square to the left. Use all four."
     },
     "hint": {
      "ja": "right() を 2つ → down() を 2つ → left() を 2つ",
      "en": "right() ×2 → down() ×2 → left() ×2"
     },
     "goal": {
      "ja": "left() も つかおう",
      "en": "Use left() too"
     },
     "point": {
      "ja": "right() → down() → left()。4つの めいれいを ぜんぶ つかえたね。",
      "en": "right() → down() → left(). Now you have used all four commands."
     },
     "mistake": {
      "ja": "left と right を まちがえやすい。がめんの ひだり・みぎで かんがえよう。",
      "en": "left and right are easy to mix up. Think of the left and right of the screen."
     }
    },
    {
     "n": 6,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    right()\n    down()",
     "video": {
      "ja": "videos/ja/pymazejr-06.mp4",
      "en": "videos/en/pymazejr-06.mp4"
     },
     "title": {
      "ja": "ステージ6　for で くりかえそう",
      "en": "Stage 6: Repeat with for"
     },
     "text": {
      "ja": "「for i in range(4):」で、したの ぎょうを 4かい くりかえすよ。くりかえす ぎょうは スペース 4つ じさげ。",
      "en": "“for i in range(4):” repeats the lines under it 4 times. Indent those lines with 4 spaces."
     },
     "hint": {
      "ja": "for i in range(4): → （じさげ）right() と down()",
      "en": "for i in range(4): → (indented) right() and down()"
     },
     "goal": {
      "ja": "for で くりかえそう",
      "en": "Repeat with for"
     },
     "point": {
      "ja": "for i in range(4): の したの 2ぎょうを スペース 4つ じさげ。2ぎょうとも くりかえされるよ。",
      "en": "Indent the 2 lines under for i in range(4): by 4 spaces. Both lines repeat."
     },
     "mistake": {
      "ja": "down() の じさげを わすれると、くりかえすのは right() だけに なるよ。",
      "en": "If down() is not indented, only right() repeats."
     }
    }
   ]
  },
  {
   "key": "pymazekey",
   "file": "python-maze-key.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで かぎと とびら",
    "en": "Python Keys & Doors"
   },
   "intro": {
    "ja": "かぎと とびらの めいろを Python で。pick_up()・open_door() と、key_here()・door_ahead() で しらべる if を つかいます。",
    "en": "Keys & Doors in Python. Use pick_up(), open_door() and if with key_here() and door_ahead()."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "state",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\npick_up()\nopen_door()\nforward()\nforward()",
     "video": {
      "ja": "videos/ja/pymazekey-01.mp4",
      "en": "videos/en/pymazekey-01.mp4"
     },
     "title": {
      "ja": "ステージ1　pick_up() と open_door()",
      "en": "Stage 1: pick_up() and open_door()"
     },
     "text": {
      "ja": "かぎ 🔑 の うえで pick_up()、とびら 🚪 の まえで open_door()。すると とおれるよ。",
      "en": "On the key 🔑, pick_up(). In front of the door 🚪, open_door(). Then you can go through."
     },
     "hint": {
      "ja": "forward() を 2かい → pick_up() → open_door() → forward() を 2かい",
      "en": "forward() ×2 → pick_up() → open_door() → forward() ×2"
     },
     "goal": {
      "ja": "pick_up() と open_door()",
      "en": "pick_up() and open_door()"
     },
     "point": {
      "ja": "pick_up() で かぎが 1こ、open_door() で 0こ。もちものの かずが かわるね。",
      "en": "pick_up() makes 1 key and open_door() makes 0. Your item count changes."
     },
     "mistake": {
      "ja": "pickup() や open door() と かくと NameError や SyntaxError。「_」を わすれずに。",
      "en": "pickup() or open door() causes an error. Don’t forget the “_”."
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "state",
      "decomp",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nturn_right()\nforward()\nforward()\nturn_right()\nforward()\nforward()\npick_up()\nturn_right()\nturn_right()\nforward()\nforward()\nopen_door()\nforward()\nforward()",
     "video": {
      "ja": "videos/ja/pymazekey-02.mp4",
      "en": "videos/en/pymazekey-02.mp4"
     },
     "title": {
      "ja": "ステージ2　かぎは どこ？",
      "en": "Stage 2: Where is the key?"
     },
     "text": {
      "ja": "さきに かぎを とりに いこう。かぎが ないと open_door() は できないよ。",
      "en": "Get the key first. Without a key, open_door() does not work."
     },
     "hint": {
      "ja": "かぎまで いって pick_up()、turn_right() を 2かい して もどろう。",
      "en": "Walk to the key, pick_up(), turn_right() twice and go back."
     },
     "goal": {
      "ja": "より道の じゅんばんを かこう",
      "en": "Write the side trip in order"
     },
     "point": {
      "ja": "かぎまで いく → pick_up() → turn_right() を 2かい → とびらへ。ながい てじゅんも 1ぎょうずつ。",
      "en": "Go to the key → pick_up() → turn_right() twice → to the door. Write a long plan one line at a time."
     },
     "mistake": {
      "ja": "pick_up() の まえに open_door() を かくと「かぎを もっていないよ」。",
      "en": "open_door() before pick_up() gives “You have no key.”"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(2):\n    forward()\n    pick_up()\n    open_door()\n    forward()\nturn_right()\nforward()",
     "video": {
      "ja": "videos/ja/pymazekey-03.mp4",
      "en": "videos/en/pymazekey-03.mp4"
     },
     "title": {
      "ja": "ステージ3　for で とびら 2つ",
      "en": "Stage 3: Two doors with for"
     },
     "text": {
      "ja": "「forward() → pick_up() → open_door() → forward()」を for で くりかえそう。",
      "en": "Repeat “forward() → pick_up() → open_door() → forward()” with for."
     },
     "hint": {
      "ja": "for i in range(2): の なかに 4ぎょう（じさげ）→ turn_right() → forward()",
      "en": "for i in range(2): (4 lines, indented) → turn_right() → forward()"
     },
     "goal": {
      "ja": "for の なかに 4ぎょう",
      "en": "Four lines inside for"
     },
     "point": {
      "ja": "for の なかの 4ぎょうは ぜんぶ スペース 4つ じさげ。さいごの 2ぎょうは じさげ しない。",
      "en": "All 4 lines inside for are indented by 4 spaces. The last 2 lines are not."
     },
     "mistake": {
      "ja": "turn_right() まで じさげ すると、2かい まわって もどって しまうよ。",
      "en": "If turn_right() is indented too, you turn twice and go back."
     }
    },
    {
     "n": 4,
     "tags": [
      "if",
      "until",
      "state",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if key_here():\n        pick_up()\n    if door_ahead():\n        open_door()\n    if is_open('front'):\n        forward()\n    else:\n        turn_right()",
     "video": {
      "ja": "videos/ja/pymazekey-04.mp4",
      "en": "videos/en/pymazekey-04.mp4"
     },
     "title": {
      "ja": "ステージ4　key_here() と door_ahead()",
      "en": "Stage 4: key_here() and door_ahead()"
     },
     "text": {
      "ja": "key_here() で いまの マスに かぎが あるか、door_ahead() で まえに とびらが あるか しらべられるよ。「while not at_goal():」の なかで つかおう。",
      "en": "key_here() checks for a key where you stand. door_ahead() checks for a door in front. Use them inside “while not at_goal():”."
     },
     "hint": {
      "ja": "while not at_goal(): の なかで if key_here(): pick_up() → if door_ahead(): open_door() → if is_open('front'): forward() → else: turn_right()",
      "en": "while not at_goal(): if key_here(): pick_up() / if door_ahead(): open_door() / if is_open('front'): forward() else: turn_right()"
     },
     "goal": {
      "ja": "key_here() と door_ahead() で しらべよう",
      "en": "Check with key_here() and door_ahead()"
     },
     "point": {
      "ja": "if を 2つ ならべて、さいごに if … else。while の なかは まいかい しらべなおすよ。",
      "en": "Two ifs in a row, then if … else. Inside while, everything is checked again each time."
     },
     "mistake": {
      "ja": "key_here の あとの「()」を わすれると SyntaxError。しらべる ことばにも () を つけるよ。",
      "en": "Forgetting “()” after key_here causes a SyntaxError. Checks also need ()."
     }
    }
   ]
  },
  {
   "key": "pymazeenemy",
   "file": "python-maze-enemy.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで てきを よける",
    "en": "Python Slime Maze"
   },
   "intro": {
    "ja": "てきを よける めいろを Python で。wait() と danger_ahead()、if・elif・else を つかいます。",
    "en": "Dodge the Slime Maze in Python. Use wait(), danger_ahead() and if, elif, else."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "timing",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nwait()\nwait()\nforward()\nforward()\nforward()",
     "video": {
      "ja": "videos/ja/pymazeenemy-01.mp4",
      "en": "videos/en/pymazeenemy-01.mp4"
     },
     "title": {
      "ja": "ステージ1　wait() で まとう",
      "en": "Stage 1: wait()"
     },
     "text": {
      "ja": "wait() で 1かい まつよ。スライムは 1かいごとに 1マス うごく。タイミングを あわせよう！",
      "en": "wait() makes the explorer wait for 1 turn. The slime moves 1 square every turn. Time your move!"
     },
     "hint": {
      "ja": "forward() → wait() を 2かい → forward() を 3かい",
      "en": "forward() → wait() ×2 → forward() ×3"
     },
     "goal": {
      "ja": "wait() で まとう",
      "en": "Wait with wait()"
     },
     "point": {
      "ja": "wait() は 1かい まつ めいれい。スライムは その あいだに 1マス うごくよ。",
      "en": "wait() waits one turn. The slime moves one square meanwhile."
     },
     "mistake": {
      "ja": "wait(2) のように () の なかに かずを かくと TypeError。2かい まつなら wait() を 2ぎょう。",
      "en": "wait(2) causes a TypeError. To wait twice, write wait() on 2 lines."
     }
    },
    {
     "n": 2,
     "tags": [
      "if",
      "until",
      "timing",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if danger_ahead():\n        wait()\n    else:\n        forward()",
     "video": {
      "ja": "videos/ja/pymazeenemy-02.mp4",
      "en": "videos/en/pymazeenemy-02.mp4"
     },
     "title": {
      "ja": "ステージ2　if danger_ahead():",
      "en": "Stage 2: if danger_ahead():"
     },
     "text": {
      "ja": "danger_ahead() は、スライムが まえに いる ときや つぎに まえに くる とき True に なるよ。そう なら wait()、そうでなければ forward()。",
      "en": "danger_ahead() is True when a slime is in front of you or will come there next. If so, wait(); else, forward()."
     },
     "hint": {
      "ja": "while not at_goal(): の なかで if danger_ahead(): wait() → else: forward()",
      "en": "while not at_goal(): if danger_ahead(): wait() else: forward()"
     },
     "goal": {
      "ja": "if danger_ahead(): で しらべよう",
      "en": "Check with if danger_ahead():"
     },
     "point": {
      "ja": "danger_ahead() は あぶない とき True。if … else で まつ か すすむ かを きめる。",
      "en": "danger_ahead() is True when it is dangerous. if … else decides between waiting and moving."
     },
     "mistake": {
      "ja": "else: の「:」を わすれると SyntaxError。",
      "en": "Forgetting the “:” after else causes a SyntaxError."
     }
    },
    {
     "n": 3,
     "tags": [
      "if",
      "nest",
      "until",
      "timing",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if danger_ahead():\n        wait()\n    elif is_open('front'):\n        forward()\n    else:\n        turn_right()",
     "video": {
      "ja": "videos/ja/pymazeenemy-03.mp4",
      "en": "videos/en/pymazeenemy-03.mp4"
     },
     "title": {
      "ja": "ステージ3　elif で おおきな めいろ",
      "en": "Stage 3: A bigger maze with elif"
     },
     "text": {
      "ja": "あぶなければ wait()、そうでなくて（elif）まえが あいていれば forward()、どれでもなければ turn_right()。",
      "en": "If danger, wait(). elif the front is open, forward(). else turn_right()."
     },
     "hint": {
      "ja": "while not at_goal(): の なかで if danger_ahead(): wait() → elif is_open('front'): forward() → else: turn_right()",
      "en": "while not at_goal(): if danger_ahead(): wait() / elif is_open('front'): forward() / else: turn_right()"
     },
     "goal": {
      "ja": "elif で 3つに わけよう",
      "en": "Split into three with elif"
     },
     "point": {
      "ja": "if（あぶない）→ elif（まえが あいている）→ else（みぎを むく）。うえから じゅんに しらべるよ。",
      "en": "if (danger) → elif (front is open) → else (turn right). They are checked from the top."
     },
     "mistake": {
      "ja": "elif を if に すると、まった あとに すすんで つかまる ことが あるよ。",
      "en": "If you change elif to if, you may move right after waiting and get caught."
     }
    },
    {
     "n": 4,
     "tags": [
      "algo",
      "until",
      "timing",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if danger_ahead():\n        wait()\n    elif is_open('front'):\n        forward()\n    else:\n        turn_right()",
     "video": {
      "ja": "videos/ja/pymazeenemy-04.mp4",
      "en": "videos/en/pymazeenemy-04.mp4"
     },
     "title": {
      "ja": "ステージ4　うずまきの めいろ",
      "en": "Stage 4: The spiral maze"
     },
     "text": {
      "ja": "10×10 の うずまきに スライムが 3びき。ステージ3の プログラムで いけるかな？",
      "en": "A 10×10 spiral with three slimes. Does your program from Stage 3 work here too?"
     },
     "hint": {
      "ja": "ステージ3の プログラムが そのまま つかえるよ。",
      "en": "The Stage 3 program works as it is."
     },
     "goal": {
      "ja": "おなじ コードで おおきな めいろ",
      "en": "The same code, a bigger maze"
     },
     "point": {
      "ja": "ステージ3の コードを そのまま。どんな めいろでも つかえる やりかただね。",
      "en": "Use the Stage 3 code as it is. It works in any maze."
     },
     "mistake": {
      "ja": "is_open('front') の ' を わすれると ValueError や SyntaxError。",
      "en": "Forgetting the quotes in is_open('front') causes an error."
     }
    }
   ]
  },
  {
   "key": "maizuru",
   "file": "maizuru.html",
   "icon": "🚢",
   "name": {
    "ja": "ふねで めぐろう まいづるこう",
    "en": "Maizuru Port Boat Tour"
   },
   "intro": {
    "ja": "ふねで 舞鶴湾を めぐり、めいしょで スタンプを おしたり、かきいかだに のぼって あるいて かきを しらべたり、うみの ゴミを ひろったり します。クリアすると 舞鶴の「まめちしき」が ひらきます。",
    "en": "Tour Maizuru Bay by boat: stamp at landmarks, climb onto the oyster rafts and walk them to check the oysters, and pick up trash. Each clear opens a fact about Maizuru."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maizuru1.png",
      "en": "images/answers/en/maizuru1.png"
     },
     "title": {
      "ja": "ステージ1　赤れんがパークへ",
      "en": "Stage 1: To the Red Brick Park"
     },
     "text": {
      "ja": "まっすぐ すすんで、赤れんが倉庫の まえで スタンプ 📮 を おそう。",
      "en": "Go straight to the red brick warehouse and stamp 📮 there."
     },
     "hint": {
      "ja": "まえに すすむ を 4かい → スタンプを おす",
      "en": "move forward 4 times → stamp"
     },
     "goal": {
      "ja": "じゅんばんに ならべよう",
      "en": "Put blocks in order"
     },
     "point": {
      "ja": "すすむ を 4つ ならべて、さいごに スタンプ。",
      "en": "Four “move forward” blocks, then stamp."
     },
     "mistake": {
      "ja": "とちゅうで スタンプを おすと「ここには スタンプが ないよ」。",
      "en": "Stamping too early gives “There is no stamp here”."
     },
     "fact": {
      "ja": "赤れんが倉庫群",
      "en": "Red Brick Warehouses"
     },
     "video": {
      "ja": "videos/ja/maizuru-01.mp4",
      "en": "videos/en/maizuru-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maizuru2.png",
      "en": "images/answers/en/maizuru2.png"
     },
     "title": {
      "ja": "ステージ2　3つの みなとを めぐろう",
      "en": "Stage 2: Three stops"
     },
     "text": {
      "ja": "赤れんが → 引揚記念館の さんばし → フェリーのりば の じゅんに、スタンプを 3つ あつめよう。",
      "en": "Stamp at the red brick warehouse, the pier by the memorial museum, then the ferry terminal."
     },
     "hint": {
      "ja": "すすむ 2かい → スタンプ → すすむ 3かい → スタンプ → みぎを むく → すすむ 2かい → スタンプ",
      "en": "forward ×2 → stamp → forward ×3 → stamp → turn right → forward ×2 → stamp"
     },
     "goal": {
      "ja": "むきを かえて めぐろう",
      "en": "Turn and visit in order"
     },
     "point": {
      "ja": "さんばしの あとで みぎを むくと、フェリーのりばが まえに くる。",
      "en": "After the pier, turn right and the ferry terminal is ahead."
     },
     "mistake": {
      "ja": "まがらずに すすむと りくに ぶつかる。",
      "en": "Going straight on runs into land."
     },
     "fact": {
      "ja": "舞鶴引揚記念館",
      "en": "Maizuru Repatriation Memorial Museum"
     },
     "video": {
      "ja": "videos/ja/maizuru-02.mp4",
      "en": "videos/en/maizuru-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/maizuru3.png",
      "en": "images/answers/en/maizuru3.png"
     },
     "title": {
      "ja": "ステージ3　かきいかだを あるいて みまわろう",
      "en": "Stage 3: Walk the oyster rafts"
     },
     "text": {
      "ja": "ふねを とめて、いかだの あしばに のぼったよ。かきいかだが 6つ。いかだの うえを あるいて、くりかえしで 1つずつ かきを しらべよう。うみに おちないでね！",
      "en": "You tied the boat up and climbed onto the raft walkway. Six oyster rafts in a row: walk across them and check the oysters one by one with a loop. Don’t fall into the sea!"
     },
     "hint": {
      "ja": "6かい くりかえす（まえに すすむ → かきを しらべる）",
      "en": "repeat 6 (move forward → check the oysters)"
     },
     "goal": {
      "ja": "くりかえしで まとめよう",
      "en": "Use a loop"
     },
     "point": {
      "ja": "「すすむ → しらべる」が 6かい。くりかえしの なかに 2つ いれる。",
      "en": "“Forward → check” 6 times: put both inside the loop."
     },
     "mistake": {
      "ja": "くりかえしの そとに「しらべる」を おくと、さいごの 1つだけ しらべる。",
      "en": "Putting “check” outside the loop checks only the last raft."
     },
     "fact": {
      "ja": "舞鶴湾の かき",
      "en": "Oysters of Maizuru Bay"
     },
     "video": {
      "ja": "videos/ja/maizuru-03.mp4",
      "en": "videos/en/maizuru-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 12,
     "img": {
      "ja": "images/answers/maizuru4.png",
      "en": "images/answers/en/maizuru4.png"
     },
     "title": {
      "ja": "ステージ4　2れつの いかだ",
      "en": "Stage 4: Two rows of rafts"
     },
     "text": {
      "ja": "いかだの うえを あるいて 1れつ しらべたら、はしの あしば（いたの みち）を とおって、となりの れつも しらべよう。",
      "en": "Walk along a row of rafts. At the end, cross the wooden walkway to the next row and check it too."
     },
     "hint": {
      "ja": "4かい くりかえす（…）→ すすむ → みぎを むく → すすむ → みぎを むく → 4かい くりかえす（…）",
      "en": "repeat 4 (…) → forward → turn right → forward → turn right → repeat 4 (…)"
     },
     "goal": {
      "ja": "くりかえしの パターン",
      "en": "Loop patterns"
     },
     "point": {
      "ja": "1れつ → あしばで ぐるっと まわる → 1れつ。まわる ところは すすむ・みぎ・すすむ・みぎ。",
      "en": "A row, around the walkway, another row. Turning is forward, right, forward, right."
     },
     "mistake": {
      "ja": "みぎを 1かいしか むかないと、あしばから うみに おちる。",
      "en": "Turning right only once walks you off the walkway into the sea."
     },
     "fact": {
      "ja": "丹後とり貝",
      "en": "Tango torigai (cockles)"
     },
     "video": {
      "ja": "videos/ja/maizuru-04.mp4",
      "en": "videos/en/maizuru-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "func",
      "decomp"
     ],
     "limit": 16,
     "img": {
      "ja": "images/answers/maizuru5.png",
      "en": "images/answers/en/maizuru5.png"
     },
     "title": {
      "ja": "ステージ5　じぶんの ブロック",
      "en": "Stage 5: Make your own block"
     },
     "text": {
      "ja": "あしばで つながった 3れつの いかだ。「1れつ みまわる」を じぶんの ブロックに して、3かい つかおう。",
      "en": "Three rows of rafts joined by walkways! Make your own block “check a row” and use it 3 times."
     },
     "hint": {
      "ja": "「つくる」の なか：4かい くりかえす（すすむ → しらべる）。うごかす ほう：1れつ みまわる → すすむ → みぎ → すすむ → みぎ → 1れつ みまわる → すすむ → ひだり → すすむ → ひだり → 1れつ みまわる",
      "en": "In “make my block”: repeat 4 (forward → check). Main: my block → forward → right → forward → right → my block → forward → left → forward → left → my block"
     },
     "goal": {
      "ja": "じぶんの ブロックを つかおう",
      "en": "Use your own block"
     },
     "point": {
      "ja": "おなじ「1れつ みまわる」を 3かい つかう。つくる ブロックは 1つで いい。",
      "en": "Use the same “check a row” 3 times. You only make it once."
     },
     "mistake": {
      "ja": "2れつめと 3れつめで まわる むきが ぎゃく（みぎ・ひだり）。",
      "en": "The turns after row 2 go the other way (left, not right)."
     },
     "fact": {
      "ja": "舞鶴〜小樽の フェリー",
      "en": "The Maizuru–Otaru ferry"
     },
     "video": {
      "ja": "videos/ja/maizuru-05.mp4",
      "en": "videos/en/maizuru-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/maizuru6.png",
      "en": "images/answers/en/maizuru6.png"
     },
     "title": {
      "ja": "ステージ6　うみの ゴミひろい",
      "en": "Stage 6: Beach clean-up at sea"
     },
     "text": {
      "ja": "ゴミが ある マスでだけ ひろおう。「もし ゴミが あったら」を つかうよ。",
      "en": "Pick up trash only where there is some. Use “if there is trash here”."
     },
     "hint": {
      "ja": "7かい くりかえす（すすむ → もし ゴミが あったら：ひろう）",
      "en": "repeat 7 (forward → if there is trash: pick up)"
     },
     "goal": {
      "ja": "もし〜なら で えらぼう",
      "en": "Choose with “if”"
     },
     "point": {
      "ja": "ゴミが ある ときだけ ひろう。ない マスでは なにも しない。",
      "en": "Pick up only when there is trash. Do nothing on empty squares."
     },
     "mistake": {
      "ja": "「もし」を つかわずに ひろうと、ゴミの ない マスで しっぱい。",
      "en": "Picking up without “if” fails on an empty square."
     },
     "fact": {
      "ja": "うみの ゴミ",
      "en": "Trash in the sea"
     },
     "video": {
      "ja": "videos/ja/maizuru-06.mp4",
      "en": "videos/en/maizuru-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "var",
      "until",
      "if"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/maizuru7.png",
      "en": "images/answers/en/maizuru7.png"
     },
     "title": {
      "ja": "ステージ7　ふくろが いっぱいに なるまで",
      "en": "Stage 7: Until the bag is full"
     },
     "text": {
      "ja": "ゴミぶくろ 👜 には 5こ しか はいらない。「ひろった かず」で かぞえて、ちょうど 5こで とめよう。ゴミの ばしょが ちがう うみ 20こでも テストするよ！",
      "en": "The trash bag 👜 holds only 5. Count with “picked” and stop at exactly 5. Tested on 20 seas where the trash moves!"
     },
     "hint": {
      "ja": "ひろった かず を 0 に する → ひろった かず が 5 より すくない あいだ くりかえす（すすむ → もし ゴミが あったら：ひろう → ひろった かず を 1 ふやす）",
      "en": "set picked to 0 → repeat while picked < 5 (forward → if trash: pick up → add 1 to picked)"
     },
     "goal": {
      "ja": "へんすうで かぞえて とめよう",
      "en": "Count with a variable and stop"
     },
     "point": {
      "ja": "ひろう たびに「ひろった かず」を 1 ふやし、5 に なったら くりかえしが おわる。",
      "en": "Add 1 each time you pick up; the loop ends at 5."
     },
     "mistake": {
      "ja": "「くりかえす 7かい」だと ゴミが 6こ ある うみで ふくろが あふれる。",
      "en": "“Repeat 7” overflows the bag when there are 6 pieces of trash."
     },
     "fact": {
      "ja": "万願寺甘とう",
      "en": "Manganji amato peppers"
     },
     "video": {
      "ja": "videos/ja/maizuru-07.mp4",
      "en": "videos/en/maizuru-07.mp4"
     }
    }
   ]
  },
  {
   "key": "maizurujr",
   "file": "maizuru-junior.html",
   "icon": "🧭",
   "name": {
    "ja": "やじるしで まいづるこう",
    "en": "Maizuru Port with Arrows"
   },
   "intro": {
    "ja": "やじるし（うえ・した・ひだり・みぎ）だけで ふねを うごかす、ていがくねん むけの まいづる。じゅんばん と くりかえし を まなびます。",
    "en": "Maizuru for younger kids: move the boat with arrows only (up, down, left, right). Learn order and loops."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maizurujr1.png",
      "en": "images/answers/en/maizurujr1.png"
     },
     "title": {
      "ja": "ステージ1　みぎへ すすもう",
      "en": "Stage 1: Go right"
     },
     "text": {
      "ja": "「みぎへ ➡」を 3かい。赤れんが倉庫で スタンプ 📮 を おそう。",
      "en": "Go right ➡ 3 times to the red brick warehouse, then stamp 📮."
     },
     "hint": {
      "ja": "みぎへ ➡ を 3つ → スタンプを おす",
      "en": "right ➡ ×3 → stamp"
     },
     "goal": {
      "ja": "やじるしを ならべよう",
      "en": "Line up arrows"
     },
     "point": {
      "ja": "みぎへ ➡ を 3つ、そして スタンプ。",
      "en": "Three “right ➡”, then stamp."
     },
     "mistake": {
      "ja": "みぎへ が 2つだと、スタンプが ない ところで おして しまう。",
      "en": "With only two arrows you stamp in the wrong place."
     },
     "fact": {
      "ja": "赤れんが倉庫群",
      "en": "Red Brick Warehouses"
     },
     "video": {
      "ja": "videos/ja/maizurujr-01.mp4",
      "en": "videos/en/maizurujr-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maizurujr2.png",
      "en": "images/answers/en/maizurujr2.png"
     },
     "title": {
      "ja": "ステージ2　したへも いこう",
      "en": "Stage 2: Go down too"
     },
     "text": {
      "ja": "赤れんがで スタンプ。そのあと「したへ ⬇」で さんばしへ。",
      "en": "Stamp at the red brick warehouse, then go down ⬇ to the pier."
     },
     "hint": {
      "ja": "みぎへ 2つ → スタンプ → したへ 2つ → スタンプ",
      "en": "right ×2 → stamp → down ×2 → stamp"
     },
     "goal": {
      "ja": "みぎ と した",
      "en": "Right and down"
     },
     "point": {
      "ja": "赤れんがで スタンプ → したへ 2つ → さんばしで スタンプ。",
      "en": "Stamp at the bricks → down twice → stamp at the pier."
     },
     "mistake": {
      "ja": "スタンプを 1つ わすれると、まだ まわって いない ところが のこる。",
      "en": "Forgetting one stamp leaves a place unvisited."
     },
     "fact": {
      "ja": "舞鶴引揚記念館",
      "en": "Maizuru Repatriation Memorial Museum"
     },
     "video": {
      "ja": "videos/ja/maizurujr-02.mp4",
      "en": "videos/en/maizurujr-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/maizurujr3.png",
      "en": "images/answers/en/maizurujr3.png"
     },
     "title": {
      "ja": "ステージ3　スタンプを 3つ",
      "en": "Stage 3: Three stamps"
     },
     "text": {
      "ja": "赤れんが・さんばし・フェリーのりば で スタンプを 3つ あつめよう。",
      "en": "Collect three stamps: the warehouse, the pier and the ferry terminal."
     },
     "hint": {
      "ja": "みぎへ 2つ → スタンプ → みぎへ 2つ → スタンプ → したへ 2つ → スタンプ",
      "en": "right ×2 → stamp → right ×2 → stamp → down ×2 → stamp"
     },
     "goal": {
      "ja": "スタンプを 3つ",
      "en": "Three stamps"
     },
     "point": {
      "ja": "すすむ ばしょと スタンプを こうごに。",
      "en": "Alternate moving and stamping."
     },
     "mistake": {
      "ja": "フェリーのりばは みぎの したの はし。",
      "en": "The ferry terminal is at the bottom right."
     },
     "fact": {
      "ja": "舞鶴〜小樽の フェリー",
      "en": "The Maizuru–Otaru ferry"
     },
     "video": {
      "ja": "videos/ja/maizurujr-03.mp4",
      "en": "videos/en/maizurujr-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/maizurujr4.png",
      "en": "images/answers/en/maizurujr4.png"
     },
     "title": {
      "ja": "ステージ4　くりかえしで しらべよう",
      "en": "Stage 4: Check with a loop"
     },
     "text": {
      "ja": "いかだに のぼったよ。かきいかだが 4つ。いかだの うえを あるいて、「みぎへ ➡ → しらべる」を くりかえしで まとめよう。",
      "en": "You climbed onto the rafts. Four oyster rafts in a row: walk on them and put “right ➡ → check” inside a loop."
     },
     "hint": {
      "ja": "4かい くりかえす（みぎへ ➡ → かきを しらべる）",
      "en": "repeat 4 (right ➡ → check the oysters)"
     },
     "goal": {
      "ja": "くりかえしを つかおう",
      "en": "Use a loop"
     },
     "point": {
      "ja": "「みぎへ → しらべる」を 4かい くりかえす。",
      "en": "Repeat “right → check” 4 times."
     },
     "mistake": {
      "ja": "くりかえす かずが 3 だと、さいごの いかだが のこる。いかだの ない ところへ すすむと うみに おちる。",
      "en": "Repeating 3 times leaves the last raft."
     },
     "fact": {
      "ja": "舞鶴湾の かき",
      "en": "Oysters of Maizuru Bay"
     },
     "video": {
      "ja": "videos/ja/maizurujr-04.mp4",
      "en": "videos/en/maizurujr-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/maizurujr5.png",
      "en": "images/answers/en/maizurujr5.png"
     },
     "title": {
      "ja": "ステージ5　ゴミを ひろおう",
      "en": "Stage 5: Pick up trash"
     },
     "text": {
      "ja": "ならんだ マス ぜんぶに ゴミが あるよ。くりかえしで ぜんぶ ひろおう。",
      "en": "There is trash on every square in the row. Pick it all up with a loop."
     },
     "hint": {
      "ja": "4かい くりかえす（みぎへ ➡ → ゴミを ひろう）",
      "en": "repeat 4 (right ➡ → pick up trash)"
     },
     "goal": {
      "ja": "くりかえしで ひろおう",
      "en": "Pick up with a loop"
     },
     "point": {
      "ja": "「みぎへ → ひろう」を 4かい。",
      "en": "Repeat “right → pick up” 4 times."
     },
     "mistake": {
      "ja": "ひろう を わすれると、ゴミが のこる。",
      "en": "Forgetting “pick up” leaves the trash."
     },
     "fact": {
      "ja": "うみの ゴミ",
      "en": "Trash in the sea"
     },
     "video": {
      "ja": "videos/ja/maizurujr-05.mp4",
      "en": "videos/en/maizurujr-05.mp4"
     }
    }
   ]
  },
  {
   "key": "miyazu",
   "file": "miyazu.html",
   "icon": "🌉",
   "name": {
    "ja": "あるいて わたろう あまのはしだて",
    "en": "Walk Across Amanohashidate"
   },
   "intro": {
    "ja": "あるいて 天橋立を わたります。廻旋橋が とじるまで「まつ」、ふだの ある 松を しらべる、股のぞき に ちなんで みちを ぎゃくに たどる、を まなびます。",
    "en": "Walk across Amanohashidate. Wait for the swing bridge, read named pines, and — like looking between your legs — trace a path backwards."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/miyazu1.png",
      "en": "images/answers/en/miyazu1.png"
     },
     "title": {
      "ja": "ステージ1　天橋立の 入口へ",
      "en": "Stage 1: To the entrance"
     },
     "text": {
      "ja": "すなの みちを うえに すすんで、まがって、はた 🚩 まで あるこう。",
      "en": "Walk up the sandy path, turn, and reach the flag 🚩."
     },
     "hint": {
      "ja": "まえに すすむ 2かい → みぎを むく → まえに すすむ 3かい",
      "en": "forward ×2 → turn right → forward ×3"
     },
     "goal": {
      "ja": "じゅんばんに ならべよう",
      "en": "Put blocks in order"
     },
     "point": {
      "ja": "うえに 2マス、みぎを むいて 3マス。",
      "en": "Two squares up, turn right, three squares."
     },
     "mistake": {
      "ja": "むきを かえないと うみに おちる。",
      "en": "Without turning you fall into the sea."
     },
     "fact": {
      "ja": "天橋立",
      "en": "Amanohashidate"
     },
     "video": {
      "ja": "videos/ja/miyazu-01.mp4",
      "en": "videos/en/miyazu-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "timing"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/miyazu2.png",
      "en": "images/answers/en/miyazu2.png"
     },
     "title": {
      "ja": "ステージ2　廻旋橋が とじるまで まとう",
      "en": "Stage 2: Wait for the swing bridge"
     },
     "text": {
      "ja": "ふねが とおる あいだ、はしは まわって いて わたれない。じかん 3 で とじるよ。「まつ」を 3かい してから わたろう。",
      "en": "A boat is passing, so the bridge is turned. It closes at time 3. Wait 3 times, then cross."
     },
     "hint": {
      "ja": "まつ を 3かい → まえに すすむ を 5かい",
      "en": "wait ×3 → forward ×5"
     },
     "goal": {
      "ja": "「まつ」で じかんを すすめる",
      "en": "Use “wait” to pass time"
     },
     "point": {
      "ja": "じかん 3 で はしが とじる。まつ を 3かい してから すすむ。",
      "en": "The bridge closes at time 3. Wait 3 times, then go."
     },
     "mistake": {
      "ja": "まつ が 2かい だと、はしが まだ まわっている。",
      "en": "With only 2 waits the bridge is still turned."
     },
     "fact": {
      "ja": "廻旋橋",
      "en": "The swing bridge (Kaisenkyo)"
     },
     "video": {
      "ja": "videos/ja/miyazu-02.mp4",
      "en": "videos/en/miyazu-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/miyazu3.png",
      "en": "images/answers/en/miyazu3.png"
     },
     "title": {
      "ja": "ステージ3　なまえの ついた 松",
      "en": "Stage 3: Named pines"
     },
     "text": {
      "ja": "ふだの ある 3本の 松で なまえを しらべて、はたへ。おなじ うごきを みつけて くりかえそう。",
      "en": "Read the 3 pines that have signs, then reach the flag. Find the part that repeats."
     },
     "hint": {
      "ja": "3かい くりかえす（すすむ → すすむ → しらべる）→ すすむ",
      "en": "repeat 3 (forward → forward → read) → forward"
     },
     "goal": {
      "ja": "おなじ うごきを みつけよう",
      "en": "Find what repeats"
     },
     "point": {
      "ja": "「すすむ・すすむ・しらべる」が 3かい。さいごに すすむ で はたへ。",
      "en": "“Forward, forward, read” 3 times, then forward to the flag."
     },
     "mistake": {
      "ja": "くりかえしの なかで しらべる ばしょが ずれると「ふだの ある まつが ないよ」。",
      "en": "If the read happens on the wrong square: “no named pine here”."
     },
     "fact": {
      "ja": "命名松",
      "en": "Named pines"
     },
     "video": {
      "ja": "videos/ja/miyazu-03.mp4",
      "en": "videos/en/miyazu-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/miyazu4.png",
      "en": "images/answers/en/miyazu4.png"
     },
     "title": {
      "ja": "ステージ4　ななめに のびる みち",
      "en": "Stage 4: The diagonal path"
     },
     "text": {
      "ja": "かいだんの ような みち。すすむ・ひだり・すすむ・みぎ を なんかい くりかえす かな？",
      "en": "The path goes up like stairs: forward, left, forward, right. How many times?"
     },
     "hint": {
      "ja": "4かい くりかえす（すすむ → ひだりを むく → すすむ → みぎを むく）",
      "en": "repeat 4 (forward → turn left → forward → turn right)"
     },
     "goal": {
      "ja": "パターンを みつけよう",
      "en": "Find the pattern"
     },
     "point": {
      "ja": "すすむ・ひだり・すすむ・みぎ で 1だん。それが 4だん。",
      "en": "Forward, left, forward, right is one step. Four steps."
     },
     "mistake": {
      "ja": "さいごの「みぎを むく」を わすれても ゴールには つく。でも くりかえしでは ひつよう。",
      "en": "The last “turn right” matters inside the loop."
     },
     "fact": {
      "ja": "斜め一文字（傘松公園）",
      "en": "The diagonal view (Kasamatsu Park)"
     },
     "video": {
      "ja": "videos/ja/miyazu-04.mp4",
      "en": "videos/en/miyazu-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "func",
      "decomp"
     ],
     "limit": 11,
     "img": {
      "ja": "images/answers/miyazu5.png",
      "en": "images/answers/en/miyazu5.png"
     },
     "title": {
      "ja": "ステージ5　じぶんの ブロック",
      "en": "Stage 5: Make your own block"
     },
     "text": {
      "ja": "ななめ・まっすぐ・ななめ。「ななめに 1だん」を じぶんの ブロックに して、4かい つかおう。",
      "en": "Diagonal, straight, diagonal. Make “one step up” and use it 4 times."
     },
     "hint": {
      "ja": "「つくる」の なか：すすむ → ひだり → すすむ → みぎ。うごかす ほう：ななめに 1だん ×2 → すすむ ×2 → ななめに 1だん ×2",
      "en": "In “make my block”: forward → left → forward → right. Main: my block ×2 → forward ×2 → my block ×2"
     },
     "goal": {
      "ja": "じぶんの ブロックを つかおう",
      "en": "Use your own block"
     },
     "point": {
      "ja": "ななめ 2だん → まっすぐ 2マス → ななめ 2だん。",
      "en": "Two diagonal steps → two straight → two diagonal."
     },
     "mistake": {
      "ja": "まっすぐの ところで「ななめに 1だん」を つかうと まつに ぶつかる。",
      "en": "Using “one step up” on the straight part hits a pine."
     },
     "fact": {
      "ja": "飛龍観（天橋立ビューランド）",
      "en": "The flying dragon view (Viewland)"
     },
     "video": {
      "ja": "videos/ja/miyazu-05.mp4",
      "en": "videos/en/miyazu-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "until",
      "timing"
     ],
     "limit": 7,
     "img": {
      "ja": "images/answers/miyazu6.png",
      "en": "images/answers/en/miyazu6.png"
     },
     "title": {
      "ja": "ステージ6　いつ とじるか わからない",
      "en": "Stage 6: When will it close?"
     },
     "text": {
      "ja": "こんどは とじる じかんが まいかい ちがう。「はしが とじるまで くりかえす」を つかおう。どの じかんに とじても わたれるか テストするよ！",
      "en": "Now the closing time changes every time. Use “repeat until the bridge closes”. Tested for every closing time!"
     },
     "hint": {
      "ja": "はしが とじるまで くりかえす（まつ）→ 5かい くりかえす（すすむ）",
      "en": "repeat until the bridge closes (wait) → repeat 5 (forward)"
     },
     "goal": {
      "ja": "〜まで くりかえす",
      "en": "Repeat until"
     },
     "point": {
      "ja": "とじるまで「まつ」を くりかえすと、なんかい まてば いいか しらなくても わたれる。",
      "en": "Waiting until it closes works without knowing how long."
     },
     "mistake": {
      "ja": "「まつ」を かずで きめると、とじるのが おそい ときに しっぱい。",
      "en": "A fixed number of waits fails when the bridge closes late."
     },
     "fact": {
      "ja": "天橋立運河",
      "en": "The Amanohashidate canal"
     },
     "video": {
      "ja": "videos/ja/miyazu-06.mp4",
      "en": "videos/en/miyazu-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "rev",
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/miyazu7.png",
      "en": "images/answers/en/miyazu7.png"
     },
     "title": {
      "ja": "ステージ7　股のぞきで かえりみち",
      "en": "Stage 7: Back the other way"
     },
     "text": {
      "ja": "ステージ4 の みちを、うえから したへ もどろう。じゅんばんを ぎゃくに して、みぎと ひだりを いれかえると…？",
      "en": "Walk the Stage 4 path back from the top to the bottom. Reverse the order, and swap left and right…"
     },
     "hint": {
      "ja": "4かい くりかえす（ひだりを むく → すすむ → みぎを むく → すすむ）",
      "en": "repeat 4 (turn left → forward → turn right → forward)"
     },
     "goal": {
      "ja": "ぎゃくに たどろう",
      "en": "Trace it backwards"
     },
     "point": {
      "ja": "いきの プログラムを ぎゃくの じゅんばんに して、みぎ と ひだり を いれかえる。",
      "en": "Reverse the order and swap left and right."
     },
     "mistake": {
      "ja": "ステージ4 の こたえを そのまま つかうと うみに おちる。",
      "en": "Using the Stage 4 answer as it is falls into the sea."
     },
     "fact": {
      "ja": "股のぞき",
      "en": "Matanozoki (looking between your legs)"
     },
     "video": {
      "ja": "videos/ja/miyazu-07.mp4",
      "en": "videos/en/miyazu-07.mp4"
     }
    }
   ]
  },
  {
   "key": "miyazujr",
   "file": "miyazu-junior.html",
   "icon": "🧭",
   "name": {
    "ja": "やじるしで あまのはしだて",
    "en": "Amanohashidate with Arrows"
   },
   "intro": {
    "ja": "やじるしだけで あるく、ていがくねん むけの みやづ。まつ・くりかえし・かえりみち を まなびます。",
    "en": "Miyazu for younger kids, with arrows only. Learn waiting, loops and the way back."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/miyazujr1.png",
      "en": "images/answers/en/miyazujr1.png"
     },
     "title": {
      "ja": "ステージ1　はたまで あるこう",
      "en": "Stage 1: Walk to the flag"
     },
     "text": {
      "ja": "「うえへ ⬆」を 2かい、「みぎへ ➡」を 3かい。はた 🚩 まで あるこう。",
      "en": "Go up ⬆ 2 times, then right ➡ 3 times to the flag 🚩."
     },
     "hint": {
      "ja": "うえへ 2つ → みぎへ 3つ",
      "en": "up ×2 → right ×3"
     },
     "goal": {
      "ja": "やじるしを ならべよう",
      "en": "Line up arrows"
     },
     "point": {
      "ja": "うえへ 2つ → みぎへ 3つ。",
      "en": "Up twice → right three times."
     },
     "mistake": {
      "ja": "うえへ が 1つだと、みぎへ すすむ ときに うみに おちる。",
      "en": "With only one “up” you fall into the sea going right."
     },
     "fact": {
      "ja": "天橋立",
      "en": "Amanohashidate"
     },
     "video": {
      "ja": "videos/ja/miyazujr-01.mp4",
      "en": "videos/en/miyazujr-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "timing"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/miyazujr2.png",
      "en": "images/answers/en/miyazujr2.png"
     },
     "title": {
      "ja": "ステージ2　はしが とじるまで まとう",
      "en": "Stage 2: Wait for the bridge"
     },
     "text": {
      "ja": "ふねが とおる あいだ はしは まわっているよ。「まつ ⏱」を 2かい してから、みぎへ すすもう。",
      "en": "The bridge is turned for a boat. Wait ⏱ 2 times, then go right."
     },
     "hint": {
      "ja": "まつ を 2つ → みぎへ 4つ",
      "en": "wait ×2 → right ×4"
     },
     "goal": {
      "ja": "まって から すすもう",
      "en": "Wait, then go"
     },
     "point": {
      "ja": "まつ ⏱ を 2つ。はしが とじてから みぎへ。",
      "en": "Wait ⏱ twice. Go right after the bridge closes."
     },
     "mistake": {
      "ja": "まつ を わすれると「はしが まわっていて わたれないよ」。",
      "en": "Forgetting to wait: “The bridge is turned”."
     },
     "fact": {
      "ja": "廻旋橋",
      "en": "The swing bridge (Kaisenkyo)"
     },
     "video": {
      "ja": "videos/ja/miyazujr-02.mp4",
      "en": "videos/en/miyazujr-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/miyazujr3.png",
      "en": "images/answers/en/miyazujr3.png"
     },
     "title": {
      "ja": "ステージ3　松の なまえを しらべよう",
      "en": "Stage 3: Read the pines"
     },
     "text": {
      "ja": "ふだの ある 松 🌲 で なまえを しらべて、はたへ いこう。",
      "en": "Read the name of each pine with a sign 🌲, then reach the flag."
     },
     "hint": {
      "ja": "2かい くりかえす（みぎへ → みぎへ → しらべる）→ みぎへ",
      "en": "repeat 2 (right → right → read) → right"
     },
     "goal": {
      "ja": "くりかえしを つかおう",
      "en": "Use a loop"
     },
     "point": {
      "ja": "「みぎへ・みぎへ・しらべる」が 2かい。",
      "en": "“Right, right, read” twice."
     },
     "mistake": {
      "ja": "しらべる の ばしょが 1マス ずれると しっぱい。",
      "en": "Reading one square off fails."
     },
     "fact": {
      "ja": "命名松",
      "en": "Named pines"
     },
     "video": {
      "ja": "videos/ja/miyazujr-03.mp4",
      "en": "videos/en/miyazujr-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/miyazujr4.png",
      "en": "images/answers/en/miyazujr4.png"
     },
     "title": {
      "ja": "ステージ4　かいだんの みち",
      "en": "Stage 4: Stairs"
     },
     "text": {
      "ja": "みぎ・うえ・みぎ・うえ… くりかえしで かいだんを のぼろう。",
      "en": "Right, up, right, up… Use a loop to climb the stairs."
     },
     "hint": {
      "ja": "4かい くりかえす（みぎへ → うえへ）",
      "en": "repeat 4 (right → up)"
     },
     "goal": {
      "ja": "かいだんの くりかえし",
      "en": "Stairs with a loop"
     },
     "point": {
      "ja": "「みぎへ → うえへ」を 4かい。",
      "en": "Repeat “right → up” 4 times."
     },
     "mistake": {
      "ja": "うえへ から はじめると うみに おちる。",
      "en": "Starting with “up” falls into the sea."
     },
     "fact": {
      "ja": "斜め一文字（傘松公園）",
      "en": "The diagonal view (Kasamatsu Park)"
     },
     "video": {
      "ja": "videos/ja/miyazujr-04.mp4",
      "en": "videos/en/miyazujr-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "rev",
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/miyazujr5.png",
      "en": "images/answers/en/miyazujr5.png"
     },
     "title": {
      "ja": "ステージ5　かえりみち",
      "en": "Stage 5: The way back"
     },
     "text": {
      "ja": "かいだんを もどろう。こんどは どの やじるしを つかうかな？",
      "en": "Go back down the stairs. Which arrows do you need now?"
     },
     "hint": {
      "ja": "4かい くりかえす（したへ → ひだりへ）",
      "en": "repeat 4 (down → left)"
     },
     "goal": {
      "ja": "ぎゃくに もどろう",
      "en": "Go back the other way"
     },
     "point": {
      "ja": "のぼりが「みぎ → うえ」なら、くだりは「した → ひだり」。",
      "en": "If going up was “right → up”, coming down is “down → left”."
     },
     "mistake": {
      "ja": "「ひだり → した」の じゅんだと うみに おちる。",
      "en": "“Left → down” in that order falls into the sea."
     },
     "fact": {
      "ja": "股のぞき",
      "en": "Matanozoki (looking between your legs)"
     },
     "video": {
      "ja": "videos/ja/miyazujr-05.mp4",
      "en": "videos/en/miyazujr-05.mp4"
     }
    }
   ]
  },
  {
   "key": "pymaizuru",
   "file": "python-maizuru.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで まいづるこう",
    "en": "Python Maizuru Port"
   },
   "intro": {
    "ja": "まいづるこうを Python で。stamp()・check()・pick_up()・is_trash() に くわえて、def と へんすう count を つかいます。",
    "en": "Maizuru Port in Python: stamp(), check(), pick_up() and is_trash(), plus def and the variable count."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nforward()\nforward()\nstamp()",
     "title": {
      "ja": "ステージ1　forward() と stamp()",
      "en": "Stage 1: forward() and stamp()"
     },
     "text": {
      "ja": "forward() で すすんで、赤れんが倉庫で stamp() を しよう。",
      "en": "Move with forward() and stamp at the red brick warehouse with stamp()."
     },
     "hint": {
      "ja": "forward() を 4かい → stamp()",
      "en": "forward() 4 times → stamp()"
     },
     "goal": {
      "ja": "stamp() を つかおう",
      "en": "Use stamp()"
     },
     "point": {
      "ja": "forward() を 4ぎょう、さいごに stamp()。",
      "en": "Four forward() lines, then stamp()."
     },
     "mistake": {
      "ja": "() を わすれると エラー。",
      "en": "Forgetting () gives an error."
     },
     "fact": {
      "ja": "赤れんが倉庫群",
      "en": "Red Brick Warehouses"
     },
     "video": {
      "ja": "videos/ja/pymaizuru-01.mp4",
      "en": "videos/en/pymaizuru-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nstamp()\nforward()\nforward()\nforward()\nstamp()\nturn_right()\nforward()\nforward()\nstamp()",
     "title": {
      "ja": "ステージ2　turn_right() で まがる",
      "en": "Stage 2: Turning with turn_right()"
     },
     "text": {
      "ja": "3つの ばしょで stamp()。フェリーのりばへは turn_right() で まがるよ。",
      "en": "Stamp at three places. Use turn_right() to turn towards the ferry terminal."
     },
     "hint": {
      "ja": "forward() ×2 → stamp() → forward() ×3 → stamp() → turn_right() → forward() ×2 → stamp()",
      "en": "forward() ×2, stamp(), forward() ×3, stamp(), turn_right(), forward() ×2, stamp()"
     },
     "goal": {
      "ja": "turn_right() で まがる",
      "en": "Turn with turn_right()"
     },
     "point": {
      "ja": "さんばしの あとで turn_right()。",
      "en": "turn_right() after the pier."
     },
     "mistake": {
      "ja": "turn_left() だと りくに ぶつかる。",
      "en": "turn_left() runs into land."
     },
     "fact": {
      "ja": "舞鶴引揚記念館",
      "en": "Maizuru Repatriation Memorial Museum"
     },
     "video": {
      "ja": "videos/ja/pymaizuru-02.mp4",
      "en": "videos/en/pymaizuru-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(6):\n    forward()\n    check()",
     "title": {
      "ja": "ステージ3　for で みまわり",
      "en": "Stage 3: Patrol with for"
     },
     "text": {
      "ja": "いかだに のぼって あるこう。いかだが 6つ。「forward() → check()」を for で くりかえそう。なかの ぎょうは スペース 4つ じさげ。",
      "en": "You climbed onto the rafts. Six rafts in a row: walk on them and repeat “forward() → check()” with for. Indent the lines inside by 4 spaces."
     },
     "hint": {
      "ja": "for i in range(6): → （じさげ）forward() と check()",
      "en": "for i in range(6): → (indented) forward() and check()"
     },
     "goal": {
      "ja": "for で くりかえす",
      "en": "Repeat with for"
     },
     "point": {
      "ja": "for の なかの 2ぎょうを スペース 4つで じさげ。",
      "en": "Indent both lines inside for by 4 spaces."
     },
     "mistake": {
      "ja": "check() を じさげ しないと 1かいしか しらべない。",
      "en": "Without indenting, check() runs only once."
     },
     "fact": {
      "ja": "舞鶴湾の かき",
      "en": "Oysters of Maizuru Bay"
     },
     "video": {
      "ja": "videos/ja/pymaizuru-03.mp4",
      "en": "videos/en/pymaizuru-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    forward()\n    check()\nforward()\nturn_right()\nforward()\nturn_right()\nfor i in range(4):\n    forward()\n    check()",
     "title": {
      "ja": "ステージ4　2れつの いかだ",
      "en": "Stage 4: Two rows"
     },
     "text": {
      "ja": "はしまで あるいたら あしばを とおって、となりの れつも しらべよう。",
      "en": "At the end of the row, cross the walkway and check the next row too."
     },
     "hint": {
      "ja": "for i in range(4): … → forward() → turn_right() → forward() → turn_right() → for i in range(4): …",
      "en": "for (4) → forward(), turn_right(), forward(), turn_right() → for (4)"
     },
     "goal": {
      "ja": "for を 2つ",
      "en": "Two for loops"
     },
     "point": {
      "ja": "for → まわる 4ぎょう → for。",
      "en": "for → four turning lines → for."
     },
     "mistake": {
      "ja": "まわる ぎょうまで じさげ すると、まいかい まわって しまう。",
      "en": "Indenting the turning lines makes it turn every time."
     },
     "fact": {
      "ja": "丹後とり貝",
      "en": "Tango torigai (cockles)"
     },
     "video": {
      "ja": "videos/ja/pymaizuru-04.mp4",
      "en": "videos/en/pymaizuru-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "func",
      "decomp",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "def check_row():\n    for i in range(4):\n        forward()\n        check()\n\ncheck_row()\nforward()\nturn_right()\nforward()\nturn_right()\ncheck_row()\nforward()\nturn_left()\nforward()\nturn_left()\ncheck_row()",
     "title": {
      "ja": "ステージ5　def で じぶんの めいれい",
      "en": "Stage 5: Your own command with def"
     },
     "text": {
      "ja": "あしばで つながった 3れつの いかだ。「def check_row():」で じぶんの めいれいを つくって、check_row() を 3かい つかおう。",
      "en": "Three rows of rafts joined by walkways! Make “def check_row():” and call check_row() 3 times. Write def above where you use it."
     },
     "hint": {
      "ja": "def check_row(): → （じさげ）for i in range(4): forward() check()。そのあと check_row() → まわる → check_row() → まわる → check_row()",
      "en": "def check_row(): → for i in range(4): forward(), check(). Then check_row() → turn → check_row() → turn → check_row()"
     },
     "goal": {
      "ja": "def で めいれいを つくろう",
      "en": "Make a command with def"
     },
     "point": {
      "ja": "def check_row(): の なかに for を かく。つかう ときは check_row()。",
      "en": "Put the for loop inside def check_row(): and call check_row()."
     },
     "mistake": {
      "ja": "def を つかう ところより したに かくと NameError。",
      "en": "Writing def below where you use it gives NameError."
     },
     "fact": {
      "ja": "舞鶴〜小樽の フェリー",
      "en": "The Maizuru–Otaru ferry"
     },
     "video": {
      "ja": "videos/ja/pymaizuru-05.mp4",
      "en": "videos/en/pymaizuru-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "if",
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(7):\n    forward()\n    if is_trash():\n        pick_up()",
     "title": {
      "ja": "ステージ6　if is_trash():",
      "en": "Stage 6: if is_trash():"
     },
     "text": {
      "ja": "is_trash() で いまの マスに ゴミが あるか しらべられるよ。あったら pick_up()。",
      "en": "is_trash() checks whether there is trash on your square. pick_up() only when there is."
     },
     "hint": {
      "ja": "for i in range(7): の なかで forward() → if is_trash(): pick_up()",
      "en": "for i in range(7): forward() → if is_trash(): pick_up()"
     },
     "goal": {
      "ja": "if で えらぼう",
      "en": "Choose with if"
     },
     "point": {
      "ja": "if is_trash(): の なかに pick_up()。",
      "en": "pick_up() inside if is_trash():."
     },
     "mistake": {
      "ja": "if の さいごの : を わすれると SyntaxError。",
      "en": "Forgetting the colon gives SyntaxError."
     },
     "fact": {
      "ja": "うみの ゴミ",
      "en": "Trash in the sea"
     },
     "video": {
      "ja": "videos/ja/pymaizuru-06.mp4",
      "en": "videos/en/pymaizuru-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "var",
      "until",
      "if",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "count = 0\nwhile count < 5:\n    forward()\n    if is_trash():\n        pick_up()\n        years += 1",
     "title": {
      "ja": "ステージ7　while count < 5:",
      "en": "Stage 7: while count < 5:"
     },
     "text": {
      "ja": "ゴミぶくろ 👜 には 5こ だけ。へんすう count で かぞえて、ちょうど 5こで とめよう。ちがう うみ 20こでも テストするよ！",
      "en": "The bag 👜 holds only 5. Count with the variable count and stop at exactly 5. Tested on 20 seas!"
     },
     "hint": {
      "ja": "count = 0 → while count < 5: の なかで forward() → if is_trash(): pick_up() と count += 1",
      "en": "count = 0 → while count < 5: forward() → if is_trash(): pick_up() and count += 1"
     },
     "goal": {
      "ja": "while と へんすう",
      "en": "while and a variable"
     },
     "point": {
      "ja": "count = 0 → while count < 5: → ひろったら count += 1。",
      "en": "count = 0 → while count < 5: → count += 1 after picking."
     },
     "mistake": {
      "ja": "count += 1 を if の そとに かくと、ゴミが なくても ふえる。",
      "en": "Putting count += 1 outside if counts empty squares too."
     },
     "fact": {
      "ja": "万願寺甘とう",
      "en": "Manganji amato peppers"
     },
     "video": {
      "ja": "videos/ja/pymaizuru-07.mp4",
      "en": "videos/en/pymaizuru-07.mp4"
     }
    }
   ]
  },
  {
   "key": "pymiyazu",
   "file": "python-miyazu.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで あまのはしだて",
    "en": "Python Amanohashidate"
   },
   "intro": {
    "ja": "天橋立を Python で。wait()・read_sign() と、while not bridge_closed(): で「とじるまで まつ」を かきます。",
    "en": "Amanohashidate in Python: wait(), read_sign() and “wait until it closes” with while not bridge_closed():."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nturn_right()\nforward()\nforward()\nforward()",
     "title": {
      "ja": "ステージ1　forward() と turn_right()",
      "en": "Stage 1: forward() and turn_right()"
     },
     "text": {
      "ja": "forward() と turn_right() で はた 🚩 まで あるこう。",
      "en": "Walk to the flag with forward() and turn_right()."
     },
     "hint": {
      "ja": "forward() ×2 → turn_right() → forward() ×3",
      "en": "forward() ×2 → turn_right() → forward() ×3"
     },
     "goal": {
      "ja": "forward() と turn_right()",
      "en": "forward() and turn_right()"
     },
     "point": {
      "ja": "forward() 2ぎょう → turn_right() → forward() 3ぎょう。",
      "en": "Two forward(), turn_right(), three forward()."
     },
     "mistake": {
      "ja": "turn_right() の () を わすれると エラー。",
      "en": "Forgetting () gives an error."
     },
     "fact": {
      "ja": "天橋立",
      "en": "Amanohashidate"
     },
     "video": {
      "ja": "videos/ja/pymiyazu-01.mp4",
      "en": "videos/en/pymiyazu-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "seq",
      "timing",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "wait()\nwait()\nwait()\nforward()\nforward()\nforward()\nforward()\nforward()",
     "title": {
      "ja": "ステージ2　wait() で まつ",
      "en": "Stage 2: wait()"
     },
     "text": {
      "ja": "はしは じかん 3 で とじる。wait() を 3かい してから わたろう。",
      "en": "The bridge closes at time 3. wait() three times, then cross."
     },
     "hint": {
      "ja": "wait() ×3 → forward() ×5",
      "en": "wait() ×3 → forward() ×5"
     },
     "goal": {
      "ja": "wait() で まつ",
      "en": "Wait with wait()"
     },
     "point": {
      "ja": "wait() を 3ぎょう かいてから forward()。",
      "en": "Write wait() three times, then forward()."
     },
     "mistake": {
      "ja": "wait() が 2ぎょうだと はしが まわっている。",
      "en": "With two wait() lines the bridge is still turned."
     },
     "fact": {
      "ja": "廻旋橋",
      "en": "The swing bridge (Kaisenkyo)"
     },
     "video": {
      "ja": "videos/ja/pymiyazu-02.mp4",
      "en": "videos/en/pymiyazu-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(3):\n    forward()\n    forward()\n    read_sign()\nforward()",
     "title": {
      "ja": "ステージ3　for と read_sign()",
      "en": "Stage 3: for and read_sign()"
     },
     "text": {
      "ja": "ふだの ある 松で read_sign()。くりかえす ところを for で かこう。",
      "en": "read_sign() at the 3 named pines. Find the repeating part and use for."
     },
     "hint": {
      "ja": "for i in range(3): の なかで forward() forward() read_sign() → さいごに forward()",
      "en": "for i in range(3): forward(), forward(), read_sign() → forward()"
     },
     "goal": {
      "ja": "for と read_sign()",
      "en": "for and read_sign()"
     },
     "point": {
      "ja": "for の なかに forward() 2ぎょうと read_sign()。",
      "en": "Two forward() and read_sign() inside for."
     },
     "mistake": {
      "ja": "さいごの forward() を for の なかに いれると うみに おちる。",
      "en": "Putting the last forward() inside for walks into the sea."
     },
     "fact": {
      "ja": "命名松",
      "en": "Named pines"
     },
     "video": {
      "ja": "videos/ja/pymiyazu-03.mp4",
      "en": "videos/en/pymiyazu-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    forward()\n    turn_left()\n    forward()\n    turn_right()",
     "title": {
      "ja": "ステージ4　for で かいだん",
      "en": "Stage 4: Stairs with for"
     },
     "text": {
      "ja": "forward・turn_left・forward・turn_right を for で くりかえそう。",
      "en": "forward, turn_left, forward, turn_right… repeat with for."
     },
     "hint": {
      "ja": "for i in range(4): の なかで forward() turn_left() forward() turn_right()",
      "en": "for i in range(4): forward(), turn_left(), forward(), turn_right()"
     },
     "goal": {
      "ja": "for で かいだん",
      "en": "Stairs with for"
     },
     "point": {
      "ja": "for の なかに 4ぎょう：forward・turn_left・forward・turn_right。",
      "en": "Four lines inside for: forward, turn_left, forward, turn_right."
     },
     "mistake": {
      "ja": "turn_left と turn_right が ぎゃくだと うみに おちる。",
      "en": "Swapping turn_left and turn_right falls into the sea."
     },
     "fact": {
      "ja": "斜め一文字（傘松公園）",
      "en": "The diagonal view (Kasamatsu Park)"
     },
     "video": {
      "ja": "videos/ja/pymiyazu-04.mp4",
      "en": "videos/en/pymiyazu-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "func",
      "decomp",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "def step_up():\n    forward()\n    turn_left()\n    forward()\n    turn_right()\n\nstep_up()\nstep_up()\nforward()\nforward()\nstep_up()\nstep_up()",
     "title": {
      "ja": "ステージ5　def step_up():",
      "en": "Stage 5: def step_up():"
     },
     "text": {
      "ja": "「def step_up():」で ななめの 1だんを つくって、4かい つかおう。",
      "en": "Make “def step_up():” for one diagonal step and use it 4 times."
     },
     "hint": {
      "ja": "def step_up(): の なかで forward() turn_left() forward() turn_right()。そのあと step_up() ×2 → forward() ×2 → step_up() ×2",
      "en": "def step_up(): forward(), turn_left(), forward(), turn_right(). Then step_up() ×2 → forward() ×2 → step_up() ×2"
     },
     "goal": {
      "ja": "def step_up():",
      "en": "def step_up():"
     },
     "point": {
      "ja": "step_up() を 2かい → forward() 2かい → step_up() を 2かい。",
      "en": "step_up() twice → forward() twice → step_up() twice."
     },
     "mistake": {
      "ja": "def の なかを じさげ しないと SyntaxError。",
      "en": "Not indenting inside def gives SyntaxError."
     },
     "fact": {
      "ja": "飛龍観（天橋立ビューランド）",
      "en": "The flying dragon view (Viewland)"
     },
     "video": {
      "ja": "videos/ja/pymiyazu-05.mp4",
      "en": "videos/en/pymiyazu-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "until",
      "timing",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not bridge_closed():\n    wait()\nfor i in range(5):\n    forward()",
     "title": {
      "ja": "ステージ6　while not bridge_closed():",
      "en": "Stage 6: while not bridge_closed():"
     },
     "text": {
      "ja": "とじる じかんは まいかい ちがう。bridge_closed() で ない あいだ wait() しよう。どの じかんでも テストするよ！",
      "en": "The closing time changes every time. Keep waiting while the bridge is not closed. Tested for every closing time!"
     },
     "hint": {
      "ja": "while not bridge_closed(): の なかで wait() → for i in range(5): forward()",
      "en": "while not bridge_closed(): wait() → for i in range(5): forward()"
     },
     "goal": {
      "ja": "while not 〜():",
      "en": "while not …():"
     },
     "point": {
      "ja": "while not bridge_closed(): の なかに wait()。とじたら つぎの ぎょうへ。",
      "en": "wait() inside while not bridge_closed():. When it closes, the next line runs."
     },
     "mistake": {
      "ja": "not を わすれると、はしが とじている あいだ まつ ことに なる。",
      "en": "Forgetting not waits while the bridge is closed."
     },
     "fact": {
      "ja": "天橋立運河",
      "en": "The Amanohashidate canal"
     },
     "video": {
      "ja": "videos/ja/pymiyazu-06.mp4",
      "en": "videos/en/pymiyazu-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "rev",
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(4):\n    turn_left()\n    forward()\n    turn_right()\n    forward()",
     "title": {
      "ja": "ステージ7　ぎゃくに たどる",
      "en": "Stage 7: Trace it backwards"
     },
     "text": {
      "ja": "ステージ4 の みちを もどろう。めいれいの じゅんばんを ぎゃくに して、left と right を いれかえる。",
      "en": "Walk the Stage 4 path back. Reverse the order of the commands and swap left and right."
     },
     "hint": {
      "ja": "for i in range(4): の なかで turn_left() forward() turn_right() forward()",
      "en": "for i in range(4): turn_left(), forward(), turn_right(), forward()"
     },
     "goal": {
      "ja": "ぎゃくに たどろう",
      "en": "Trace it backwards"
     },
     "point": {
      "ja": "いきの 4ぎょうを したから よんで、left と right を いれかえる。",
      "en": "Read the 4 lines bottom-up and swap left and right."
     },
     "mistake": {
      "ja": "いきと おなじ コードだと うみに おちる。",
      "en": "The same code as the way there falls into the sea."
     },
     "fact": {
      "ja": "股のぞき",
      "en": "Matanozoki (looking between your legs)"
     },
     "video": {
      "ja": "videos/ja/pymiyazu-07.mp4",
      "en": "videos/en/pymiyazu-07.mp4"
     }
    }
   ]
  },
  {
   "key": "takahama",
   "file": "takahama.html",
   "icon": "⛰️",
   "name": {
    "ja": "たかはま ぐるっと たんけん",
    "en": "Takahama Explorer"
   },
   "intro": {
    "ja": "福井県高浜町を めぐります。佐伎治神社で おまいり、和田海岸で ゴミひろい、ハーバルビレッジで ハーブつみ、そして 青葉山へ。「もし〜なら／でなければ」「かずを わたす じぶんの ブロック」「〜まで くりかえす ＋ もし」を まなびます。ステージ5〜7 は やまを よこから みた ばんめんです。",
    "en": "Explore Takahama in Fukui: pray at Sakichi Shrine, clean up Wada Beach, pick herbs at the Herbal Village, then climb Mt. Aoba. Learn “if … else”, blocks that take a number, and “repeat until” with “if”. Stages 5–7 show the mountain from the side."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": 7,
     "img": {
      "ja": "images/answers/takahama1.png",
      "en": "images/answers/en/takahama1.png"
     },
     "title": {
      "ja": "ステージ1　佐伎治神社へ おまいり",
      "en": "Stage 1: Visit Sakichi Shrine"
     },
     "text": {
      "ja": "えきから じんじゃまで あるいて、とりいの マスで「おまいり する ⛩️」。",
      "en": "Walk from the station to the shrine and “pray ⛩️” at the torii gate."
     },
     "hint": {
      "ja": "まえに すすむ 3かい → ひだりを むく → まえに すすむ 2かい → おまいり する",
      "en": "forward ×3 → turn left → forward ×2 → pray"
     },
     "goal": {
      "ja": "じゅんばんに あるこう",
      "en": "Walk in order"
     },
     "point": {
      "ja": "すすむ 3かい → ひだりを むく → すすむ 2かい → おまいり。",
      "en": "Forward ×3 → turn left → forward ×2 → pray."
     },
     "mistake": {
      "ja": "みぎを むくと いえに ぶつかる。",
      "en": "Turning right walks into a house."
     },
     "fact": {
      "ja": "佐伎治神社",
      "en": "Sakichi Shrine"
     },
     "video": {
      "ja": "videos/ja/takahama-01.mp4",
      "en": "videos/en/takahama-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/takahama2.png",
      "en": "images/answers/en/takahama2.png"
     },
     "title": {
      "ja": "ステージ2　七年祭の おたびしょ めぐり",
      "en": "Stage 2: The festival stops"
     },
     "text": {
      "ja": "みこしと いっしょに あるき、3つの おたびしょ 🏮 で「おまいり する」。おなじ うごきを くりかえそう。",
      "en": "Walk with the portable shrine and “pray” at the 3 resting places 🏮. Find the part that repeats."
     },
     "hint": {
      "ja": "3かい くりかえす（すすむ → すすむ → おまいり）→ すすむ",
      "en": "repeat 3 (forward → forward → pray) → forward"
     },
     "goal": {
      "ja": "くりかえしで まとめよう",
      "en": "Use a loop"
     },
     "point": {
      "ja": "「すすむ・すすむ・おまいり」が 3かい。さいごに すすむ で はたへ。",
      "en": "“Forward, forward, pray” 3 times, then one more forward to the flag."
     },
     "mistake": {
      "ja": "さいごの すすむ を くりかえしの なかに いれると、おまいり する ところが ずれる。",
      "en": "Putting the last forward inside the loop shifts the praying spots."
     },
     "fact": {
      "ja": "高浜七年祭",
      "en": "The Takahama Seven-Year Festival"
     },
     "video": {
      "ja": "videos/ja/takahama-02.mp4",
      "en": "videos/en/takahama-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "if",
      "loop",
      "algo"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/takahama3.png",
      "en": "images/answers/en/takahama3.png"
     },
     "title": {
      "ja": "ステージ3　和田海岸の ビーチクリーン",
      "en": "Stage 3: Beach clean-up at Wada"
     },
     "text": {
      "ja": "すなはまの ゴミを ひろおう。ゴミの ばしょは じっこう する たびに かわるよ。20この はまで テストするよ！",
      "en": "Pick up the trash on the beach. The trash moves every time you run! Tested on 20 beaches."
     },
     "hint": {
      "ja": "7かい くりかえす（すすむ → もし ゴミが あったら［ひろう］）",
      "en": "repeat 7 (forward → if there is trash: pick up)"
     },
     "goal": {
      "ja": "ゴミが ある ときだけ ひろう",
      "en": "Pick up only when there is trash"
     },
     "point": {
      "ja": "くりかえしの なかで「すすむ」の あとに「もし ゴミが あったら［ひろう］」。",
      "en": "Inside the loop: forward, then “if there is trash: pick up”."
     },
     "mistake": {
      "ja": "「もし」を つかわず ひろう と、ゴミの ない マスで とまる。ばしょを きめうち すると テストで しっぱい。",
      "en": "Picking without “if” stops on an empty square; fixing the places fails the tests."
     },
     "fact": {
      "ja": "ブルーフラッグの ビーチ",
      "en": "A Blue Flag beach"
     },
     "video": {
      "ja": "videos/ja/takahama-03.mp4",
      "en": "videos/en/takahama-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "if",
      "loop",
      "algo"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/takahama4.png",
      "en": "images/answers/en/takahama4.png"
     },
     "title": {
      "ja": "ステージ4　ハーバルビレッジの はたけ",
      "en": "Stage 4: The herb garden"
     },
     "text": {
      "ja": "ハーブ 🌿 は「つむ」、ざっそう 🍂 は「ぬく」。どちらが くるか わからないので「もし 〜なら … でなければ …」を つかおう。20この はたけで テストするよ！",
      "en": "Pick the herbs 🌿 and pull the weeds 🍂. You don’t know which comes next, so use “if … else”. Tested on 20 gardens!"
     },
     "hint": {
      "ja": "7かい くりかえす（すすむ → もし ハーブ なら［つむ］でなければ［ぬく］）",
      "en": "repeat 7 (forward → if herb: pick it, else: pull the weed)"
     },
     "goal": {
      "ja": "もし 〜なら／でなければ",
      "en": "If … else"
     },
     "point": {
      "ja": "どの マスも ハーブ か ざっそう。「でなければ」で かならず どちらかを する。",
      "en": "Every square is a herb or a weed, so “else” always does one of the two."
     },
     "mistake": {
      "ja": "「もし」だけ だと ざっそうが のこる。ぎゃくに すると ハーブを ぬいて しまう。",
      "en": "With only “if”, the weeds stay; swapping them pulls out the herbs."
     },
     "fact": {
      "ja": "青葉山ハーバルビレッジ",
      "en": "Aobayama Herbal Village"
     },
     "video": {
      "ja": "videos/ja/takahama-04.mp4",
      "en": "videos/en/takahama-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "func",
      "param",
      "loop"
     ],
     "limit": 8,
     "img": {
      "ja": "images/answers/takahama5.png",
      "en": "images/answers/en/takahama5.png"
     },
     "title": {
      "ja": "ステージ5　青葉山を のぼろう",
      "en": "Stage 5: Climb Mt. Aoba"
     },
     "text": {
      "ja": "「のぼる（だん）」を じぶんの ブロックに しよう。2だん・2だん と かずを かえて つかえるよ。",
      "en": "Make your own block “climb” that takes a number of steps, then use it with 2 and 2."
     },
     "hint": {
      "ja": "「つくる」の なか：「だん」の かずだけ くりかえす（のぼる）。うごかす ほう：のぼる 2だん → すすむ 2かい → のぼる 2だん → すすむ",
      "en": "In “make”: repeat “steps” times (climb up). Main: climb 2 → forward ×2 → climb 2 → forward"
     },
     "goal": {
      "ja": "かずを わたす じぶんの ブロック",
      "en": "A block that takes a number"
     },
     "point": {
      "ja": "「のぼる（だん）」の なかは「だん」の かずだけ くりかえす（のぼる）。つかう ときに 2 を いれる。",
      "en": "Inside “climb (steps)”: repeat “steps” times (climb up). Put 2 in when you use it."
     },
     "mistake": {
      "ja": "のぼる 3だん だと、たいらな ところで「のぼる」に なって とまる。",
      "en": "Climbing 3 steps tries to climb on flat ground and stops."
     },
     "fact": {
      "ja": "青葉山（若狭富士）",
      "en": "Mt. Aoba (Wakasa Fuji)"
     },
     "video": {
      "ja": "videos/ja/takahama-05.mp4",
      "en": "videos/en/takahama-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "func",
      "param"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/takahama6.png",
      "en": "images/answers/en/takahama6.png"
     },
     "title": {
      "ja": "ステージ6　ふたつの ピーク",
      "en": "Stage 6: Two peaks"
     },
     "text": {
      "ja": "西峰に のぼって、すこし くだって、東峰 🚩 へ。",
      "en": "Climb to the West Peak, go down a little, then up to the East Peak 🚩."
     },
     "hint": {
      "ja": "のぼる 4だん → くだる → のぼる 1だん",
      "en": "climb 4 → climb down → climb 1"
     },
     "goal": {
      "ja": "かずを かえて つかう",
      "en": "Use it with different numbers"
     },
     "point": {
      "ja": "のぼる 4だん → くだる → のぼる 1だん。おなじ ブロックを ちがう かずで つかう。",
      "en": "Climb 4 → climb down → climb 1: the same block with different numbers."
     },
     "mistake": {
      "ja": "西峰の あとで「すすむ」に すると「くだりざかだよ」と とまる。",
      "en": "Using “forward” after the West Peak stops with “the path goes down”."
     },
     "fact": {
      "ja": "東峰と 西峰",
      "en": "East Peak and West Peak"
     },
     "video": {
      "ja": "videos/ja/takahama-06.mp4",
      "en": "videos/en/takahama-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "until",
      "if",
      "algo"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/takahama7.png",
      "en": "images/answers/en/takahama7.png"
     },
     "title": {
      "ja": "ステージ7　どんな やまでも さんちょうへ",
      "en": "Stage 7: Any mountain"
     },
     "text": {
      "ja": "やまの かたちは じっこう する たびに かわる。「さんちょうに つくまで くりかえす」と「もし」で、どの やまでも のぼれる プログラムに しよう。20この やまで テストするよ！",
      "en": "The mountain changes every time. Use “repeat until the summit” and “if … else” so you can climb any mountain. Tested on 20 mountains!"
     },
     "hint": {
      "ja": "さんちょうに つくまで くりかえす（もし のぼりざか なら［のぼる］でなければ［すすむ］）",
      "en": "repeat until the summit (if the path ahead goes up: climb up, else: move forward)"
     },
     "goal": {
      "ja": "どんな やまでも のぼれる",
      "en": "Climb any mountain"
     },
     "point": {
      "ja": "さんちょうに つくまで くりかえす（もし のぼりざか なら のぼる、でなければ すすむ）。",
      "en": "Repeat until the summit (if the path goes up: climb up, else: forward)."
     },
     "mistake": {
      "ja": "「7かい くりかえす」に すると、さんちょうが ちかい やまで いきすぎて しっぱい する。",
      "en": "“Repeat 7 times” overshoots when the summit is closer."
     },
     "fact": {
      "ja": "オオキンレイカ",
      "en": "Ōkinreika"
     },
     "video": {
      "ja": "videos/ja/takahama-07.mp4",
      "en": "videos/en/takahama-07.mp4"
     }
    }
   ]
  },
  {
   "key": "takahamajr",
   "file": "takahama-junior.html",
   "icon": "🧭",
   "name": {
    "ja": "やじるしで たかはま",
    "en": "Takahama with Arrows"
   },
   "intro": {
    "ja": "やじるしで あるく、ていがくねん むけの たかはま。じゅんばん と くりかえし、さいごは やまのぼり。",
    "en": "Takahama for younger kids, with arrows: order and loops, ending with a mountain climb."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/takahamajr1.png",
      "en": "images/answers/en/takahamajr1.png"
     },
     "title": {
      "ja": "ステージ1　じんじゃへ いこう",
      "en": "Stage 1: To the shrine"
     },
     "text": {
      "ja": "「みぎへ ➡」を 2かい、「うえへ ⬆」を 2かい。とりいで「おまいり ⛩️」。",
      "en": "Go right ➡ 2 times and up ⬆ 2 times, then pray ⛩️."
     },
     "hint": {
      "ja": "みぎへ 2つ → うえへ 2つ → おまいり",
      "en": "right ×2 → up ×2 → pray"
     },
     "goal": {
      "ja": "やじるしを ならべよう",
      "en": "Line up arrows"
     },
     "point": {
      "ja": "みぎへ 2つ → うえへ 2つ → おまいり。",
      "en": "Right ×2 → up ×2 → pray."
     },
     "mistake": {
      "ja": "うえへ を さきに すると いえに ぶつかる。",
      "en": "Going up first walks into a house."
     },
     "fact": {
      "ja": "佐伎治神社",
      "en": "Sakichi Shrine"
     },
     "video": {
      "ja": "videos/ja/takahamajr-01.mp4",
      "en": "videos/en/takahamajr-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/takahamajr2.png",
      "en": "images/answers/en/takahamajr2.png"
     },
     "title": {
      "ja": "ステージ2　おまつりの みち",
      "en": "Stage 2: The festival road"
     },
     "text": {
      "ja": "2つの おたびしょ 🏮 で おまいり して、はたまで いこう。くりかえしを つかおう。",
      "en": "Pray at the 2 resting places 🏮 and reach the flag. Use a loop."
     },
     "hint": {
      "ja": "2かい くりかえす（みぎへ → おまいり → みぎへ）",
      "en": "repeat 2 (right → pray → right)"
     },
     "goal": {
      "ja": "くりかえしを つかおう",
      "en": "Use a loop"
     },
     "point": {
      "ja": "「みぎへ・おまいり・みぎへ」が 2かい。",
      "en": "“Right, pray, right” twice."
     },
     "mistake": {
      "ja": "おまいり の ばしょが 1マス ずれると しっぱい。",
      "en": "Praying one square off fails."
     },
     "fact": {
      "ja": "高浜七年祭",
      "en": "The Takahama Seven-Year Festival"
     },
     "video": {
      "ja": "videos/ja/takahamajr-02.mp4",
      "en": "videos/en/takahamajr-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/takahamajr3.png",
      "en": "images/answers/en/takahamajr3.png"
     },
     "title": {
      "ja": "ステージ3　はまべの ゴミひろい",
      "en": "Stage 3: Beach clean-up"
     },
     "text": {
      "ja": "すなはまの ゴミ 🗑 を ひろおう。おなじ うごきを みつけよう。",
      "en": "Pick up the trash 🗑 on the beach. Find the part that repeats."
     },
     "hint": {
      "ja": "2かい くりかえす（みぎへ → ひろう → みぎへ）",
      "en": "repeat 2 (right → pick up → right)"
     },
     "goal": {
      "ja": "ゴミひろいの くりかえし",
      "en": "Clean-up loop"
     },
     "point": {
      "ja": "「みぎへ・ひろう・みぎへ」が 2かい。",
      "en": "“Right, pick up, right” twice."
     },
     "mistake": {
      "ja": "ゴミの ない マスで ひろうと とまる。",
      "en": "Picking up on an empty square stops."
     },
     "fact": {
      "ja": "ブルーフラッグの ビーチ",
      "en": "A Blue Flag beach"
     },
     "video": {
      "ja": "videos/ja/takahamajr-03.mp4",
      "en": "videos/en/takahamajr-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/takahamajr4.png",
      "en": "images/answers/en/takahamajr4.png"
     },
     "title": {
      "ja": "ステージ4　ハーブを つもう",
      "en": "Stage 4: Pick the herbs"
     },
     "text": {
      "ja": "ハーブ 🌿 を 4つ つもう。くりかえしで まとめよう。",
      "en": "Pick all 4 herbs 🌿 with a loop."
     },
     "hint": {
      "ja": "4かい くりかえす（みぎへ → ハーブを つむ）",
      "en": "repeat 4 (right → pick the herb)"
     },
     "goal": {
      "ja": "ハーブつみの くりかえし",
      "en": "Herb-picking loop"
     },
     "point": {
      "ja": "「みぎへ → つむ」を 4かい。",
      "en": "Repeat “right → pick” 4 times."
     },
     "mistake": {
      "ja": "つむ が くりかえしの そとだと 1つしか つめない。",
      "en": "With “pick” outside the loop you pick only one."
     },
     "fact": {
      "ja": "青葉山ハーバルビレッジ",
      "en": "Aobayama Herbal Village"
     },
     "video": {
      "ja": "videos/ja/takahamajr-04.mp4",
      "en": "videos/en/takahamajr-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/takahamajr5.png",
      "en": "images/answers/en/takahamajr5.png"
     },
     "title": {
      "ja": "ステージ5　やまに のぼろう",
      "en": "Stage 5: Up the mountain"
     },
     "text": {
      "ja": "「のぼる ⛰️」で 3だん のぼって、「みぎへ ➡」で はた 🚩 まで。",
      "en": "Climb ⛰️ 3 steps, then go right ➡ to the flag 🚩."
     },
     "hint": {
      "ja": "3かい くりかえす（のぼる）→ みぎへ",
      "en": "repeat 3 (climb up) → right"
     },
     "goal": {
      "ja": "やまに のぼろう",
      "en": "Climb the mountain"
     },
     "point": {
      "ja": "のぼる を 3かい くりかえして、みぎへ。",
      "en": "Repeat “climb up” 3 times, then right."
     },
     "mistake": {
      "ja": "のぼる が 4かい だと、たいらな ところで とまる。",
      "en": "Climbing 4 times stops on flat ground."
     },
     "fact": {
      "ja": "青葉山（若狭富士）",
      "en": "Mt. Aoba (Wakasa Fuji)"
     },
     "video": {
      "ja": "videos/ja/takahamajr-05.mp4",
      "en": "videos/en/takahamajr-05.mp4"
     }
    }
   ]
  },
  {
   "key": "pytakahama",
   "file": "python-takahama.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで たかはま",
    "en": "Python Takahama"
   },
   "intro": {
    "ja": "たかはまを Python で。if・else、ひきすう つきの def climb(n):、while not at_top(): を かきます。",
    "en": "Takahama in Python: if / else, def climb(n): with a parameter, and while not at_top():."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nforward()\nturn_left()\nforward()\nforward()\npray()",
     "title": {
      "ja": "ステージ1　forward() と pray()",
      "en": "Stage 1: forward() and pray()"
     },
     "text": {
      "ja": "じんじゃまで あるいて pray()。",
      "en": "Walk to the shrine and pray()."
     },
     "hint": {
      "ja": "forward() ×3 → turn_left() → forward() ×2 → pray()",
      "en": "forward() ×3 → turn_left() → forward() ×2 → pray()"
     },
     "goal": {
      "ja": "pray() を つかおう",
      "en": "Use pray()"
     },
     "point": {
      "ja": "forward() 3ぎょう → turn_left() → forward() 2ぎょう → pray()。",
      "en": "Three forward(), turn_left(), two forward(), pray()."
     },
     "mistake": {
      "ja": "turn_right() だと いえに ぶつかる。",
      "en": "turn_right() walks into a house."
     },
     "fact": {
      "ja": "佐伎治神社",
      "en": "Sakichi Shrine"
     },
     "video": {
      "ja": "videos/ja/pytakahama-01.mp4",
      "en": "videos/en/pytakahama-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(3):\n    forward()\n    forward()\n    pray()\nforward()",
     "title": {
      "ja": "ステージ2　for で おたびしょ",
      "en": "Stage 2: for and the festival stops"
     },
     "text": {
      "ja": "3つの おたびしょで pray()。くりかえす ところを for で かこう。",
      "en": "pray() at the 3 resting places. Use for for the part that repeats."
     },
     "hint": {
      "ja": "for i in range(3): の なかで forward() forward() pray() → さいごに forward()",
      "en": "for i in range(3): forward(), forward(), pray() → forward()"
     },
     "goal": {
      "ja": "for で くりかえす",
      "en": "Repeat with for"
     },
     "point": {
      "ja": "for の なかに forward() 2ぎょうと pray()。さいごの forward() は じさげ しない。",
      "en": "Two forward() and pray() inside for; the last forward() is not indented."
     },
     "mistake": {
      "ja": "さいごの forward() を じさげ すると 3かい すすんで しまう。",
      "en": "Indenting the last forward() runs it 3 times."
     },
     "fact": {
      "ja": "高浜七年祭",
      "en": "The Takahama Seven-Year Festival"
     },
     "video": {
      "ja": "videos/ja/pytakahama-02.mp4",
      "en": "videos/en/pytakahama-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "if",
      "loop",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(7):\n    forward()\n    if is_trash():\n        pick_up()",
     "title": {
      "ja": "ステージ3　if is_trash():",
      "en": "Stage 3: if is_trash():"
     },
     "text": {
      "ja": "ゴミを ひろおう。ばしょは まいかい かわるので if で しらべよう。20この はまで テストするよ！",
      "en": "Pick up the trash. It moves every run, so check with if. Tested on 20 beaches!"
     },
     "hint": {
      "ja": "for i in range(7): の なかで forward()、そのあと if is_trash(): pick_up()",
      "en": "for i in range(7): forward(), then if is_trash(): pick_up()"
     },
     "goal": {
      "ja": "if is_trash():",
      "en": "if is_trash():"
     },
     "point": {
      "ja": "for の なかで forward() の あとに if is_trash(): pick_up()。",
      "en": "Inside for: forward(), then if is_trash(): pick_up()."
     },
     "mistake": {
      "ja": "pick_up() を if の なかに じさげ しないと、ゴミが ない マスで とまる。",
      "en": "If pick_up() is not indented inside if, it stops on an empty square."
     },
     "fact": {
      "ja": "ブルーフラッグの ビーチ",
      "en": "A Blue Flag beach"
     },
     "video": {
      "ja": "videos/ja/pytakahama-03.mp4",
      "en": "videos/en/pytakahama-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "if",
      "loop",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(7):\n    forward()\n    if is_herb():\n        pick_herb()\n    else:\n        pull_weed()",
     "title": {
      "ja": "ステージ4　if ・ else",
      "en": "Stage 4: if / else"
     },
     "text": {
      "ja": "ハーブ なら pick_herb()、そうで なければ pull_weed()。20この はたけで テストするよ！",
      "en": "If it is a herb, pick_herb(); else pull_weed(). Tested on 20 gardens!"
     },
     "hint": {
      "ja": "for i in range(7): の なかで forward()、if is_herb(): pick_herb()  else: pull_weed()",
      "en": "for i in range(7): forward(), if is_herb(): pick_herb()  else: pull_weed()"
     },
     "goal": {
      "ja": "if と else",
      "en": "if and else"
     },
     "point": {
      "ja": "if is_herb(): pick_herb() と else: pull_weed()。else は if と おなじ じさげ。",
      "en": "if is_herb(): pick_herb() and else: pull_weed(). else has the same indent as if."
     },
     "mistake": {
      "ja": "else の あとの : を わすれると SyntaxError。",
      "en": "Forgetting the colon after else gives SyntaxError."
     },
     "fact": {
      "ja": "青葉山ハーバルビレッジ",
      "en": "Aobayama Herbal Village"
     },
     "video": {
      "ja": "videos/ja/pytakahama-04.mp4",
      "en": "videos/en/pytakahama-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "func",
      "param",
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "def climb(n):\n    for i in range(n):\n        climb_up()\n\nclimb(2)\nforward()\nforward()\nclimb(2)\nforward()",
     "title": {
      "ja": "ステージ5　def climb(n):",
      "en": "Stage 5: def climb(n):"
     },
     "text": {
      "ja": "「def climb(n):」で n だん のぼる めいれいを つくって、climb(2) を 2かい つかおう。",
      "en": "Make “def climb(n):” that climbs n steps, and use climb(2) twice."
     },
     "hint": {
      "ja": "def climb(n): の なかで for i in range(n): climb_up()。そのあと climb(2) → forward() ×2 → climb(2) → forward()",
      "en": "def climb(n): for i in range(n): climb_up(). Then climb(2) → forward() ×2 → climb(2) → forward()"
     },
     "goal": {
      "ja": "def climb(n):",
      "en": "def climb(n):"
     },
     "point": {
      "ja": "def climb(n): の なかで for i in range(n): climb_up()。つかう ときは climb(2)。",
      "en": "Inside def climb(n): for i in range(n): climb_up(). Call it as climb(2)."
     },
     "mistake": {
      "ja": "climb() の () に かずを わすれると TypeError。",
      "en": "Forgetting the number in climb() gives TypeError."
     },
     "fact": {
      "ja": "青葉山（若狭富士）",
      "en": "Mt. Aoba (Wakasa Fuji)"
     },
     "video": {
      "ja": "videos/ja/pytakahama-05.mp4",
      "en": "videos/en/pytakahama-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "func",
      "param",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "def climb(n):\n    for i in range(n):\n        climb_up()\n\nclimb(4)\nclimb_down()\nclimb(1)",
     "title": {
      "ja": "ステージ6　ふたつの ピーク",
      "en": "Stage 6: Two peaks"
     },
     "text": {
      "ja": "climb(4) で 西峰、climb_down() で くだって、climb(1) で 東峰へ。",
      "en": "climb(4) to the West Peak, climb_down(), then climb(1) to the East Peak."
     },
     "hint": {
      "ja": "def climb(n): … → climb(4) → climb_down() → climb(1)",
      "en": "def climb(n): … → climb(4) → climb_down() → climb(1)"
     },
     "goal": {
      "ja": "ひきすうを かえて つかう",
      "en": "Change the argument"
     },
     "point": {
      "ja": "climb(4) → climb_down() → climb(1)。",
      "en": "climb(4) → climb_down() → climb(1)."
     },
     "mistake": {
      "ja": "climb(5) に すると がけで とまる。",
      "en": "climb(5) stops at a cliff."
     },
     "fact": {
      "ja": "東峰と 西峰",
      "en": "East Peak and West Peak"
     },
     "video": {
      "ja": "videos/ja/pytakahama-06.mp4",
      "en": "videos/en/pytakahama-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "until",
      "if",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_top():\n    if is_slope():\n        climb_up()\n    else:\n        forward()",
     "title": {
      "ja": "ステージ7　while not at_top():",
      "en": "Stage 7: while not at_top():"
     },
     "text": {
      "ja": "やまの かたちは まいかい かわる。さんちょうで ない あいだ、is_slope() なら climb_up()、ちがえば forward()。20この やまで テストするよ！",
      "en": "The mountain changes every run. Repeat while you are not at the top: if is_slope() climb_up(), else forward(). Tested on 20 mountains!"
     },
     "hint": {
      "ja": "while not at_top(): の なかで if is_slope(): climb_up()  else: forward()",
      "en": "while not at_top(): if is_slope(): climb_up()  else: forward()"
     },
     "goal": {
      "ja": "while not at_top():",
      "en": "while not at_top():"
     },
     "point": {
      "ja": "while not at_top(): の なかで if is_slope(): climb_up() else: forward()。",
      "en": "Inside while not at_top(): if is_slope(): climb_up() else: forward()."
     },
     "mistake": {
      "ja": "for i in range(7): だと、さんちょうが ちかい やまで いきすぎる。",
      "en": "for i in range(7): overshoots when the summit is closer."
     },
     "fact": {
      "ja": "オオキンレイカ",
      "en": "Ōkinreika"
     },
     "video": {
      "ja": "videos/ja/pytakahama-07.mp4",
      "en": "videos/en/pytakahama-07.mp4"
     }
    }
   ]
  },
  {
   "key": "tokachi",
   "file": "tokachi.html",
   "icon": "🌾",
   "name": {
    "ja": "とかち ひろびろ たんけん",
    "en": "Wide Tokachi Explorer"
   },
   "intro": {
    "ja": "北海道 十勝地方を めぐります。帯広から トラクターで はたけへ、ぼうふうりんを うえ、パッチワークの はたけに たねまき、りんさく、十勝川の 魚道を のぼる サケ、ジュエリーアイス、そして 大樹町から ロケットの うちあげ。「くりかえしの なかの くりかえし」「もし … でなければ もし …」「へんすうを くらべる」「かつ」「カウントダウン」を まなびます。",
    "en": "Explore the Tokachi region of Hokkaido: drive a tractor from Obihiro to the farm, plant a windbreak, sow a patchwork field, rotate crops, help salmon up the Tokachi River fish ladder, photograph Jewelry Ice, and launch a rocket from Taiki. Learn loops inside loops, “else if”, comparing a variable, “and”, and counting down."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": 9,
     "img": {
      "ja": "images/answers/tokachi1.png",
      "en": "images/answers/en/tokachi1.png"
     },
     "title": {
      "ja": "ステージ1　帯広から はたけへ",
      "en": "Stage 1: From Obihiro to the farm"
     },
     "text": {
      "ja": "おびひろの まちから トラクターで、むぎばたけの あいだの みちを とおって はたけの いりぐち 🚩 へ。",
      "en": "Drive the tractor from the town along the road to the field gate 🚩."
     },
     "hint": {
      "ja": "まえに すすむ 3かい → ひだりを むく → まえに すすむ 2かい → みぎを むく → まえに すすむ 2かい",
      "en": "forward ×3 → turn left → forward ×2 → turn right → forward ×2"
     },
     "goal": {
      "ja": "じゅんばんに すすもう",
      "en": "Move in order"
     },
     "point": {
      "ja": "すすむ 3かい → ひだり → すすむ 2かい → みぎ → すすむ 2かい。",
      "en": "Forward ×3 → left → forward ×2 → right → forward ×2."
     },
     "mistake": {
      "ja": "みぎ と ひだりを まちがえると むぎばたけに はいって とまる。",
      "en": "Mixing up left and right drives into the wheat and stops."
     },
     "fact": {
      "ja": "晩成社と 十勝の かいたく",
      "en": "Banseisha and the opening of Tokachi"
     },
     "video": {
      "ja": "videos/ja/tokachi-01.mp4",
      "en": "videos/en/tokachi-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/tokachi2.png",
      "en": "images/answers/en/tokachi2.png"
     },
     "title": {
      "ja": "ステージ2　ぼうふうりんの なえぎ",
      "en": "Stage 2: Windbreak saplings"
     },
     "text": {
      "ja": "3つの くいの ところに カラマツの なえぎ 🌲 を うえよう。おなじ うごきを くりかえそう。",
      "en": "Plant a larch sapling 🌲 at each of the 3 stakes. Find the part that repeats."
     },
     "hint": {
      "ja": "3かい くりかえす（すすむ → うえる → すすむ）→ すすむ",
      "en": "repeat 3 (forward → plant → forward) → forward"
     },
     "goal": {
      "ja": "くりかえしで まとめよう",
      "en": "Use a loop"
     },
     "point": {
      "ja": "「すすむ・うえる・すすむ」が 3かい。さいごに すすむ で はたへ。",
      "en": "“Forward, plant, forward” 3 times, then forward to the flag."
     },
     "mistake": {
      "ja": "うえる を くりかえしの そとに おくと 1ぽんしか うえられない。",
      "en": "With “plant” outside the loop you plant only one."
     },
     "fact": {
      "ja": "防風林",
      "en": "Windbreaks"
     },
     "video": {
      "ja": "videos/ja/tokachi-02.mp4",
      "en": "videos/en/tokachi-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "nest",
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/tokachi3.png",
      "en": "images/answers/en/tokachi3.png"
     },
     "title": {
      "ja": "ステージ3　パッチワークの はたけ",
      "en": "Stage 3: The patchwork field"
     },
     "text": {
      "ja": "3れつ × 6マスの はたけに たね 🌱 を まこう。1れつ まいたら「Uターン」。くりかえしの なかに くりかえしを いれよう。",
      "en": "Sow seeds 🌱 in all 3 rows × 6 squares. After each row, make a “U-turn”. Put a loop inside a loop!"
     },
     "hint": {
      "ja": "3かい くりかえす（6かい くりかえす（すすむ → まく）→ Uターン）",
      "en": "repeat 3 (repeat 6 (forward → sow) → U-turn)"
     },
     "goal": {
      "ja": "くりかえしの なかの くりかえし",
      "en": "A loop inside a loop"
     },
     "point": {
      "ja": "なかの くりかえし（6かい：すすむ・まく）で 1れつ。そとの くりかえし（3かい）で 3れつ。Uターン は なかの くりかえしの あと。",
      "en": "The inner loop (6: forward, sow) does one row; the outer loop (3) does three rows. The U-turn comes after the inner loop."
     },
     "mistake": {
      "ja": "Uターン を なかの くりかえしに いれると、1マス ごとに まがって ぼうふうりんに ぶつかる。",
      "en": "Putting the U-turn inside the inner loop turns every square and hits the windbreak."
     },
     "fact": {
      "ja": "パッチワークの けしき",
      "en": "A patchwork landscape"
     },
     "video": {
      "ja": "videos/ja/tokachi-03.mp4",
      "en": "videos/en/tokachi-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "elif",
      "if",
      "algo"
     ],
     "limit": 9,
     "img": {
      "ja": "images/answers/tokachi4.png",
      "en": "images/answers/en/tokachi4.png"
     },
     "title": {
      "ja": "ステージ4　りんさくで うえよう",
      "en": "Stage 4: Crop rotation"
     },
     "text": {
      "ja": "きょねんの さくもつの つぎを うえよう：こむぎ → てんさい → まめ → じゃがいも → こむぎ。きょねんの さくもつは まいかい かわるので「もし … でなければ もし …」で えらぼう。20この はたけで テストするよ！",
      "en": "Plant the next crop after last year’s: wheat → sugar beet → beans → potatoes → wheat. Last year’s crops change every run, so use “if … else if …”. Tested on 20 farms!"
     },
     "hint": {
      "ja": "7かい くりかえす（すすむ → もし きょねんが こむぎ なら［てんさい］でなければ もし てんさい なら［まめ］でなければ もし まめ なら［じゃがいも］でなければ［こむぎ］）",
      "en": "repeat 7 (forward → if last year was wheat: plant sugar beet, else if sugar beet: beans, else if beans: potatoes, else: wheat)"
     },
     "goal": {
      "ja": "いくつかに わかれる もし",
      "en": "Many branches"
     },
     "point": {
      "ja": "きょねんが こむぎ・てんさい・まめ なら その つぎ、どれでも なければ（じゃがいも）こむぎ。「でなければ」の なかに また「もし」。",
      "en": "If last year was wheat, beet or beans, plant the next; otherwise (potatoes) plant wheat. Put another “if” inside “else”."
     },
     "mistake": {
      "ja": "いつも おなじ さくもつを うえると、きょねんと おなじ はたけで とまる。テストで ばしょが かわる。",
      "en": "Always planting the same crop stops at a field that grew it last year; the tests change the fields."
     },
     "fact": {
      "ja": "畑作4品と りんさく",
      "en": "Four crops in rotation"
     },
     "video": {
      "ja": "videos/ja/tokachi-04.mp4",
      "en": "videos/en/tokachi-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "cmp",
      "var",
      "if"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/tokachi5.png",
      "en": "images/answers/en/tokachi5.png"
     },
     "title": {
      "ja": "ステージ5　サケの ぼうけん（十勝川の 魚道）",
      "en": "Stage 5: Salmon on the fish ladder"
     },
     "text": {
      "ja": "サケ 🐟 が だんだんの 魚道を のぼって 川の 上流へ。たいらは ちから 1、だんを とびこえるのは ちから 2。ちからが 2より すくない ときだけ プールで ひと いき いれよう（やすめるのは 3かい まで）。",
      "en": "Help the salmon 🐟 swim up the fish ladder. Flat costs 1 power, jumping a step costs 2. Rest in a pool only when power is less than 2 (3 rests at most)."
     },
     "hint": {
      "ja": "7かい くりかえす（もし ちから ＜ 2 なら［やすむ］→ およいで すすむ）",
      "en": "repeat 7 (if power < 2: rest → swim forward)"
     },
     "goal": {
      "ja": "へんすうを くらべよう",
      "en": "Compare a variable"
     },
     "point": {
      "ja": "ちからが 2より すくない ときだけ やすむ。たいら 1、だん 2 つかう。",
      "en": "Rest only when power is less than 2. Flat uses 1, a step uses 2."
     },
     "mistake": {
      "ja": "やすまないと とちゅうで ながされる。まいかい やすむと「やすみ すぎ」。",
      "en": "Never resting gets washed back; resting every time is too many rests."
     },
     "fact": {
      "ja": "十勝川の サケと 魚道",
      "en": "Salmon and the fish ladder"
     },
     "video": {
      "ja": "videos/ja/tokachi-05.mp4",
      "en": "videos/en/tokachi-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "and",
      "if",
      "algo"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/tokachi6.png",
      "en": "images/answers/en/tokachi6.png"
     },
     "title": {
      "ja": "ステージ6　ジュエリーアイスを とろう",
      "en": "Stage 6: Photograph the Jewelry Ice"
     },
     "text": {
      "ja": "はまべを あるいて ジュエリーアイス 💎 の しゃしんを とろう。こおりが ある「かつ」はれて いる ときだけ きれいに うつる。そらも こおりも まいかい かわるよ。20この はまで テストするよ！",
      "en": "Walk along the beach and photograph the Jewelry Ice 💎. A photo only looks good where there is ice AND it is sunny. The sky and the ice change every run. Tested on 20 beaches!"
     },
     "hint": {
      "ja": "7かい くりかえす（すすむ → もし こおりが ある かつ はれ なら［とる］）",
      "en": "repeat 7 (forward → if there is ice and it is sunny: take a photo)"
     },
     "goal": {
      "ja": "かつ（2つの じょうけん）",
      "en": "And (two conditions)"
     },
     "point": {
      "ja": "こおりが ある「かつ」はれ の ときだけ とる。どちらか 1つ では たりない。",
      "en": "Take a photo only when there is ice AND it is sunny. One of them is not enough."
     },
     "mistake": {
      "ja": "「もし こおりが ある なら」だけ だと、くもりの こおりで しっぱい。",
      "en": "With only “if there is ice”, a cloudy piece of ice fails."
     },
     "fact": {
      "ja": "ジュエリーアイス",
      "en": "Jewelry Ice"
     },
     "video": {
      "ja": "videos/ja/tokachi-06.mp4",
      "en": "videos/en/tokachi-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "until",
      "var",
      "count",
      "algo"
     ],
     "limit": 7,
     "img": {
      "ja": "images/answers/tokachi7.png",
      "en": "images/answers/en/tokachi7.png"
     },
     "title": {
      "ja": "ステージ7　大樹町から うちあげ",
      "en": "Stage 7: Launch from Taiki"
     },
     "text": {
      "ja": "はれて「かつ」かぜが よわい 日を まって、5 から 0 まで カウントダウン して うちあげ 🚀。いちばん うえの れつが 日づけ（したの もじが かぜ：つよい／よわい）。てんきは まいかい かわるよ。20しゅうかんで テストするよ！",
      "en": "Wait for a day that is sunny AND calm, count down from 5 to 0, then launch 🚀. The top row shows the days (the word at the bottom is the wind: windy / calm). The weather changes every run. Tested on 20 weeks!"
     },
     "hint": {
      "ja": "うちあげ するまで くりかえす（もし はれ かつ かぜが よわい なら［カウントを 5 に する → カウントが 0 に なるまで くりかえす（1 へらす）→ うちあげ］でなければ［つぎの 日へ］）",
      "en": "repeat until launched (if sunny and calm: set count to 5 → repeat until count is 0 (count down by 1) → launch!  else: next day)"
     },
     "goal": {
      "ja": "〜まで くりかえす と カウントダウン",
      "en": "Repeat until, and count down"
     },
     "point": {
      "ja": "うちあげ するまで くりかえす。はれ かつ かぜ よわい 日に カウントを 5 に して、0 に なるまで 1 へらしてから うちあげ。でなければ つぎの 日へ。",
      "en": "Repeat until launched. On a sunny and calm day, set the count to 5, count down to 0, then launch; otherwise go to the next day."
     },
     "mistake": {
      "ja": "日にちを きめうち すると、てんきが かわる テストで しっぱい。カウントダウンを わすれると うちあげ できない。",
      "en": "Fixing the day fails when the weather changes. Forgetting the countdown means no launch."
     },
     "fact": {
      "ja": "北海道スペースポート",
      "en": "Hokkaido Spaceport"
     },
     "video": {
      "ja": "videos/ja/tokachi-07.mp4",
      "en": "videos/en/tokachi-07.mp4"
     }
    }
   ]
  },
  {
   "key": "tokachijr",
   "file": "tokachi-junior.html",
   "icon": "🧭",
   "name": {
    "ja": "やじるしで とかち",
    "en": "Tokachi with Arrows"
   },
   "intro": {
    "ja": "やじるしで うごく、ていがくねん むけの とかち。はたけ・なえぎ・ぼくじょうの うし・サケの 魚道・ジュエリーアイス。",
    "en": "Tokachi for younger kids, with arrows: the farm, saplings, cows at the ranch, the salmon fish ladder and Jewelry Ice."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/tokachijr1.png",
      "en": "images/answers/en/tokachijr1.png"
     },
     "title": {
      "ja": "ステージ1　はたけへ いこう",
      "en": "Stage 1: To the farm"
     },
     "text": {
      "ja": "「みぎへ ➡」を 2かい、「うえへ ⬆」を 2かい。はた 🚩 まで いこう。",
      "en": "Go right ➡ 2 times and up ⬆ 2 times to the flag 🚩."
     },
     "hint": {
      "ja": "みぎへ 2つ → うえへ 2つ",
      "en": "right ×2 → up ×2"
     },
     "goal": {
      "ja": "やじるしを ならべよう",
      "en": "Line up arrows"
     },
     "point": {
      "ja": "みぎへ 2つ → うえへ 2つ。",
      "en": "Right ×2 → up ×2."
     },
     "mistake": {
      "ja": "うえへ を さきに すると いえに ぶつかる。",
      "en": "Going up first hits a house."
     },
     "fact": {
      "ja": "晩成社と 十勝の かいたく",
      "en": "Banseisha and the opening of Tokachi"
     },
     "video": {
      "ja": "videos/ja/tokachijr-01.mp4",
      "en": "videos/en/tokachijr-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/tokachijr2.png",
      "en": "images/answers/en/tokachijr2.png"
     },
     "title": {
      "ja": "ステージ2　なえぎを うえよう",
      "en": "Stage 2: Plant saplings"
     },
     "text": {
      "ja": "3つの くいに なえぎ 🌲 を うえて、はたまで いこう。くりかえしを つかおう。",
      "en": "Plant a sapling 🌲 at each of the 3 stakes, then go to the flag. Use a loop."
     },
     "hint": {
      "ja": "3かい くりかえす（みぎへ → うえる）→ みぎへ",
      "en": "repeat 3 (right → plant) → right"
     },
     "goal": {
      "ja": "くりかえしで うえよう",
      "en": "Plant with a loop"
     },
     "point": {
      "ja": "「みぎへ → うえる」を 3かい、さいごに みぎへ。",
      "en": "Repeat “right → plant” 3 times, then right."
     },
     "mistake": {
      "ja": "くりかえす かずが 2 だと、くいが 1つ のこる。",
      "en": "Repeating twice leaves one stake."
     },
     "fact": {
      "ja": "防風林",
      "en": "Windbreaks"
     },
     "video": {
      "ja": "videos/ja/tokachijr-02.mp4",
      "en": "videos/en/tokachijr-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/tokachijr3.png",
      "en": "images/answers/en/tokachijr3.png"
     },
     "title": {
      "ja": "ステージ3　ぼくじょうの うし",
      "en": "Stage 3: Cows at the ranch"
     },
     "text": {
      "ja": "ぼくじょうで 2とうの うし 🐄 を よんで、はたまで いこう。おなじ うごきを みつけよう。",
      "en": "At the ranch, call the 2 cows 🐄 and go to the flag. Find the part that repeats."
     },
     "hint": {
      "ja": "2かい くりかえす（みぎへ → よぶ → みぎへ）",
      "en": "repeat 2 (right → call → right)"
     },
     "goal": {
      "ja": "おなじ うごきを みつけよう",
      "en": "Find what repeats"
     },
     "point": {
      "ja": "「みぎへ・よぶ・みぎへ」が 2かい。",
      "en": "“Right, call, right” twice."
     },
     "mistake": {
      "ja": "うしの いない マスで よぶと とまる。",
      "en": "Calling on a square with no cow stops."
     },
     "fact": {
      "ja": "ナイタイ高原牧場",
      "en": "Naitai Highland Ranch"
     },
     "video": {
      "ja": "videos/ja/tokachijr-03.mp4",
      "en": "videos/en/tokachijr-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/tokachijr4.png",
      "en": "images/answers/en/tokachijr4.png"
     },
     "title": {
      "ja": "ステージ4　サケの 魚道",
      "en": "Stage 4: The fish ladder"
     },
     "text": {
      "ja": "サケ 🐟 が「だんを のぼる ↗」と「みぎへ ➡」で はた 🚩 まで。",
      "en": "Help the salmon 🐟 climb ↗ the steps and swim right ➡ to the flag 🚩."
     },
     "hint": {
      "ja": "2かい くりかえす（のぼる → みぎへ）",
      "en": "repeat 2 (climb → right)"
     },
     "goal": {
      "ja": "だんを のぼろう",
      "en": "Climb the steps"
     },
     "point": {
      "ja": "「のぼる → みぎへ」を 2かい。",
      "en": "Repeat “climb → right” twice."
     },
     "mistake": {
      "ja": "みぎへ から はじめると だんに ぶつかる。",
      "en": "Starting with “right” bumps into the step."
     },
     "fact": {
      "ja": "十勝川の サケと 魚道",
      "en": "Salmon and the fish ladder"
     },
     "video": {
      "ja": "videos/ja/tokachijr-04.mp4",
      "en": "videos/en/tokachijr-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/tokachijr5.png",
      "en": "images/answers/en/tokachijr5.png"
     },
     "title": {
      "ja": "ステージ5　ジュエリーアイスを とろう",
      "en": "Stage 5: Jewelry Ice"
     },
     "text": {
      "ja": "こおり 💎 を 4つ ぜんぶ しゃしんに とろう 📷。くりかえしで まとめよう。",
      "en": "Take a photo 📷 of all 4 pieces of ice 💎 with a loop."
     },
     "hint": {
      "ja": "4かい くりかえす（みぎへ → しゃしんを とる）",
      "en": "repeat 4 (right → take a photo)"
     },
     "goal": {
      "ja": "くりかえしで とろう",
      "en": "Photos with a loop"
     },
     "point": {
      "ja": "「みぎへ → とる」を 4かい。",
      "en": "Repeat “right → photo” 4 times."
     },
     "mistake": {
      "ja": "とる が くりかえしの そとだと 1まいしか とれない。",
      "en": "With “photo” outside the loop you take only one."
     },
     "fact": {
      "ja": "ジュエリーアイス",
      "en": "Jewelry Ice"
     },
     "video": {
      "ja": "videos/ja/tokachijr-05.mp4",
      "en": "videos/en/tokachijr-05.mp4"
     }
    }
   ]
  },
  {
   "key": "pytokachi",
   "file": "python-tokachi.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで とかち",
    "en": "Python Tokachi"
   },
   "intro": {
    "ja": "とかちを Python で。for の なかの for、if・elif・else、power() < 2、and、count -= 1 と while not launched(): を かきます。",
    "en": "Tokachi in Python: for inside for, if / elif / else, power() < 2, and, count -= 1, and while not launched():."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nforward()\nturn_left()\nforward()\nforward()\nturn_right()\nforward()\nforward()",
     "title": {
      "ja": "ステージ1　forward() で はたけへ",
      "en": "Stage 1: forward() to the farm"
     },
     "text": {
      "ja": "forward()・turn_left()・turn_right() で はたけの いりぐちへ。",
      "en": "Drive to the field gate with forward(), turn_left() and turn_right()."
     },
     "hint": {
      "ja": "forward() ×3 → turn_left() → forward() ×2 → turn_right() → forward() ×2",
      "en": "forward() ×3 → turn_left() → forward() ×2 → turn_right() → forward() ×2"
     },
     "goal": {
      "ja": "forward() で すすむ",
      "en": "Move with forward()"
     },
     "point": {
      "ja": "forward() 3ぎょう → turn_left() → forward() 2ぎょう → turn_right() → forward() 2ぎょう。",
      "en": "Three forward(), turn_left(), two forward(), turn_right(), two forward()."
     },
     "mistake": {
      "ja": "() を わすれると エラー。",
      "en": "Forgetting () gives an error."
     },
     "fact": {
      "ja": "晩成社と 十勝の かいたく",
      "en": "Banseisha and the opening of Tokachi"
     },
     "video": {
      "ja": "videos/ja/pytokachi-01.mp4",
      "en": "videos/en/pytokachi-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(3):\n    forward()\n    plant_tree()\n    forward()\nforward()",
     "title": {
      "ja": "ステージ2　for で なえぎ",
      "en": "Stage 2: for and saplings"
     },
     "text": {
      "ja": "3つの くいで plant_tree()。くりかえす ところを for で かこう。",
      "en": "plant_tree() at the 3 stakes. Use for for the part that repeats."
     },
     "hint": {
      "ja": "for i in range(3): の なかで forward() plant_tree() forward() → さいごに forward()",
      "en": "for i in range(3): forward(), plant_tree(), forward() → forward()"
     },
     "goal": {
      "ja": "for で くりかえす",
      "en": "Repeat with for"
     },
     "point": {
      "ja": "for の なかに forward()・plant_tree()・forward()。さいごの forward() は じさげ しない。",
      "en": "forward(), plant_tree(), forward() inside for; the last forward() is not indented."
     },
     "mistake": {
      "ja": "plant_tree() を じさげ しないと 1かいしか うえない。",
      "en": "Without indenting, plant_tree() runs once."
     },
     "fact": {
      "ja": "防風林",
      "en": "Windbreaks"
     },
     "video": {
      "ja": "videos/ja/pytokachi-02.mp4",
      "en": "videos/en/pytokachi-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "nest",
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(3):\n    for i in range(6):\n        forward()\n        sow()\n    u_turn()",
     "title": {
      "ja": "ステージ3　for の なかに for",
      "en": "Stage 3: for inside for"
     },
     "text": {
      "ja": "3れつ × 6マスで sow()。for の なかに for を いれて、1れつ ごとに u_turn()。",
      "en": "sow() in 3 rows × 6 squares. Put a for loop inside a for loop, and u_turn() after each row."
     },
     "hint": {
      "ja": "for row in range(3): の なかに for i in range(6): forward() sow()、そのあと u_turn()",
      "en": "for row in range(3): for i in range(6): forward(), sow() → u_turn()"
     },
     "goal": {
      "ja": "for の なかに for",
      "en": "for inside for"
     },
     "point": {
      "ja": "なかの for は スペース 8つ、u_turn() は スペース 4つ。",
      "en": "The inner for body has 8 spaces; u_turn() has 4."
     },
     "mistake": {
      "ja": "u_turn() を 8つ じさげ すると まいかい Uターン する。",
      "en": "Indenting u_turn() by 8 makes it U-turn every square."
     },
     "fact": {
      "ja": "パッチワークの けしき",
      "en": "A patchwork landscape"
     },
     "video": {
      "ja": "videos/ja/pytokachi-03.mp4",
      "en": "videos/en/pytokachi-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "elif",
      "if",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(7):\n    forward()\n    if last_year('wheat'):\n        plant('beet')\n    elif last_year('beet'):\n        plant('beans')\n    elif last_year('beans'):\n        plant('potato')\n    else:\n        plant('wheat')",
     "title": {
      "ja": "ステージ4　if ・ elif ・ else",
      "en": "Stage 4: if / elif / else"
     },
     "text": {
      "ja": "last_year(...) で きょねんを しらべて、つぎの さくもつを plant(...)：wheat → beet → beans → potato → wheat。20この はたけで テストするよ！",
      "en": "Check last_year(...) and plant(...) the next crop: wheat → beet → beans → potato → wheat. Tested on 20 farms!"
     },
     "hint": {
      "ja": "if last_year('wheat'): plant('beet')  elif last_year('beet'): plant('beans')  elif last_year('beans'): plant('potato')  else: plant('wheat')",
      "en": "if last_year('wheat'): plant('beet')  elif last_year('beet'): plant('beans')  elif last_year('beans'): plant('potato')  else: plant('wheat')"
     },
     "goal": {
      "ja": "if ・ elif ・ else",
      "en": "if / elif / else"
     },
     "point": {
      "ja": "if last_year('wheat'): → elif … → else: plant('wheat')。elif は いくつでも つづけられる。",
      "en": "if last_year('wheat'): → elif … → else: plant('wheat'). You can chain as many elif as you need."
     },
     "mistake": {
      "ja": "plant('wheat') だけ だと、きょねん こむぎ の はたけで とまる。",
      "en": "Only plant('wheat') stops at a field that grew wheat last year."
     },
     "fact": {
      "ja": "畑作4品と りんさく",
      "en": "Four crops in rotation"
     },
     "video": {
      "ja": "videos/ja/pytokachi-04.mp4",
      "en": "videos/en/pytokachi-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "cmp",
      "var",
      "if",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(7):\n    if power() < 2:\n        rest()\n    swim()",
     "title": {
      "ja": "ステージ5　if power() < 2:",
      "en": "Stage 5: if power() < 2:"
     },
     "text": {
      "ja": "サケの ちからを かずと くらべよう。power() < 2 なら rest() してから swim()。",
      "en": "Compare the salmon’s power with a number. If power() < 2, rest() before you swim()."
     },
     "hint": {
      "ja": "for i in range(7): の なかで if power() < 2: rest()、そのあと swim()",
      "en": "for i in range(7): if power() < 2: rest()  then swim()"
     },
     "goal": {
      "ja": "くらべる（<）",
      "en": "Compare (<)"
     },
     "point": {
      "ja": "if power() < 2: rest() の あとに swim()。swim() は if の そと。",
      "en": "if power() < 2: rest(), then swim() outside the if."
     },
     "mistake": {
      "ja": "swim() を if の なかに いれると、ちからが ある ときに すすまない。",
      "en": "Putting swim() inside the if means it doesn’t swim when it has power."
     },
     "fact": {
      "ja": "十勝川の サケと 魚道",
      "en": "Salmon and the fish ladder"
     },
     "video": {
      "ja": "videos/ja/pytokachi-05.mp4",
      "en": "videos/en/pytokachi-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "and",
      "if",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(7):\n    forward()\n    if is_ice() and is_sunny():\n        photo()",
     "title": {
      "ja": "ステージ6　and（かつ）",
      "en": "Stage 6: and"
     },
     "text": {
      "ja": "is_ice() と is_sunny() の りょうほうが ほんとうの ときだけ photo()。20この はまで テストするよ！",
      "en": "photo() only where is_ice() and is_sunny() are both true. Tested on 20 beaches!"
     },
     "hint": {
      "ja": "for i in range(7): の なかで forward()、if is_ice() and is_sunny(): photo()",
      "en": "for i in range(7): forward(), if is_ice() and is_sunny(): photo()"
     },
     "goal": {
      "ja": "and",
      "en": "and"
     },
     "point": {
      "ja": "if is_ice() and is_sunny(): photo()。and は「どちらも ほんとう」。",
      "en": "if is_ice() and is_sunny(): photo(). and means both are true."
     },
     "mistake": {
      "ja": "or に すると、くもりの こおりでも とって しまう。",
      "en": "Using or takes a photo of cloudy ice too."
     },
     "fact": {
      "ja": "ジュエリーアイス",
      "en": "Jewelry Ice"
     },
     "video": {
      "ja": "videos/ja/pytokachi-06.mp4",
      "en": "videos/en/pytokachi-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "until",
      "var",
      "count",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not launched():\n    if is_sunny() and is_calm():\n        count = 5\n        while count > 0:\n            count -= 1\n        launch()\n    else:\n        next_day()",
     "title": {
      "ja": "ステージ7　カウントダウン",
      "en": "Stage 7: Countdown"
     },
     "text": {
      "ja": "はれて かぜが よわい 日を まって、count = 5 から count > 0 の あいだ count -= 1、そして launch()。20しゅうかんで テストするよ！",
      "en": "Wait for a sunny and calm day. Then set count = 5, count down while count > 0, and launch(). Tested on 20 weeks!"
     },
     "hint": {
      "ja": "while not launched(): の なかで if is_sunny() and is_calm(): count = 5 → while count > 0: count -= 1 → launch()  else: next_day()",
      "en": "while not launched(): if is_sunny() and is_calm(): count = 5, while count > 0: count -= 1, launch()  else: next_day()"
     },
     "goal": {
      "ja": "while と へんすうを へらす",
      "en": "while and counting down"
     },
     "point": {
      "ja": "count = 5 → while count > 0: count -= 1 → launch()。そとがわは while not launched():。",
      "en": "count = 5 → while count > 0: count -= 1 → launch(), inside while not launched():."
     },
     "mistake": {
      "ja": "count -= 1 を わすれると くりかえしが おわらない。",
      "en": "Forgetting count -= 1 makes the loop never end."
     },
     "fact": {
      "ja": "北海道スペースポート",
      "en": "Hokkaido Spaceport"
     },
     "video": {
      "ja": "videos/ja/pytokachi-07.mp4",
      "en": "videos/en/pytokachi-07.mp4"
     }
    }
   ]
  },
  {
   "key": "kushiro",
   "file": "kushiro.html",
   "icon": "🌫️",
   "name": {
    "ja": "くしろ きりの なかの たんけん",
    "en": "Kushiro Through the Fog"
   },
   "intro": {
    "ja": "北海道 釧路地方を めぐります。えきから 幣舞橋へ、和商市場で 勝手丼、きりの 釧路湿原を 木道で たんけん、鶴居村で タンチョウを かぞえ、阿寒湖では マリモを よけて、摩周湖で とうめいどを はかり、さいごは タンチョウの ダンス。「まわりを しらべて すすむ（センサー）」「へんすうで かぞえる」「または」「いちばん おおきい あたいを さがす」「じぶんの ブロックを くみあわせる」を まなびます。",
    "en": "Explore the Kushiro region of Hokkaido: walk to Nusamai Bridge, build a katte-don at Washō Market, cross the foggy Kushiro Marsh on the boardwalk, count red-crowned cranes in Tsurui, steer around the marimo of Lake Akan, measure the clearness of Lake Mashū, and dance like a crane. Learn moving by sensing, counting with a variable, “or”, finding the biggest value, and combining your own blocks."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": 8,
     "img": {
      "ja": "images/answers/kushiro1.png",
      "en": "images/answers/en/kushiro1.png"
     },
     "title": {
      "ja": "ステージ1　幣舞橋へ",
      "en": "Stage 1: To Nusamai Bridge"
     },
     "text": {
      "ja": "えきから あるいて、釧路川に かかる 幣舞橋 🚩 へ。みちを じゅんばんに すすもう。",
      "en": "Walk from the station to Nusamai Bridge 🚩 over the Kushiro River. Follow the road in order."
     },
     "hint": {
      "ja": "まえに すすむ 4かい → ひだりを むく → まえに すすむ 3かい",
      "en": "forward ×4 → turn left → forward ×3"
     },
     "goal": {
      "ja": "じゅんばんに すすもう",
      "en": "Move in order"
     },
     "point": {
      "ja": "すすむ 4かい → ひだりを むく → すすむ 3かい。",
      "en": "Forward ×4 → turn left → forward ×3."
     },
     "mistake": {
      "ja": "ひだり と みぎを まちがえると たてものに ぶつかる。",
      "en": "Mixing up left and right bumps into a building."
     },
     "fact": {
      "ja": "幣舞橋",
      "en": "Nusamai Bridge"
     },
     "video": {
      "ja": "videos/ja/kushiro-01.mp4",
      "en": "videos/en/kushiro-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/kushiro2.png",
      "en": "images/answers/en/kushiro2.png"
     },
     "title": {
      "ja": "ステージ2　和商市場の 勝手丼",
      "en": "Stage 2: Katte-don at Washō Market"
     },
     "text": {
      "ja": "ごはんを もって 市場を あるき、3つの おみせで ネタ 🍣 を「のせる」。おなじ うごきを くりかえそう。",
      "en": "Carry your bowl of rice through the market and get a topping 🍣 at each of the 3 shops. Find the part that repeats."
     },
     "hint": {
      "ja": "3かい くりかえす（すすむ → すすむ → のせる）→ すすむ",
      "en": "repeat 3 (forward → forward → add a topping) → forward"
     },
     "goal": {
      "ja": "くりかえしで まとめよう",
      "en": "Use a loop"
     },
     "point": {
      "ja": "「すすむ・すすむ・のせる」が 3かい。さいごに すすむ で はたへ。",
      "en": "“Forward, forward, add a topping” 3 times, then forward to the flag."
     },
     "mistake": {
      "ja": "すすむ が 1かい だと、おみせの ない マスで のせようと して とまる。",
      "en": "With only one forward you try to add a topping where there is no shop."
     },
     "fact": {
      "ja": "和商市場と 勝手丼",
      "en": "Washō Market and Katte-don"
     },
     "video": {
      "ja": "videos/ja/kushiro-02.mp4",
      "en": "videos/en/kushiro-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "sense",
      "elif",
      "until",
      "algo"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/kushiro3.png",
      "en": "images/answers/en/kushiro3.png"
     },
     "title": {
      "ja": "ステージ3　きりの 釧路湿原",
      "en": "Stage 3: Kushiro Marsh in the fog"
     },
     "text": {
      "ja": "きりで 1マス さきしか みえない。「もし まえが 木道 なら すすむ、でなければ もし みぎが 木道 なら みぎを むく、でなければ ひだりを むく」を くりかえして 展望台 🗼 まで。木道の かたちは まいかい かわるよ。20この 湿原で テストするよ！",
      "en": "In the fog you can only see 1 square ahead. “If the boardwalk goes ahead, move; else if it goes right, turn right; else turn left” — repeat until the lookout 🗼. The boardwalk changes every run. Tested on 20 marshes!"
     },
     "hint": {
      "ja": "ゴールに つくまで くりかえす（もし まえが 木道 なら［すすむ］でなければ［もし みぎが 木道 なら［みぎを むく］でなければ［ひだりを むく］］）",
      "en": "repeat until the goal (if ahead: forward  else: if right: turn right  else: turn left)"
     },
     "goal": {
      "ja": "まわりを しらべて すすむ",
      "en": "Move by sensing"
     },
     "point": {
      "ja": "「もし まえが 木道 なら すすむ、でなければ もし みぎが 木道 なら みぎ、でなければ ひだり」を ゴールまで くりかえす。みちの かたちを しらなくても すすめる。",
      "en": "Repeat “if the boardwalk goes ahead, move; else if it goes right, turn right; else turn left” until the goal. You can move without knowing the shape of the path."
     },
     "mistake": {
      "ja": "ばんめんを みて すすむ かずを きめうち すると、木道が かわる テストで しつげんに はいる。",
      "en": "Fixing the moves by looking at the board walks into the marsh when the tests change the boardwalk."
     },
     "fact": {
      "ja": "釧路湿原",
      "en": "Kushiro Marsh"
     },
     "video": {
      "ja": "videos/ja/kushiro-03.mp4",
      "en": "videos/en/kushiro-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "var",
      "count",
      "if"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/kushiro4.png",
      "en": "images/answers/en/kushiro4.png"
     },
     "title": {
      "ja": "ステージ4　タンチョウを かぞえよう",
      "en": "Stage 4: Count the cranes"
     },
     "text": {
      "ja": "鶴居村の ゆきの はらを あるいて、となりに いる タンチョウ 🦩 だけを かぞえ、さいごに かずを ほうこく しよう。ハクチョウ 🦢 は かぞえない。ならびは まいかい かわるよ。20この はらで テストするよ！",
      "en": "Walk across the snow in Tsurui and count only the red-crowned cranes 🦩 next to you (not the swans 🦢). At the end, report the count. The birds change every run. Tested on 20 fields!"
     },
     "hint": {
      "ja": "カウントを 0 に する → 7かい くりかえす（すすむ → もし となりに タンチョウが いたら［カウントを 1 ふやす］）→ ほうこく する",
      "en": "set count to 0 → repeat 7 (forward → if a crane is next to you: count up by 1) → report the count"
     },
     "goal": {
      "ja": "へんすうで かぞえる",
      "en": "Count with a variable"
     },
     "point": {
      "ja": "さいしょに カウントを 0 に して、タンチョウが いた ときだけ 1 ふやす。さいごに ほうこく。",
      "en": "Set the count to 0 first, add 1 only when there is a crane, then report it at the end."
     },
     "mistake": {
      "ja": "0 に する を くりかえしの なかに いれると、まいかい 0 に もどって しまう。ほうこく を わすれると クリアに ならない。",
      "en": "Putting “set to 0” inside the loop resets it every time. Forgetting to report means no clear."
     },
     "fact": {
      "ja": "タンチョウ",
      "en": "Red-crowned cranes"
     },
     "video": {
      "ja": "videos/ja/kushiro-04.mp4",
      "en": "videos/en/kushiro-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "or",
      "if",
      "until"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/kushiro5.png",
      "en": "images/answers/en/kushiro5.png"
     },
     "title": {
      "ja": "ステージ5　阿寒湖の マリモを まもろう",
      "en": "Stage 5: Protect the marimo of Lake Akan"
     },
     "text": {
      "ja": "ボートで むこうぎし 🚩 へ。まえが マリモ「または」あさせ なら よけて（まわりみち）、でなければ まっすぐ。ばしょは まいかい かわるよ。20この 湖で テストするよ！",
      "en": "Take the boat to the far shore 🚩. If there is marimo OR a shallow ahead, go around it; else go straight. Their places change every run. Tested on 20 lakes!"
     },
     "hint": {
      "ja": "ゴールに つくまで くりかえす（もし まえが マリモ または あさせ なら［よける］でなければ［すすむ］）",
      "en": "repeat until the goal (if there is marimo or a shallow ahead: go around  else: forward)"
     },
     "goal": {
      "ja": "または（どちらか 1つ）",
      "en": "Or (either one)"
     },
     "point": {
      "ja": "まえが マリモ「または」あさせ なら よける。どちらか 1つ でも ほんとう なら よける。",
      "en": "Go around when there is marimo OR a shallow ahead. If either one is true, go around."
     },
     "mistake": {
      "ja": "「もし まえが マリモ なら」だけ だと、あさせに のりあげる。",
      "en": "With only “if there is marimo ahead”, the boat runs onto a shallow."
     },
     "fact": {
      "ja": "阿寒湖の マリモ",
      "en": "Marimo of Lake Akan"
     },
     "video": {
      "ja": "videos/ja/kushiro-05.mp4",
      "en": "videos/en/kushiro-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "max",
      "var",
      "cmp",
      "algo"
     ],
     "limit": 7,
     "img": {
      "ja": "images/answers/kushiro6.png",
      "en": "images/answers/en/kushiro6.png"
     },
     "title": {
      "ja": "ステージ6　摩周湖の とうめいど",
      "en": "Stage 6: How clear is Lake Mashū?"
     },
     "text": {
      "ja": "7か所で 水の とうめいど 📏 を はかり、いちばん ふかく みえた あたいを「さいこう」に のこして、さいごに ほうこく しよう。あたいは まいかい かわるよ。20にちで テストするよ！",
      "en": "Measure the clearness of the water at 7 places 📏. Keep the deepest value as “best” and report it at the end. The values change every run. Tested on 20 days!"
     },
     "hint": {
      "ja": "さいこうを 0 に する → 7かい くりかえす（すすむ → はかる → もし はかった あたい ＞ さいこう なら［さいこうを はかった あたいに する］）→ さいこうを ほうこく する",
      "en": "set best to 0 → repeat 7 (forward → measure → if the measured value > best: set best to it) → report the best"
     },
     "goal": {
      "ja": "いちばん おおきい あたいを さがす",
      "en": "Find the biggest value"
     },
     "point": {
      "ja": "さいこうを 0 に して、はかった あたいが さいこうより おおきい ときだけ いれかえる。さいごに さいこうを ほうこく。",
      "en": "Set best to 0, and replace it only when the measured value is bigger. Report the best at the end."
     },
     "mistake": {
      "ja": "くらべずに いつも いれかえると、さいごに はかった あたいに なって しまう。",
      "en": "Replacing it every time without comparing leaves you with the last value measured."
     },
     "fact": {
      "ja": "摩周湖",
      "en": "Lake Mashū"
     },
     "video": {
      "ja": "videos/ja/kushiro-06.mp4",
      "en": "videos/en/kushiro-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "func",
      "decomp",
      "pattern"
     ],
     "limit": 7,
     "img": {
      "ja": "images/answers/kushiro7.png",
      "en": "images/answers/en/kushiro7.png"
     },
     "title": {
      "ja": "ステージ7　タンチョウの ダンス",
      "en": "Stage 7: The cranes’ dance"
     },
     "text": {
      "ja": "おてほんの ダンス（いちばん うえの れつ）を おどろう。くりかえす ぶぶんを じぶんの ブロック「ステップ」に まとめて、くみあわせて つかおう。",
      "en": "Dance like the model in the top row. Put the part that repeats into your own block “step”, then combine it with the other moves."
     },
     "hint": {
      "ja": "じぶんの ブロック「ステップ」を つくる（ジャンプ → はばたく → ジャンプ）、2かい くりかえす（おじぎ → ステップ）",
      "en": "make my block “step” (jump → flap → jump);  repeat 2 (bow → step)"
     },
     "goal": {
      "ja": "じぶんの ブロックを くみあわせる",
      "en": "Combine your own block"
     },
     "point": {
      "ja": "「ジャンプ・はばたく・ジャンプ」を「ステップ」に まとめ、「おじぎ → ステップ」を 2かい くりかえす。",
      "en": "Put “jump, flap, jump” into “step”, then repeat “bow → step” twice."
     },
     "mistake": {
      "ja": "おじぎ と ステップの じゅんばんを ぎゃくに すると、1ばんめから おてほんと ちがう。",
      "en": "Swapping bow and step is different from the model from the very first move."
     },
     "fact": {
      "ja": "タンチョウの ダンス",
      "en": "The cranes’ dance"
     },
     "video": {
      "ja": "videos/ja/kushiro-07.mp4",
      "en": "videos/en/kushiro-07.mp4"
     }
    }
   ]
  },
  {
   "key": "kushirojr",
   "file": "kushiro-junior.html",
   "icon": "🧭",
   "name": {
    "ja": "やじるしで くしろ",
    "en": "Kushiro with Arrows"
   },
   "intro": {
    "ja": "やじるしで うごく、ていがくねん むけの くしろ。幣舞橋・勝手丼・湿原の 木道・タンチョウ・阿寒湖の マリモ。",
    "en": "Kushiro for younger kids, with arrows: Nusamai Bridge, katte-don, the marsh boardwalk, red-crowned cranes and the marimo of Lake Akan."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/kushirojr1.png",
      "en": "images/answers/en/kushirojr1.png"
     },
     "title": {
      "ja": "ステージ1　幣舞橋へ いこう",
      "en": "Stage 1: To the bridge"
     },
     "text": {
      "ja": "「みぎへ ➡」を 2かい、「うえへ ⬆」を 2かい。はし 🚩 まで いこう。",
      "en": "Go right ➡ 2 times and up ⬆ 2 times to the bridge 🚩."
     },
     "hint": {
      "ja": "みぎへ 2つ → うえへ 2つ",
      "en": "right ×2 → up ×2"
     },
     "goal": {
      "ja": "やじるしを ならべよう",
      "en": "Line up arrows"
     },
     "point": {
      "ja": "みぎへ 2つ → うえへ 2つ。",
      "en": "Right ×2 → up ×2."
     },
     "mistake": {
      "ja": "うえへ を さきに すると たてものに ぶつかる。",
      "en": "Going up first hits a building."
     },
     "fact": {
      "ja": "幣舞橋",
      "en": "Nusamai Bridge"
     },
     "video": {
      "ja": "videos/ja/kushirojr-01.mp4",
      "en": "videos/en/kushirojr-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/kushirojr2.png",
      "en": "images/answers/en/kushirojr2.png"
     },
     "title": {
      "ja": "ステージ2　勝手丼を つくろう",
      "en": "Stage 2: Make a katte-don"
     },
     "text": {
      "ja": "3つの おみせで ネタ 🍣 を のせて、はたまで いこう。くりかえしを つかおう。",
      "en": "Get a topping 🍣 at each of the 3 shops, then go to the flag. Use a loop."
     },
     "hint": {
      "ja": "3かい くりかえす（みぎへ → のせる）→ みぎへ",
      "en": "repeat 3 (right → add a topping) → right"
     },
     "goal": {
      "ja": "くりかえしで のせよう",
      "en": "Toppings with a loop"
     },
     "point": {
      "ja": "「みぎへ → のせる」を 3かい、さいごに みぎへ。",
      "en": "Repeat “right → add a topping” 3 times, then right."
     },
     "mistake": {
      "ja": "くりかえす かずが 2 だと、おみせが 1つ のこる。",
      "en": "Repeating twice leaves one shop."
     },
     "fact": {
      "ja": "和商市場と 勝手丼",
      "en": "Washō Market and Katte-don"
     },
     "video": {
      "ja": "videos/ja/kushirojr-02.mp4",
      "en": "videos/en/kushirojr-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/kushirojr3.png",
      "en": "images/answers/en/kushirojr3.png"
     },
     "title": {
      "ja": "ステージ3　湿原の 木道",
      "en": "Stage 3: The marsh boardwalk"
     },
     "text": {
      "ja": "木道だけを あるいて 展望台 🗼 まで。しつげんに はいらないでね。",
      "en": "Walk only on the boardwalk to the lookout 🗼. Don’t step into the marsh!"
     },
     "hint": {
      "ja": "みぎへ → うえへ 2つ → みぎへ 2つ",
      "en": "right → up ×2 → right ×2"
     },
     "goal": {
      "ja": "木道を たどろう",
      "en": "Follow the boardwalk"
     },
     "point": {
      "ja": "みぎへ → うえへ 2つ → みぎへ 2つ。",
      "en": "Right → up ×2 → right ×2."
     },
     "mistake": {
      "ja": "みぎへ を 2かい さきに すると しつげんに はいる。",
      "en": "Going right twice first steps into the marsh."
     },
     "fact": {
      "ja": "釧路湿原",
      "en": "Kushiro Marsh"
     },
     "video": {
      "ja": "videos/ja/kushirojr-03.mp4",
      "en": "videos/en/kushirojr-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/kushirojr4.png",
      "en": "images/answers/en/kushirojr4.png"
     },
     "title": {
      "ja": "ステージ4　タンチョウを みよう",
      "en": "Stage 4: Watch the cranes"
     },
     "text": {
      "ja": "3わの タンチョウを 🔭 みよう。くりかえしで まとめよう。",
      "en": "Look at 🔭 each of the 3 red-crowned cranes with a loop."
     },
     "hint": {
      "ja": "3かい くりかえす（みぎへ → みる）",
      "en": "repeat 3 (right → look)"
     },
     "goal": {
      "ja": "くりかえしで みよう",
      "en": "Watch with a loop"
     },
     "point": {
      "ja": "「みぎへ → みる」を 3かい。",
      "en": "Repeat “right → look” 3 times."
     },
     "mistake": {
      "ja": "みる が くりかえしの そとだと 1わしか みられない。",
      "en": "With “look” outside the loop you see only one crane."
     },
     "fact": {
      "ja": "タンチョウ",
      "en": "Red-crowned cranes"
     },
     "video": {
      "ja": "videos/ja/kushirojr-04.mp4",
      "en": "videos/en/kushirojr-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/kushirojr5.png",
      "en": "images/answers/en/kushirojr5.png"
     },
     "title": {
      "ja": "ステージ5　マリモを よけよう",
      "en": "Stage 5: Go around the marimo"
     },
     "text": {
      "ja": "マリモ 🟢 に さわらないように、ボートで はた 🚩 まで いこう。",
      "en": "Take the boat to the flag 🚩 without touching the marimo 🟢."
     },
     "hint": {
      "ja": "みぎへ → うえへ → みぎへ 2つ → したへ → みぎへ",
      "en": "right → up → right ×2 → down → right"
     },
     "goal": {
      "ja": "まわりみちを しよう",
      "en": "Go around"
     },
     "point": {
      "ja": "みぎへ → うえへ → みぎへ 2つ → したへ → みぎへ。",
      "en": "Right → up → right ×2 → down → right."
     },
     "mistake": {
      "ja": "まっすぐ すすむと マリモに ぶつかる。",
      "en": "Going straight hits the marimo."
     },
     "fact": {
      "ja": "阿寒湖の マリモ",
      "en": "Marimo of Lake Akan"
     },
     "video": {
      "ja": "videos/ja/kushirojr-05.mp4",
      "en": "videos/en/kushirojr-05.mp4"
     }
    }
   ]
  },
  {
   "key": "reinan",
   "file": "reinan.html",
   "icon": "⛩️",
   "name": {
    "ja": "れいなん みずうみと みちの たび",
    "en": "Reinan: Lakes and Old Roads"
   },
   "intro": {
    "ja": "福井県 嶺南地方を めぐります。新幹線で 敦賀へ ついて 氣比神宮の 大鳥居、敦賀港の 人道の港で あんないばんを よみ、三方五湖の しおからさを しらべ、水月湖の 年縞を かぞえ、小浜で 若狭塗箸の もようを つくり、いちばで はこを ならべかえ、さいごは 鯖街道で 京都へ。「いちらん（リスト）を じゅんばんに つかう」「みつけたら くりかえしを ぬける」「くりかえしの かいすうを へんすう i で かえる」「となりと くらべて ならべかえる」「いちらん ＋ もし」を まなびます。",
    "en": "Explore the Reinan region of Fukui: arrive at Tsuruga by Shinkansen and walk to the great torii of Kehi Shrine, read the signs at the Port of Humanity, check the saltiness of the Five Lakes of Mikata, count the varves of Lake Suigetsu, make a Wakasa chopstick pattern in Obama, sort boxes at the market, and travel the Saba Kaidō to Kyoto. Learn using a list in order, leaving a loop when you find something, changing how many times a loop runs with i, sorting by comparing neighbours, and lists with “if”."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": 10,
     "img": {
      "ja": "images/answers/reinan1.png",
      "en": "images/answers/en/reinan1.png"
     },
     "title": {
      "ja": "ステージ1　新幹線で 敦賀へ",
      "en": "Stage 1: By Shinkansen to Tsuruga"
     },
     "text": {
      "ja": "新幹線で ついた 敦賀駅から、氣比神宮の 大鳥居 ⛩️ まで あるこう。みちを じゅんばんに すすもう。",
      "en": "Get off the Shinkansen at Tsuruga Station and walk to the great torii ⛩️ of Kehi Shrine. Follow the road in order."
     },
     "hint": {
      "ja": "まえに すすむ 5かい → ひだりを むく → まえに すすむ 4かい",
      "en": "forward ×5 → turn left → forward ×4"
     },
     "goal": {
      "ja": "じゅんばんに すすもう",
      "en": "Move in order"
     },
     "point": {
      "ja": "すすむ 5かい → ひだりを むく → すすむ 4かい。",
      "en": "Forward ×5 → turn left → forward ×4."
     },
     "mistake": {
      "ja": "すすむ が 4かい だと、まがった さきが たてもの。",
      "en": "With only 4 forwards, the turn faces a building."
     },
     "fact": {
      "ja": "氣比神宮の 大鳥居",
      "en": "The great torii of Kehi Shrine"
     },
     "video": {
      "ja": "videos/ja/reinan-01.mp4",
      "en": "videos/en/reinan-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/reinan2.png",
      "en": "images/answers/en/reinan2.png"
     },
     "title": {
      "ja": "ステージ2　敦賀港の あんないばん",
      "en": "Stage 2: The signs at Tsuruga Port"
     },
     "text": {
      "ja": "赤レンガ倉庫の まえを あるいて、3つの あんないばん 📜 を「よむ」。おなじ うごきを くりかえして、人道の港 敦賀ムゼウムへ。",
      "en": "Walk past the red brick warehouses and read 📜 the 3 signs, then go to the Port of Humanity Tsuruga Museum. Find the part that repeats."
     },
     "hint": {
      "ja": "3かい くりかえす（すすむ → すすむ → よむ）→ すすむ",
      "en": "repeat 3 (forward → forward → read the sign) → forward"
     },
     "goal": {
      "ja": "くりかえしで まとめよう",
      "en": "Use a loop"
     },
     "point": {
      "ja": "「すすむ・すすむ・よむ」が 3かい。さいごに すすむ で ムゼウムへ。",
      "en": "“Forward, forward, read” 3 times, then forward to the museum."
     },
     "mistake": {
      "ja": "すすむ が 1かい だと、あんないばんの ない ところで よもうと して とまる。",
      "en": "With only one forward you try to read where there is no sign."
     },
     "fact": {
      "ja": "人道の港 敦賀",
      "en": "Tsuruga, the Port of Humanity"
     },
     "video": {
      "ja": "videos/ja/reinan-02.mp4",
      "en": "videos/en/reinan-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "list",
      "loop"
     ],
     "limit": 3,
     "img": {
      "ja": "images/answers/reinan3.png",
      "en": "images/answers/en/reinan3.png"
     },
     "title": {
      "ja": "ステージ3　三方五湖を しらべよう",
      "en": "Stage 3: Check the Five Lakes"
     },
     "text": {
      "ja": "いちらん「みずうみ」に かいて ある じゅんに、ボートで 湖へ いって、水の しおからさを しらべよう。いちらんの じゅんばんは まいかい かわるよ。20の いちらんで テストするよ！",
      "en": "Take each lake from the list “lakes” in order, go there by boat and check how salty the water is. The order of the list changes every run. Tested on 20 lists!"
     },
     "hint": {
      "ja": "いちらん「みずうみ」から 1つずつ とりだして くりかえす（その みずうみへ いく → しおからさを しらべる）",
      "en": "take each item from the list “lakes” and repeat (go to that lake → check how salty it is)"
     },
     "goal": {
      "ja": "いちらんを じゅんばんに つかう",
      "en": "Use a list in order"
     },
     "point": {
      "ja": "いちらんから 1つずつ とりだして「その みずうみへ いく → しらべる」。いちらんの じゅんばんが かわっても おなじ プログラムで できる。",
      "en": "Take the lakes out of the list one by one: go to that lake, then check. The same program works whatever the order of the list."
     },
     "mistake": {
      "ja": "ばんめんを みて いく ばしょを きめうち すると、いちらんの じゅんばんが かわる テストで しっぱい。",
      "en": "Fixing the places by looking at the board fails when the tests change the order of the list."
     },
     "fact": {
      "ja": "三方五湖",
      "en": "The Five Lakes of Mikata"
     },
     "video": {
      "ja": "videos/ja/reinan-03.mp4",
      "en": "videos/en/reinan-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "brk",
      "var",
      "count",
      "if"
     ],
     "limit": 7,
     "img": {
      "ja": "images/answers/reinan4.png",
      "en": "images/answers/en/reinan4.png"
     },
     "title": {
      "ja": "ステージ4　水月湖の 年縞",
      "en": "Stage 4: The varves of Lake Suigetsu"
     },
     "text": {
      "ja": "年縞の サンプルを ルーペで 1ねんずつ 見て、ねんすうを かぞえよう。火山灰の しまを みつけたら くりかえしを ぬけて、なんねん まえか ほうこく しよう。ばしょは まいかい かわるよ。20この サンプルで テストするよ！",
      "en": "Look at the varve sample one year at a time and count the years. When you find the volcanic ash layer, leave the loop and report how many years back it is. Its place changes every run. Tested on 20 samples!"
     },
     "hint": {
      "ja": "ねんすうを 0 に する → 7かい くりかえす（すすむ → ねんすうを 1 ふやす → もし 火山灰の しま なら［くりかえしを ぬける］）→ ほうこく する",
      "en": "set years to 0 → repeat 7 (forward → years up by 1 → if ash layer: leave the loop) → report the years"
     },
     "goal": {
      "ja": "みつけたら ぬける",
      "en": "Leave when you find it"
     },
     "point": {
      "ja": "すすむ たびに ねんすうを 1 ふやし、火山灰の しま なら「くりかえしを ぬける」。ぬけたら ほうこく。",
      "en": "Add 1 to the years at each step, and leave the loop at the ash layer. Then report."
     },
     "mistake": {
      "ja": "ぬけないと 7ねん まで かぞえて しまう。ねんすうを ふやす まえに しらべると 1 たりない。",
      "en": "Without leaving, you count to 7. Checking before adding 1 gives one year too few."
     },
     "fact": {
      "ja": "水月湖の 年縞",
      "en": "The varves of Lake Suigetsu"
     },
     "video": {
      "ja": "videos/ja/reinan-04.mp4",
      "en": "videos/en/reinan-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "nest",
      "var",
      "loop",
      "pattern"
     ],
     "limit": 5,
     "img": {
      "ja": "images/answers/reinan5.png",
      "en": "images/answers/en/reinan5.png"
     },
     "title": {
      "ja": "ステージ5　若狭塗箸の もよう",
      "en": "Stage 5: Wakasa chopstick pattern"
     },
     "text": {
      "ja": "1だんめに 1こ、2だんめに 2こ、3だんめに 3こ、4だんめに 4こ 貝がら 🐚 を おいて、もようを つくろう。「i を 1 から 4 まで かえて くりかえす」の i は 1、2、3、4 と かわるよ。「i かい くりかえす」で つかおう。",
      "en": "Put 1 shell 🐚 in row 1, 2 in row 2, 3 in row 3 and 4 in row 4 to make the pattern. In “repeat with i from 1 to 4”, i becomes 1, 2, 3, 4 — use it in “repeat i times”."
     },
     "hint": {
      "ja": "i を 1 から 4 まで かえて くりかえす（i かい くりかえす（貝がらを おく → すすむ）→ つぎの だんへ）",
      "en": "repeat with i from 1 to 4 (repeat i times (put a shell → forward) → go to the next row)"
     },
     "goal": {
      "ja": "i で くりかえしの かいすうを かえる",
      "en": "Change the number of repeats with i"
     },
     "point": {
      "ja": "そとの くりかえしで i が 1・2・3・4 に なり、なかの「i かい くりかえす」で 1こ・2こ・3こ・4こ おく。",
      "en": "The outer loop makes i = 1, 2, 3, 4, and the inner “repeat i times” puts 1, 2, 3, 4 shells."
     },
     "mistake": {
      "ja": "なかを「4かい くりかえす」に すると、1だんめから おきすぎる。「つぎの だんへ」を なかに いれると 1こずつで だんが かわる。",
      "en": "Using “repeat 4 times” inside puts too many shells in row 1. Putting “next row” inside the inner loop changes rows after every shell."
     },
     "fact": {
      "ja": "若狭塗箸",
      "en": "Wakasa lacquered chopsticks"
     },
     "video": {
      "ja": "videos/ja/reinan-05.mp4",
      "en": "videos/en/reinan-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "algo",
      "cmp",
      "if",
      "nest"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/reinan6.png",
      "en": "images/answers/en/reinan6.png"
     },
     "title": {
      "ja": "ステージ6　小浜の いちば ならべかえ",
      "en": "Stage 6: Sorting at Obama market"
     },
     "text": {
      "ja": "さかなの はこを、かるい じゅんに ならべよう。「もし みぎの はこより おもかったら いれかえる」を ならびに そって くりかえし、また はじめの はこから やりなおそう。おもさは まいかい かわるよ。20の いちばで テストするよ！",
      "en": "Line up the fish boxes from light to heavy. Repeat “if heavier than the box on the right, swap” along the row, and do the whole row again from the first box. The weights change every run. Tested on 20 markets!"
     },
     "hint": {
      "ja": "4かい くりかえす（はじめの はこへ もどる → 4かい くりかえす（もし みぎより おもかったら［いれかえる］→ すすむ））",
      "en": "repeat 4 (go back to the first box → repeat 4 (if heavier than the right: swap) → forward)"
     },
     "goal": {
      "ja": "となりと くらべて ならべかえる",
      "en": "Sort by comparing neighbours"
     },
     "point": {
      "ja": "「みぎより おもければ いれかえる」を ならびに そって 4かい。それを はじめから 4かい くりかえすと かならず ならぶ（バブルソート）。",
      "en": "Do “swap if heavier than the right” 4 times along the row; doing the whole row 4 times always sorts it (bubble sort)."
     },
     "mistake": {
      "ja": "1かい とおる だけ だと、かるい はこが まえまで こない ことが ある。はじめの はこへ もどるのを わすれると ちずの そとへ でる。",
      "en": "One pass may leave a light box near the end. Forgetting to go back to the first box walks off the map."
     },
     "fact": {
      "ja": "御食国（みけつくに）若狭",
      "en": "Wakasa, a “Miketsukuni”"
     },
     "video": {
      "ja": "videos/ja/reinan-06.mp4",
      "en": "videos/en/reinan-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "list",
      "elif",
      "if",
      "algo"
     ],
     "limit": 6,
     "img": {
      "ja": "images/answers/reinan7.png",
      "en": "images/answers/en/reinan7.png"
     },
     "title": {
      "ja": "ステージ7　鯖街道で 京都へ",
      "en": "Stage 7: Along the Saba Kaidō to Kyoto"
     },
     "text": {
      "ja": "いちらん「みち」から 1つずつ とりだして、やま なら「とうげを こえる」、でなければ かわ なら「かわを わたる」、でなければ「すすむ」で 京都まで いこう。みちの ならびは まいかい かわるよ。20の みちで テストするよ！",
      "en": "Take each part from the list “route”. If it is a mountain, climb over the pass; else if it is a river, cross it; else move forward — all the way to Kyoto. The route changes every run. Tested on 20 routes!"
     },
     "hint": {
      "ja": "いちらん「みち」から 1つずつ とりだして くりかえす（もし やま なら［とうげを こえる］でなければ［もし かわ なら［かわを わたる］でなければ［すすむ］］）",
      "en": "take each item from “route” and repeat (if mountain: climb over the pass  else: if river: cross the river  else: forward)"
     },
     "goal": {
      "ja": "いちらん ＋ もし",
      "en": "Lists with “if”"
     },
     "point": {
      "ja": "とりだした ものが やま なら とうげを こえる、でなければ かわ なら わたる、でなければ すすむ。",
      "en": "If the item is a mountain, climb over the pass; else if it is a river, cross it; else move forward."
     },
     "mistake": {
      "ja": "「でなければ」の なかに 2つめの「もし」を いれないと、かわで すすもうと して とまる。",
      "en": "Without a second “if” inside “else”, you try to walk into the river."
     },
     "fact": {
      "ja": "鯖街道と 熊川宿",
      "en": "The Saba Kaidō and Kumagawa-juku"
     },
     "video": {
      "ja": "videos/ja/reinan-07.mp4",
      "en": "videos/en/reinan-07.mp4"
     }
    }
   ]
  },
  {
   "key": "reinanjr",
   "file": "reinan-junior.html",
   "icon": "🧭",
   "name": {
    "ja": "やじるしで れいなん",
    "en": "Reinan with Arrows"
   },
   "intro": {
    "ja": "やじるしで うごく、ていがくねん むけの れいなん。大鳥居・あんないばん・三方五湖の 水路・年縞・貝がらの もよう。",
    "en": "Reinan for younger kids, with arrows: the great torii, the signs, the waterway of the Five Lakes, the varves and a pattern of shells."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/reinanjr1.png",
      "en": "images/answers/en/reinanjr1.png"
     },
     "title": {
      "ja": "ステージ1　大鳥居へ いこう",
      "en": "Stage 1: To the great torii"
     },
     "text": {
      "ja": "「みぎへ ➡」を 3かい、「うえへ ⬆」を 2かい。大鳥居 ⛩️ まで いこう。",
      "en": "Go right ➡ 3 times and up ⬆ 2 times to the torii ⛩️."
     },
     "hint": {
      "ja": "みぎへ 3つ → うえへ 2つ",
      "en": "right ×3 → up ×2"
     },
     "goal": {
      "ja": "やじるしを ならべよう",
      "en": "Line up arrows"
     },
     "point": {
      "ja": "みぎへ 3つ → うえへ 2つ。",
      "en": "Right ×3 → up ×2."
     },
     "mistake": {
      "ja": "うえへ を さきに すると たてものに ぶつかる。",
      "en": "Going up first hits a building."
     },
     "fact": {
      "ja": "氣比神宮の 大鳥居",
      "en": "The great torii of Kehi Shrine"
     },
     "video": {
      "ja": "videos/ja/reinanjr-01.mp4",
      "en": "videos/en/reinanjr-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/reinanjr2.png",
      "en": "images/answers/en/reinanjr2.png"
     },
     "title": {
      "ja": "ステージ2　あんないばんを よもう",
      "en": "Stage 2: Read the signs"
     },
     "text": {
      "ja": "3つの あんないばん 📜 を よんで、ムゼウムまで いこう。くりかえしを つかおう。",
      "en": "Read 📜 the 3 signs, then go to the museum. Use a loop."
     },
     "hint": {
      "ja": "3かい くりかえす（みぎへ → よむ）→ みぎへ",
      "en": "repeat 3 (right → read the sign) → right"
     },
     "goal": {
      "ja": "くりかえしで よもう",
      "en": "Read with a loop"
     },
     "point": {
      "ja": "「みぎへ → よむ」を 3かい、さいごに みぎへ。",
      "en": "Repeat “right → read” 3 times, then right."
     },
     "mistake": {
      "ja": "くりかえす かずが 2 だと、あんないばんが 1つ のこる。",
      "en": "Repeating twice leaves one sign."
     },
     "fact": {
      "ja": "人道の港 敦賀",
      "en": "Tsuruga, the Port of Humanity"
     },
     "video": {
      "ja": "videos/ja/reinanjr-02.mp4",
      "en": "videos/en/reinanjr-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "seq",
      "dir"
     ],
     "limit": null,
     "img": {
      "ja": "images/answers/reinanjr3.png",
      "en": "images/answers/en/reinanjr3.png"
     },
     "title": {
      "ja": "ステージ3　水路を とおって 水月湖へ",
      "en": "Stage 3: Through the waterway to Lake Suigetsu"
     },
     "text": {
      "ja": "ボートで 水路を とおって 水月湖 🚩 まで いこう。りくに あがらないでね。",
      "en": "Take the boat along the waterway to Lake Suigetsu 🚩. Don’t go onto the land!"
     },
     "hint": {
      "ja": "みぎへ 2つ → うえへ 2つ → みぎへ 2つ",
      "en": "right ×2 → up ×2 → right ×2"
     },
     "goal": {
      "ja": "水路を たどろう",
      "en": "Follow the waterway"
     },
     "point": {
      "ja": "みぎへ 2つ → うえへ 2つ → みぎへ 2つ。",
      "en": "Right ×2 → up ×2 → right ×2."
     },
     "mistake": {
      "ja": "みぎへ を 3かい つづけると りくに ぶつかる。",
      "en": "Going right three times hits the land."
     },
     "fact": {
      "ja": "三方五湖",
      "en": "The Five Lakes of Mikata"
     },
     "video": {
      "ja": "videos/ja/reinanjr-03.mp4",
      "en": "videos/en/reinanjr-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "loop"
     ],
     "limit": 2,
     "img": {
      "ja": "images/answers/reinanjr4.png",
      "en": "images/answers/en/reinanjr4.png"
     },
     "title": {
      "ja": "ステージ4　年縞を ほろう",
      "en": "Stage 4: Dig into the varves"
     },
     "text": {
      "ja": "「したへ ⬇」で 年縞の しまを ほりすすんで、火山灰の しま 🚩 まで いこう。くりかえしを つかおう。",
      "en": "Go down ⬇ through the layers to the volcanic ash layer 🚩. Use a loop."
     },
     "hint": {
      "ja": "4かい くりかえす（したへ）",
      "en": "repeat 4 (down)"
     },
     "goal": {
      "ja": "くりかえしで ほろう",
      "en": "Dig with a loop"
     },
     "point": {
      "ja": "「したへ」を 4かい くりかえす。",
      "en": "Repeat “down” 4 times."
     },
     "mistake": {
      "ja": "3かい だと 火山灰の しまに とどかない。",
      "en": "Three times doesn’t reach the ash layer."
     },
     "fact": {
      "ja": "水月湖の 年縞",
      "en": "The varves of Lake Suigetsu"
     },
     "video": {
      "ja": "videos/ja/reinanjr-04.mp4",
      "en": "videos/en/reinanjr-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "loop",
      "pattern"
     ],
     "limit": 4,
     "img": {
      "ja": "images/answers/reinanjr5.png",
      "en": "images/answers/en/reinanjr5.png"
     },
     "title": {
      "ja": "ステージ5　貝がらで もよう",
      "en": "Stage 5: A pattern of shells"
     },
     "text": {
      "ja": "てんせんの 4つの ところに 貝がら 🐚 を おいて、かいだんの もようを つくろう。くりかえしを つかおう。",
      "en": "Put shells 🐚 on the 4 dotted squares to make a staircase pattern. Use a loop."
     },
     "hint": {
      "ja": "4かい くりかえす（みぎへ → うえへ → 貝がらを おく）",
      "en": "repeat 4 (right → up → put a shell)"
     },
     "goal": {
      "ja": "もようの くりかえし",
      "en": "A repeating pattern"
     },
     "point": {
      "ja": "「みぎへ → うえへ → おく」を 4かい。",
      "en": "Repeat “right → up → put a shell” 4 times."
     },
     "mistake": {
      "ja": "おく を さきに すると、もようで ない ところに おいて しまう。",
      "en": "Putting the shell first puts it where the pattern isn’t."
     },
     "fact": {
      "ja": "若狭塗箸",
      "en": "Wakasa lacquered chopsticks"
     },
     "video": {
      "ja": "videos/ja/reinanjr-05.mp4",
      "en": "videos/en/reinanjr-05.mp4"
     }
    }
   ]
  },
  {
   "key": "pyreinan",
   "file": "python-reinan.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで れいなん",
    "en": "Python Reinan"
   },
   "intro": {
    "ja": "れいなんを Python で。for lake in lakes:（リスト）、break、range(1, 5) と range(i)、is_heavier() と swap() の ならべかえ、part == 'やま' の もじの くらべ を かきます。",
    "en": "Reinan in Python: for lake in lakes: (lists), break, range(1, 5) and range(i), sorting with is_heavier() and swap(), and comparing words with part == 'mountain'."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": {
      "ja": "forward()\nforward()\nforward()\nforward()\nforward()\nturn_left()\nforward()\nforward()\nforward()\nforward()",
      "en": "forward()\nforward()\nforward()\nforward()\nforward()\nturn_left()\nforward()\nforward()\nforward()\nforward()"
     },
     "title": {
      "ja": "ステージ1　forward() で 大鳥居へ",
      "en": "Stage 1: forward() to the torii"
     },
     "text": {
      "ja": "forward()・turn_left()・turn_right() で 氣比神宮の 大鳥居へ。",
      "en": "Walk to the great torii of Kehi Shrine with forward(), turn_left() and turn_right()."
     },
     "hint": {
      "ja": "forward() ×5 → turn_left() → forward() ×4",
      "en": "forward() ×5 → turn_left() → forward() ×4"
     },
     "goal": {
      "ja": "forward() で すすむ",
      "en": "Move with forward()"
     },
     "point": {
      "ja": "forward() 5ぎょう → turn_left() → forward() 4ぎょう。",
      "en": "Five forward(), turn_left(), four forward()."
     },
     "mistake": {
      "ja": "() を わすれると エラー。",
      "en": "Forgetting () gives an error."
     },
     "fact": {
      "ja": "氣比神宮の 大鳥居",
      "en": "The great torii of Kehi Shrine"
     },
     "video": {
      "ja": "videos/ja/pyreinan-01.mp4",
      "en": "videos/en/pyreinan-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": {
      "ja": "for i in range(3):\n    forward()\n    forward()\n    read_sign()\nforward()",
      "en": "for i in range(3):\n    forward()\n    forward()\n    read_sign()\nforward()"
     },
     "title": {
      "ja": "ステージ2　for で あんないばん",
      "en": "Stage 2: for and the signs"
     },
     "text": {
      "ja": "3つの あんないばんで read_sign()。くりかえす ところを for で かこう。",
      "en": "read_sign() at the 3 signs. Put the part that repeats in a for loop."
     },
     "hint": {
      "ja": "for i in range(3): の なかで forward() forward() read_sign() → さいごに forward()",
      "en": "for i in range(3): forward(), forward(), read_sign() → forward()"
     },
     "goal": {
      "ja": "for で くりかえす",
      "en": "Repeat with for"
     },
     "point": {
      "ja": "for の なかに forward()・forward()・read_sign()。さいごの forward() は じさげ しない。",
      "en": "forward(), forward(), read_sign() inside for; the last forward() is not indented."
     },
     "mistake": {
      "ja": "read_sign() を じさげ しないと 1かいしか よまない。",
      "en": "Without indenting, read_sign() runs once."
     },
     "fact": {
      "ja": "人道の港 敦賀",
      "en": "Tsuruga, the Port of Humanity"
     },
     "video": {
      "ja": "videos/ja/pyreinan-02.mp4",
      "en": "videos/en/pyreinan-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "list",
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": {
      "ja": "for lake in lakes:\n    go_to(lake)\n    check_salt()",
      "en": "for lake in lakes:\n    go_to(lake)\n    check_salt()"
     },
     "title": {
      "ja": "ステージ3　for lake in lakes:（リスト）",
      "en": "Stage 3: for lake in lakes: (lists)"
     },
     "text": {
      "ja": "lakes は みずうみの なまえの いちらん（リスト）。for lake in lakes: で 1つずつ lake に とりだせるよ。go_to(lake) と check_salt() を つかおう。20の いちらんで テストするよ！",
      "en": "lakes is a list of lake names. for lake in lakes: takes them out one by one into lake. Use go_to(lake) and check_salt(). Tested on 20 lists!"
     },
     "hint": {
      "ja": "for lake in lakes: の なかで go_to(lake) → check_salt()",
      "en": "for lake in lakes: go_to(lake), check_salt()"
     },
     "goal": {
      "ja": "for 〜 in リスト:",
      "en": "for … in a list:"
     },
     "point": {
      "ja": "for lake in lakes: で lake に みずうみの なまえが 1つずつ はいる。go_to(lake) → check_salt()。",
      "en": "for lake in lakes: puts each lake name into lake. go_to(lake) → check_salt()."
     },
     "mistake": {
      "ja": "go_to(lake) を for の そとに かくと NameError（lake が まだ ない）。",
      "en": "Writing go_to(lake) outside the for gives a NameError (lake doesn’t exist yet)."
     },
     "fact": {
      "ja": "三方五湖",
      "en": "The Five Lakes of Mikata"
     },
     "video": {
      "ja": "videos/ja/pyreinan-03.mp4",
      "en": "videos/en/pyreinan-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "brk",
      "var",
      "count",
      "if",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": {
      "ja": "years = 0\nfor i in range(7):\n    forward()\n    years += 1\n    if is_ash():\n        break\nreport(years)",
      "en": "years = 0\nfor i in range(7):\n    forward()\n    years += 1\n    if is_ash():\n        break\nreport(years)"
     },
     "title": {
      "ja": "ステージ4　break で ぬける",
      "en": "Stage 4: Leaving with break"
     },
     "text": {
      "ja": "1だん すすむ たびに years を 1 ふやし、is_ash() が ほんとう なら break で くりかえしを ぬけよう。さいごに report(years)。20この サンプルで テストするよ！",
      "en": "Add 1 to years at each layer. When is_ash() is true, leave the loop with break, then report(years). Tested on 20 samples!"
     },
     "hint": {
      "ja": "years = 0 → for i in range(7): の なかで forward()、years += 1、if is_ash(): break → report(years)",
      "en": "years = 0 → for i in range(7): forward(), years += 1, if is_ash(): break → report(years)"
     },
     "goal": {
      "ja": "break で ぬける",
      "en": "Leave with break"
     },
     "point": {
      "ja": "if is_ash(): の なかに break。break は いちばん ちかい for を ぬける。さいごに report(years)。",
      "en": "Put break inside if is_ash():. break leaves the nearest for loop. Then report(years)."
     },
     "mistake": {
      "ja": "report(years) を for の なかに じさげ すると、まいかい ほうこく して しまう。",
      "en": "Indenting report(years) inside for reports every time."
     },
     "fact": {
      "ja": "水月湖の 年縞",
      "en": "The varves of Lake Suigetsu"
     },
     "video": {
      "ja": "videos/ja/pyreinan-04.mp4",
      "en": "videos/en/pyreinan-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "nest",
      "var",
      "loop",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": {
      "ja": "for i in range(1, 5):\n    for j in range(i):\n        put_shell()\n        forward()\n    next_row()",
      "en": "for i in range(1, 5):\n    for j in range(i):\n        put_shell()\n        forward()\n    next_row()"
     },
     "title": {
      "ja": "ステージ5　range(1, 5) と range(i)",
      "en": "Stage 5: range(1, 5) and range(i)"
     },
     "text": {
      "ja": "for i in range(1, 5): で i が 1、2、3、4 に なる。その なかの for j in range(i): は i かい くりかえすよ。put_shell() と forward()、そのあと next_row()。",
      "en": "for i in range(1, 5): makes i = 1, 2, 3, 4. Inside it, for j in range(i): repeats i times. put_shell() and forward(), then next_row()."
     },
     "hint": {
      "ja": "for i in range(1, 5): → for j in range(i): の なかで put_shell()、forward() → next_row()",
      "en": "for i in range(1, 5): for j in range(i): put_shell(), forward() → next_row()"
     },
     "goal": {
      "ja": "range(1, 5) と range(i)",
      "en": "range(1, 5) and range(i)"
     },
     "point": {
      "ja": "range(1, 5) は 1・2・3・4（5 は はいらない）。なかの for j in range(i): は i かい。next_row() は なかの for の そと。",
      "en": "range(1, 5) is 1, 2, 3, 4 (not 5). The inner for j in range(i): runs i times. next_row() is outside the inner for."
     },
     "mistake": {
      "ja": "range(1, 4) に すると 3だんめで おわる。range(5) だと i が 0 から はじまる。",
      "en": "range(1, 4) stops at row 3. range(5) starts i at 0."
     },
     "fact": {
      "ja": "若狭塗箸",
      "en": "Wakasa lacquered chopsticks"
     },
     "video": {
      "ja": "videos/ja/pyreinan-05.mp4",
      "en": "videos/en/pyreinan-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "algo",
      "cmp",
      "if",
      "nest",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": {
      "ja": "for i in range(4):\n    go_home()\n    for j in range(4):\n        if is_heavier():\n            swap()\n        forward()",
      "en": "for i in range(4):\n    go_home()\n    for j in range(4):\n        if is_heavier():\n            swap()\n        forward()"
     },
     "title": {
      "ja": "ステージ6　ならべかえ（バブルソート）",
      "en": "Stage 6: Sorting (bubble sort)"
     },
     "text": {
      "ja": "is_heavier()（みぎの はこより おもい）なら swap()。ならびに そって くりかえし、go_home() で もどって もういちど。20の いちばで テストするよ！",
      "en": "If is_heavier() (heavier than the box on the right), swap(). Do it along the row, then go_home() and do it again. Tested on 20 markets!"
     },
     "hint": {
      "ja": "for i in range(4): の なかで go_home()、for j in range(4): の なかで if is_heavier(): swap() → forward()",
      "en": "for i in range(4): go_home(), for j in range(4): if is_heavier(): swap() → forward()"
     },
     "goal": {
      "ja": "ならべかえ（バブルソート）",
      "en": "Sorting (bubble sort)"
     },
     "point": {
      "ja": "for i in range(4): の なかで go_home() と、for j in range(4): の なかの if is_heavier(): swap() → forward()。",
      "en": "Inside for i in range(4): go_home(), then for j in range(4): if is_heavier(): swap() → forward()."
     },
     "mistake": {
      "ja": "forward() を if の なかに じさげ すると、おもく ない ときに すすまない。",
      "en": "Indenting forward() inside the if means it doesn’t move when the box isn’t heavier."
     },
     "fact": {
      "ja": "御食国（みけつくに）若狭",
      "en": "Wakasa, a “Miketsukuni”"
     },
     "video": {
      "ja": "videos/ja/pyreinan-06.mp4",
      "en": "videos/en/pyreinan-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "list",
      "elif",
      "if",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": {
      "ja": "for part in route:\n    if part == 'やま':\n        climb()\n    elif part == 'かわ':\n        cross()\n    else:\n        forward()",
      "en": "for part in route:\n    if part == 'mountain':\n        climb()\n    elif part == 'river':\n        cross()\n    else:\n        forward()"
     },
     "title": {
      "ja": "ステージ7　for と ==（もじを くらべる）",
      "en": "Stage 7: for and == (comparing words)"
     },
     "text": {
      "ja": "route から 1つずつ part に とりだして、part == 'やま' なら climb()、part == 'かわ' なら cross()、でなければ forward()。20の みちで テストするよ！",
      "en": "Take each part from route. If part == 'mountain', climb(); elif part == 'river', cross(); else forward(). Tested on 20 routes!"
     },
     "hint": {
      "ja": "for part in route: の なかで if part == 'やま': climb()  elif part == 'かわ': cross()  else: forward()",
      "en": "for part in route: if part == 'mountain': climb()  elif part == 'river': cross()  else: forward()"
     },
     "goal": {
      "ja": "== で もじを くらべる",
      "en": "Compare words with =="
     },
     "point": {
      "ja": "if part == 'やま': → elif part == 'かわ': → else:。= は いれる、== は くらべる。",
      "en": "if part == 'mountain': → elif part == 'river': → else:. = puts a value in, == compares."
     },
     "mistake": {
      "ja": "= を 1つに すると SyntaxError。'やま' の ' を わすれると NameError。",
      "en": "A single = gives a SyntaxError. Forgetting the quotes around 'mountain' gives a NameError."
     },
     "fact": {
      "ja": "鯖街道と 熊川宿",
      "en": "The Saba Kaidō and Kumagawa-juku"
     },
     "video": {
      "ja": "videos/ja/pyreinan-07.mp4",
      "en": "videos/en/pyreinan-07.mp4"
     }
    }
   ]
  },
  {
   "key": "pykushiro",
   "file": "python-kushiro.html",
   "icon": "🐍",
   "name": {
    "ja": "Pythonで くしろ",
    "en": "Python Kushiro"
   },
   "intro": {
    "ja": "くしろを Python で。is_path_ahead() などの しらべる めいれい、count += 1 と report(count)、or、d = measure() と さいだい、def step(): を かきます。",
    "en": "Kushiro in Python: sensor commands such as is_path_ahead(), count += 1 and report(count), or, d = measure() and the maximum, and def step():."
   },
   "items": [
    {
     "n": 1,
     "tags": [
      "seq",
      "dir",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "forward()\nforward()\nforward()\nforward()\nturn_left()\nforward()\nforward()\nforward()",
     "title": {
      "ja": "ステージ1　forward() で 幣舞橋へ",
      "en": "Stage 1: forward() to the bridge"
     },
     "text": {
      "ja": "forward()・turn_left()・turn_right() で 幣舞橋へ。",
      "en": "Walk to Nusamai Bridge with forward(), turn_left() and turn_right()."
     },
     "hint": {
      "ja": "forward() ×4 → turn_left() → forward() ×3",
      "en": "forward() ×4 → turn_left() → forward() ×3"
     },
     "goal": {
      "ja": "forward() で すすむ",
      "en": "Move with forward()"
     },
     "point": {
      "ja": "forward() 4ぎょう → turn_left() → forward() 3ぎょう。",
      "en": "Four forward(), turn_left(), three forward()."
     },
     "mistake": {
      "ja": "() を わすれると エラー。",
      "en": "Forgetting () gives an error."
     },
     "fact": {
      "ja": "幣舞橋",
      "en": "Nusamai Bridge"
     },
     "video": {
      "ja": "videos/ja/pykushiro-01.mp4",
      "en": "videos/en/pykushiro-01.mp4"
     }
    },
    {
     "n": 2,
     "tags": [
      "loop",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "for i in range(3):\n    forward()\n    forward()\n    put()\nforward()",
     "title": {
      "ja": "ステージ2　for で 勝手丼",
      "en": "Stage 2: for and katte-don"
     },
     "text": {
      "ja": "3つの おみせで put()。くりかえす ところを for で かこう。",
      "en": "put() a topping at the 3 shops. Use for for the part that repeats."
     },
     "hint": {
      "ja": "for i in range(3): の なかで forward() forward() put() → さいごに forward()",
      "en": "for i in range(3): forward(), forward(), put() → forward()"
     },
     "goal": {
      "ja": "for で くりかえす",
      "en": "Repeat with for"
     },
     "point": {
      "ja": "for の なかに forward()・forward()・put()。さいごの forward() は じさげ しない。",
      "en": "forward(), forward(), put() inside for; the last forward() is not indented."
     },
     "mistake": {
      "ja": "put() を じさげ しないと 1かいしか のせない。",
      "en": "Without indenting, put() runs once."
     },
     "fact": {
      "ja": "和商市場と 勝手丼",
      "en": "Washō Market and Katte-don"
     },
     "video": {
      "ja": "videos/ja/pykushiro-02.mp4",
      "en": "videos/en/pykushiro-02.mp4"
     }
    },
    {
     "n": 3,
     "tags": [
      "sense",
      "elif",
      "until",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if is_path_ahead():\n        forward()\n    elif is_path_right():\n        turn_right()\n    else:\n        turn_left()",
     "title": {
      "ja": "ステージ3　センサーで すすむ",
      "en": "Stage 3: Moving with sensors"
     },
     "text": {
      "ja": "is_path_ahead() と is_path_right() で つぎの うごきを きめて、at_goal() まで くりかえそう。20この 湿原で テストするよ！",
      "en": "Use is_path_ahead() and is_path_right() to decide each move, until at_goal(). Tested on 20 marshes!"
     },
     "hint": {
      "ja": "while not at_goal(): の なかで if is_path_ahead(): forward()  elif is_path_right(): turn_right()  else: turn_left()",
      "en": "while not at_goal(): if is_path_ahead(): forward()  elif is_path_right(): turn_right()  else: turn_left()"
     },
     "goal": {
      "ja": "しらべる めいれい（センサー）",
      "en": "Sensor commands"
     },
     "point": {
      "ja": "while not at_goal(): の なかで if is_path_ahead(): forward() → elif is_path_right(): turn_right() → else: turn_left()。",
      "en": "Inside while not at_goal(): if is_path_ahead(): forward() → elif is_path_right(): turn_right() → else: turn_left()."
     },
     "mistake": {
      "ja": "elif を わすれて else: turn_left() だけ だと、みぎに まがる ところで ぐるぐる まわる。",
      "en": "Without the elif, only turning left spins around where the path turns right."
     },
     "fact": {
      "ja": "釧路湿原",
      "en": "Kushiro Marsh"
     },
     "video": {
      "ja": "videos/ja/pykushiro-03.mp4",
      "en": "videos/en/pykushiro-03.mp4"
     }
    },
    {
     "n": 4,
     "tags": [
      "var",
      "count",
      "if",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "years = 0\nfor i in range(7):\n    forward()\n    if is_tancho():\n        years += 1\nreport(years)",
     "title": {
      "ja": "ステージ4　count で かぞえる",
      "en": "Stage 4: Counting with count"
     },
     "text": {
      "ja": "count = 0 から はじめて、is_tancho() の ときに count += 1。さいごに report(count)。20この はらで テストするよ！",
      "en": "Start with count = 0. Add 1 with count += 1 each time is_tancho() is true, then report(count). Tested on 20 fields!"
     },
     "hint": {
      "ja": "count = 0 → for i in range(7): の なかで forward()、if is_tancho(): count += 1 → report(count)",
      "en": "count = 0 → for i in range(7): forward(), if is_tancho(): count += 1 → report(count)"
     },
     "goal": {
      "ja": "count で かぞえる",
      "en": "Counting with count"
     },
     "point": {
      "ja": "count = 0 → for の なかで if is_tancho(): count += 1 → さいごに report(count)。",
      "en": "count = 0 → inside for: if is_tancho(): count += 1 → report(count) at the end."
     },
     "mistake": {
      "ja": "report(count) を for の なかに じさげ すると、とちゅうの かずを ほうこく して しまう。",
      "en": "Indenting report(count) inside for reports the count before you finish."
     },
     "fact": {
      "ja": "タンチョウ",
      "en": "Red-crowned cranes"
     },
     "video": {
      "ja": "videos/ja/pykushiro-04.mp4",
      "en": "videos/en/pykushiro-04.mp4"
     }
    },
    {
     "n": 5,
     "tags": [
      "or",
      "if",
      "until",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "while not at_goal():\n    if is_marimo() or is_shallow():\n        go_around()\n    else:\n        forward()",
     "title": {
      "ja": "ステージ5　or（または）",
      "en": "Stage 5: or"
     },
     "text": {
      "ja": "is_marimo() か is_shallow() の どちらかが ほんとうなら go_around()、でなければ forward()。20この 湖で テストするよ！",
      "en": "go_around() when is_marimo() or is_shallow() is true; otherwise forward(). Tested on 20 lakes!"
     },
     "hint": {
      "ja": "while not at_goal(): の なかで if is_marimo() or is_shallow(): go_around()  else: forward()",
      "en": "while not at_goal(): if is_marimo() or is_shallow(): go_around()  else: forward()"
     },
     "goal": {
      "ja": "or（または）",
      "en": "or"
     },
     "point": {
      "ja": "if is_marimo() or is_shallow(): go_around()  else: forward()。or は「どちらか 1つ でも ほんとう」。",
      "en": "if is_marimo() or is_shallow(): go_around()  else: forward(). or means at least one is true."
     },
     "mistake": {
      "ja": "and に すると、マリモと あさせが どうじに ない かぎり よけない。",
      "en": "With and, it never goes around unless both are there at once."
     },
     "fact": {
      "ja": "阿寒湖の マリモ",
      "en": "Marimo of Lake Akan"
     },
     "video": {
      "ja": "videos/ja/pykushiro-05.mp4",
      "en": "videos/en/pykushiro-05.mp4"
     }
    },
    {
     "n": 6,
     "tags": [
      "max",
      "var",
      "cmp",
      "algo",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "best = 0\nfor i in range(7):\n    forward()\n    d = measure()\n    if d > best:\n        best = d\nreport(best)",
     "title": {
      "ja": "ステージ6　いちばん おおきい あたい",
      "en": "Stage 6: The biggest value"
     },
     "text": {
      "ja": "d = measure() で あたいを はかり、d > best なら best = d で のこそう。さいごに report(best)。20にちで テストするよ！",
      "en": "d = measure() gives the value. If d > best, keep it with best = d. At the end, report(best). Tested on 20 days!"
     },
     "hint": {
      "ja": "best = 0 → for i in range(7): の なかで forward()、d = measure()、if d > best: best = d → report(best)",
      "en": "best = 0 → for i in range(7): forward(), d = measure(), if d > best: best = d → report(best)"
     },
     "goal": {
      "ja": "あたいを かえす めいれい と さいだい",
      "en": "Commands that give back a value, and the maximum"
     },
     "point": {
      "ja": "d = measure() で あたいを へんすうに いれ、if d > best: best = d。さいごに report(best)。",
      "en": "d = measure() puts the value in a variable; if d > best: best = d. Then report(best)."
     },
     "mistake": {
      "ja": "best = 0 を for の なかに いれると、まいかい 0 に もどる。",
      "en": "Putting best = 0 inside for resets it every time."
     },
     "fact": {
      "ja": "摩周湖",
      "en": "Lake Mashū"
     },
     "video": {
      "ja": "videos/ja/pykushiro-06.mp4",
      "en": "videos/en/pykushiro-06.mp4"
     }
    },
    {
     "n": 7,
     "tags": [
      "func",
      "decomp",
      "pattern",
      "py"
     ],
     "limit": null,
     "img": null,
     "code": "def step():\n    jump()\n    flap()\n    jump()\n\nfor i in range(2):\n    bow()\n    step()",
     "title": {
      "ja": "ステージ7　def step(): で ダンス",
      "en": "Stage 7: Dance with def step():"
     },
     "text": {
      "ja": "def で step()（jump() flap() jump()）を つくって、bow() と くみあわせて for で くりかえそう。",
      "en": "Make step() with def (jump, flap, jump), then combine it with bow() in a for loop."
     },
     "hint": {
      "ja": "def step(): の なかに jump() flap() jump() → for i in range(2): bow() step()",
      "en": "def step(): jump(), flap(), jump()  →  for i in range(2): bow(), step()"
     },
     "goal": {
      "ja": "def で めいれいを つくる",
      "en": "Make a command with def"
     },
     "point": {
      "ja": "def step(): の なかに jump()・flap()・jump()。for i in range(2): の なかで bow() → step()。",
      "en": "Inside def step(): jump(), flap(), jump(). Inside for i in range(2): bow() → step()."
     },
     "mistake": {
      "ja": "def の なかみを じさげ しないと SyntaxError（IndentationError）。",
      "en": "Not indenting the body of def gives an IndentationError."
     },
     "fact": {
      "ja": "タンチョウの ダンス",
      "en": "The cranes’ dance"
     },
     "video": {
      "ja": "videos/ja/pykushiro-07.mp4",
      "en": "videos/en/pykushiro-07.mp4"
     }
    }
   ]
  }
 ]
};
