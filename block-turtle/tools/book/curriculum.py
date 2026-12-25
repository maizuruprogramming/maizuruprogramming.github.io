"""指導編に いれる「学習指導要領と プログラミング教育（現行と次期）」の章。すべての 本で きょうつう。
2026年12月 時点の 情報で 書いて いる（12月24日に 中教審が 答申。小中の 告示は 2026年度末、高校は 2027年度内の 予定）。告示が 出たら 見直す。
かいせつしょ の ボタンから ひらく まとめ PDF（book/curriculum.pdf）も この ファイルから つくる（tools/book/curriculum_pdf.py）。
"""

TITLE = ('学習指導要領とプログラミング教育（現行と次期）', 'Programming in the national curriculum (current and next)')

JA = '''<p class="note">この章は 2026年12月25日時点の情報でまとめています。中央教育審議会は2026年12月24日に次期学習指導要領について答申しました。学習指導要領の告示（小学校・中学校は2026年度末、高等学校は2027年度内の予定）までは、名称や時数に仮のものを含みます。告示後に内容を見直してください。</p>

<h3>1. 現行の学習指導要領（平成29・30年告示）</h3>
<table class="t"><tr><th style="width:22mm">学校段階</th><th style="width:30mm">主な位置付け</th><th>プログラミングの扱い</th></tr>
<tr><td>小学校<br>（2020年度〜）</td><td>総則（第1章第3の1(3)イ）</td><td>児童がプログラミングを体験しながら、コンピュータに意図した処理を行わせるために必要な論理的思考力を身に付ける学習活動を、各教科等の特質に応じて計画的に実施する。教科や時数は定められておらず、各教科等の中で行う。</td></tr>
<tr><td></td><td>例示された単元</td><td>算数 第5学年「正多角形」（作図の手順をプログラムで表す）、理科 第6学年「電気の利用」（センサーなどを使った制御）、総合的な学習の時間（情報に関する探究的な学習の過程にプログラミング体験を位置付ける）。</td></tr>
<tr><td>中学校<br>（2021年度〜）</td><td>技術・家庭科（技術分野）<br>D「情報の技術」</td><td>(1) 生活や社会を支える情報の技術、(2) ネットワークを利用した双方向性のあるコンテンツのプログラミングによる問題の解決（今回新設）、(3) 計測・制御のプログラミングによる問題の解決、(4) 社会の発展と情報の技術。</td></tr>
<tr><td>高等学校<br>（2022年度入学生〜）</td><td>共通教科「情報」</td><td>共通必履修科目「情報Ⅰ」を新設し、全ての生徒が (3)「コンピュータとプログラミング」を学ぶ。選択科目「情報Ⅱ」では (4)「情報システムとプログラミング」を学ぶ。</td></tr></table>
<p>小学校の実践については、文部科学省「小学校プログラミング教育の手引（第三版）」が、学習活動を A（学習指導要領に例示された単元等）〜 F（学校外の学習機会）に分類して示しています。</p>

<h3 style="break-before: page">2. 次期学習指導要領に向けた審議まとめ（2026年10月）</h3>
<p>中央教育審議会初等中等教育分科会教育課程部会は、2026年10月5日に「次期学習指導要領等に向けた審議まとめ」を取りまとめました。パブリック・コメント（10月6日〜11月5日、17,757件）を経て、12月7日に答申（案）が示され、12月24日に答申されました（次の節）。この節は審議まとめの内容で、答申でも大きな方向は変わっていません。</p>
<h4>(1) 現行の課題として示されたこと</h4>
<ul><li><b>指導内容の不足：</b>小学校ではコンピュータやネットワークの仕組みを扱っておらず、中学校でも仕組みやデータ活用が十分ではない。生成AIなどの先端技術も明確に位置付けられていない。情報モラル・メディアリテラシーは学校による差が大きい。</li>
<li><b>小中高を通じた体系が不明確：</b>小学校のプログラミング教育は教科等に明確な位置付けがなく、時数や内容が示されていないため、地域や学校による差が大きい。小学校・中学校技術分野・高校情報科のつながりが整理されていない。</li>
<li><b>中学校技術分野：</b>デジタル技術の学習が D「情報の技術」に閉じ、A〜C（材料と加工・生物育成・エネルギー変換）とデジタル技術の関連が図られていない。時数の制約もあり、体験的な学習にとどまりがち。</li></ul>
<h4>(2) 育成する情報活用能力（3つの要素）</h4>
<p>「① 活用」（情報技術を使って探究的に課題を解決し、新たな価値を創る）を中核に、「② 適切な取扱い」（リスクを判断し、ルールを守り、社会への責任を考えて行動する。メディアリテラシーを含む）と「③ 特性の理解」（情報技術の科学的な特性を理解し、解決策を構想・表現する）をバランスよく育てる。小学校は体験的な活動を重視し、中学校以降は③の科学的な理解を一層重視する。<b>プログラミング的思考</b>も、従来の考え方に「実現したいことを構想する」「生成したもの・作ったものを責任をもって判断する」を加えた枠組みに広げる（AIを使うときにも必要な力として）。</p>
<table class="t"><tr><th style="width:22mm">学校段階</th><th>示された方向（審議まとめ）</th></tr>
<tr><td>小学校</td><td>
<ul><li>総合的な学習の時間に<b>「情報の領域」</b>を付加し、「探究の領域」とあわせて構成する（第3学年以上）。情報の領域は探究の領域を支える位置付け。</li>
<li>時数の目安：第3・4学年は各学年最大30コマ程度、第5・6学年は各学年最大35コマ程度。年間の総授業時数は増やさず、各教科等（35コマ以下のものを除く）から一律3〜4%程度を減らして確保する。</li>
<li>内容項目の例：基本的な操作、法や制度・倫理・安全、メディアの理解、情報及びコンピュータの原理、<b>アルゴリズム・プログラミング</b>、コミュニケーションとデザイン、データの扱い、社会的役割など。AIは「AI自体を学ぶ」「AIを活用して学ぶ」の両面から体験的に扱う。</li>
<li>指導計画は、基礎的な内容を学ぶ小さなまとまり<b>「情報ブロック」</b>と、学んだことを課題解決に使う小単元<b>「ミニ探究ユニット」</b>を組み合わせる（例：プログラムでロボットを動かす）。</li>
<li>現行で教科に例示されていたプログラミング（算数の正多角形、理科のセンサー）やタイピングなどは、情報の領域で体系的に扱い、各教科の指導を精選する方向。中学校で扱っていた内容の一部も、体験的に扱える形で小学校に移す想定。</li></ul></td></tr>
<tr><td>中学校</td><td>
<ul><li>技術・家庭科を再編し、<b>「情報・技術科」</b>と「家庭科」に分ける。</li>
<li>時数の目安：第1・2学年は各学年最大70コマ程度、第3学年は最大35コマ程度。</li>
<li>2つの領域（いずれも仮称）：「情報技術」＝<b>プログラミングと自動化</b>／情報の表現とデジタル化／情報基盤とシステム化、「情報を基盤とした生産技術」＝材料加工とデジタル製作／生物育成とデータ活用／エネルギー変換とスマート化／技術の統合。</li>
<li>各内容は「技術の原理と仕組み」→「技術による問題解決」→「社会における技術の吟味と活用」の順で学ぶ。総合実習（仮称）では、仕組みの理解 → 課題の設定 → 解決策の構想 → 制作 → 評価・改善 → 技術の俯瞰 の過程をたどる。</li>
<li>AIが発達してもプログラミングの学習は不要にならない、という考え方が示されている（単元例：ロボットを動かすプログラムを作る）。高校情報Ⅰの内容の一部は中学校に移す想定。</li></ul></td></tr>
<tr><td>高等学校</td><td>情報Ⅰ・情報Ⅱの構成は維持し、内容を充実させる。情報Ⅰ（案）：情報の仕組みと社会との関わり／情報デザインとデザイン思考／データ分析とモデル化・シミュレーション／<b>アルゴリズムとシステム開発</b>／PBLによる課題解決の実践。情報Ⅱ（案）：社会課題とデータサイエンス／コンテンツデザイン／AI（新設）／先端技術と情報システムデザイン／PBLによる価値創造の実践。情報Ⅱは単位数を柔軟に配当できる方向。</td></tr></table>
<p><b>実施の予定（今後変わる可能性あり）：</b>全面実施は小学校 2030年度（令和12年度）、中学校 2031年度（令和13年度）、高等学校 2032年度入学生から。小学校の「情報の領域」は2028年度（令和10年度）、中学校の「情報・技術科」は2029年度（令和11年度）から段階的に先行実施する方向です。</p>
<p><b>条件整備（指導体制改善プラン）：</b>国は、小学校向けの研修コンテンツを令和9年度末まで、中学校向けを令和10年度末までに作成・提供し、授業動画を含む学習者用教材の開発や、中学校技術・高校情報の免許法認定講習のオンライン化（令和8年度〜）を進める。生成AIの利活用ガイドラインも令和8年度中に改定する予定です。</p>

<h3 style="break-before: page">3. 中央教育審議会の答申（2026年12月24日）</h3>
<p>中央教育審議会は、2026年12月24日の第146回総会で「<b>次期学習指導要領等の在り方及びその実現を支える方策等について（答申）</b>」（中教審第266号）を取りまとめ、橋本雅博会長から関芳弘文部科学大臣に手渡しました。2024年12月の諮問から約2年の審議の結果で、資料編を除いても約400ページあります。12月7日に教育課程企画特別部会で示された答申（案）を、教育課程部会（12月11日）・初等中等教育分科会（12月18日）で審議して取りまとめたものです。</p>
<table class="t"><tr><th style="width:30mm">項目</th><th>答申の主な内容</th></tr>
<tr><td>改訂の3つの方向性</td><td>① 「深い学び」の実装（学習指導要領の構造化・表形式化、Webで使う「デジタル学習指導要領」、情報活用能力の抜本的向上、質の高い探究的な学び）　② 多様な子供たちを包摂する柔軟な教育課程　③ 実現可能性の確保（内容や教科書の精選、授業づくりの「余白」、週当たりコマ数の適正化・平準化）</td></tr>
<tr><td>情報活用能力</td><td>「活用」「適切な取扱い」（情報モラル・メディアリテラシー）「特性の理解」（AI・アルゴリズムなど）の3つの柱で育てる。小学校は総合的な探究の時間（総合的な学習の時間から改称予定）に<b>「情報の領域」</b>、中学校は技術・家庭科を再編して<b>「情報・技術科」</b>と家庭科、高等学校は情報科を充実させる。</td></tr>
<tr><td>情報の時数</td><td>小学校3・4年 各30コマ、5・6年 各35コマ、中学校1・2年 各70コマ、3年 35コマ。年間の標準総授業時数は増やさず、一部を除く各教科等から3〜4%程度（年1〜9コマ）を減らして確保する。動画教材の開発・研修・人材確保などの条件整備は国が責任をもって進める。</td></tr>
<tr><td>プログラミングに関わる内容（答申（案）の例）</td><td>小5：プログラムの条件分岐・繰り返し、小6：アルゴリズムの工夫・生成AIの特性、中2：センサーを使った計測・制御のプログラミング、AIの補助的な利用、中3：API連携・IoT、技術を統合した設計。算数（正多角形）・理科（センサーを使った制御）の例示は情報の領域へ移す。プログラミング的思考を、AIが生成したコードを評価・改善することまで含めて捉え直す。</td></tr>
<tr><td>調整授業時数制度（新設）</td><td>義務教育で、対象教科等の時数を標準より最大15%減らし、生み出した時間を他の教科等への上乗せや「裁量的な時間」（児童生徒向けの学習枠 最大70コマ＝週2コマ、教師の研究・研修等枠 最大35コマ＝週1コマ）に充てられる。不登校の児童生徒や特定分野に特異な才能のある児童生徒のための特別の教育課程も新設・拡充する。高等学校は単位制を大幅に柔軟化する。</td></tr>
<tr><td>学習評価</td><td>「学びに向かう力、人間性等」をABCで評定に入れる運用を見直し、所見欄に一人一人の成長を書く。評定などの総括的な評価は学年に1回とし、学習の途中の形成的な評価を充実させる。</td></tr>
<tr><td>今後の予定</td><td>文部科学省は答申を受け、幼稚園・小学校・中学校の学習指導要領を2026年度末に、高等学校を2027年度内に告示する予定。全面実施は小学校2030年度（令和12年度）、中学校2031年度（令和13年度）、高等学校2032年度入学生から。2028年度（令和10年度）から先行実施を始める（調整授業時数制度も2028年度に先行実施）。教科・領域ごとの先行実施の時期と内容は審議まとめに示されたとおりで、今後変わる可能性がある。</td></tr></table>
<p><b>この教材にとっての意味：</b>小学校5年の「条件分岐・繰り返し」、6年の「アルゴリズムの工夫」（例：れいなんの並べかえ）、中学校2年の「センサー・計測・制御」（例：くしろのセンサー）など、この教材で扱っている考え方が、情報の領域・情報・技術科の内容として時数をもって位置付けられます。🐍 Python版で答えのコードを読み、実行結果から直す活動は、「AIが生成したコードを評価・改善する」力の土台にもなります。</p>

<div style="break-inside: avoid"><h3>4. この教材との対応</h3>

<table class="t" style="break-inside: avoid"><tr><th style="width:40mm">この教材</th><th>現行の学習指導要領</th><th>次期（審議まとめ・答申）</th></tr>
<tr><td>ブロックでおえかき</td><td>算数 第5学年「正多角形」（例示単元）</td><td>情報の領域「情報技術の特性の理解」（情報ブロック）。算数の例示は情報の領域へ移る方向</td></tr>
<tr><td>めいろ・めいろの なかま・うちゅう・はたけ・こわす おく</td><td>総合的な学習の時間（情報に関する探究的な学習）、総則の学習活動</td><td>情報の領域の「情報ブロック」（順次・反復・条件分岐・関数・変数）。各アプリの最後の時間を、身の回りの仕組みと結びつける「ミニ探究ユニット」の入り口にする</td></tr>
<tr><td>Python版（8つ）</td><td>中学校 技術分野 D(1)〜(3) の導入、高校「情報Ⅰ」(3) への橋渡し</td><td>情報・技術科「プログラミングと自動化」、高校「情報Ⅰ」の「アルゴリズムとシステム開発」</td></tr>
<tr><td>全体の進め方（ワークシートで考える → 実行して直す）</td><td>プログラミング的思考、試行錯誤</td><td>見直されたプログラミング的思考の「構想」と「結果を責任をもって判断する」に対応。答えを先に見ずに、実行結果から直す経験を重ねる</td></tr></table></div>

<h3>参考資料</h3>
<ul style="font-size:9.5pt">
<li>文部科学省「小学校プログラミング教育の手引（第三版）」（令和2年2月）https://www.mext.go.jp/content/20200218-mxt_jogai02-100003171_002.pdf</li>
<li>文部科学省「中学校技術・家庭科（技術分野）内容『D 情報の技術』」https://www.mext.go.jp/a_menu/shotou/zyouhou/detail/mext_00617.html</li>
<li>文部科学省「高等学校情報科について」https://www.mext.go.jp/miraino_manabi/content/498.html</li>
<li>文部科学省「『次期学習指導要領等に向けた審議まとめ』に関するパブリック・コメント」（2026年10月6日）https://www.mext.go.jp/b_menu/houdou/mext_01690.html</li>
<li>文部科学省 初等中等教育局教育課程課「『次期学習指導要領等に向けた審議まとめ』について」（令和8年10月15日、抜粋資料）https://www.mext.go.jp/content/20261015-mxt_syokyo-000052429_2.pdf</li>
<li>文部科学省「次期学習指導要領に向けた検討状況について」（改訂スケジュールのイメージ）https://www.mext.go.jp/content/20260414-mxt_kyokasyo02-000049010_7.pdf</li>
<li>教育課程部会 情報・技術WG 資料1「中学校 情報・技術科（仮称）及び高等学校 情報科における目標、内容と高次の資質・能力について」（令和8年4月16日）https://www.mext.go.jp/content/20260416-mxt_kyoiku01-000049956-3.pdf</li>
<li>デジタル学習基盤特別委員会（第11回）資料2「次期学習指導要領に向けた審議における情報活用能力の抜本的向上に係る検討の状況について」（令和8年10月1日）https://www.mext.go.jp/content/20260930-mxt_shuukyo01-000052309_3.pdf</li>
<li>教育課程企画特別部会（第24回）配付資料「次期学習指導要領等の在り方及びその実現を支える方策等について（答申（案））」第1・2部・概要ほか（令和8年12月7日）https://www.mext.go.jp/b_menu/shingi/chukyo/chukyo3/101/siryo/mext_00067.html</li>
<li>中央教育審議会「次期学習指導要領等の在り方及びその実現を支える方策等について（答申）」（中教審第266号、令和8年12月24日）https://www.mext.go.jp/b_menu/shingi/chukyo/chukyo0/toushin/1420275_00019.htm</li>
<li>同 答申の概要 https://www.mext.go.jp/content/20261224-mxt_kyoiku01-000054339_06.pdf</li>
<li>中央教育審議会（第146回）配付資料（令和8年12月24日）https://www.mext.go.jp/b_menu/shingi/chukyo/chukyo0/gijiroku/1415607_00032.html</li></ul>'''

