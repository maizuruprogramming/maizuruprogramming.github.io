"""指導編に いれる「学習指導要領と プログラミング教育（現行と次期）」の章。すべての 本で きょうつう。
2026年11月 時点の 情報で 書いて いる（次期学習指導要領は 審議まとめ の 段階）。告示が 出たら 見直す。
"""

TITLE = ('学習指導要領とプログラミング教育（現行と次期）', 'Programming in the national curriculum (current and next)')

JA = '''<p class="note">この章は 2026年11月時点の情報でまとめています。次期学習指導要領は中央教育審議会の「審議まとめ」の段階で、名称や時数は仮のものを含みます。告示後に内容を見直してください。</p>

<h3>1. 現行の学習指導要領（平成29・30年告示）</h3>
<table class="t"><tr><th style="width:22mm">学校段階</th><th style="width:30mm">主な位置付け</th><th>プログラミングの扱い</th></tr>
<tr><td>小学校<br>（2020年度〜）</td><td>総則（第1章第3の1(3)イ）</td><td>児童がプログラミングを体験しながら、コンピュータに意図した処理を行わせるために必要な論理的思考力を身に付ける学習活動を、各教科等の特質に応じて計画的に実施する。教科や時数は定められておらず、各教科等の中で行う。</td></tr>
<tr><td></td><td>例示された単元</td><td>算数 第5学年「正多角形」（作図の手順をプログラムで表す）、理科 第6学年「電気の利用」（センサーなどを使った制御）、総合的な学習の時間（情報に関する探究的な学習の過程にプログラミング体験を位置付ける）。</td></tr>
<tr><td>中学校<br>（2021年度〜）</td><td>技術・家庭科（技術分野）<br>D「情報の技術」</td><td>(1) 生活や社会を支える情報の技術、(2) ネットワークを利用した双方向性のあるコンテンツのプログラミングによる問題の解決（今回新設）、(3) 計測・制御のプログラミングによる問題の解決、(4) 社会の発展と情報の技術。</td></tr>
<tr><td>高等学校<br>（2022年度入学生〜）</td><td>共通教科「情報」</td><td>共通必履修科目「情報Ⅰ」を新設し、全ての生徒が (3)「コンピュータとプログラミング」を学ぶ。選択科目「情報Ⅱ」では (4)「情報システムとプログラミング」を学ぶ。</td></tr></table>
<p>小学校の実践については、文部科学省「小学校プログラミング教育の手引（第三版）」が、学習活動を A（学習指導要領に例示された単元等）〜 F（学校外の学習機会）に分類して示しています。</p>

<h3 style="break-before: page">2. 次期学習指導要領に向けた審議まとめ（2026年10月）</h3>
<p>中央教育審議会初等中等教育分科会教育課程部会は、2026年10月5日に「次期学習指導要領等に向けた審議まとめ」を取りまとめました。パブリック・コメント（10月6日〜11月5日）を経て、令和8年度中に答申、その後に告示される予定です。</p>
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

<div style="break-inside: avoid"><h3>3. この教材との対応</h3>
<table class="t" style="break-inside: avoid"><tr><th style="width:40mm">この教材</th><th>現行の学習指導要領</th><th>次期（審議まとめ）</th></tr>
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
<li>デジタル学習基盤特別委員会（第11回）資料2「次期学習指導要領に向けた審議における情報活用能力の抜本的向上に係る検討の状況について」（令和8年10月1日）https://www.mext.go.jp/content/20260930-mxt_shuukyo01-000052309_3.pdf</li></ul>'''

EN = '''<p class="note">This chapter reflects information as of November 2026. The next Course of Study is still at the “summary of deliberations” stage of the Central Council for Education; names and lesson hours may change. Please review this chapter after the official notification.</p>

<h3>1. The current Course of Study (notified 2017–2018)</h3>
<table class="t"><tr><th style="width:26mm">School level</th><th style="width:36mm">Where it sits</th><th>Programming</th></tr>
<tr><td>Elementary<br>(from 2020)</td><td>General Provisions</td><td>Schools plan learning activities in which children experience programming and develop the logical thinking needed to make a computer do what they intend. No dedicated subject or hours; it is done within subjects.</td></tr>
<tr><td></td><td>Units given as examples</td><td>Math, grade 5 “regular polygons” (express drawing steps as a program); Science, grade 6 “uses of electricity” (control with sensors); Period for Integrated Studies (programming placed within inquiry about information).</td></tr>
<tr><td>Junior high<br>(from 2021)</td><td>Technology and Home Economics (Technology)<br>D “Information technology”</td><td>(1) Information technology in daily life and society; (2) solving problems by programming interactive content over a network (new); (3) solving problems by programming measurement and control; (4) the development of society and information technology.</td></tr>
<tr><td>High school<br>(students entering from 2022)</td><td>Information</td><td>The new compulsory subject “Information I” includes (3) “Computers and programming” for every student; the elective “Information II” includes (4) “Information systems and programming”.</td></tr></table>
<p>For elementary schools, MEXT’s “Guide to Programming Education in Elementary Schools (3rd ed.)” classifies activities from A (units given as examples) to F (learning outside school).</p>

<h3 style="break-before: page">2. Summary of deliberations for the next Course of Study (October 2026)</h3>
<p>On 5 October 2026 the Curriculum Subcommittee of the Central Council for Education compiled its summary of deliberations. After public comment (6 October – 5 November), a report is expected within fiscal 2026, followed by the official notification.</p>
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

<div style="break-inside: avoid"><h3>3. How this curriculum fits</h3>
<table class="t" style="break-inside: avoid"><tr><th style="width:40mm">This curriculum</th><th>Current Course of Study</th><th>Next (summary of deliberations)</th></tr>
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
<li>Special Committee on Digital Learning Infrastructure (11th), Material 2: status of deliberations on improving information literacy (1 Oct 2026) https://www.mext.go.jp/content/20260930-mxt_shuukyo01-000052309_3.pdf</li></ul>'''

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