EN = '''<p class="note">This chapter reflects information as of 25 December 2026. On 24 December 2026 the Central Council for Education submitted its report on the next Course of Study. Until the official notification (end of fiscal 2026 for elementary and junior high schools, within fiscal 2027 for high schools), some names and lesson hours are tentative. Please review this chapter after the notification.</p>

<h3>1. The current Course of Study (notified 2017–2018)</h3>
<table class="t"><tr><th style="width:26mm">School level</th><th style="width:36mm">Where it sits</th><th>Programming</th></tr>
<tr><td>Elementary<br>(from 2020)</td><td>General Provisions</td><td>Schools plan learning activities in which children experience programming and develop the logical thinking needed to make a computer do what they intend. No dedicated subject or hours; it is done within subjects.</td></tr>
<tr><td></td><td>Units given as examples</td><td>Math, grade 5 “regular polygons” (express drawing steps as a program); Science, grade 6 “uses of electricity” (control with sensors); Period for Integrated Studies (programming placed within inquiry about information).</td></tr>
<tr><td>Junior high<br>(from 2021)</td><td>Technology and Home Economics (Technology)<br>D “Information technology”</td><td>(1) Information technology in daily life and society; (2) solving problems by programming interactive content over a network (new); (3) solving problems by programming measurement and control; (4) the development of society and information technology.</td></tr>
<tr><td>High school<br>(students entering from 2022)</td><td>Information</td><td>The new compulsory subject “Information I” includes (3) “Computers and programming” for every student; the elective “Information II” includes (4) “Information systems and programming”.</td></tr></table>
<p>For elementary schools, MEXT’s “Guide to Programming Education in Elementary Schools (3rd ed.)” classifies activities from A (units given as examples) to F (learning outside school).</p>

<h3 style="break-before: page">2. Summary of deliberations for the next Course of Study (October 2026)</h3>
<p>On 5 October 2026 the Curriculum Subcommittee of the Central Council for Education compiled its summary of deliberations. After public comment (6 October – 5 November, 17,757 comments), a draft report was presented on 7 December and the report was submitted on 24 December (next section). This section describes the summary; the report keeps the same overall direction.</p>
<h4>(1) Issues identified in the current curriculum</h4>
<ul><li><b>Not enough content:</b> elementary schools do not cover how computers and networks work, and junior high does not cover mechanisms and data enough. Generative AI is not clearly positioned. Information ethics and media literacy vary greatly by school.</li>
<li><b>No clear K–12 system:</b> elementary programming has no clear place in a subject and no set hours or content, so practice differs by region and school. Links between elementary, junior high technology and high school Information are not organized.</li>
<li><b>Junior high technology:</b> digital technology is confined to area D; areas A–C (materials, growing living things, energy) are not linked to it, and time limits keep learning at a hands-on level.</li></ul>
<h4>(2) Information literacy: three elements</h4>
<p>With “① Using” (solving problems through inquiry and creating new value with information technology) at the core, balance “② Handling properly” (judging risks, following rules, acting responsibly; includes media literacy) and “③ Understanding characteristics” (understanding the scientific nature of information technology and designing solutions). Elementary schools stress hands-on experience; from junior high, scientific understanding (③) grows. <b>Computational thinking</b> is also extended to include “envisioning what you want to achieve” and “judging what is generated or made with responsibility”, which matter when using AI as well.</p>
<table class="t"><tr><th style="width:26mm">School level</th><th>Proposed direction</th></tr>
<tr><td>Elementary</td><td>
<ul><li>Add a new <b>“information area”</b> to the Period for Integrated Studies alongside the inquiry area (grade 3 and up). The information area supports inquiry.</li>
<li>Hours: up to about 30 lessons a year in grades 3–4 and about 35 in grades 5–6. Total hours do not increase; other subjects (except those with 35 lessons or fewer) are trimmed by about 3–4%.</li>
<li>Example content: basic operation; law, ethics and safety; understanding media; principles of information and computers; <b>algorithms and programming</b>; communication and design; handling data; social roles. AI is treated from both sides — learning about AI and learning with AI — through hands-on activities.</li>
<li>Teaching plans combine small <b>“information blocks”</b> for basics with <b>“mini inquiry units”</b> that apply them to real problems (e.g. programming a robot).</li>
<li>Programming now given as examples in subjects (math polygons, science sensors) and typing are to be taught systematically in the information area, so subjects can be streamlined. Some junior high content is also expected to move to elementary in a hands-on form.</li></ul></td></tr>
<tr><td>Junior high</td><td>
<ul><li>Technology and Home Economics is reorganized into a new subject, <b>“Information and Technology”</b>, and Home Economics.</li>
<li>Hours: up to about 70 lessons a year in grades 1–2 and about 35 in grade 3.</li>
<li>Two areas (tentative): information technology = <b>programming and automation</b> / representation and digitization / infrastructure and systems; information-based production technology = materials and digital fabrication / growing living things and data / energy conversion and smart technology / integration.</li>
<li>Each topic goes from principles and mechanisms → solving problems with technology → evaluating and using technology in society. An integrated project follows: understand → set a task → plan → make → evaluate and improve → look at technology as a whole.</li>
<li>Programming remains necessary even as AI develops (unit example: write a program that moves a robot). Some high school Information I content is expected to move to junior high.</li></ul></td></tr>
<tr><td>High school</td><td>Keep Information I / II and enrich them. Information I (draft): information systems and society / information design and design thinking / data analysis, modeling and simulation / <b>algorithms and system development</b> / project-based problem solving. Information II (draft): social issues and data science / content design / AI (new) / advanced technology and information system design / project-based value creation. Credits for Information II become more flexible.</td></tr></table>
<p><b>Timeline (may change):</b> full implementation from fiscal 2030 (elementary), 2031 (junior high) and students entering high school in 2032. The information area (elementary) is to start gradually from 2028 and Information and Technology (junior high) from 2029.</p>
<p><b>Support (teaching system plan):</b> the government will provide training content for elementary teachers by the end of fiscal 2027 and for junior high by the end of fiscal 2028, develop learner materials including lesson videos, and offer online licence courses for junior high technology and high school Information (from fiscal 2026). Guidelines on generative AI in schools are to be revised within fiscal 2026.</p>

<h3 style="break-before: page">3. The Central Council for Education report (24 December 2026)</h3>
<p>At its 146th general meeting on 24 December 2026, the Central Council for Education adopted the report <b>“On the next Course of Study and the measures to realize it”</b> (CCE No. 266). Council chair Masahiro Hashimoto handed it to Yoshihiro Seki, Minister of Education. It is the result of about two years of deliberation since the December 2024 request, and runs to about 400 pages excluding the appendices. The draft presented to the Special Committee on Curriculum Planning on 7 December was discussed by the Curriculum Subcommittee (11 December) and the Elementary and Secondary Education Subdivision (18 December).</p>
<table class="t"><tr><th style="width:32mm">Topic</th><th>Main points of the report</th></tr>
<tr><td>Three directions</td><td>① Make “deep learning” real (a structured, table-based, web-based “digital Course of Study”, a fundamental boost to information literacy, high-quality inquiry) ② A flexible curriculum that includes diverse children ③ Feasibility (slimming content and textbooks, “room” for lesson design, evening out weekly lesson numbers)</td></tr>
<tr><td>Information literacy</td><td>Three pillars: using, handling properly (ethics, media literacy) and understanding characteristics (AI, algorithms, etc.). Elementary: a new <b>“information area”</b> in the Period for Integrated Inquiry (to be renamed); junior high: Technology and Home Economics is split into <b>“Information and Technology”</b> and Home Economics; high school: Information is enriched.</td></tr>
<tr><td>Lesson hours</td><td>30 lessons a year in grades 3–4, 35 in grades 5–6, 70 in junior high grades 1–2 and 35 in grade 3. Total hours stay the same; most other subjects are trimmed by about 3–4% (1–9 lessons a year). The government is responsible for video materials, training and staffing.</td></tr>
<tr><td>Programming (examples in the draft)</td><td>Grade 5: conditions and loops; grade 6: improving algorithms, characteristics of generative AI; junior high 2: measurement and control with sensors, using AI as a helper; junior high 3: APIs, IoT and integrated design. The math (polygons) and science (sensor control) examples move to the information area. Computational thinking is redefined to include evaluating and improving AI-generated code.</td></tr>
<tr><td>Adjusted lesson hours (new)</td><td>In compulsory education, schools may cut up to 15% from the standard hours of target subjects and use the time for other subjects or “discretionary time” (a learning slot of up to 70 lessons = 2 a week, or a research and training slot of up to 35 = 1 a week). Special curricula for children not attending school and for children with exceptional talents are created or expanded. High school credit rules become much more flexible.</td></tr>
<tr><td>Assessment</td><td>“Motivation to learn and humanity” is no longer graded A–B–C into the overall grade; growth is described in comments. Summative grading happens once a year, with more formative assessment during learning.</td></tr>
<tr><td>Next steps</td><td>MEXT plans to notify the new Course of Study for kindergarten, elementary and junior high schools by the end of fiscal 2026, and for high schools within fiscal 2027. Full implementation: elementary from fiscal 2030, junior high from 2031, high school for students entering in 2032. Early implementation starts in fiscal 2028 (including adjusted lesson hours). The timing and content of early implementation for each subject or area follow the summary of deliberations and may change.</td></tr></table>
<p><b>What this means for this curriculum:</b> ideas used here — conditions and loops (grade 5), improving algorithms (grade 6, e.g. sorting in Reinan), sensing and control (junior high 2, e.g. Kushiro’s sensors) — now have a place, with lesson hours, in the information area and in Information and Technology. Reading answer code in the 🐍 Python versions and fixing programs from their results also builds the ability to evaluate and improve AI-generated code.</p>

<div style="break-inside: avoid"><h3>4. How this curriculum fits</h3>

<table class="t" style="break-inside: avoid"><tr><th style="width:40mm">This curriculum</th><th>Current Course of Study</th><th>Next (summary and report)</th></tr>
<tr><td>Block Drawing</td><td>Math grade 5 “regular polygons” (example unit)</td><td>Information area: understanding characteristics (information blocks); the math example is shown as moving here</td></tr>
<tr><td>Mazes, maze family, Space, Farm, Break & Build</td><td>Period for Integrated Studies; General Provisions</td><td>Information blocks (sequence, loops, conditions, functions, variables); the last lesson of each app can lead into a mini inquiry unit about real-world systems</td></tr>
<tr><td>Python versions (8)</td><td>Introduction to junior high Technology D(1)–(3); bridge to high school Information I (3)</td><td>Information and Technology: “programming and automation”; Information I “algorithms and system development”</td></tr>
<tr><td>The overall approach (plan on worksheets → run and fix)</td><td>Computational thinking, trial and error</td><td>Matches the extended computational thinking: envisioning and judging results responsibly. Students fix programs from what they see, rather than looking at answers first</td></tr></table></div>

<h3>References (Japanese)</h3>
<ul style="font-size:9.5pt">
<li>MEXT, Guide to Programming Education in Elementary Schools, 3rd ed. (Feb 2020) https://www.mext.go.jp/content/20200218-mxt_jogai02-100003171_002.pdf</li>
<li>MEXT, Junior high Technology, content D “Information technology” https://www.mext.go.jp/a_menu/shotou/zyouhou/detail/mext_00617.html</li>
<li>MEXT, About high school Information https://www.mext.go.jp/miraino_manabi/content/498.html</li>
<li>MEXT, Public comment on the summary of deliberations (6 Oct 2026) https://www.mext.go.jp/b_menu/houdou/mext_01690.html</li>
<li>MEXT, Excerpts from the summary of deliberations (15 Oct 2026) https://www.mext.go.jp/content/20261015-mxt_syokyo-000052429_2.pdf</li>
<li>MEXT, Revision schedule (image) https://www.mext.go.jp/content/20260414-mxt_kyokasyo02-000049010_7.pdf</li>
<li>Information and Technology WG, Material 1: goals and content of junior high Information and Technology and high school Information (16 Apr 2026) https://www.mext.go.jp/content/20260416-mxt_kyoiku01-000049956-3.pdf</li>
<li>Special Committee on Digital Learning Infrastructure (11th), Material 2 (1 Oct 2026) https://www.mext.go.jp/content/20260930-mxt_shuukyo01-000052309_3.pdf</li>
<li>Special Committee on Curriculum Planning (24th), draft report, parts 1–2 and summary (7 Dec 2026) https://www.mext.go.jp/b_menu/shingi/chukyo/chukyo3/101/siryo/mext_00067.html</li>
<li>Central Council for Education, report “On the next Course of Study and the measures to realize it” (CCE No. 266, 24 Dec 2026) https://www.mext.go.jp/b_menu/shingi/chukyo/chukyo0/toushin/1420275_00019.htm</li>
<li>Summary of the report https://www.mext.go.jp/content/20261224-mxt_kyoiku01-000054339_06.pdf</li>
<li>Central Council for Education (146th meeting) materials (24 Dec 2026) https://www.mext.go.jp/b_menu/shingi/chukyo/chukyo0/gijiroku/1415607_00032.html</li></ul>'''

CHAPTER = (TITLE, JA, EN)


# ── 学年ごとの 検討内容（図 ＋ ひょう）─────────────────────────
def _ladder_svg(L):
    J = L == 0
    W, X0, CW = 690, 92, 59.5          # はば、ひだりの みだし、1学年の はば
    g = ['小3', '小4', '小5', '小6', '中1', '中2', '中3', '高1', '高2', '高3'] if J else ['E3', 'E4', 'E5', 'E6', 'J1', 'J2', 'J3', 'H1', 'H2', 'H3']
    col = lambda i: X0 + i * CW
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} 330" width="100%" style="font-family:\'Noto Sans CJK JP\',sans-serif">']
    # がくねんの みだし
    for i, t in enumerate(g):
        fill = '#e8f3e0' if i < 4 else '#e2ecf8' if i < 7 else '#f6e6f0'
        o.append(f'<rect x="{col(i)+1}" y="4" width="{CW-2}" height="24" rx="4" fill="{fill}"/><text x="{col(i)+CW/2}" y="21" font-size="13" text-anchor="middle" font-weight="bold">{t}</text>')
    def label(y, t):
        o.append(f'<text x="2" y="{y}" font-size="10" fill="#444">{t}</text>')
    def bar(i0, i1, y, h, color, text, sub=''):
        x = col(i0) + 2; w = (i1 - i0 + 1) * CW - 4
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="{color}"/>')
        o.append(f'<text x="{x + w/2}" y="{y + (h/2 if not sub else h/2 - 3)}" font-size="11.5" fill="#fff" text-anchor="middle" dominant-baseline="middle" font-weight="bold">{text}</text>')
        if sub:
            o.append(f'<text x="{x + w/2}" y="{y + h/2 + 10}" font-size="9.5" fill="#fff" text-anchor="middle" dominant-baseline="middle">{sub}</text>')
    # 1だんめ：新しい 教科・領域
    label(52, '新しい教科' if J else 'New subject')
    label(64, '・領域' if J else '/ area')
    bar(0, 3, 36, 36, '#4e8f32', '総合「情報の領域」' if J else 'Integrated studies: information area', '情報ブロック ＋ ミニ探究ユニット' if J else 'information blocks + mini inquiry units')
    bar(4, 6, 36, 36, '#2f6db0', '情報・技術科' if J else 'Information and Technology', '情報技術 ＋ 情報を基盤とした生産技術' if J else 'IT + information-based production')
    bar(7, 9, 36, 36, '#a0467a', '情報Ⅰ → 情報Ⅱ' if J else 'Information I → II', '必履修 → 選択（学年指定なし）' if J else 'required → elective (no grade set)')
    # 2だんめ：時数（ぼうグラフ：70コマ を 46px）
    label(100, '年間の時数' if J else 'Lessons/yr')
    label(112, '（最大・目安）' if J else '(max, approx.)')
    hrs = [30, 30, 35, 35, 70, 70, 35]
    for i, hh in enumerate(hrs):
        h = hh / 70 * 46; y = 128 - h
        c = '#4e8f32' if i < 4 else '#2f6db0'
        o.append(f'<rect x="{col(i)+14}" y="{y}" width="{CW-28}" height="{h}" fill="{c}" opacity=".8"/><text x="{col(i)+CW/2}" y="{y-3}" font-size="10" text-anchor="middle">{hh}</text>')
    o.append(f'<text x="{col(8)}" y="112" font-size="10" text-anchor="middle" fill="#666">{"単位数で示す" if J else "set in credits"}</text>')
    o.append(f'<line x1="{X0}" y1="128.5" x2="{col(10)}" y2="128.5" stroke="#999"/>')
    # 3だんめ：プログラミングの おもな 内容
    label(150, 'プログラミング' if J else 'Programming')
    label(162, 'の主な内容' if J else 'focus')
    prog = (['命令の順番で', 'センサーで', '条件分岐・', '入力→処理', 'デジタル化', 'プログラミ', 'システム化', 'アルゴリズ', 'AI・先端', 'PBL'],
            ['動きが変わる', '判断・修正', 'ロボット', '→出力・AI', '（表現）', 'ングと自動化', '・技術統合', 'ム・開発', '（情報Ⅱ）', '']) if J else (
            ['command', 'sensors,', 'conditions,', 'input→', 'digital', 'program-', 'systems,', 'algorithms,', 'AI, adv.', 'projects'],
            ['order', 'debugging', 'robots', 'output, AI', 'data', 'ming, auto', 'integration', 'systems', 'tech (II)', '(PBL)'])
    for i in range(10):
        c = '#eef6ea' if i < 4 else '#eaf1fb' if i < 7 else '#f8eef4'
        o.append(f'<rect x="{col(i)+1}" y="138" width="{CW-2}" height="36" rx="4" fill="{c}" stroke="#ccc"/>')
        o.append(f'<text x="{col(i)+CW/2}" y="153" font-size="8.3" text-anchor="middle">{prog[0][i]}</text><text x="{col(i)+CW/2}" y="166" font-size="8.3" text-anchor="middle">{prog[1][i]}</text>')
    # 4だんめ：たいけん → せいさく → せっけい
    label(196, '段階' if J else 'Stage')
    for (i0, i1, t, c) in ((0, 3, '体験する' if J else 'Experience', '#4e8f32'), (4, 6, '制作する' if J else 'Make', '#2f6db0'), (7, 9, '設計する' if J else 'Design', '#a0467a')):
        x = col(i0) + 2; w = (i1 - i0 + 1) * CW - 14
        o.append(f'<polygon points="{x},184 {x+w},184 {x+w+10},196 {x+w},208 {x},208" fill="{c}" opacity=".85"/><text x="{x + w/2}" y="200" font-size="12" fill="#fff" text-anchor="middle" font-weight="bold">{t}</text>')
    # 5だんめ：この 教材
    label(232, 'この教材' if J else 'This set')
    for (i0, i1, t, c) in ((0, 2, 'やじるし・めいろ・おえかき' if J else 'Arrow, Maze, Drawing', '#f2a33a'),
                           (1, 3, 'かぎ・てき・うちゅう・はたけ・こわす' if J else 'Keys, Slime, Space, Farm, Build', '#e0882a'),
                           (3, 6, '🐍 Python版（8つ）' if J else '🐍 Python versions (8)', '#306998')):
        x = col(i0) + 2; w = (i1 - i0 + 1) * CW - 4
        y = 218 if i0 != 1 else 244
        if i0 == 3: y = 270
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="22" rx="11" fill="{c}"/><text x="{x + w/2}" y="{y+15}" font-size="9.2" fill="#fff" text-anchor="middle">{t}</text>')
    # 6だんめ：じっし
    yy = 312
    for (i0, i1, t) in ((0, 3, '全面実施 2030年度（先行 2028年度〜）' if J else 'Full 2030 (early start 2028)'),
                        (4, 6, '全面実施 2031年度（先行 2029年度〜）' if J else 'Full 2031 (early start 2029)'),
                        (7, 9, '2032年度入学生から' if J else 'From 2032 entrants')):
        x = col(i0) + 2; w = (i1 - i0 + 1) * CW - 4
        o.append(f'<line x1="{x}" y1="{yy-12}" x2="{x+w}" y2="{yy-12}" stroke="#888" stroke-dasharray="3 3"/><text x="{x + w/2}" y="{yy}" font-size="10" text-anchor="middle" fill="#333">{t}</text>')
    o.append('</svg>')
    return ''.join(o)


GRADES_TITLE = ('学年ごとに検討されている内容（小3〜高3）', 'What is planned for each grade (E3–H3)')

GRADES_JA = '''<p class="note">学年ごとの内容は、ワーキンググループの「取りまとめ（案）」や審議まとめの資料で<b>例示（仮のイメージ）</b>として示されたものです。学年への配当は資料によって異なる場合があり、告示までに変わる可能性があります。</p>
<figure style="margin:2mm 0 3mm">{SVG}<figcaption class="cap">図　小学校3年〜高校3年の情報教育の流れ（審議まとめ等をもとに作成）。時数は各学年の最大の目安。高校は学年の指定が示されていない。</figcaption></figure>
<table class="t" style="font-size:9.6pt"><tr><th style="width:19mm">学年</th><th style="width:30mm">枠（時数の目安）</th><th>検討されている主な項目・概要（プログラミング・AIを中心に）</th></tr>
<tr><td>小学校<br>3年</td><td>総合「情報の領域」<br>最大30コマ程度</td><td>タイピングやクラウドの使い方などの基本操作を独立して学ぶ。プログラムで命令の順番によって動きが変わることを確かめ、作品を見せ合って改良する。受け取る情報の特徴（偽・誤情報）を知る。ミニ探究ユニットの例：「おもしろい生き物の図鑑をつくろう」「学校の自慢を写真や動画で紹介しよう」。</td></tr>
<tr><td>小学校<br>4年</td><td>同上<br>最大30コマ程度</td><td>センサーやスイッチで動く機器を調べ、簡単なプログラミングで「情報を受け取って判断し、動作する」仕組みを確かめる。作ったプログラムの不具合を直し、コンピュータを使った問題解決を体験する。情報を発信・再構成する体験。ミニ探究ユニットの例：「みんなの『好き』をポスターにまとめよう」、デジタル技術の良い面・悪い面を踏まえたマイルールづくり。</td></tr>
<tr><td>小学校<br>5年</td><td>同上<br>最大35コマ程度</td><td>センサーの値をもとに条件分岐を設定し、ロボットの動きを変える。条件やくり返しを使ったプログラムを作り、結果を確かめながら改善する。画像判定AIを体験し、AIがデータから学ぶことや判定を間違える場合があることを確かめる。ミニ探究ユニットの例：「プログラムでオリジナルロボットを作ろう」。</td></tr>
<tr><td>小学校<br>6年</td><td>同上<br>最大35コマ程度</td><td>身近な機器から「入力→処理→出力」の働きを調べる。生成AIへの指示を比べ、ハルシネーションや得意・不得意を知り、人が結果を確かめる大切さを考える。ミニ探究ユニットの例：「生成AIの特性やリスクを理解して創作しよう」「プログラムでデジタルガイドブックをつくろう」。</td></tr>
<tr><td>中学校<br>1年</td><td>情報・技術科<br>最大70コマ程度</td><td>学年配当の例：「情報の表現とデジタル化」「材料加工とデジタル製作」。情報をデジタルで表す仕組みやデータの扱いを学ぶ（単元例として「ロボットを動かすプログラムを作る」も示されている）。</td></tr>
<tr><td>中学校<br>2年</td><td>同上<br>最大70コマ程度</td><td>学年配当の例：<b>「プログラミングと自動化」</b>（センサーを使った計測・制御など、身近な課題を解決するプログラムの制作）、「生物育成とデータ活用」「エネルギー変換とスマート化」。</td></tr>
<tr><td>中学校<br>3年</td><td>同上<br>最大35コマ程度</td><td>これまでの学習を踏まえた統合的な問題を扱う（「情報基盤とシステム化」「技術の統合」）。総合実習で、仕組みの理解から評価・改善、技術の俯瞰までをたどる。</td></tr>
<tr><td>高校<br>1〜3年</td><td>情報Ⅰ（共通必履修）<br>情報Ⅱ（選択、単位数は柔軟に）</td><td>学年の指定は示されていない。情報Ⅰ：情報の仕組みと社会との関わり／情報デザインとデザイン思考／データ分析とモデル化・シミュレーション／<b>アルゴリズムとシステム開発</b>／PBLによる課題解決の実践。情報Ⅱ：社会課題とデータサイエンス／コンテンツデザイン／AI／先端技術と情報システムデザイン／PBLによる価値創造の実践。2032年度入学生から実施。</td></tr></table>
<p>学習活動の項目数の目安は、小学校 3年 28・4年 27・5年 31・6年 30項目程度、中学校 1年 65・2年 66・3年 32項目程度とされています。全体として、小学校で<b>体験</b>し、中学校で<b>制作</b>し、高校で<b>設計</b>する、という積み上げが描かれています。</p>
<p style="font-size:9.5pt">主な資料：情報・技術WG「取りまとめ（案）」（令和8年8月4日 会議後修正）https://www.mext.go.jp/content/20260804-mxt_kyoiku01-000051425-20.pdf ／ 生活、総合的な学習・探究の時間WG「取りまとめ（案）」（令和8年7月3日）https://www.mext.go.jp/content/20260703-mxt_kyoiku01-000050836_4-1.pdf ／ 「学習指導要領改訂を見据えた情報活用能力の抜本的向上について」（令和8年8月18日）https://www.mext.go.jp/content/202600818-mxt_kyokasyo01-000051650_6.pdf ／ 審議まとめ（素案）資料 https://www.mext.go.jp/content/20260831-mxt_kyoiku01-000051893-3.pdf</p>'''

GRADES_EN = '''<p class="note">The grade-by-grade content below was shown as <b>examples (tentative images)</b> in working-group drafts and the summary of deliberations. Grade assignments may differ between documents and may change before the official notification.</p>
<figure style="margin:2mm 0 3mm">{SVG}<figcaption class="cap">Figure: information education from elementary grade 3 to high school grade 3 (based on the summary of deliberations and related documents). Hours are the maximum per year; no grade is set for high school.</figcaption></figure>
<table class="t" style="font-size:9.6pt"><tr><th style="width:20mm">Grade</th><th style="width:32mm">Slot (approx. hours)</th><th>Main items under consideration (focus on programming and AI)</th></tr>
<tr><td>Elementary 3</td><td>Information area<br>up to ~30</td><td>Basic skills such as typing and using the cloud. Use a program to see that the order of commands changes the movement; share and improve works. Learn the features of information received (including false information). Mini inquiry examples: a picture book of interesting animals; introducing the school with photos and video.</td></tr>
<tr><td>Elementary 4</td><td>same, up to ~30</td><td>Investigate devices that work with sensors and switches; confirm with simple programming how they receive information, decide and act. Fix bugs in their own programs. Experience sending and remixing information. Mini inquiry examples: a poster of everyone’s favorites; making “my rules” considering good and bad sides of digital technology.</td></tr>
<tr><td>Elementary 5</td><td>same, up to ~35</td><td>Use sensor values in conditions to change how a robot moves. Make programs with conditions and loops and improve them by checking results. Try image-recognition AI and see that AI learns from data and can be wrong. Mini inquiry example: program your own robot.</td></tr>
<tr><td>Elementary 6</td><td>same, up to ~35</td><td>Study “input → processing → output” in everyday devices. Compare prompts to generative AI, learn about hallucinations and strengths/weaknesses, and think about why people must check results. Mini inquiry examples: create while understanding generative AI’s features and risks; a digital guidebook made with programs.</td></tr>
<tr><td>Junior high 1</td><td>Information and Technology<br>up to ~70</td><td>Example assignment: digital representation of information; materials and digital fabrication (a unit making a program that moves a robot is also given as an example).</td></tr>
<tr><td>Junior high 2</td><td>same, up to ~70</td><td>Example assignment: <b>programming and automation</b> (e.g. measurement and control with sensors; making programs that solve everyday problems); growing living things and data; energy conversion and smart technology.</td></tr>
<tr><td>Junior high 3</td><td>same, up to ~35</td><td>Integrated problems based on earlier learning (infrastructure and systems; integration of technologies), with an integrated project from understanding to evaluation and an overview of technology.</td></tr>
<tr><td>High school 1–3</td><td>Information I (required)<br>Information II (elective, flexible credits)</td><td>No grade is set. Information I: information systems and society / information design / data analysis and simulation / <b>algorithms and system development</b> / project-based problem solving. Information II: social issues and data science / content design / AI / advanced technology and system design / project-based value creation. From students entering in 2032.</td></tr></table>
<p>The approximate number of learning activities is about 28 (E3), 27 (E4), 31 (E5), 30 (E6), 65 (J1), 66 (J2) and 32 (J3). Overall the plan builds up from <b>experiencing</b> in elementary school to <b>making</b> in junior high and <b>designing</b> in high school.</p>
<p style="font-size:9.5pt">Main sources (Japanese): Information and Technology WG draft summary (4 Aug 2026) https://www.mext.go.jp/content/20260804-mxt_kyoiku01-000051425-20.pdf / Integrated Studies WG draft summary (3 Jul 2026) https://www.mext.go.jp/content/20260703-mxt_kyoiku01-000050836_4-1.pdf / Report on improving information literacy (18 Aug 2026) https://www.mext.go.jp/content/202600818-mxt_kyokasyo01-000051650_6.pdf / Draft summary of deliberations https://www.mext.go.jp/content/20260831-mxt_kyoiku01-000051893-3.pdf</p>'''

GRADES_CHAPTER = (GRADES_TITLE, GRADES_JA.replace('{SVG}', _ladder_svg(0)), GRADES_EN.replace('{SVG}', _ladder_svg(1)))


# ── 学会・学術会議の 指針と モデルカリキュラム（2026年5月・11月）──────────────
def _model_svg(L):
    J = L == 0
    W, H = 690, 318
    F = "font-family:'Noto Sans CJK JP',sans-serif"
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="100%" style="{F}">',
         '<defs><marker id="mca" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#777"/></marker></defs>']
    def box(x, y, w, h, fill, stroke='#999', rx=6):
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}"/>')
    def tx(x, y, t, s=11, b=False, c='#222', a='middle'):
        o.append(f'<text x="{x}" y="{y}" font-size="{s}" text-anchor="{a}" fill="{c}"{" font-weight=\"bold\"" if b else ""}>{t}</text>')
    # 1だんめ：もとに した 資料
    src = ((('情報学分野の参照基準', '日本学術会議・2016年') if J else ('Reference standard: informatics', 'Science Council of Japan, 2016')),
           (('設計指針（第2版）', '日本学術会議・2026年5月') if J else ('Design guideline, 2nd ed.', 'Science Council of Japan, May 2026')),
           (('情報教育モデルカリキュラム', '情報処理学会・2026年11月') if J else ('Model curriculum', 'IPSJ, Nov 2026')))
    for i, (a, b) in enumerate(src):
        x = 4 + i * 230
        box(x, 4, 222, 40, '#e2ecf8' if i == 2 else '#fff', '#2f6db0' if i == 2 else '#999')
        tx(x + 111, 21, a, 11.5, True); tx(x + 111, 37, b, 9.5, c='#555')
        if i < 2:
            o.append(f'<line x1="{x+222}" y1="24" x2="{x+230}" y2="24" stroke="#777" marker-end="url(#mca)"/>')
    # 2だんめ ひだり：校種ごとの 目標（かいだん）
    tx(4, 66, '校種ごとの目標' if J else 'Goals by school level', 10.5, True, a='start')
    steps = ((('高等学校', '社会課題を解決する・新たな価値を創造する') if J else ('High school', 'solve social issues, create new value')),
             (('中学校', '社会や生活の課題を解決する・価値を創る') if J else ('Junior high', 'solve issues in life and society')),
             (('小学校', '生活をより良くする工夫を生み出す') if J else ('Elementary', 'create ideas that make life better')))
    for i, (a, b) in enumerate(steps):
        x, y = 4 + (2 - i) * 22, 76 + i * 50
        box(x, y, 250 - (2 - i) * 22, 42, ('#f6e6f0', '#e2ecf8', '#e8f3e0')[i], 'none')
        tx(x + 8, y + 17, a, 11, True, a='start'); tx(x + 8, y + 33, b, 9.6, a='start')
    tx(4, 240, ('全体の目標：情報によって社会的価値を創造する' if J else 'Overall goal: create social value with information'), 10.2, True, '#a0467a', 'start')
    tx(4, 256, ('「社会」は身近なことから社会課題へ広がる' if J else '“Society” widens from daily life to social issues'), 9.2, c='#555', a='start')
    # 2だんめ みぎ：3つの柱
    tx(282, 66, '3つの学びの柱と主なカテゴリ' if J else 'Three pillars and main categories', 10.5, True, a='start')
    pil = ((('情報社会と', '個人のあり方', 'B・G・H') if J else ('Information', 'society & self', 'B, G, H')),
           (('プログラミング', '', 'A・E・F・J') if J else ('Programming', '', 'A, E, F, J')),
           (('AI', '（人工知能）', 'C・D・X') if J else ('AI', '', 'C, D, X')))
    for i, (a, b, c) in enumerate(pil):
        x = 282 + i * 136
        box(x, 76, 128, 112, '#fff', '#2f6db0' if i == 1 else '#999')
        tx(x + 64, 102, a, 12, True); tx(x + 64, 118, b, 12, True)
        tx(x + 64, 150, c, 13, True, '#2f6db0')
        tx(x + 64, 170, ('設計指針のカテゴリ' if J else 'guideline categories'), 9, c='#666')
    box(282, 196, 400, 30, '#fff7dd', '#d9b44a')
    tx(482, 216, ('制作（つくりながら考える）：3つの柱に共通' if J else 'Making (think while making): shared by all three'), 11, True)
    tx(282, 246, ('I・Kは校種により位置付けが異なる' if J else 'I and K are placed differently by school level'), 9.2, c='#555', a='start')
    # 3だんめ：まなびかた
    box(4, 268, 678, 42, '#f4f4f4', 'none')
    tx(343, 285, ('学び方：児童生徒が自ら情報と情報の関連を調べ、新たな意味や秩序（きまり・まとまり・順番など）を見出す探究的な学習' if J
                  else 'How: inquiry in which students explore links between pieces of information and find new meaning and order'), 10.2)
    tx(343, 301, ('小学校は低・中・高学年、中学校は学年ごと、高校は必履修相当・選択相当の8段階 × 3つの柱でテーマを示す' if J
                  else 'Themes are given for 8 stages (E1–2, E3–4, E5–6, J1, J2, J3, HS required, HS elective) × 3 pillars'), 9.6, c='#444')
    o.append('</svg>')
    return ''.join(o)


MODEL_TITLE = ('情報教育課程の設計指針（第2版）と情報教育モデルカリキュラム', 'Design guideline (2nd ed.) and the IPSJ model curriculum')

MODEL_JA = '''<p class="note">この章は、日本学術会議の報告「情報教育課程の設計指針（第2版）」（2026年5月12日）と、それに基づく情報処理学会「初等中等教育における情報教育モデルカリキュラム」（2026年11月24日）をまとめたものです。どちらも学習指導要領のように内容を定めるものではなく、授業や年間計画を考えるときの<b>ものさし・例示</b>です。</p>
<figure style="margin:2mm 0 3mm">{SVG}<figcaption class="cap">図　モデルカリキュラムの成り立ちと構成（モデルカリキュラム本文をもとに作成）</figcaption></figure>

<h3>1. 情報教育課程の設計指針（第2版）</h3>
<p>小学校から大学までの情報教育で「何を、どの段階で学ぶか」を整理した指針です。大学学部の到達点を決め、そこからさかのぼって高校・中学・小学校の内容を定めています。情報学の内容を12カテゴリ（51サブカテゴリ）に分け、各サブカテゴリを易しいものから順にレベル（L1、L2…）で示し、どの学校段階で扱うかを記号（小情＝小学校の情報の学習、中情、高必＝高校必履修、高選＝高校選択 など）で付けています。</p>
<table class="t" style="font-size:9.4pt;break-inside:avoid"><tr><th style="width:8mm">記号</th><th style="width:62mm">カテゴリ</th><th style="width:8mm">記号</th><th>カテゴリ</th></tr>
<tr><td>A</td><td>情報およびコンピュータの原理</td><td>G</td><td>コミュニケーションとメディアおよび協調作業</td></tr>
<tr><td>B</td><td>情報の創造とデザイン（B6 デザイン思考を新設）</td><td>H</td><td>情報社会/メディアと倫理/法/制度（H4・H5を新設）</td></tr>
<tr><td>C</td><td>モデル化とシミュレーション/最適化</td><td>I</td><td>論理性と客観性</td></tr>
<tr><td>D</td><td>データとその扱い（D5 実際のデータ処理を新設）</td><td>J</td><td>システムとその設計（J1に「意図」を追加）</td></tr>
<tr><td>E</td><td>計算モデル的思考</td><td>K</td><td>問題発見/問題解決</td></tr>
<tr><td>F</td><td><b>プログラムの活用と構築</b>（コメント・テスト・仕様を強化）</td><td>X</td><td><b>人工知能（AI）</b>（新設）</td></tr></table>
<p>改訂の最大の理由は生成AIと大規模言語モデルへの対応です。ただし技術の変化が速いため「生成AI」という語は使わず、一般的なAI技術として書いています。プログラミング（F）では、小学校のF2L1で「一連の動作をそのまま追える形のプログラムを<b>コメントつき</b>で作る」、中学校のF3L1で「ステップを<b>模擬実行</b>して確かめながら作り、直す」、高校のF2L3・F3L2で「手続きで構造化し<b>テストつき</b>で作る」「要件や仕様を明確にしてから作る」ことが示されています。AIを使って自分では書けないコードに取り組む場合も、動作を理解して手直しできるべきだとしています。</p>
<table class="t" style="font-size:9.4pt;break-inside:avoid"><tr><th style="width:30mm">サブカテゴリ</th><th>小学校</th><th>中学校</th><th>高校（必履修）</th></tr>
<tr><td>X2 生成・対話とAI</td><td>L1 AIの生成物は人の創作と区別しにくい場合があると知る</td><td>L2 文章や画像を生成・改良させ、使ってよいかを考える</td><td>L3 生成物を自分の意思で制御し、偏見などの問題を避ける</td></tr>
<tr><td>X3 AIの倫理と社会</td><td>L1 人とプログラム（AI）が行うことの違いと理由を考える</td><td>—</td><td>L2・L3 信頼性・公平性・透明性・責任、法規制</td></tr>
<tr><td>H4 情報と個人/社会</td><td colspan="3">L1 生活時間とメディア時間のバランス、L2 傍観者にならない・デジタルの足あと、L3 真偽を確かめ責任ある発信、L4 多様性・共感・信頼（小学校で初出、中・高でもくり返し扱う）</td></tr></table>

<h3 style="break-before: page">2. 情報教育モデルカリキュラム（情報処理学会）</h3>
<p>設計指針で小学校〜高校に示された事項を、単元などのまとまりとして学べるように整理したものです（情報科教員・研修委員会のタスクフォース：リーダー 田﨑丈晴）。目標・学び方・関連教科を示す「目標と学び方のイメージ」と、使う知識・技能（設計指針の記号つき）を示す「スキルセット」の2枚組で、8段階×3つの柱、合わせて65のテーマが示されています。</p>
<table class="t" style="font-size:8.7pt"><tr><th style="width:17mm">段階</th><th>1. 情報社会と個人のあり方</th><th>2. プログラミング</th><th>3. AI（人工知能）</th></tr>
<tr><td>小1・2</td><td>安全にコンピュータとネットワークをつかう／分かりやすい情報の表現／コミュニケーションと他者との関わり</td><td>コンピュータでできることを踏まえた活用／ネットワークにコンピュータをつなぐ／情報の扱い方</td><td>データの活用／AIの特徴</td></tr>
<tr><td>小3・4</td><td>「情報」とはなんだろう／メディアを介したコミュニケーションの基本／情報社会の変化をとらえよう／分かりやすく情報をまとめる</td><td>安全にコンピュータやネットワークを使う基本をマスターしよう／コンピュータやリモコンで機器を制御しよう／<b>プログラムを作って動かそう</b></td><td>身の回りにあるデータで問題解決／マルチメディアデータの主体的な活用／人間がやることとプログラムやAIがやることの違い</td></tr>
<tr><td>小5・6</td><td>これからの情報社会をつくる自分自身として何ができるか／情報をつくろう</td><td>自分でできる情報セキュリティ対策／<b>プログラム開発で価値創造に挑戦</b></td><td>身の回りや地域の課題の解決策をデータをもとに提案しよう／個人としてAIとどう向き合うか</td></tr>
<tr><td>中1</td><td>サイバースペースでのコミュニケーションスキルを高めよう／価値創造にチャレンジ！情報デザイン</td><td>コンピュータは何ができて何ができないか？／身近にある小規模ネットワークを見つけよう／<b>プログラミングによる制作を楽しもう</b></td><td>自分のクリエイティブな一面に気付こう／モデルでシミュレーションしながら最適解を見つけよう／データを活用して社会課題を発見しよう／AIの使い方をみつけよう</td></tr>
<tr><td>中2</td><td>コミュニケーションが個人/集団/社会に持つ影響や役割／「より良い」をデザインで実現しよう</td><td>身近なシステムを分析しよう／スマート技術のモデルを構築しよう</td><td>スマート技術が動く最適な値を探そう／データベースを設計してWebアプリで動かそう／AIができること（予測・認識）が役に立つ何かをつくろう</td></tr>
<tr><td>中3</td><td>使いやすいUIをつくろう／ジレンマと向き合って課題解決しよう</td><td>システム制作にAIを活用しよう／制作したシステムの構造を理解した上で改善しよう</td><td>データを活用して身近なことや社会の課題を発見・解決しよう／機械学習にチャレンジしよう</td></tr>
<tr><td>高校<br>必履修相当</td><td>情報の創造とデザイン／コミュニケーションとメディア／情報社会における情報の倫理と活用／論理性と客観性／問題の発見と解決</td><td>情報およびコンピュータの原理／計算モデル的思考／<b>プログラムの活用と構築</b>／システムとその設計</td><td>データとその扱い／モデル化とシミュレーション/最適化／人工知能（AI）</td></tr>
<tr><td>高校<br>選択相当</td><td>情報の創造とデザイン</td><td>計算モデル的思考／プログラムの活用と構築／システムとその設計</td><td>データとその扱い／モデル化とシミュレーション/最適化／人工知能（AI）</td></tr></table>
<p>プログラミングの柱では、小3・4でドリトルやScratchなどでキャラクターを動かすプログラムを<b>コメントつき</b>で作る、小5・6でロボットなどを自分のプログラムで動かし身近な人に喜ばれるものを作る、中1で楽しいテーマ（Minecraftなど）で場合により生成AIの助けも得て短いプログラムを作る、といった活動が例示されています。各テーマの時数や実施順は示されていません。</p>

<div style="break-inside: avoid"><h3>3. この教材との対応</h3>
<table class="t"><tr><th style="width:42mm">この教材</th><th style="width:48mm">モデルカリキュラムのテーマ</th><th>設計指針の事項</th></tr>
<tr><td>やじるし・めいろ・おえかき（ブロック）</td><td>小3・4「プログラムを作って動かそう」</td><td>A2L1（コンピュータは自動的に情報を処理する装置）、F2L1（動きをそのまま追える形のプログラム）、I1L1（筋道を立てて判断）。ブロックの意味を言葉で書き添えると「コメントつき」に近づく</td></tr>
<tr><td>かぎ・てき・うちゅう・はたけ・こわす おく（条件・くり返し・自分のブロック）</td><td>小5・6「プログラム開発で価値創造に挑戦」</td><td>F1L1、F2L1、I1L1。はたけの「⭐ じぶんの ブロック」は、高校のF2L3（手続きによる構造化）の入り口になる</td></tr>
<tr><td>Python版（8つ）</td><td>中1「プログラミングによる制作を楽しもう」</td><td>F2L2（変数など汎用的な動作を読みやすく）、F3L1（模擬実行で確かめながら作り直す）、F4L1（想定した動作と実際の動作を照合して直す）</td></tr>
<tr><td>ワークシート（よそう → 実行 → なおす）</td><td>全段階の「制作（つくりながら考える）」</td><td>F3L1・F4L1、K2L1（問題発見・解決のプロセスを段階を踏んで実行）</td></tr></table>
<p>この教材はAI（柱3）やネットワーク・データは扱っていません。それらのテーマは、他の教材や教科と組み合わせて計画してください。</p></div>

<h3>参考資料</h3>
<ul style="font-size:9.5pt">
<li>日本学術会議 情報学委員会 情報学教育分科会「報告 情報教育課程の設計指針 − 初等教育から高等教育まで（第２版）」（2026年5月12日）https://www.scj.go.jp/ja/info/kohyo/pdf2/kohyo-26-h260512.pdf</li>
<li>中山泰一・久野靖「『情報教育課程の設計指針（第2版）』解説」情報処理 Vol.67 No.11（2026年10月）https://note.com/ipsj/n/n68f1e26bcedb</li>
<li>情報処理学会 情報科教員・研修委員会「情報教育課程の設計指針（第２版）に基づく初等中等教育における情報教育モデルカリキュラム」（2026年11月24日）https://sites.google.com/td.ipsj.or.jp/ipsj-td/home/td-activities</li>
<li>情報処理学会 プレスリリース（2026年11月25日）https://www.ipsj.or.jp/release/20261125.html</li></ul>'''

MODEL_EN = '''<p class="note">This chapter summarizes the Science Council of Japan report “Design Guideline for Information Education Curricula, 2nd ed.” (12 May 2026) and the Information Processing Society of Japan (IPSJ) “Model curriculum for information education in primary and secondary schools” based on it (24 Nov 2026). Neither sets content the way the Course of Study does; they are <b>yardsticks and examples</b> for planning lessons and yearly schemes.</p>
<figure style="margin:2mm 0 3mm">{SVG}<figcaption class="cap">Figure: origin and structure of the model curriculum (based on the model curriculum)</figcaption></figure>

<h3>1. Design guideline, 2nd edition</h3>
<p>The guideline organizes what to learn, and when, from elementary school to university. It sets the end point of an undergraduate course first and works backwards to high school, junior high and elementary school. Informatics is divided into 12 categories (51 subcategories); each subcategory is graded in levels (L1, L2 …) from easy to advanced, with a mark showing the school level that handles it.</p>
<table class="t" style="font-size:9.4pt;break-inside:avoid"><tr><th style="width:8mm">ID</th><th style="width:62mm">Category</th><th style="width:8mm">ID</th><th>Category</th></tr>
<tr><td>A</td><td>Principles of information and computers</td><td>G</td><td>Communication, media and collaboration</td></tr>
<tr><td>B</td><td>Creating and designing information (B6 design thinking: new)</td><td>H</td><td>Information society, ethics, law (H4, H5: new)</td></tr>
<tr><td>C</td><td>Modeling, simulation and optimization</td><td>I</td><td>Logic and objectivity</td></tr>
<tr><td>D</td><td>Data (D5 real data processing: new)</td><td>J</td><td>Systems and their design (“intent” added to J1)</td></tr>
<tr><td>E</td><td>Computational thinking</td><td>K</td><td>Problem finding and solving</td></tr>
<tr><td>F</td><td><b>Using and building programs</b> (comments, tests, specifications strengthened)</td><td>X</td><td><b>Artificial intelligence</b> (new)</td></tr></table>
<p>The main reason for the revision is generative AI and large language models; because the technology changes fast, the guideline speaks of AI technology in general rather than “generative AI”. For programming (F), elementary F2L1 is “build a program that can be followed step by step, <b>with comments</b>”, junior high F3L1 is “build and fix while <b>tracing</b> the steps”, and high school F2L3/F3L2 are “structure with procedures and build <b>with tests</b>” and “clarify requirements and specifications first”. Even when students use AI for code they could not write alone, they should understand how it works and be able to fix it.</p>
<table class="t" style="font-size:9.4pt;break-inside:avoid"><tr><th style="width:30mm">Subcategory</th><th>Elementary</th><th>Junior high</th><th>High school (required)</th></tr>
<tr><td>X2 Generation and AI</td><td>L1 know that AI output can be hard to tell from human work</td><td>L2 have AI generate and refine text or images; judge whether to use them</td><td>L3 control the output by one’s own intent; avoid bias</td></tr>
<tr><td>X3 AI ethics and society</td><td>L1 think about what people and programs (AI) each do, and why</td><td>—</td><td>L2/L3 reliability, fairness, transparency, responsibility; regulation</td></tr>
<tr><td>H4 Information and self/society</td><td colspan="3">L1 balance screen time; L2 not being a bystander, digital footprint; L3 checking truth, responsible posting; L4 diversity, empathy, trust (first in elementary, repeated later)</td></tr></table>

<h3 style="break-before: page">2. The IPSJ model curriculum</h3>
<p>The model curriculum turns the guideline’s elementary-to-high-school items into units (a task force of the IPSJ teacher training committee, led by Takeharu Tasaki). Each unit has two sheets — goals and how to learn, and the skill set with guideline codes — for 8 stages × 3 pillars, 65 themes in all.</p>
<table class="t" style="font-size:8.7pt"><tr><th style="width:17mm">Stage</th><th>1. Information society and self</th><th>2. Programming</th><th>3. AI</th></tr>
<tr><td>E1–2</td><td>Use computers and networks safely / clear expression / communication with others</td><td>Using what computers can do / connecting to a network / handling information</td><td>Using data / features of AI</td></tr>
<tr><td>E3–4</td><td>What is “information”? / communication through media / changes in the information society / summarizing clearly</td><td>Basics of safe use / controlling devices with computers and remotes / <b>make and run programs</b></td><td>Solving problems with everyday data / using multimedia / what people do vs what programs and AI do</td></tr>
<tr><td>E5–6</td><td>What can I do for the information society? / creating information</td><td>Security I can do myself / <b>create value by developing programs</b></td><td>Propose solutions to local issues with data / how I face AI</td></tr>
<tr><td>J1</td><td>Communication skills in cyberspace / information design</td><td>What computers can and cannot do / find small networks / <b>enjoy making with programming</b></td><td>Discover my creative side / simulate to find the best answer / find social issues with data / find uses of AI</td></tr>
<tr><td>J2</td><td>Effects of communication on people and society / “better” through design</td><td>Analyze everyday systems / build a model of smart technology</td><td>Find the best values for smart technology / design a database web app / make something useful with AI prediction and recognition</td></tr>
<tr><td>J3</td><td>Make an easy-to-use UI / solve problems facing dilemmas</td><td>Use AI in making a system / improve it by understanding its structure</td><td>Find and solve issues with data / try machine learning</td></tr>
<tr><td>HS required</td><td>Creating and designing information / communication and media / ethics / logic and objectivity / problem solving</td><td>Principles of information and computers / computational thinking / <b>using and building programs</b> / systems and design</td><td>Data / modeling and simulation / AI</td></tr>
<tr><td>HS elective</td><td>Creating and designing information</td><td>Computational thinking / using and building programs / systems and design</td><td>Data / modeling and simulation / AI</td></tr></table>
<p>Programming examples include making characters move in Dolittle or Scratch <b>with comments</b> (E3–4), moving robots with one’s own programs to make something that pleases others (E5–6), and short programs on a fun theme such as Minecraft, sometimes with help from generative AI (J1). Hours and order are not specified.</p>

<div style="break-inside: avoid"><h3>3. How this curriculum fits</h3>
<table class="t"><tr><th style="width:42mm">This curriculum</th><th style="width:48mm">Model curriculum theme</th><th>Guideline items</th></tr>
<tr><td>Arrow, Maze, Drawing (blocks)</td><td>E3–4 “make and run programs”</td><td>A2L1, F2L1 (programs that can be followed step by step), I1L1. Writing what each block does in words brings it close to “with comments”.</td></tr>
<tr><td>Keys, Slime, Space, Farm, Break &amp; Build (conditions, loops, my blocks)</td><td>E5–6 “create value by developing programs”</td><td>F1L1, F2L1, I1L1. Farm’s “⭐ my block” is a first step toward high school F2L3 (structuring with procedures).</td></tr>
<tr><td>Python versions (8)</td><td>J1 “enjoy making with programming”</td><td>F2L2 (readable programs with variables), F3L1 (tracing while building), F4L1 (compare expected and actual behavior, then fix)</td></tr>
<tr><td>Worksheets (predict → run → fix)</td><td>“Making (think while making)” at every stage</td><td>F3L1, F4L1, K2L1 (follow the problem-solving process step by step)</td></tr></table>
<p>This curriculum does not cover AI (pillar 3), networks or data; plan those themes with other materials and subjects.</p></div>

<h3>References (Japanese)</h3>
<ul style="font-size:9.5pt">
<li>Science Council of Japan, Design Guideline for Information Education Curricula, 2nd ed. (12 May 2026) https://www.scj.go.jp/ja/info/kohyo/pdf2/kohyo-26-h260512.pdf</li>
<li>Y. Nakayama, Y. Kuno, Commentary on the Design Guideline (2nd ed.), IPSJ Magazine 67(11), Oct 2026 https://note.com/ipsj/n/n68f1e26bcedb</li>
<li>IPSJ teacher training committee, Model curriculum (24 Nov 2026) https://sites.google.com/td.ipsj.or.jp/ipsj-td/home/td-activities</li>
<li>IPSJ press release (25 Nov 2026) https://www.ipsj.or.jp/release/20261125.html</li></ul>'''

MODEL_CHAPTER = (MODEL_TITLE, MODEL_JA.replace('{SVG}', _model_svg(0)), MODEL_EN.replace('{SVG}', _model_svg(1)))
