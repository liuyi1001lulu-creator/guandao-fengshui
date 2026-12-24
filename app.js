const navItems = [
  { id: "home", name: "总览", icon: "觀" },
  { id: "foundation", name: "易理根基", icon: "易" },
  { id: "branches", name: "干支与历法", icon: "支" },
  { id: "bagua", name: "卦象与方位", icon: "卦" },
  { id: "schools", name: "风水门派", icon: "派" },
  { id: "yangzhai", name: "阳宅实操", icon: "宅" },
  { id: "atlas", name: "交互图谱", icon: "盤" },
  { id: "courses", name: "课程笔记", icon: "册" },
  { id: "glossary", name: "术语索引", icon: "索" }
];

const notes = [
  {
    id: "f1", view: "foundation", group: "易理演化",
    title: "易理演化：无极、太极、两仪与四象",
    summary: "无极生太极，太极生两仪，两仪生四象，四象生八卦。",
    tags: ["无极", "太极", "两仪", "四象", "八卦"],
    source: "《2026-09易理基础知识卡修订版》PPT第3页；第二课课堂笔记。",
    related: ["f9", "g1", "g2"],
    sections: [
      ["易理演化顺序", ["无极生太极。", "太极生两仪。", "两仪生四象。", "四象生八卦。"]],
      ["学习提示", ["本条负责说明易理演化主线。八卦卦画、歌诀和方位另见“八卦卦画与歌诀”“先天八卦与后天八卦”条目。"]]
    ]
  },
  {
    id: "f2", view: "bagua", group: "河图洛书",
    title: "河图与洛书",
    summary: "PPT以空心圆、实心圆表示阴阳点数，分别展示河图与洛书的布局。",
    tags: ["河图", "洛书", "阴阳数", "方位"],
    source: "《2026-09易理基础知识卡修订版》PPT第4页。",
    related: ["g2", "f5"],
    sections: [
      ["原始图示", ["课件以空心圆、实心圆表示阴阳点数，并标注南、北、东、西方向，分别展示河图与洛书。"]],
      ["整理边界", ["本条先保留原图索引，不凭记忆补录每一方点数。", "后续制作清晰图卡时，应逐点核对原图中的阴阳点数、中心点和四方位置。"]]
    ]
  },
  {
    id: "g1", view: "bagua", group: "八卦基础",
    title: "八卦卦画与歌诀",
    summary: "以三爻阴阳组合认识八卦卦画，并保留PPT第3页记忆歌诀。",
    tags: ["八卦", "卦画", "乾三连", "坤六断", "八卦歌诀"],
    source: "《2026-09易理基础知识卡修订版》PPT第3页。",
    related: ["f1", "g2", "f4"],
    sections: [
      ["八卦卦名与卦画", ["乾：☰，乾三连。", "兑：☱，兑上缺。", "离：☲，离中虚。", "震：☳，震仰盂。", "巽：☴，巽下断。", "坎：☵，坎中满。", "艮：☶，艮覆碗。", "坤：☷，坤六断。"]],
      ["学习提示", ["先记住八卦的基本卦画，再结合方位、五行、季节、家庭角色等象意学习。"]]
    ]
  },
  {
    id: "g2", view: "bagua", group: "八卦方位",
    title: "先天八卦与后天八卦",
    summary: "分别记录旧网站原有的先天、后天八卦排列，并明确课程方位约定。",
    tags: ["先天八卦", "后天八卦", "方位", "上南下北"],
    source: "现有网站旧条目f2；《2026-09易理基础知识卡修订版》PPT第4—5页，待原图逐项复核。",
    related: ["f2", "f5", "f4"],
    sections: [
      ["先天八卦（旧网站原记录）", ["上排：兑、乾、巽。", "中排：离、空位、坎。", "下排：震、坤、艮。"]],
      ["后天八卦（旧网站原记录）", ["上排：巽、离、坤。", "中排：震、空位、兑。", "下排：艮、坎、乾。"]],
      ["方位约定", ["课程九宫图采用：上南、下北、左东、右西。", "先天八卦排列先按旧网站记录保留，待与原始课件图逐项核对后再定稿。"]]
    ],
    visual: "bagua",
    interactive: "baguaCompare"
  },
  {
    id: "f3", view: "foundation", group: "基础理论",
    title: "五行生克与八卦太极",
    summary: "从太极到五行是能量的运转，从五行到八卦则体现了生灭。",
    tags: ["五行", "相生", "相克", "八卦", "太极"],
    source: "《2026-09易理基础知识卡修订版》PPT第5页；第二课课堂笔记。",
    related: ["f10", "f11", "f12", "f1"],
    sections: [
      ["五行象意", ["木曰曲直：生发、舒展、条达。", "火曰炎上：温暖、升腾、发散、光明。", "土爰稼穑：承载、包容、生化、转化。", "金曰从革：收敛、肃降、变革、决断。", "水曰润下：滋润、下行、闭藏、涵养。"]],
      ["五行相生", ["水生木、木生火、火生土、土生金、金生水。"]],
      ["五行相克", ["金克木、木克土、土克水、水克火、火克金。"]],
      ["课堂理解", ["相生是滋养，相克是约束。生而有制，制而有生，万物才能各成其物。", "五行不是简单的五种物质，而是对事物不同性质与运动方式的归纳。"]]
    ],
    visual: "five"
  },
  {
    id: "f4", view: "bagua", group: "基础理论",
    title: "八卦象意",
    summary: "把八卦与方位、季节、五行、九宫数字等象意联系起来。",
    tags: ["八卦象意", "方位", "季节", "五行", "九宫数字"],
    source: "《2026-09易理基础知识卡修订版》PPT第6页图卡。",
    related: ["g1", "g2", "f5"],
    sections: [
      ["课件图卡涉及的象意维度", ["方位与季节：以八卦对应方位、春夏秋冬等信息。", "家庭角色：课件列出长女、二女儿、老母亲、男主、老父亲等家庭关系象意。", "五行属性：阴木、阳木、阴土、阳土、火、水等分类。", "九宫数字：课件以4、9、2、3、5、7、8、1、6标示九宫数字。", "身体与脏腑：课件列有肝、心、小肠、胃、胆、脾、肾、膀胱、肺、大肠等对应。"]],
      ["使用说明", ["这里先按课件的象意类别建立索引，不把图卡中的传统对应关系表述为现代医学结论。", "如需逐项背诵，可对照原PPT第6页图卡复习。"]]
    ],
    image: "baguaOriginal"
  },
  {
    id: "f5", view: "bagua", group: "九宫与二十四山",
    title: "后天八卦九宫与二十四山",
    summary: "以后天八卦为内层、天干地支为外层，形成二十四山方位体系。",
    tags: ["后天八卦", "九宫", "二十四山", "八宫", "罗盘", "方位"],
    source: "第五课《天干地支相位与理法》作业整理；易理基础知识卡PPT第5页。",
    related: ["g2", "f4", "y7"],
    sections: [
      ["核心结构", ["内为后天八卦，外套天干地支，形成二十四山。", "传统九宫图采用：上南、下北、左东、右西。", "戊、己土居中央，不排列在外围二十四山中。"]],
      ["八宫与方位、二十四山、五行", ["巽宫：东南，辰、巽、巳，属木。", "离宫：正南，丙、午、丁，属火。", "坤宫：西南，未、坤、申，属土。", "震宫：正东，甲、卯、乙，属木。", "中宫：中央，戊、己，属土。", "兑宫：正西，庚、酉、辛，属金。", "艮宫：东北，丑、艮、寅，属土。", "坎宫：正北，壬、子、癸，属水。", "乾宫：西北，戌、乾、亥，属金。"]],
      ["学习顺序", ["先熟悉八卦方位。", "再理解二十四山的分布。", "最后结合罗盘与住宅实测方向使用。"]],
      ["待补充", ["二十四山的具体分度、每山边界及罗盘各圈层，后续根据课堂课件和用户罗盘图逐项核验。"]]
    ],
    visual: "compass",
    interactive: "compass"
  },
  {
    id: "b1", view: "branches", group: "十二地支",
    title: "十二地支：月份、时辰与生肖",
    summary: "子丑寅卯辰巳午未申酉戌亥，分别对应时辰、月份与十二生肖。",
    tags: ["十二地支", "时辰", "月份", "生肖", "地支方位"],
    source: "用户提供的《十二地支》图；《2026-09易理基础知识卡修订版》PPT第7页。",
    related: ["b5", "b9", "b11"],
    sections: [
      ["十二地支顺序", ["子、丑、寅、卯、辰、巳、午、未、申、酉、戌、亥。"]],
      ["地支、生肖、月份与时辰", ["子：鼠；十一月；23—1点。", "丑：牛；十二月；1—3点。", "寅：虎；一月；3—5点。", "卯：兔；二月；5—7点。", "辰：龙；三月；7—9点。", "巳：蛇；四月；9—11点。", "午：马；五月；11—13点。", "未：羊；六月；13—15点。", "申：猴；七月；15—17点。", "酉：鸡；八月；17—19点。", "戌：狗；九月；19—21点。", "亥：猪；十月；21—23点。"]],
      ["记忆提示", ["地支顺序、生肖、月份和时辰可以放在同一张表里记忆。"]]
    ],
    visual: "branches",
    interactive: "branches"
  },
  {
    id: "b2", view: "branches", group: "天干关系",
    title: "天干关系：五合与四冲",
    summary: "合强调联系，冲强调对立；课程分别从数理、相位与理法解释十天干关系。",
    tags: ["天干", "五合", "四冲", "相位", "理法"],
    source: "《2026-09易理基础知识卡修订版》PPT第14页；第五课《天干地支相位与理法》作业整理。",
    related: ["b10", "f12"],
    sections: [
      ["天干五合", ["甲己合土：中正之合。", "乙庚合金：仁义之合。", "丙辛合水：威压之合。", "丁壬合木：淫荡之合。", "戊癸合火：无情之合。", "PPT图示还标注“阴上阳下相差5”，按原图保留。"]],
      ["五合的数理与理法", ["十天干按顺序排列，前五位与后五位相配，相隔五位形成一合。", "五合都是一阴一阳相合。", "合代表联系、合作与相互牵引。", "合不等于一定合化成功，还需要相应条件。"]],
      ["天干四冲", ["甲庚冲。", "乙辛冲。", "丙壬冲。", "丁癸冲。"]],
      ["四冲的相位原理", ["甲、乙木居东。", "丙、丁火居南。", "庚、辛金居西。", "壬、癸水居北。", "戊、己土居中央。", "东西相对、南北相对，因此形成四组相冲；戊己土居中央，没有对应的冲位。"]],
      ["四冲的理法原理", ["甲庚冲：阳金克阳木。", "乙辛冲：阴金克阴木。", "丙壬冲：阳水克阳火。", "丁癸冲：阴水克阴火。", "四冲都属于同性相冲、五行相克。"]],
      ["核心理解", ["冲的本质是两股力量在位置和属性上的对立。", "冲不一定是坏事，也可能打破原有状态，带来变化和调整。", "不能简单把合看作吉、把冲看作凶，应看两股力量之间的具体关系。"]]
    ],
    interactive: "stems"
  },
  {
    id: "b3", view: "branches", group: "干支关系",
    title: "地支三合、三会与六合",
    summary: "三合看生旺墓，三会看方局，六合看两两相合。",
    tags: ["三合", "生旺墓", "三会", "方局", "六合"],
    source: "《2026-09易理基础知识卡修订版》PPT第8、11、12页；用户提供的地支关系图。",
    related: ["b4", "b5", "b6", "b10"],
    sections: [
      ["地支三合（生、旺、墓）", ["申子辰合水局。", "亥卯未合木局。", "寅午戌合火局。", "巳酉丑合金局。"]],
      ["地支三会（方局）", ["寅卯辰三会东方木局。", "巳午未三会南方火局。", "申酉戌三会西方金局。", "亥子丑三会北方水局。"]],
      ["地支六合", ["子丑合。", "寅亥合。", "卯戌合。", "辰酉合。", "巳申合。", "午未合。"]],
      ["课堂理解", ["三会：同一季节、同一方位的力量汇聚。", "三合：以生、旺、墓形成组合。", "六合：两个地支之间建立联系。"]]
    ],
    visual: "relations",
    interactive: "branches"
  },
  {
    id: "b4", view: "branches", group: "干支关系",
    title: "地支六冲、相害、相刑与相破",
    summary: "按六组相冲、六组相害、相刑分类和相破记录整理。",
    tags: ["六冲", "相害", "六穿", "相刑", "相破"],
    source: "《2026-09易理基础知识卡修订版》PPT第13、14页；第三课笔记。",
    related: ["b3", "b10"],
    sections: [
      ["地支六冲", ["子午冲。", "丑未冲。", "寅申冲。", "卯酉冲。", "辰戌冲。", "巳亥冲。"]],
      ["地支六害（六穿）", ["丑午害：自古白马怕青牛。", "子未害：羊鼠相交一旦休。", "寅巳害：蛇虎婚配如刀锉。", "卯辰害：兔见龙王泪交流。", "酉戌害：金鸡玉犬难躲避。", "申亥害：猪与猿猴不到头。"]],
      ["地支相刑", ["子卯刑：无礼之刑。", "丑、戌、未：持势之刑（课件用语）。", "寅、巳、申：无恩之刑。", "辰、午、酉、亥：自刑。"]],
      ["地支相破", ["课件第14页列有地支六冲、相破图示；第三课笔记记录：子酉破、丑辰破、寅亥破、卯午破、巳申破、未戌破。"]],
      ["理解提醒", ["冲、刑、害、破描述不同关系，不应只凭一个关系名称直接断定吉凶。"]]
    ],
    visual: "relations",
    interactive: "branches"
  },
  {
    id: "b5", view: "branches", group: "地支基础",
    title: "地支藏干",
    summary: "地支内部包含不同天干之气，可按本气、中气、余气理解。",
    tags: ["地支藏干", "本气", "中气", "余气"],
    source: "第三课完整课堂笔记；《2026-09易理基础知识卡修订版》PPT第18页。",
    related: ["b1", "b6", "b11"],
    sections: [
      ["十二地支藏干", ["子：癸。", "丑：己、癸、辛。", "寅：甲、丙、戊。", "卯：乙。", "辰：戊、乙、癸。", "巳：丙、戊、庚。", "午：丁、己。", "未：己、丁、乙。", "申：庚、壬、戊。", "酉：辛。", "戌：戊、辛、丁。", "亥：壬、甲。"]],
      ["三个层次", ["本气：该地支最主要的五行力量。", "中气：次一级的力量。", "余气：保留或残余的力量。"]],
      ["学习提示", ["地支不能只看表面一个五行，还要看其内部所藏的不同力量。"]]
    ],
    interactive: "branches"
  },
  {
    id: "b6", view: "branches", group: "地支基础",
    title: "长生十二态：阳干与阴干",
    summary: "基础知识卡分别收录阳干、阴干的长生十二态地支图。",
    tags: ["长生十二态", "阳干", "阴干", "十二长生"],
    source: "《2026-09易理基础知识卡修订版》PPT第9、10页。",
    related: ["b3", "b5"],
    sections: [
      ["资料范围", ["课件第9页为阳干长生十二态地支图。", "课件第10页为阴干长生十二态地支图。", "图中以不同天干和地支位置标示长生、沐浴、冠带、临官、帝旺、衰、病、死、墓、绝、胎、养等阶段。"]],
      ["整理说明", ["当前先建立图卡索引，具体每个天干对应的十二态起点和地支顺序，后续逐项对照原图录入，避免仅凭记忆填错。"]]
    ]
  },
  {
    id: "e1", view: "schools", group: "七星八宅",
    title: "北斗七星与八宫磁场",
    summary: "天上星曜与地上八宫磁场对应，整理四吉方、四凶方与五行属性。",
    tags: ["北斗七星", "贪狼", "巨门", "禄存", "文曲", "廉贞", "武曲", "破军", "辅弼"],
    source: "第六课七星对应图；《2026-09易理基础知识卡修订版》PPT第16页。",
    related: ["e2", "e3", "e4", "y1"],
    sections: [
      ["七星与磁场对应", ["天枢—贪狼—生气（吉）—阳木。", "天璇—巨门—天医（吉）—阳土。", "天玑—禄存—祸害（凶）—阴土。", "天权—文曲—六煞（凶）—阴水。", "玉衡—廉贞—五鬼（凶）—阴火。", "开阳—武曲—延年（吉）—阳金。", "摇光—破军—绝命（凶）—阴金。", "辅弼—伏位（吉）—阴木。"]],
      ["吉方与凶方", ["四吉方：生气、天医、延年、伏位。", "四凶方：祸害、六煞、五鬼、绝命。"]],
      ["备注", ["辅弼是传统术数中补充的星曜，不属于实际北斗七星。"]]
    ]
  },
  {
    id: "e2", view: "schools", group: "八宅磁场",
    title: "八宫磁场大游年歌",
    summary: "保存八宫磁场口诀，并与乾卦爻变速记图建立关联。",
    tags: ["大游年歌", "一祸二绝", "爻变", "伏位", "延年"],
    source: "《2026-09易理基础知识卡修订版》PPT第16页；用户提供的乾卦爻变速记图。",
    related: ["e1", "e3", "y8"],
    sections: [
      ["PPT记忆卡口诀", ["一祸二绝三生气。", "上下六煞初二医。", "二三爻变成五鬼。", "全变之后延年吉。"]],
      ["用户课堂笔记补充版本", ["一祸二绝三生气。", "上下六煞初二医。", "二三爻变为五鬼。", "三爻全变延年吉。"]],
      ["乾卦爻变速记", ["以乾卦为起点：乾三爻皆阳。", "初爻变化：乾变巽，对应祸害。", "二爻变化：乾变离，对应绝命。", "三爻变化：乾变兑，对应生气。", "三爻全部变化：乾变坤，对应延年。", "不变：乾仍为乾，对应伏位。"]],
      ["其他爻变组合", ["初爻、三爻变化：六煞。", "初爻、二爻变化：天医。", "二爻、三爻变化：五鬼。"]]
    ],
    visual: "yaobian",
    image: "bagongTable"
  },
  {
    id: "e3", view: "schools", group: "数字磁场",
    title: "数字磁场与三元命速查",
    summary: "保留PPT第17页的八类数字磁场强弱表，以及男女三元命年份速查表。",
    tags: ["数字磁场", "三元命", "速查表", "延年", "天医", "生气"],
    source: "《2026-09易理基础知识卡修订版》PPT第17页。",
    related: ["e1", "e2", "e4"],
    sections: [
      ["数字磁场强弱表", ["延年：最强19、91；强78、87；较弱34、43；最弱26、62。", "天医：最强13、31；强68、86；较弱49、94；最弱27、72。", "生气：最强14、41；强67、76；较弱39、93；最弱28、82。", "伏位：最强11、22；强88、99；较弱66、77；最弱33、44。", "六煞：最强16、61；强47、74；较弱38、83；最弱29、92。", "祸害：最强17、71；强89、98；较弱46、64；最弱23、32。", "五鬼：最强18、81；强79、97；较弱36、63；最弱24、42。", "绝命：最强12、21；强69、96；较弱84、48；最弱37、73。"]],
      ["三元命速查表：PPT第17页表头", ["男命九列：坎1、离9、艮8、兑7、乾6、坤2、巽4、震3、坤2。", "女命九列：艮8、乾6、兑7、艮8、离9、坎1、坤2、震3、巽4。", "年份范围：1945—2034年，按九列逐年排列；每列向下每次增加9年。"]],
      ["原图核对提示", ["按PPT原图转录，男命第九列重复“坤2”，女命“艮8”出现两次。这里保留原图，不自行修正；需要老师原始表或课堂说明核对。"]]
    ]
  },
  {
    id: "e4", view: "schools", group: "学习路线",
    title: "风水派别学习纲要",
    summary: "PPT按骨架、肌肉、穴位、气血、法器、外挂六个层次组织课程学习路线。",
    tags: ["七星蕴含", "金锁玉关", "玄空飞星", "形家风水", "奇门风水", "三吉六秀"],
    source: "《2026-09易理基础知识卡修订版》PPT第19页。",
    related: ["e1", "e2", "e3", "y1"],
    sections: [
      ["1. 骨架：七星蕴含", ["框架性、基础型的入门风水学科，用以确定房屋风水宏观格局，合理规划内部功能区。", "学习后能够快速判断房屋吉位、凶位，对房屋缺陷提出有效的调解方案，是所有风水理论都应遵循的骨架型学科。", "本科目亦是当下流行的数字能量学科（手机号码、门牌号、车牌号等）的理论基础。", "学习方向：夯实易学基础知识；紧跟课程节奏；积极参与课上互动及课后群内案例讨论；构建易学基础知识框架；构建风水学感觉系统。"]],
      ["2. 肌肉：金锁玉关", ["江湖又称“过路阴阳”。", "掌握熟练可瞬间判断房屋吉凶能量分布，并依此推断居住者的基本概况，亦可将房屋内风水能量进行蕴养，并加以方向性的提升。", "课件称其特点为成本低、可成局、具有针对性和可操作性。", "学习方向：构建知识点思维导图；对于24山形成自己独有的认知体系。"]],
      ["3. 穴位：玄空飞星", ["课件描述为将风水能量与天运结合，作用于人本身的技法，且不受场地限制。", "其核心技法对学习者有较高的周易素养要求。", "学习方向：有较强的学习意愿和主观主动性；根据课程内容参看相关古籍、研习案例。"]],
      ["4. 气血：形家风水", ["贯穿所有风水门派学习的始终，对风水能量有最直观的研究与表达。", "在参看大环境时，具有极强指导意义。", "学习方向：在各派学习中积累；善于在生活中观察。"]],
      ["5. 法器：奇门风水", ["课件称其为“古三式绝学之首”，并称“帝王之术”。", "奇门不仅可测过去未来，更能通过盘面信息指导风水布局。", "课件概括其特点为“快、准、狠”，并称其擅长解决当下问题、时效性强。", "学习方向：以奇门遁甲预测为基础；经过大量奇门盘实战练习提高预测准确率；奇门风水布局水到渠成。"]],
      ["6. 外挂：三吉六秀", ["以杨公风水为代表，总结四十九宫实战技法。", "PPT注明：因其属秘法范畴概不详述。"]]
    ]
  },
  {
    id: "y1", view: "schools", group: "阳宅基础",
    title: "阳宅风水的两种体系",
    summary: "七星蕴含以门为依据，八宅明镜以住宅坐向为根本。",
    tags: ["七星蕴含", "北派", "八宅明镜", "南派", "定门", "坐向"],
    source: "用户提供的专题笔记《阳宅风水｜立极、天心位与磁场判断》。",
    related: ["e1", "e4", "y2"],
    sections: [
      ["七星蕴含（北派）", ["以大门为依据判断磁场，重视纳气方向。"]],
      ["八宅明镜（南派）", ["以住宅坐向为根本，判断各宫位磁场。"]],
      ["课堂观点", ["常年开窗、窗户较多，房气被风吹散时，应用七星理论不怎么应验（2026年12月24日补记）。","原专题笔记：常年开窗的住宅，更适合参考八宅理论；具体适用范围待核。","补房气的时候不要开窗散气（2026年12月24日补记）。"]],
      ["核心区别", ["北派重门，以门定磁场；南派重坐，以宅定磁场。"]]
    ]
  },
  {
    id: "y2", view: "yangzhai", group: "阳宅基础",
    title: "阳宅三要：门、主、灶",
    summary: "门为气之入口，主为气之所归，灶为气之运化。",
    tags: ["阳宅三要", "门", "主", "灶", "赵九峰", "地理五诀"],
    source: "用户提供的专题笔记；课堂引用清代赵九峰《阳宅三要》《地理五诀》。",
    related: ["y7", "y8"],
    sections: [
      ["相关著作", ["清代赵九峰《阳宅三要》，核心为门、主、灶。", "《地理五诀》以龙、砂、穴、水、向为主要内容。"]],
      ["门——纳气", ["住宅大门、公司大门，是能量进入的主要通道。"]],
      ["主——受气", ["住宅卧室、老板办公室，是人长期停留、吸收能量的场所。"]],
      ["灶——化气", ["住宅厨房、公司财务区域，负责运化、转化能量。"]],
      ["核心理解", ["门为气之入口，主为气之所归，灶为气之运化。"]]
    ]
  },
  {
    id: "y3", view: "yangzhai", group: "藏风聚气",
    title: "藏风聚气与开窗原则",
    summary: "传统风水强调藏风聚气，实际居住仍需保证必要通风。",
    tags: ["藏风聚气", "开窗", "门窗", "新风系统", "通风"],
    source: "用户提供的专题笔记。",
    related: ["y8", "y9"],
    sections: [
      ["核心", ["不要散气，注重气场稳定。"]],
      ["开窗原则", ["避免四面八方同时开窗，注意门窗之间的气流路径。", "有新风系统的住宅，可利用新风系统交换空气。"]],
      ["实际居住提醒", ["传统风水强调藏风聚气，但实际居住仍需保证必要通风。"]]
    ]
  },
  {
    id: "y4", view: "yangzhai", group: "立极与测量",
    title: "三边论与立主：寻找几何中心",
    summary: "先找几何中心点，再测方位，最后矫正大四方。",
    tags: ["三边论", "立主", "几何中心", "CAD", "面积形心", "户型"],
    source: "用户提供的专题笔记；此前CAD几何中心点学习内容。",
    related: ["y5", "y6", "y7"],
    sections: [
      ["三边论的三个步骤", ["① 找几何中心点：确定天心位、判断缺角。", "② 测方位：利用地砖线辅助测量，进行方位校正。", "③ 矫正大四方：确定住宅正向，为定磁场、定门提供依据。"]],
      ["寻找几何中心的三种方法", ["方法一：多退少补。适当调整不规则轮廓，便于计算。", "方法二：特殊房型公式。适用于L形、组合形户型。", "方法三：CAD直接计算。绘制完整封闭轮廓，利用面积形心功能确定中心。"]],
      ["L形户型面积加权法", ["① 将L形户型拆分成矩形A、矩形B。", "② 分别连接对角线，得到A、B各自的几何中心。", "③ 计算面积：P_A为A面积，P_B为B面积，P_(A+B)为总面积。", "④ 连接A、B两个中心点，测量AB距离。", "⑤ 公式：P_AB＝P_B÷P_(A+B)×AB。", "⑥ 从A中心向B中心移动P_AB距离，即得到整体几何中心。"]],
      ["原理", ["面积加权平均，中心向面积较大的一侧偏移；拆分区域不能重复计算。"]],
      ["大、中、小太极（课堂补记）", ["大太极：家族气运。", "小太极：个人气运。", "中太极：只有带院子的住宅才有，代表20年，影响当下气运。"]],
      ["地气与青龙白虎（课堂补记）", ["地球自西向东自转，课堂由此引申北半球地气按逆时针运转的理论；这并非普遍物理规律。", "左青龙宜高，右白虎宜低。", "办公室：左边靠墙，右边出入。"]]
    ]
  },
  {
    id: "y5", view: "yangzhai", group: "立极与测量",
    title: "天心位：范围、比例与布置",
    summary: "以房屋几何中心为中心，整屋面积1/100是真正的天心位，1/18是日常清洁整洁位。",
    tags: ["天心位", "1/18", "1/100", "归元凝气散", "几何中心"],
    source: "用户提供的专题笔记。",
    related: ["y4", "y6", "y7"],
    sections: [
      ["天心位范围", ["房屋几何中心点为天心位的中心。", "真正的天心位＝整屋面积×1/100，是归元凝气散补房气的实际操作位。", "日常清洁整洁位＝整屋面积×1/18。"]],
      ["当前户型计算记录", ["估算面积64.92㎡。", "清洁整洁位：64.92÷18≈3.61㎡；真正的天心位：64.92÷100≈0.65㎡。", "若用等面积圆表示，清洁位半径约1.07米，操作位半径约0.45米；具体取界形状以课堂方法为准。"]],
      ["天心位布置", ["宜：干净、整洁、通畅。", "忌：大型家具、重物、承重墙压占，尤其忌讳卫生间。"]],
      ["传统象义的记录方式", ["课堂将承重墙或重物压占天心位与腰部、心脏方面的问题作象义联系（2026年12月24日补记）。此为传统课堂说法，不代表医学因果关系。承重墙不得擅自拆改。"]]
    ]
  },
  {
    id: "y6", view: "yangzhai", group: "缺角与补气",
    title: "房屋缺角、缺宫与多退少补",
    summary: "先确定完整轮廓、找中心、划九宫，再判断缺角与缺宫。",
    tags: ["缺角", "缺宫", "多退少补", "补角", "2/27"],
    source: "用户提供的专题笔记。",
    related: ["y4", "y5", "y7"],
    sections: [
      ["概念区别", ["2026年12月24日课堂补记：房子缺1/3叫作缺角，缺2/3叫作缺宫。按相应宫位完整面积计算缺失比例。","缺角：缺失达到1/3，尚未达到2/3。","缺宫：缺失达到2/3。"]],
      ["判断顺序", ["确定完整轮廓 → 找中心 → 划分九宫 → 判断缺角、缺宫。"]],
      ["多退少补", ["退：删除部分非必要区域，使轮廓便于判断。", "补：对缺失宫位或气场进行补充、调整。", "核心理解：调磁场就是补气。"]],
      ["退的原则", ["只有非必要区域才能考虑删除。", "厨房、卧室、大门不能随意删除。", "删除面积应小于九宫之一面积的三分之二，即整屋面积的2/27。"]],
      ["特殊户型", ["手枪房，重点判断突出、凹陷以及宫位缺失。"]]
    ]
  },
  {
    id: "y7", view: "yangzhai", group: "方位与磁场",
    title: "测方位与校正大四方",
    summary: "用罗盘判断实际方向，进行东西、南北、门外门里三次校准。",
    tags: ["罗盘", "方位", "三次校正", "大四方", "四正位", "四隅位"],
    source: "用户提供的专题笔记；用户上传罗盘图。",
    related: ["f5", "y4", "y8"],
    sections: [
      ["测方位", ["使用罗盘判断实际方向，可参考地砖线，不能只凭户型图判断。"]],
      ["三次校正", ["① 东西校准。", "② 南北校准。", "③ 门外、门内校准。", "目的：减少磁场干扰和测量偏差。"]],
      ["校正大四方", ["一周360°，八卦每卦45°。", "课堂补记（2026年12月24日）：校正房屋方位时，若房屋实测压在四隅中心上下各7.5°的15°范围内，按课堂观点七星论断会不准，甚至失效。例如东北37.5°—52.5°。", "东北37.5°—52.5°；东南127.5°—142.5°；西南217.5°—232.5°；西北307.5°—322.5°。"]],
      ["四正位", ["正北0°/360°。", "正东90°。", "正南180°。", "正西270°。", "课堂观点：四正位的卦象能量较为纯净。"]],
      ["四隅位", ["东北45°。", "东南135°。", "西南225°。", "西北315°。", "注意区分四正与四隅。"]],
      ["核心", ["先确定中心，再测实际方位，最后校正大四方。"]]
    ],
    visual: "compass",
    interactive: "compass"
  },
  {
    id: "y8", view: "yangzhai", group: "方位与磁场",
    title: "定磁场与定门",
    summary: "定磁场采用3:3:3；定门记录2:6:2、3:4:3与反推法。",
    tags: ["定磁场", "定门", "3:3:3", "2:6:2", "3:4:3", "反推法"],
    source: "用户提供的专题笔记。",
    related: ["e2", "y2", "y7"],
    sections: [
      ["定磁场", ["课堂记录：3:3:3，配合九宫格示意图理解。"]],
      ["定门", ["课堂记录：2:6:2，配合门位示意图理解。"]],
      ["其他记录", ["262：适合地气足的环境。", "343：适合楼房。", "数字具体含义按课堂原始记录保留。"]],
      ["判断顺序", ["定中心 → 测方位 → 校正大四方 → 定磁场 → 定门 → 分析门主灶。"]]
    ]
  },
  {
    id: "y9", view: "yangzhai", group: "空间力量",
    title: "拱合论：墙与空间力量关系",
    summary: "墙是分界线和中转站，课堂提出角力、中力与功能区划分三个判断原则。",
    tags: ["拱合论", "墙", "角力", "中力", "功能区"],
    source: "第八课课堂笔记及用户提供的专题资料。",
    related: ["y4", "y5", "y7"],
    sections: [
      ["基本认识", ["墙是分界线和中转站；课堂提出一个室内只能有一个大磁场。"]],
      ["三个判断原则", ["角力大于边力：角指墙角，边指边线。", "中力大于侧力：中间位置的力量大于两侧。", "明显功能区划分：课堂记录比例为75%，举例提到铺地毯等方式。"]],
      ["补充待核对", ["此前笔记中另有“博骨架”一词，具体术语待回看原课件核对。"]]
    ]
  },
  {
    id: "y10", view: "schools", group: "补充资料",
    title: "大紫薇令：原始记录",
    summary: "保存旧网页中的大紫薇令文字，待核对准确名称、字词和出处。",
    tags: ["大紫薇令", "青雷公", "天蓬", "天猷", "翊圣", "佑圣"],
    source: "现有网站旧条目y10；原始文字尚待课堂资料核对。",
    related: ["e4"],
    sections: [
      ["原始记录", ["东方青雷公，南方赤雷公，西方白雷公，北方黑雷公，中央黄雷公。", "天蓬、天猷、翊圣、佑圣；上元天官、中元地官、下元水官。", "贪、巨、禄、文、廉、武、破。", "鬼*（离、旨、火、天、尊、勝）。", "道法本无多，南辰贯北河，全凭一道令，全凭一道令，全凭一道令，降尽世间魔。"]],
      ["整理备注", ["八宫磁场口诀已并入“八宫磁场大游年歌”，本条只保留大紫薇令原始记录。", "保留旧网页中的文字，不擅自校改不确定的字词；后续如有老师原始版本，再逐字对照。"]]
    ]
  },
  {
    id: "f6", view: "foundation", group: "阴阳与太极",
    title: "阴阳之本：表现与支撑",
    summary: "看得见的表现为阳，看不见的支撑为阴；阴阳相互依存、互为根本。",
    tags: ["阴阳", "阴阳对应", "此消彼长", "阴阳互根", "阳是表现", "阴是支撑"],
    source: "第二课《阴阳之本》课堂笔记与作业整理。",
    related: ["f7", "f8", "f9"],
    sections: [
      ["阴阳的总体概念", ["阳：看得见的；发散、向上、表现。", "阴：看不见的；内敛、沉积、聚合。", "万物皆具阴阳之性，阴阳相互依存、相互作用，不是绝对分开的。", "阴中有阳，阳中有阴；所谓“孤阴不生，独阳不长”。", "核心表述：阳是表现，阴是支撑。"]],
      ["用书写理解阴阳", ["书写动作属阳，墨水承载属阴。", "没有书写动作，墨水不能形成文字；没有墨水承载，书写也无法留下字迹。"]],
      ["调香与阴阳取象", ["檀香、沉香等木质香，沉稳、厚重、内敛，可取阴象。", "樟脑、薄荷等香气，清扬、发散，可取阳象。", "只有沉稳木质香，容易显得沉闷；只有辛散轻扬之气，又可能缺少深度和余韵。", "取象要点：阴阳配合，才能形成层次。"]]
    ]
  },
  {
    id: "f7", view: "foundation", group: "阴阳与太极",
    title: "太极的三个特性与根本含义",
    summary: "阴阳对应、此消彼长、阴阳互根，共同揭示事物动态变化的规律。",
    tags: ["太极", "阴阳对应", "此消彼长", "阴阳互根", "动态平衡"],
    source: "第二课《阴阳之本》课堂笔记。",
    related: ["f6", "f8", "f9"],
    sections: [
      ["太极的三个特性", ["阴阳对应：对立而统一、同频共振。阴阳性质不同，却处于同一整体中。", "此消彼长：动态平衡。阴阳不断变化，在消长中维持动态协调。", "阴阳互根：你中有我、我中有你。阴阳相互依存，阴中有阳、阳中有阴。"]],
      ["课堂运用举例", ["中医举例：课堂提到“动则生阳”，并以肾阳、肾阴的不同调养方向作说明。", "风水举例：课堂以白酒取阳象、大件家具取阴象，说明阴阳取象的运用。"]],
      ["太极的根本含义", ["太极揭示事物对立统一、相互依存、不断变化的规律。", "不能用静止、片面的眼光看待事物。"]]
    ]
  },
  {
    id: "f8", view: "foundation", group: "阴阳与太极",
    title: "三才：天、地、人",
    summary: "天有天道，地有地道，人有人道；人处于天地之间，认识并运用规律。",
    tags: ["三才", "天", "地", "人", "天时", "地利", "人和"],
    source: "第二课《阴阳之本》课堂笔记。",
    related: ["f6", "f7", "f9"],
    sections: [
      ["三才的基本概念", ["三才就是天、地、人，课堂联系宇宙全息律进行讲解。", "天有天道，地有地道，人有人道。", "天：可理解为时间、变化与自然规律。", "地：可理解为空间、环境与承载条件。", "人：认识规律、运用规律，并通过行动参与变化的主体。"]],
      ["核心理解", ["人居于天地之间，应认识天地之理、顺应自然规律，而不是一味凭借主观意愿行事。", "天时、地利、人和，缺一不可。", "人既不能脱离天地独立存在，也不能完全把自己交给环境和命运。"]]
    ]
  },
  {
    id: "f9", view: "foundation", group: "四象与五行",
    title: "四象：自然四时与生命阶段",
    summary: "少阳、太阳、少阴、太阴对应春夏秋冬，呈现阳气生发、旺盛、收敛与闭藏的过程。",
    tags: ["四象", "少阳", "太阳", "少阴", "太阴", "春夏秋冬"],
    source: "第二课《阴阳之本》课堂笔记。",
    related: ["f7", "f10", "f12"],
    sections: [
      ["四象与季节对应", ["少阳对应春，属木，阳气初生，万物生发。", "太阳对应夏，属火，阳气旺盛，万物生长、繁盛。", "少阴对应秋，属金，阴气渐生，万物收敛。", "太阴对应冬，属水，阴气旺盛，万物闭藏。"]],
      ["两个“火车头”", ["课堂表述：火是阳之眼，水是阴之眼。", "木生火：木主生发，为火提供能量，推动阳气由生发走向旺盛。", "金生水：金主收敛，水主闭藏；金的收敛肃降，为水的涵养闭藏创造条件。"]],
      ["自然意义与人为意义", ["自然：春生、夏长、秋收、冬藏，阴阳消长，循环往复。", "人为：人的一生经历出生、成长、兴盛、衰老；做事也有萌芽、发展、成熟、收敛的过程。", "课堂感悟：四象揭示的不只是四季变化，也是生命的生死循环；生死之间，照见大千。"]]
    ]
  },
  {
    id: "f10", view: "foundation", group: "四象与五行",
    title: "五行的概念与五种基本象意",
    summary: "五行不是五种简单物质，而是归纳天地万物的五类特性与运动变化方式。",
    tags: ["五行", "木曰曲直", "火曰炎上", "土爰稼穑", "金曰从革", "水曰润下"],
    source: "第二课《阴阳之本》课堂笔记；《2026-09易理基础知识卡修订版》PPT。",
    related: ["f3", "f9", "f11", "f12"],
    sections: [
      ["五行的概念", ["五行不是五种简单的物质元素，而是归纳天地万物的五类特性与运动变化方式。", "课堂表述：阴阳是世间能量的本质，五行是能量运行的根本特征。", "木、火、土、金、水分别体现生发、升腾、转化、收敛、润下等特性。"]],
      ["五行象意", ["木曰曲直：生发、舒展、条达、向外发展。", "火曰炎上：温暖、升腾、发散、光明、向上。", "土爰稼穑：承载、包容、生化、转化。", "金曰从革：收敛、肃降、变革、决断、规范。", "水曰润下：滋润、下行、闭藏、涵养。"]],
      ["土的作用与转化", ["土的重要特征是转化，能够承接、协调不同五行之间的变化。", "课堂取象：阳土艮，调节冬水生木过寒的问题；阴土坤，使火克金的力量有所缓和。", "土是阳之性结束、阴之性开始的过渡。", "四季最后一个月属土，四季皆有土。", "课堂核心表述：“外生内克，物成其物。”相生是滋养，相克是约束；万物既需要生发，也需要制约，生而有制、制而有生。"]],
      ["为什么万物皆具五行之性", ["五行不是固定的物质分类，而是根据事物在不同状态、条件和作用下呈现的特征取象。", "课堂以水为例：自然流动、滋润身体，可取水性；加热沸腾，可取火象；冻结成冰，可取金象；加入营养液培育植物，可取土象；加入颜色制成颜料，并通过绘画表现线条伸展与枝叶生发，可取木象。"]]
    ]
  },
  {
    id: "f11", view: "foundation", group: "四象与五行",
    title: "五行相生：五种感觉与关系理解",
    summary: "相生不只是滋养和获得，也可能伴随付出、消耗、积累与转化。",
    tags: ["五行相生", "水生木", "木生火", "火生土", "土生金", "金生水"],
    source: "第二课《阴阳之本》课堂笔记。",
    related: ["f10", "f12", "b10"],
    sections: [
      ["五行相生顺序", ["水生木 → 木生火 → 火生土 → 土生金 → 金生水。"]],
      ["五种感觉", ["水生木——通畅之功：水滋养木，使木得以通畅生发。", "木生火——奉献与牺牲：木消耗自身，为火提供燃烧条件。", "火生土——献祭与转化：燃烧之后形成灰烬归于土；课堂借此说明转化可能需要付出代价，也可能涉及第三方利益让渡。", "土生金——压力与漫长积累：金藏于土中，需要长期承载、积累和沉淀才能形成、显现。", "金生水——凝炼与时机：课堂以水蒸气遇冷凝结为例，强调收敛、凝聚以及转化所需的条件和时机。"]],
      ["五行相克的课堂补充", ["火克金：真金不怕火炼；克不一定是毁灭，也可以是磨炼和修炼。", "金克木：肃杀、攻击、决断，体现制约的力量。", "核心理解：相生不只是获得，也可能意味着付出；相克不只是伤害，也可能意味着约束、磨炼与成就。"]]
    ]
  },
  {
    id: "f12", view: "foundation", group: "四象与五行",
    title: "五行生克：滋养、约束与动态平衡",
    summary: "相生是滋养，相克是约束；生不必然为吉，克也不必然为凶。",
    tags: ["五行相生", "五行相克", "生而有制", "制而有生", "动态平衡"],
    source: "第二课《阴阳之本》课堂笔记；第三课《天干地支与五行运行规律》。",
    related: ["f9", "f10", "f11", "b10"],
    sections: [
      ["五行相生", ["木生火 → 火生土 → 土生金 → 金生水 → 水生木。"]],
      ["五行相克", ["金克木 → 木克土 → 土克水 → 水克火 → 火克金。"]],
      ["理解要点", ["相生是滋养，相克是约束。", "生可以是滋养与促进，也可能发生过度消耗。", "克可以是损害，也可以是约束、规范和管理。", "生不必然等于吉，克不必然等于凶，重点在关系、制化与平衡。"]]
    ]
  },
  {
    id: "b9", view: "branches", group: "地支与星宿",
    title: "《五运经天图》中的子位与虚日鼠",
    summary: "子位在正北方，属阳水、冬季，象阳气潜藏、孕育与封藏。",
    tags: ["五运经天图", "子位", "阳水", "冬季", "虚宿", "虚日鼠", "北方玄武"],
    source: "第五课《天干地支相位与理法》作业整理。",
    related: ["f9", "f5", "b10"],
    sections: [
      ["子位的基本属性", ["方位：正北方。", "五行：阳水。", "季节：冬季。", "象意：阳气潜藏、孕育、封藏。"]],
      ["虚日鼠", ["虚宿属于北方玄武七宿。", "虚日鼠是虚宿的传统名称。", "子位对应的宿区包含女、虚、危等星宿。", "虚日鼠可以作为认识、记忆子位的代表符号，但不是子区域唯一的星宿。"]],
      ["理解", ["《五运经天图》将天上的星宿、地上的方位和时间中的地支联系起来。", "虚日鼠可作为记忆子位的代表符号，体现古人通过观察天象建立时间与空间对应关系的思路。"]]
    ]
  },
  {
    id: "b10", view: "branches", group: "干支关系",
    title: "地支关系：相位与理法的两种分析层面",
    summary: "相位侧重聚合与联系，理法侧重冲突、牵制与变化；七类关系不能简化为吉凶标签。",
    tags: ["地支关系", "相位", "理法", "三会", "三合", "六合", "六冲", "相刑", "相害", "相破"],
    source: "第五课《天干地支相位与理法》作业整理；第三课课堂笔记。",
    related: ["b3", "b4", "b2", "f12"],
    sections: [
      ["相位关系：聚合与联系", ["三会：同一季节的力量汇聚，重点是同气相聚。", "三合：长生、帝旺、墓库形成组合，重点是围绕共同目标合作。", "六合：两个地支建立联系，重点是双方牵引。"]],
      ["理法关系：冲突、牵制与变化", ["六冲：正面碰撞，可能打破原有状态，带来移动、调整和变化。", "相刑：关系失调，体现牵制、失衡与矛盾。", "相害：相互妨碍、牵制和干扰。", "相破：原有结构或联系受到破坏，出现松动与调整。"]],
      ["七种关系的记忆重点", ["三会：同气相聚。", "三合：共同目标。", "六合：双方联系。", "六冲：正面对立。", "相刑：关系失调。", "相害：相互妨碍。", "相破：结构变化。"]],
      ["学习提醒", ["这些关系是传统理论中理解不同力量相互作用的模型，不是简单的吉凶标签。", "不能单凭相刑、相害或相破，就断定现实中一定发生伤害。"]]
    ]
  },
  {
    id: "b11", view: "branches", group: "干支基础",
    title: "天干与地支：性质、表现与承载",
    summary: "天干偏向性质与外在表现，地支偏向具体运行、承载与支撑。",
    tags: ["天干", "地支", "干支关系", "在天成象", "在地成形", "表现", "承载"],
    source: "第三课《天干地支与五行运行规律》完整课堂笔记。",
    related: ["b1", "b5", "b2", "b10"],
    sections: [
      ["基本概念", ["天干：事物在阳气作用下的生长变化规律，或能量的运行规律。", "地支：事物在阴气作用下的生长变化规律，或能量在具体环境中的运行规律。", "课堂用语：“在天成象，在地成形。”", "天干偏向方向、性质和总体规律；地支偏向承载、落实和具体变化。"]],
      ["课堂比喻", ["中央与执行部门：天干如中央决策层，决定大方向；地支如执行部门，具体落实。", "三原色与调色盘：天干如三原色，代表能量基础属性；地支如调色盘，体现能量组合运用。", "表现与支撑：天干偏向外在呈现的方向；地支偏向内在承载基础。"]],
      ["干支相互关系", ["课堂强调：地支把能量供给天干，地支承载和支撑天干的表现。", "课堂中“天干与地支之间没有生克”的说法，需放在老师当时区分概念层次的语境中理解；不把这句话脱离课堂脉络扩展为所有命理体系的通则。"]]
    ]
  }
];

const lessons = [
  { n: "01", title: "第一课｜待补录", status: "pending", summary: "当前资料库尚未录入可核实的第一课课堂笔记。", notes: [] },
  { n: "02", title: "第二课｜阴阳之本", status: "ready", summary: "阴阳、太极三特性、三才、四象、五行象意与相生五种感觉。", notes: ["f6", "f7", "f8", "f9", "f10", "f11", "f12"] },
  { n: "03", title: "第三课｜天干地支与五行运行规律", status: "ready", summary: "十天干、十二地支、藏干、五合、三会三合六合及冲刑害破。", notes: ["b1", "b3", "b4", "b5", "b6", "b10", "b11"], mdFile: "./courses/lesson03-notes.md?v=20261124-course-visuals" },
  { n: "04", title: "第四课｜待补录", status: "pending", summary: "当前资料库尚未录入可核实的第四课课堂笔记。", notes: [] },
  { n: "05", title: "第五课｜天干地支相位与理法", status: "partial", summary: "天干五合与四冲、地支相位与理法、子位与虚日鼠，以及后天八卦和二十四山；依据作业稿与课件整理。", notes: ["b2", "b3", "b4", "b9", "b10", "f5"], mdFile: "./courses/lesson05-notes.md?v=20261129-course-v1" },
  { n: "06", title: "第六课｜藏风得气、七星与八宅磁场", status: "partial", summary: "《葬经》与藏风得气、北斗七星与八宫磁场、大游年歌、乾卦爻变、数字磁场及风水学习路线。", notes: ["e1", "e2", "e3", "e4"], mdFile: "./courses/lesson06-notes.md?v=20261129-course-v1" },
  { n: "07", title: "第七课｜七星蕴含、八宅明镜与阳宅三要", status: "partial", summary: "七星蕴含与八宅明镜、门主灶、藏风聚气、天心位，以及房屋缺角、缺宫和多退少补。", notes: ["y1", "y2", "y3", "y5", "y6"], mdFile: "./courses/lesson07-notes.md?v=20261224-tianxin-area" },
  { n: "08", title: "第八课｜三边论、立主与空间磁场", status: "partial", summary: "立主与几何中心、三次方位校准、校正大四方、划分九宫、定磁场定门，以及拱合论。", notes: ["y4", "y7", "y8", "y9"], mdFile: "./courses/lesson08-notes.md?v=20261224-tianxin-area" },
  { n: "09", title: "第九课｜易经：先后天八卦、梅花易数与四吉磁场", status: "ready", summary: "易学传承、先后天八卦、河图洛书、梅花易数起卦，以及四吉磁场的数字规律与化解关系。", notes: [], mdFile: "./courses/lesson09-notes.md?v=20261124-course-visuals" },
  { n: "10", title: "第十课｜天地人、八宅磁场与三元命的应用", status: "ready", summary: "天地人认知、四种磁场的天/地/人取象、三元命、本命卦与流年天运，以及人与地、人与天、人与人的应用。", notes: [], mdFile: "./courses/lesson10-notes.md?v=20261129-v2" },
  { n: "11", title: "第十一课｜五鬼、祸害、六煞磁场与应期调和", status: "ready", summary: "五鬼、祸害、六煞的天地人取象，相位与理法应期，磁场主动运用及大场、小场、人场的处理。", notes: [], mdFile: "./courses/lesson11-notes.md?v=20261129-reflection-v2" },
  { n: "12", title: "第十二课｜七星化解、三场论与天地人同频共振", status: "ready", summary: "五行通关、七星化解、三场论及本气活气余气、天地人同频共振、巧与力、高重热、二八定律。完整课堂笔记与原创图解。", notes: [], mdFile: "./courses/lesson12-notes.md?v=20261128-v1" },
  { n: "13", title: "第十三课｜化解方法、三场运用与四局制化", status: "ready", summary: "强直性脊柱炎课堂案例、补坤补房气、风水五大步骤、趋吉避凶、三场化解、做局三步法、A开小场门/B造门及四组大场与小场对应关系。", notes: [], mdFile: "./courses/lesson13-notes.md?v=20261203-v3" },
  { n: "14", title: "第十四课｜造吉星与锁凶星", status: "ready", summary: "风水五大步骤、综合案例、四吉星布置速查、造吉星三大条件、锁凶星两大条件。", notes: [], mdFile: "./courses/lesson14-notes.md?v=20261204-v1" },
  { n: "15", title: "第十五课｜化煞：先避凶，再化煞", status: "ready", summary: "四象格局、十类形煞、化煞物件象意，以及“形煞物倒下，看能不能影响到你”的判断方法。", notes: [], mdFile: "./courses/lesson15-notes.md?v=20261205-v1" },
  { n: "16", title: "第十六课｜补宫补角与中药风水", status: "ready", summary: "泰山石、形家与理家三点定位、天地人补宫补角、太一符与河图数、十二精药、七宝香及十二经络与药王镇；六个可展开复习入口。", notes: [], mdFile: "./courses/lesson16-notes.md?v=20261210-v1" },
  { n: "17", title: "第十七课｜先后天论断、房气补充与人场调和", status: "ready", summary: "穿堂煞、火烧天门、先后天引动、漂转深挖、房气补充、玄空飞星、太极符与太一符。", notes: [], mdFile: "./courses/lesson17-notes.md?v=20261211-v1" },
  { n: "18", title: "第十八课｜数字能量、手机号论断与偷天药王阵", status: "ready", summary: "东西四宫、八星数字磁场、手机号定性、六亲与应期、奇门八神、号码搭配、偷天药王阵。", notes: [], mdFile: "./courses/lesson18-notes.md?v=20261213-slides" },
  { n: "19", title: "第十九课｜催财、催桃花与体系总结", status: "ready", summary: "五帝归垣催财法、天医增益药包、催桃花四步、三合沐浴位查询、阳宅实操体系总结。", notes: [], mdFile: "./courses/lesson19-notes.md?v=20261217-v1" }
];

const glossary=["形煞","天斩煞","路冲煞","角煞","飞檐煞","反光煞","破口煞","电磁煞","动土煞","房梁煞","麒麟","狮子","大象","山海镇","三场论","五鬼运财局","催官正缘局","文昌印禄","子孙贵人局","补房气","化煞","高重热","小场化解大场","天干","地支","天干地支","《葬经》","藏风得气","七星环抱","青龙","白虎","朱雀","玄武","大太极","中太极","小太极","地气逆时针","无极","太极","两仪","阴阳","阴阳对应","此消彼长","阴阳互根","三才","天时","地利","人和","四象","少阳","太阳","少阴","太阴","春夏秋冬","八卦","河图","洛书","先天八卦","后天八卦","五行","木曰曲直","火曰炎上","土爰稼穑","金曰从革","水曰润下","水生木","木生火","火生土","土生金","金生水","十二地支","十二生肖","时辰","地支三合","地支三会","地支六合","六冲","六害","相刑","相破","地支藏干","长生十二态","天干五合","天干四冲","相位","理法","子位","虚宿","虚日鼠","五运经天图","二十四山","贪狼","巨门","禄存","文曲","廉贞","武曲","破军","辅弼","八宫磁场","大游年歌","数字磁场","三元命","七星蕴含","八宅明镜","阳宅三要","门主灶","立主","几何中心","CAD面积形心","天心位","缺角","缺宫","多退少补","大四方","四正位","四隅位","定磁场","定门","拱合论","大紫薇令"];

const course2NoteIds = new Set(["f1", "f3", "f6", "f7", "f8", "f9", "f10", "f11", "f12"]);
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let activeView = "home";
let activeAtlasTab = "compass";
let filters = { foundation: "全部", branches: "全部", bagua: "全部", schools: "全部", yangzhai: "全部" };
let tagFilters = { branches: "", bagua: "", schools: "", yangzhai: "", glossary: "" };
let glossaryModuleFilter = "all";
let queries = { foundation: "", branches: "", bagua: "", schools: "", yangzhai: "", glossary: "" };
let courseTextCache = {};
let courseIndexPromise = null;

// Reading history & preferences
const STORAGE_HISTORY = "gd_read_history_v1";
const STORAGE_FONT = "gd_font_size_v1";

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistoryItem(item) {
  try {
    const list = loadHistory().filter((x) => !(x.kind === item.kind && x.id === item.id));
    list.unshift({ ...item, ts: Date.now() });
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(list.slice(0, 30)));
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

function isRead(kind, id) {
  return loadHistory().some((x) => x.kind === kind && x.id === id);
}

function getFontSizePref() {
  try {
    return localStorage.getItem(STORAGE_FONT) || "md";
  } catch {
    return "md";
  }
}

function applyFontSizePref(size) {
  const detail = $(".detail");
  if (!detail) return;
  detail.classList.remove("font-sm", "font-md", "font-lg");
  detail.classList.add("font-" + size);
  try { localStorage.setItem(STORAGE_FONT, size); } catch {}
  document.querySelectorAll("[data-font-size]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.fontSize === size);
  });
}

function closeMobileMenu() {
  $("#layout")?.classList.remove("menu-open");
  $("#menuBtn")?.setAttribute("aria-expanded", "false");
}

function setHash(hash) {
  try {
    if (window.location.hash !== hash) {
      history.replaceState(null, "", hash);
    }
  } catch {}
}

function setView(id, opts = {}) {
  if (!navItems.some((item) => item.id === id)) id = "home";
  activeView = id;
  document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === "view-" + id));
  document.querySelectorAll("#nav [data-view]").forEach((button) => {
    const current = button.dataset.view === id;
    button.classList.toggle("active", current);
    if (current) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  closeMobileMenu();
  if (id === "atlas") renderAtlas(activeAtlasTab);
  if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: "instant" });
  if (!opts.skipHash) setHash("#" + id);
}

function noteSearchText(n) {
  return [
    n.title,
    n.summary,
    n.group,
    ...n.tags,
    ...n.sections.flatMap((s) => [s[0], ...s[1]]),
    window.GUANDAO_KNOWLEDGE?.cards?.[n.id]?.search || ""
  ].join(" ").toLowerCase();
}

function highlightText(text, query) {
  const safe = esc(text);
  const q = String(query || "").trim();
  if (!q) return safe;
  const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return safe.replace(new RegExp(escapedQ, "gi"), (m) => `<mark class="search-mark">${m}</mark>`);
}

function snippetAround(text, query, maxLen = 96) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!query) return clean.slice(0, maxLen) + (clean.length > maxLen ? "…" : "");
  const idx = clean.toLowerCase().indexOf(query.toLowerCase());
  if (idx < 0) return clean.slice(0, maxLen) + (clean.length > maxLen ? "…" : "");
  const start = Math.max(0, idx - 26);
  const end = Math.min(clean.length, idx + query.length + 58);
  return (start > 0 ? "…" : "") + clean.slice(start, end) + (end < clean.length ? "…" : "");
}

function cardHtml(n, query = "") {
  const readBadge = isRead("note", n.id) ? '<span class="read-pill">已读</span>' : "";
  return (
    '<article class="card" data-note="' + n.id + '" tabindex="0" role="button" aria-label="阅读知识：' + esc(n.title) + '">' +
    '<div class="cardtop"><span>' + esc(n.group) + '</span><span class="card-meta-right">' + readBadge + '<b>' + esc(n.source.split("；")[0].split("。")[0].slice(0, 22)) + "</b></span></div>" +
    "<h3>" + highlightText(n.title, query) + "</h3>" +
    "<p>" + highlightText(n.summary, query) + "</p>" +
    '<div class="tags">' + n.tags.slice(0, 4).map((t) => '<span class="tag">' + highlightText(t, query) + "</span>").join("") + "</div>" +
    "</article>"
  );
}

function bindNoteCards() {
  document.querySelectorAll("[data-note]").forEach((el) => {
    el.onclick = () => openNote(el.dataset.note);
    el.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openNote(el.dataset.note);
      }
    };
  });
}

function renderNav() {
  const counts = {
    foundation: 1 + notes.filter((n) => n.view === "foundation" && !course2NoteIds.has(n.id)).length,
    branches: notes.filter((n) => n.view === "branches").length,
    bagua: notes.filter((n) => n.view === "bagua").length,
    schools: notes.filter((n) => n.view === "schools").length,
    yangzhai: notes.filter((n) => n.view === "yangzhai").length
  };
  $("#nav").innerHTML = navItems
    .map((n) => '<button data-view="' + n.id + '" class="' + (activeView === n.id ? "active" : "") + '"><span class="navicon">' + n.icon + "</span>" + n.name + (counts[n.id] !== undefined ? "<small>" + String(counts[n.id]).padStart(2, "0") + "</small>" : "") + "</button>")
    .join("");
  document.querySelectorAll("#nav [data-view]").forEach((b) => (b.onclick = () => setView(b.dataset.view)));
}

function renderRecentHistory() {
  const bar = $("#studyHistoryBar");
  if (!bar) return;
  const hist = loadHistory().slice(0, 4);
  if (!hist.length) {
    bar.hidden = true;
    bar.innerHTML = "";
    return;
  }
  bar.hidden = false;
  bar.innerHTML =
    '<div class="history-head"><span>最近学习记录</span><button type="button" class="history-clear" id="clearHistoryBtn">清空记录</button></div>' +
    '<div class="history-pills">' +
    hist.map((item) => {
      const attrs = item.kind === "course" ? 'data-hist-course="' + esc(item.id) + '"' : item.kind === "module" ? 'data-hist-module="' + esc(item.id) + '"' : 'data-hist-note="' + esc(item.id) + '"';
      const labelPrefix = item.kind === "course" ? "课程" : item.kind === "module" ? "专题" : "条目";
      return '<button type="button" class="chip" ' + attrs + "><small>" + labelPrefix + "</small> " + esc(item.title) + "</button>";
    }).join("") +
    "</div>";

  $("#clearHistoryBtn")?.addEventListener("click", () => {
    try { localStorage.removeItem(STORAGE_HISTORY); } catch {}
    renderRecentHistory();
    renderAllKeepState();
  });
  bar.querySelectorAll("[data-hist-note]").forEach((b) => (b.onclick = () => openNote(b.dataset.histNote)));
  bar.querySelectorAll("[data-hist-course]").forEach((b) => (b.onclick = () => openCourse(b.dataset.histCourse)));
  bar.querySelectorAll("[data-hist-module]").forEach((b) => (b.onclick = () => openModule(b.dataset.histModule)));
}

function renderHome() {
  const groups = [
    ["foundation", "易理根基", "阴阳、太极、三才、四象与五行，先建立易理底层框架。"],
    ["branches", "干支与历法", "十天干、十二地支、藏干、长生十二态及干支关系。"],
    ["bagua", "卦象与方位", "河图洛书、先后天八卦、九宫、八卦象意与二十四山。"],
    ["schools", "风水门派", "七星蕴含、八宅、金锁玉关、玄空、形家与奇门等。"],
    ["yangzhai", "阳宅实操", "立极、天心位、缺角、测方位、定磁场与门主灶。"]
  ];
  $("#homeCards").innerHTML = groups
    .map(
      ([id, title, summary]) =>
        '<button type="button" class="home-topic" data-home="' + id + '"><strong>' + esc(title) + "</strong>" +
        '<span class="topic-summary">' + esc(summary) + '</span><span class="topic-arrow" aria-hidden="true">→</span></button>'
    )
    .join("");
  document.querySelectorAll("[data-home]").forEach((button) => (button.onclick = () => setView(button.dataset.home)));
  const recent = ["b1", "b2", "g1", "e1", "y4"].map((id) => notes.find((n) => n.id === id)).filter(Boolean);
  $("#recentCards").innerHTML = recent.map((n) => cardHtml(n)).join("");
  bindNoteCards();
  $("#noteCount").textContent = String(notes.length).padStart(2, "0");
  renderRecentHistory();
}

function renderTagFilters(view, arr) {
  const host = $("#" + view + "TagFilters");
  if (!host) return;
  const counts = new Map();
  arr.forEach((n) => (n.tags || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
  const topTags = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map((x) => x[0]);
  if (!topTags.length) {
    host.hidden = true;
    return;
  }
  host.hidden = false;
  const activeTag = tagFilters[view] || "";
  host.innerHTML =
    '<span class="tag-filter-label">标签筛选：</span>' +
    topTags
      .map((t) => '<button type="button" class="tag-chip ' + (activeTag === t ? "active" : "") + '" data-tag-pick="' + esc(t) + '">' + esc(t) + "</button>")
      .join("") +
    (activeTag ? '<button type="button" class="tag-chip clear" data-tag-clear>清除标签 ×</button>' : "");

  host.querySelectorAll("[data-tag-pick]").forEach((btn) => {
    btn.onclick = () => {
      tagFilters[view] = tagFilters[view] === btn.dataset.tagPick ? "" : btn.dataset.tagPick;
      renderCategory(view);
    };
  });
  host.querySelector("[data-tag-clear]")?.addEventListener("click", () => {
    tagFilters[view] = "";
    renderCategory(view);
  });
}

function renderCategory(view) {
  const arr = notes.filter((n) => n.view === view);
  const q = queries[view].toLowerCase().trim();
  const filterEl = $("#" + view + "Filters");
  const isFoundation = view === "foundation";

  if (isFoundation || view === "branches") {
    filterEl.hidden = isFoundation;
    const featureIds = isFoundation ? ["foundationCourseFeature", "foundationCourseFeature03"] : ["branchesCourseFeature"];
    const courseText = isFoundation
      ? (window.GUANDAO_KNOWLEDGE?.modules?.foundation?.html || "") +
        " 第三课 天干地支 五行运行规律 天干 地支 五行生克 十天干 十二地支 天文历法 北斗七星 岁星纪年 立春 地支藏干 本气 中气 余气 天干五合 三会 三合 六合 六冲 相刑 相害 相破"
      : "第三课 天干地支 五行运行规律 天干 地支 五行生克 十天干 十二地支 天文历法 北斗七星 岁星纪年 立春 地支藏干 本气 中气 余气 天干五合 三会 三合 六合 六冲 相刑 相害 相破";
    const fullText = courseText.replace(/<[^>]*>/g, " ").toLowerCase();
    const showCourse = !q || fullText.includes(q);
    featureIds.forEach((id) => {
      const feature = $("#" + id);
      if (feature) {
        feature.hidden = !showCourse;
        feature.style.display = showCourse ? "" : "none";
        const openButton = feature.querySelector("[data-open-course]");
        if (openButton) {
          openButton.onclick = (event) => {
            event.preventDefault();
            event.stopPropagation();
            openCourse(String(openButton.dataset.openCourse || "").trim());
          };
        }
      }
    });
  }

  if (!isFoundation) {
    filterEl.hidden = false;
    const groups = ["全部", ...new Set(arr.map((n) => n.group))];
    filterEl.innerHTML = groups.map((g) => '<button class="chip ' + (filters[view] === g ? "active" : "") + '" data-filter="' + esc(g) + '">' + esc(g) + "</button>").join("");
    renderTagFilters(view, arr);
  }

  const activeTag = tagFilters[view] || "";
  const shown = arr.filter(
    (n) =>
      (!isFoundation || !course2NoteIds.has(n.id)) &&
      (filters[view] === "全部" || n.group === filters[view]) &&
      (!activeTag || (n.tags || []).includes(activeTag)) &&
      (!q || noteSearchText(n).includes(q))
  );

  const countEl = $("#" + view + "CountMeta");
  if (countEl && !isFoundation) {
    countEl.textContent = q || activeTag || filters[view] !== "全部" ? `已筛选 ${shown.length} / ${arr.length} 条` : `共 ${arr.length} 条`;
  }

  $("#" + view + "Cards").innerHTML = shown.map((n) => cardHtml(n, q)).join("");
  $("#" + view + "Cards").hidden = shown.length === 0;
  $("#" + view + "Empty").hidden = shown.length > 0 || (isFoundation && !$("#foundationCourseFeature").hidden);
  bindNoteCards();
  document.querySelectorAll("#" + view + "Filters [data-filter]").forEach((b) => {
    b.onclick = () => {
      filters[view] = b.dataset.filter;
      renderCategory(view);
    };
  });
}

function renderCourses() {
  $("#courseCount").textContent = String(lessons.length).padStart(2, "0");
  $("#courseList").innerHTML = lessons
    .map((l) => {
      const readBadge = isRead("course", l.n) ? '<span class="read-pill">已读</span>' : "";
      return (
        '<article class="lesson" data-course="' + l.n + '" tabindex="0" role="button">' +
        '<div class="lesson-num">' + l.n + "</div>" +
        "<div><h3>" + esc(l.title) + "</h3><p>" + esc(l.summary) + "</p></div>" +
        '<div class="lesson-badges">' + readBadge + '<span class="status ' + (l.status === "pending" ? "pending" : l.status === "partial" ? "partial" : "") + '">' + (l.status === "ready" ? "可阅读" : l.status === "partial" ? "部分整理" : "待补资料") + "</span></div>" +
        "</article>"
      );
    })
    .join("");
  document.querySelectorAll("[data-course]").forEach((el) => {
    el.onclick = () => openCourse(el.dataset.course);
    el.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCourse(el.dataset.course);
      }
    };
  });
}

function searchCourses(q) {
  if (!q) return [];
  const lower = q.toLowerCase();
  const hits = [];
  lessons.forEach((l) => {
    const baseText = [l.title, l.summary].join(" ");
    const mdText = courseTextCache[l.n] || "";
    const combined = (baseText + "\n" + mdText).toLowerCase();
    if (combined.includes(lower)) {
      const matchSource = mdText.toLowerCase().includes(lower) ? mdText : l.summary;
      hits.push({ lesson: l, snippet: snippetAround(matchSource, q, 100) });
    }
  });
  return hits;
}

function renderGlossary() {
  const q = queries.glossary.toLowerCase().trim();
  const activeTag = tagFilters.glossary || "";
  const terms = glossary.filter((t) => !q || t.toLowerCase().includes(q));
  $("#termCloud").innerHTML = terms
    .map((t) => '<button class="' + (q === t.toLowerCase() ? "active" : "") + '" data-term="' + esc(t) + '">' + esc(t) + "</button>")
    .join("");

  const modFilterEl = $("#glossaryModuleFilters");
  if (modFilterEl) {
    const modOptions = [
      ["all", "全部模块"],
      ["foundation", "易理根基"],
      ["branches", "干支与历法"],
      ["bagua", "卦象与方位"],
      ["schools", "风水门派"],
      ["yangzhai", "阳宅实操"]
    ];
    modFilterEl.innerHTML =
      modOptions.map(([id, label]) => '<button type="button" class="chip ' + (glossaryModuleFilter === id ? "active" : "") + '" data-g-mod="' + id + '">' + label + "</button>").join("") +
      (q || activeTag || glossaryModuleFilter !== "all" ? '<button type="button" class="chip" data-g-reset>重置筛选 ×</button>' : "");
    modFilterEl.querySelectorAll("[data-g-mod]").forEach((btn) => {
      btn.onclick = () => { glossaryModuleFilter = btn.dataset.gMod; renderGlossary(); };
    });
    modFilterEl.querySelector("[data-g-reset]")?.addEventListener("click", () => {
      queries.glossary = "";
      tagFilters.glossary = "";
      glossaryModuleFilter = "all";
      $("#searchGlossary").value = "";
      renderGlossary();
    });
  }

  const related = notes.filter(
    (n) =>
      (glossaryModuleFilter === "all" || n.view === glossaryModuleFilter) &&
      (!activeTag || (n.tags || []).includes(activeTag)) &&
      (!q || noteSearchText(n).includes(q))
  );

  const courseHits = q && glossaryModuleFilter === "all" ? searchCourses(q) : [];
  const courseBox = $("#glossaryCourseResults");
  if (courseBox) {
    if (courseHits.length) {
      courseBox.hidden = false;
      courseBox.innerHTML =
        '<div class="section-head" style="margin-top:16px"><div><div class="kicker">COURSE MATCHES</div><h2>匹配课程（' + courseHits.length + ' 节）</h2></div></div>' +
        '<div class="timeline">' +
        courseHits.map(({ lesson, snippet }) =>
          '<article class="lesson" data-g-course="' + lesson.n + '" tabindex="0" role="button">' +
          '<div class="lesson-num">' + lesson.n + "</div>" +
          "<div><h3>" + highlightText(lesson.title, q) + "</h3><p>" + highlightText(snippet, q) + "</p></div>" +
          '<span class="status">查看课程 →</span></article>'
        ).join("") +
        "</div>";
      courseBox.querySelectorAll("[data-g-course]").forEach((el) => {
        el.onclick = () => openCourse(el.dataset.gCourse);
      });
    } else {
      courseBox.hidden = true;
      courseBox.innerHTML = "";
    }
  }

  const summaryMeta = $("#glossaryResultMeta");
  if (summaryMeta) {
    summaryMeta.textContent = `找到 ${related.length} 条知识条目` + (courseHits.length ? `、${courseHits.length} 节课程` : "");
  }

  $("#glossaryCards").innerHTML = related.length
    ? related.map((n) => cardHtml(n, q)).join("")
    : '<div class="empty">没有匹配的条目，可以尝试更换关键词或清除模块筛选。</div>';
  bindNoteCards();
  document.querySelectorAll("[data-term]").forEach((b) => {
    b.onclick = () => {
      queries.glossary = b.dataset.term;
      $("#searchGlossary").value = b.dataset.term;
      renderGlossary();
    };
  });
}

function visualHtml(type) {
  if (type === "bagua") {
    return '<div class="diagram"><div class="diagram-title">八卦卦象速记</div><div class="trigram-grid"><div class="trigram"><b>☰</b><strong>乾三连</strong><small>天</small></div><div class="trigram"><b>☷</b><strong>坤六断</strong><small>地</small></div><div class="trigram"><b>☳</b><strong>震仰盂</strong><small>雷</small></div><div class="trigram"><b>☶</b><strong>艮覆碗</strong><small>山</small></div><div class="trigram"><b>☲</b><strong>离中虚</strong><small>火</small></div><div class="trigram"><b>☵</b><strong>坎中满</strong><small>水</small></div><div class="trigram"><b>☱</b><strong>兑上缺</strong><small>泽</small></div><div class="trigram"><b>☴</b><strong>巽下断</strong><small>风</small></div></div><div class="diagram-title" style="margin-top:14px">后天八卦方位图（按课件布局）</div><div class="bagua-map"><div>巽 · 东南</div><div>离 · 南</div><div>坤 · 西南</div><div>震 · 东</div><div class="center">中宫</div><div>兑 · 西</div><div>艮 · 东北</div><div>坎 · 北</div><div>乾 · 西北</div></div></div>';
  }
  if (type === "five") {
    return '<div class="diagram"><div class="diagram-title">五行相生与相克</div><table class="data-table"><tr><th>关系</th><th>顺序</th></tr><tr><td>相生</td><td>水 → 木 → 火 → 土 → 金 → 水</td></tr><tr><td>相克</td><td>金 → 木 → 土 → 水 → 火 → 金</td></tr></table></div>';
  }
  if (type === "branches") {
    const rows = [["子", "鼠", "十一月", "23—1点"], ["丑", "牛", "十二月", "1—3点"], ["寅", "虎", "一月", "3—5点"], ["卯", "兔", "二月", "5—7点"], ["辰", "龙", "三月", "7—9点"], ["巳", "蛇", "四月", "9—11点"], ["午", "马", "五月", "11—13点"], ["未", "羊", "六月", "13—15点"], ["申", "猴", "七月", "15—17点"], ["酉", "鸡", "八月", "17—19点"], ["戌", "狗", "九月", "19—21点"], ["亥", "猪", "十月", "21—23点"]];
    return '<div class="diagram"><div class="diagram-title">十二地支 · 生肖 · 月份 · 时辰</div><div class="branch-grid">' + rows.map((r) => '<div class="branch"><b>' + r[0] + "</b><span>" + r[1] + " · " + r[2] + "</span><span>" + r[3] + "</span></div>").join("") + "</div></div>";
  }
  if (type === "relations") {
    return '<div class="diagram"><div class="diagram-title">地支关系 · 六种关系</div><div class="relation-grid"><div class="relation"><b>三合 · 生旺墓</b><p>申子辰（水）<br>亥卯未（木）<br>寅午戌（火）<br>巳酉丑（金）</p></div><div class="relation"><b>三会 · 方局</b><p>寅卯辰（东方木）<br>巳午未（南方火）<br>申酉戌（西方金）<br>亥子丑（北方水）</p></div><div class="relation"><b>六合 · 化气</b><p>子丑、寅亥、卯戌<br>辰酉、巳申、午未</p></div><div class="relation"><b>六冲</b><p>子午、丑未、寅申<br>卯酉、辰戌、巳亥</p></div><div class="relation"><b>六害 · 六穿</b><p>丑午、子未、寅巳<br>卯辰、酉戌、申亥</p></div><div class="relation"><b>相刑</b><p>子卯；丑戌未<br>寅巳申；辰午酉亥自刑</p></div></div><p style="font-size:10px;color:#938a76;margin:12px 0 0">相破另列：子酉、丑辰、寅亥、卯午、巳申、未戌。</p></div>';
  }
  if (type === "compass") {
    return '<div class="diagram"><div class="diagram-title">二十四山 · 方位索引</div><div class="relation-grid"><div class="relation"><b>北方</b><p>壬 · 子 · 癸</p></div><div class="relation"><b>东北</b><p>丑 · 艮 · 寅</p></div><div class="relation"><b>东方</b><p>甲 · 卯 · 乙</p></div><div class="relation"><b>东南</b><p>辰 · 巽 · 巳</p></div><div class="relation"><b>南方</b><p>丙 · 午 · 丁</p></div><div class="relation"><b>西南</b><p>未 · 坤 · 申</p></div><div class="relation"><b>西方</b><p>庚 · 酉 · 辛</p></div><div class="relation"><b>西北</b><p>戌 · 乾 · 亥</p></div></div><p style="font-size:10px;color:#938a76;margin:12px 0 0">按八方分组展示二十四山名称，实际罗盘测量与分度以课程罗盘图和现场校准为准。</p></div>';
  }
  if (type === "yaobian") {
    return '<div class="diagram"><div class="diagram-title">乾卦爻变速记（以乾卦为起点）</div><table class="data-table"><tr><th>变化情况</th><th>变卦</th><th>磁场</th></tr><tr><td>初爻变</td><td>巽</td><td>祸害</td></tr><tr><td>二爻变</td><td>离</td><td>绝命</td></tr><tr><td>三爻变</td><td>兑</td><td>生气</td></tr><tr><td>初、三爻变</td><td>坎</td><td>六煞</td></tr><tr><td>初、二爻变</td><td>艮</td><td>天医</td></tr><tr><td>二、三爻变</td><td>震</td><td>五鬼</td></tr><tr><td>三爻全变</td><td>坤</td><td>延年</td></tr><tr><td>三爻均不变</td><td>乾</td><td>伏位</td></tr></table></div>';
  }
  return "";
}

function imageHtml(type) {
  const images = {
    baguaOriginal: { src: "images/bagua-xiangyi-original.png", alt: "八卦象意原图", caption: "原始图卡 · 保留上传原图" },
    bagongTable: { src: "images/bagong-michang-modified.png", alt: "八宫磁场查表", caption: "中式古典整理版 · 八宫磁场速查" }
  };
  const im = images[type];
  if (!im) return "";
  return `<figure class="reference-figure"><a href="${im.src}" target="_blank" rel="noopener"><img src="${im.src}" alt="${im.alt}" loading="lazy" decoding="async" onerror="this.closest('.reference-figure').classList.add('missing')"></a><figcaption>${im.caption} · 点击图片可单独放大</figcaption><div class="missing-note">图片文件尚未上传到网站仓库，上传后这里会自动显示。</div></figure>`;
}

function updateReadingProgress() {
  const detail = $(".detail");
  const bar = $("#readProgressBar");
  const pctEl = $("#readProgressPct");
  const topBtn = $("#detailTopBtn");
  if (!detail || !bar) return;
  const maxScroll = Math.max(0, detail.scrollHeight - detail.clientHeight);
  const pct = maxScroll > 8 ? Math.min(100, Math.round((detail.scrollTop / maxScroll) * 100)) : 100;
  bar.style.width = pct + "%";
  if (pctEl) pctEl.textContent = maxScroll > 8 ? pct + "%" : "已览";
  if (topBtn) topBtn.hidden = detail.scrollTop < 220;
}

function showDetail() {
  $("#overlay").hidden = false;
  document.body.style.overflow = "hidden";
  const detail = $(".detail");
  if (detail) {
    detail.scrollTop = 0;
    applyFontSizePref(getFontSizePref());
    requestAnimationFrame(updateReadingProgress);
  }
}

function relatedHtml(n) {
  const related = (n.related || []).map((id) => notes.find((x) => x.id === id)).filter(Boolean);
  if (!related.length) return "";
  return '<section><h2>关联知识</h2><div class="course-related">' + related.map((r) => cardHtml(r)).join("") + "</div></section>";
}

function mountInteractiveWidget(type) {
  const host = $("#detailInteractiveHost");
  if (!host || !window.GUANDAO_ATLAS) return;
  if (type === "compass") window.GUANDAO_ATLAS.mountCompass(host, 180);
  else if (type === "branches") window.GUANDAO_ATLAS.mountBranches(host, "branches");
  else if (type === "stems") window.GUANDAO_ATLAS.mountBranches(host, "stems");
  else if (type === "baguaCompare") window.GUANDAO_ATLAS.mountBaguaCompare(host);
}

function openNote(id) {
  const n = notes.find((x) => x.id === id);
  if (!n) return;
  const article = window.GUANDAO_KNOWLEDGE?.cards?.[id];
  const legacy = n.sections.map((s) => "<section><h2>" + esc(s[0]) + "</h2><ul>" + s[1].map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></section>").join("");
  const caution =
    n.view === "yangzhai" || n.id === "y1"
      ? "本条主要依据旧网站笔记重组，完整原始专题课件尚待核实；请勿把本页写作已核验的老师课堂定论。"
      : "以下内容依据课程整理稿和已检视的PPT核对，存在异文或未核细节时会直接在正文标注。";
  const complete = article?.html
    ? '<div class="reader-status">' + caution + ' 知识资料审校不等于风水结论获得科学验证。</div><div class="reader-text">' + article.html + '</div><details class="original-extract"><summary>展开旧版知识卡提要（便于对照）</summary>' + legacy + "</details>"
    : legacy;
  // 十二地支旧速查图使用另一种月份标法，避免与课件原图月份标法混淆。
  const diagram = window.GUANDAO_DIAGRAMS?.byId?.[id]?.() || "";
  const graphic = diagram ? "" : n.visual === "branches" && article ? "" : visualHtml(n.visual);
  const interactiveHost = n.interactive ? '<section class="gd-interactive-wrap" aria-label="交互式图解"><div id="detailInteractiveHost"></div></section>' : "";

  $("#detailType").textContent = n.view.toUpperCase() + " · " + n.group;
  $("#detailBody").innerHTML =
    '<div class="detailcat">' + esc(n.group) + "</div>" +
    "<h1>" + esc(n.title) + "</h1>" +
    '<div class="summary">' + esc(n.summary) + "</div>" +
    '<div class="detailtags">' + n.tags.map((t) => '<button type="button" class="detail-tag-btn" data-jump-tag="' + esc(t) + '">' + esc(t) + "</button>").join("") + "</div>" +
    diagram + graphic +
    (diagram || id === "e2" ? "" : imageHtml(n.image)) +
    complete +
    interactiveHost +
    relatedHtml(n) +
    '<div class="source">资料来源：' + esc(n.source) + "<br>完整正文来自已审校的知识库专题文稿；不同资料的表述差异保留在正文与审校记录中。旧版提要仅供对照。</div>";

  if (n.interactive) mountInteractiveWidget(n.interactive);
  $("#detailBody").querySelectorAll("[data-jump-tag]").forEach((btn) => {
    btn.onclick = () => {
      closeNote();
      queries.glossary = btn.dataset.jumpTag;
      $("#searchGlossary").value = btn.dataset.jumpTag;
      renderGlossary();
      setView("glossary");
    };
  });
  bindNoteCards();
  saveHistoryItem({ kind: "note", id: n.id, title: n.title });
  renderRecentHistory();
  setHash("#note=" + encodeURIComponent(n.id));
  showDetail();
}

function openModule(view) {
  const data = window.GUANDAO_KNOWLEDGE?.modules?.[view];
  const label = navItems.find((n) => n.id === view)?.name || "专题讲义";
  $("#detailType").textContent = "FULL KNOWLEDGE GUIDE · " + view.toUpperCase();
  if (!data) {
    $("#detailBody").innerHTML = "<h1>" + esc(label) + "</h1><p>完整讲义尚未加载。请刷新页面；原有知识卡仍可阅读。</p>";
    showDetail();
    return;
  }
  const toc = (data.toc || []).map((title, i) => '<button type="button" data-chapter="' + i + '">' + esc(title) + "</button>").join("");
  const diagramSelection =
    view === "branches"
      ? [["长生十二态 · 96格速查", "life"]]
      : view === "bagua"
      ? [["河图洛书", "river"], ["先后天八卦", "bagua"], ["八卦象意九宫", "imagery"], ["二十四山", "mountain"]]
      : [];
  const chartBlocks = diagramSelection
    .map(([t, key]) => '<details class="gd-detail"><summary>' + t + " · 已核PPT图表</summary>" + (window.GUANDAO_DIAGRAMS?.[key]?.() || "") + "</details>")
    .join("");
  $("#detailBody").innerHTML =
    '<div class="detailcat">完整专题讲义</div><h1>' + esc(label) + "</h1>" +
    '<div class="reader-status">本专题根据课程笔记与PPT整合；老师原话、个人感悟及待核事项按资料来源区分。尚未核实的部分明确标注。</div>' +
    (chartBlocks ? '<section><h2>知识图表速查（点击展开）</h2>' + chartBlocks + "</section>" : "") +
    '<nav class="chapter-toc" aria-label="章节目录">' + toc + "</nav>" +
    '<div class="reader-text">' + data.html + "</div>" +
    '<div class="source">整理边界：本讲义与仓库中的 Markdown 专题稿同步维护，不以推测补全未核实细节。</div>';

  saveHistoryItem({ kind: "module", id: view, title: label + " · 专题讲义" });
  renderRecentHistory();
  setHash("#module=" + encodeURIComponent(view));
  showDetail();
  const headings = [...document.querySelectorAll("#detailBody .reader-text h3")];
  document.querySelectorAll("[data-chapter]").forEach((button) => {
    button.onclick = () => {
      const target = headings[Number(button.dataset.chapter)];
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
  });
}

document.querySelectorAll("[data-full-module]").forEach((button) => {
  button.onclick = () => openModule(button.dataset.fullModule);
});

function openCourse(num) {
  num = String(num || "").trim();
  const matchedLesson = lessons.find((x) => x.n === num);
  if (matchedLesson) {
    saveHistoryItem({ kind: "course", id: matchedLesson.n, title: matchedLesson.title });
    renderRecentHistory();
    setHash("#course=" + encodeURIComponent(matchedLesson.n));
  }

  // Route lesson 03 before looking up the generic course list, so it can never fall through to another lesson renderer.
  if (num === "03") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 03";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第三课</div><h1>第三课｜天干地支与五行运行规律</h1><div class="lesson03-loading">正在载入第三课专属课堂资料……</div>';
    showDetail();
    if (typeof renderLesson03 === "function") Promise.resolve(renderLesson03()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第三课｜天干地支与五行运行规律</h1><p>第三课页面脚本尚未加载，请刷新页面。</p>";
    return;
  }
  if (["05", "06", "07", "08"].includes(num)) {
    const title = matchedLesson?.title || "课程资料";
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON " + num;
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第' + Number(num) + '课</div><h1>' + esc(title) + '</h1><div class="lesson03-loading">正在载入课程资料……</div>';
    showDetail();
    if (typeof renderLesson0508 === "function") {
      Promise.resolve(renderLesson0508(num)).then(() => requestAnimationFrame(updateReadingProgress));
    } else {
      $("#detailBody").innerHTML = '<h1>' + esc(title) + '</h1><p>课程页面脚本尚未加载，请刷新页面。</p>';
    }
    return;
  }
  if (num === "09") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 09";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第九课</div><h1>第九课｜易经：先后天八卦、梅花易数与四吉磁场</h1><div class="lesson03-loading">正在载入第九课专属课堂资料……</div>';
    showDetail();
    if (typeof renderLesson09 === "function") Promise.resolve(renderLesson09()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第九课｜易经：先后天八卦、梅花易数与四吉磁场</h1><p>第九课页面脚本尚未加载，请刷新页面。</p>";
    return;
  }
  if (num === "10") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 10";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十课</div><h1>第十课｜天地人、八宅磁场与三元命的应用</h1><div class="lesson03-loading">正在载入第十课专属课堂资料……</div>';
    showDetail();
    if (typeof renderLesson10 === "function") Promise.resolve(renderLesson10()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第十课｜天地人、八宅磁场与三元命的应用</h1><p>第十课页面脚本尚未加载，请刷新页面。</p>";
    return;
  }
  if (num === "11") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 11";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十一课</div><h1>第十一课｜五鬼、祸害、六煞磁场与应期调和</h1><div class="lesson03-loading">正在载入第十一课专属课堂资料……</div>';
    showDetail();
    if (typeof renderLesson11 === "function") Promise.resolve(renderLesson11()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第十一课｜五鬼、祸害、六煞磁场与应期调和</h1><p>第十一课页面脚本尚未加载，请刷新页面。</p>";
    return;
  }
  if (num === "12") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 12";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十二课</div><h1>第十二课｜七星化解、三场论与天地人同频共振</h1><div class="lesson03-loading">正在载入第十二课专属课堂资料……</div>';
    showDetail();
    if (typeof renderLesson12 === "function") Promise.resolve(renderLesson12()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第十二课｜七星化解、三场论与天地人同频共振</h1><p>第十二课页面脚本尚未加载，请刷新页面。</p>";
    return;
  }

  if (num === "13") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 13";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十三课</div><h1>第十三课｜化解方法、三场运用与四局制化</h1><div class="lesson03-loading">正在载入第十三课专属课堂资料……</div>';
    showDetail();
    if (typeof renderLesson13 === "function") Promise.resolve(renderLesson13()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第十三课｜化解方法、三场运用与四局制化</h1><p>第十三课页面脚本尚未加载，请刷新页面。</p>";
    return;
  }
  if (num === "14") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 14";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十四课</div><h1>第十四课｜造吉星与锁凶星</h1><div class="lesson03-loading">正在载入第十四课专属课堂资料……</div>';
    showDetail();
    if (typeof renderLesson14 === "function") Promise.resolve(renderLesson14()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第十四课｜造吉星与锁凶星</h1><p>第十四课页面脚本尚未加载，请刷新页面。</p>";
    return;
  }
  if (num === "15") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 15";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十五课</div><h1>第十五课｜化煞：先避凶，再化煞</h1><div class="lesson03-loading">正在载入第十五课专属课堂资料……</div>';
    showDetail();
    if (typeof renderLesson15 === "function") Promise.resolve(renderLesson15()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第十五课｜化煞：先避凶，再化煞</h1><p>第十五课页面脚本尚未加载，请刷新页面。</p>";
    return;
  }

  if (num === "16") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 16";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十六课</div><h1>第十六课｜补宫补角与中药风水</h1><div class="lesson03-loading">正在载入第十六课课堂资料……</div>';
    showDetail();
    if (typeof renderLesson16 === "function") Promise.resolve(renderLesson16()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<h1>第十六课｜补宫补角与中药风水</h1><p>课程页面脚本尚未加载，请刷新页面。</p>";
    return;
  }

  if (num === "17") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 17";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十七课</div><h1>第十七课｜先后天论断、房气补充与人场调和</h1><div class="lesson03-loading">正在载入课程资料……</div>';
    showDetail();
    if (typeof renderLesson17 === "function") Promise.resolve(renderLesson17()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<p>课程页面脚本尚未加载，请刷新页面。</p>";
    return;
  }
  if (num === "18") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 18";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十八课</div><h1>第十八课｜数字能量、手机号论断与偷天药王阵</h1><div class="lesson03-loading">正在载入课程资料……</div>';
    showDetail();
    if (typeof renderLesson18 === "function") Promise.resolve(renderLesson18()).then(() => requestAnimationFrame(updateReadingProgress));
    else $("#detailBody").innerHTML = "<p>课程页面脚本尚未加载，请刷新页面。</p>";
    return;
  }

  if (num === "19") {
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 19";
    $("#detailBody").innerHTML = '<div class="detailcat">课程档案 · 第十九课</div><h1>第十九课｜催财、催桃花与体系总结</h1><div class="lesson03-loading">正在载入课程资料……</div>';
    showDetail();
    if (typeof renderLesson19 === "function") { renderLesson19(); requestAnimationFrame(updateReadingProgress); }
    else $("#detailBody").innerHTML = "<p>课程页面脚本尚未加载，请刷新页面。</p>";
    return;
  }

  const l = matchedLesson;
  if (!l) return;
  if (num === "02") {
    const data = window.GUANDAO_KNOWLEDGE?.modules?.foundation;
    if (!data) {
      $("#detailBody").innerHTML = "<h1>第二课《阴阳之本》</h1><p>课程正文暂未加载，请刷新页面后重试。</p>";
      showDetail();
      return;
    }
    const template = document.createElement("template");
    template.innerHTML = data.html;
    const root = template.content;
    const intro = root.querySelector("blockquote");
    const chapters = [];
    const h3s = [...root.querySelectorAll("h3")];
    h3s.forEach((heading) => {
      const nodes = [];
      let node = heading.nextSibling;
      while (node && !(node.nodeType === 1 && node.tagName === "H3")) {
        nodes.push(node.cloneNode(true));
        node = node.nextSibling;
      }
      chapters.push({ title: heading.textContent.trim(), nodes });
    });
    const chapter = (prefix) => chapters.find((x) => x.title.startsWith(prefix));
    const pptFigure = (slide, caption) => {
      const src = "images/lesson02-slide-" + slide + ".webp";
      return '<figure class="lesson-figure"><a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" loading="lazy" decoding="async" alt="第二课原始PPT第' + slide + "页：" + esc(caption) + '"></a><figcaption>原始PPT第' + slide + "页 · " + esc(caption) + '</figcaption><div class="lesson-figure-note">保留课件原图 · 点击图片可单独放大</div></figure>';
    };
    const renderNested = (nodes) => {
      const holder = document.createElement("div");
      let current = null;
      nodes.forEach((node) => {
        if (node.nodeType === 1 && node.tagName === "H4") {
          const details = document.createElement("details");
          details.className = "lesson-subtopic";
          const summary = document.createElement("summary");
          summary.textContent = node.textContent.trim();
          const body = document.createElement("div");
          body.className = "lesson-subtopic-body reader-text";
          details.appendChild(summary);
          details.appendChild(body);
          holder.appendChild(details);
          current = body;
        } else {
          const clone = node.cloneNode(true);
          if (current) current.appendChild(clone);
          else holder.appendChild(clone);
        }
      });
      return holder.innerHTML;
    };
    const partDefs = [
      { title: "阴阳之本：表现与支撑", desc: "阴阳定义、阴阳互根、书写案例与调香感悟", chapters: ["二、阴与阳的总体概念"] },
      { title: "太极：三个特性与根本含义", desc: "阴阳对应、此消彼长、阴阳互根及课堂运用", chapters: ["三、太极的三个特性与根本含义"] },
      { title: "三才：天、地、人", desc: "三才概念、宇宙全息律与天时地利人和", chapters: ["四、三才：天、地、人"] },
      { title: "四象：自然四时与生命阶段", desc: "四象对应、两个火车头、自然意义与人为意义", chapters: ["五、四象：自然四时与生命阶段"] },
      { title: "五行：概念、象意与生克", desc: "五行基本象意、土的转化、水的五行取象、相生五种感觉与相克课堂补充", chapters: ["六、五行：概念与五种基本象意", "七、五行相生：五种感觉", "八、五行相克：课堂理解"] }
    ];
    const parts = partDefs
      .map((p, i) => {
        const selected = p.chapters.map(chapter).filter(Boolean);
        const body = selected
          .map((ch) => {
            const title = ch.title.replace(/^[一二三四五六七八九十]+、/, "");
            if (selected.length > 1) return '<details class="lesson-subtopic lesson-subtopic-major"><summary>' + esc(title) + '</summary><div class="lesson-subtopic-body reader-text">' + renderNested(ch.nodes) + "</div></details>";
            return renderNested(ch.nodes);
          })
          .join("");
        const visual = guandaoCourseFigures(GUANDAO_LESSON02_FIGURES[i]) + (i === 4 ? pptFigure("05", "五行生克与八卦太极、先后天八卦与二十四山") : "");
        return '<details class="lesson-part" id="lesson-part-' + i + '"><summary><span class="lesson-part-title">' + String(i + 1).padStart(2, "0") + " · " + esc(p.title) + '</span><span class="lesson-part-summary">' + esc(p.desc) + '</span></summary><div class="lesson-part-body reader-text">' + body + visual + "</div></details>";
      })
      .join("");
    const evolution = chapter("一、易理演化主线");
    const appendix = [chapter("九、易理根基的知识关联"), chapter("十、来源与边界")].filter(Boolean);
    const evolutionHtml = evolution ? '<details class="lesson-appendix"><summary>课件补充：易理演化主线与原句</summary><div class="reader-text">' + renderNested(evolution.nodes) + pptFigure("03", "无极、太极、两仪、四象与八卦") + "</div></details>" : "";
    const appendixHtml = appendix.map((ch) => '<details class="lesson-subtopic"><summary>' + esc(ch.title.replace(/^[一二三四五六七八九十]+、/, "")) + '</summary><div class="lesson-subtopic-body reader-text">' + renderNested(ch.nodes) + "</div></details>").join("");
    const relatedFiguresHtml = '<details class="lesson-appendix"><summary>课件延伸图示：河图洛书与八卦象意（PPT第4、6页）</summary>' + pptFigure("04", "河图洛书与先天、后天八卦") + pptFigure("06", "八卦象意九宫图") + "</details>";
    const introHtml = intro ? '<div class="lesson-source-intro">' + intro.innerHTML + "</div>" : "";
    const originalMindmap = '<figure class="lesson-figure lesson-original-map"><a href="images/lesson02-original-mindmap.jpg" target="_blank" rel="noopener"><img src="images/lesson02-original-mindmap.jpg" loading="lazy" decoding="async" alt="第二课《阴阳之本》原始幕布思维导图" onerror="this.closest(\'.lesson-figure\').classList.add(\'asset-missing\')"></a><figcaption>原始幕布导图 · 第二课《阴阳之本》</figcaption><div class="lesson-figure-note">保留原版结构 · 点击图片可放大查看</div><div class="lesson-asset-missing">原版导图图片资源待上传至网站 images 目录。</div></figure>';
    const mapLabels = [["阴阳", "表现与支撑"], ["太极", "三个特性"], ["三才", "天地人"], ["四象", "四时与生命"], ["五行", "概念与生克"]];
    const mapHtml = mapLabels.map((x, i) => '<button type="button" data-open-part="' + i + '"><b>0' + (i + 1) + "</b><span>" + x[0] + "</span><small>" + x[1] + "</small></button>").join("");
    $("#detailType").textContent = "COURSE ARCHIVE · LESSON 02";
    $("#detailBody").innerHTML =
      '<div class="detailcat">课程档案 · 第二课</div><h1>第二课《阴阳之本》</h1><div class="summary">从阴阳本义出发，经太极、三才、四象，进入五行的概念、象意与生克。先看完整框架，再按需展开每个知识点。</div>' +
      introHtml + originalMindmap +
      '<section class="lesson-framework"><div class="lesson-evolution"><div class="lesson-evolution-label">课件演化主线</div><div class="lesson-flow"><span>无极</span><i>→</i><span>太极</span><i>→</i><span>两仪</span><i>→</i><span>四象</span><i>→</i><span>八卦</span></div>' + evolutionHtml +
      '</div><h2>本课五个核心部分</h2><nav class="lesson-map" aria-label="第二课知识框架">' + mapHtml + '</nav><div class="lesson-parts">' + parts + "</div><h2>本课核心知识结构</h2>" +
      guandaoCourseFigure(GUANDAO_LESSON02_OVERVIEW) +
      '<details class="lesson-appendix"><summary>补充资料：知识关联与来源边界</summary>' + appendixHtml + "</details>" +
      relatedFiguresHtml +
      '</section><div class="source">整理依据：第二课《阴阳之本》课堂笔记与作业、易理基础知识卡PPT第3—6页。除“调香与阴阳”外，本课其余知识、案例与解释均按老师课堂内容归档。原始幕布导图作为原版资料单独展示，文字章节用于阅读、搜索与知识关联；对应PPT原图继续保留。</div>';
    document.querySelectorAll("[data-open-part]").forEach((button) => {
      button.onclick = () => {
        const target = $("#lesson-part-" + button.dataset.openPart);
        if (target) {
          target.open = true;
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
    });
    showDetail();
    return;
  }

  const related = (l.notes || []).map((id) => notes.find((n) => n.id === id)).filter(Boolean);
  if (typeof renderPartialCourse === "function" && renderPartialCourse(l, related)) return;
  const content = related.length
    ? '<section><h2>本课知识内容</h2><div class="course-related">' + related.map((r) => cardHtml(r)).join("") + "</div></section>"
    : '<section><h2>资料状态</h2><p>目前尚无可核实的课堂笔记，待补充资料后再整理，不以其他课程内容代替。</p></section>';
  $("#detailType").textContent = "COURSE ARCHIVE · LESSON " + l.n;
  $("#detailBody").innerHTML =
    '<div class="detailcat">课程档案 · 第' + Number(l.n) + "课</div><h1>" + esc(l.title) + '</h1><div class="summary">' + esc(l.summary) + "</div>" + content +
    '<div class="source">整理方式：本页展示可直接阅读的文字笔记与知识条目，不展示原始思维导图。每个知识条目保留对应课程来源。</div>';
  bindNoteCards();
  showDetail();
}

function closeNote(opts = {}) {
  $("#overlay").hidden = true;
  document.body.style.overflow = "";
  if (!opts.skipHash) setHash("#" + activeView);
}

// Interactive Atlas view
function renderAtlas(tab = activeAtlasTab) {
  activeAtlasTab = tab;
  const stage = $("#atlasStage");
  if (!stage || !window.GUANDAO_ATLAS) return;
  document.querySelectorAll("[data-atlas-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.atlasTab === tab);
  });
  if (tab === "compass") window.GUANDAO_ATLAS.mountCompass(stage, 180);
  else if (tab === "branches") window.GUANDAO_ATLAS.mountBranches(stage, "branches");
  else if (tab === "bagua") window.GUANDAO_ATLAS.mountBaguaCompare(stage);
  else if (tab === "timing") window.GUANDAO_TIMING?.mount(stage);
  if (tab === "timing") setHash("#atlas=timing");
  else if (window.location.hash === "#atlas=timing") setHash("#atlas");
}

function openAtlas(tab) {
  activeAtlasTab = tab || "compass";
  closeNote({ skipHash: true });
  setView("atlas");
  if (activeAtlasTab === "timing") setHash("#atlas=timing");
}

// Global Search Modal (Ctrl+K / header button)
function ensureCourseSearchIndex() {
  if (courseIndexPromise) return courseIndexPromise;
  const targets = lessons.filter((l) => l.mdFile);
  courseIndexPromise = Promise.all(
    targets.map((l) =>
      fetch(l.mdFile)
        .then((r) => (r.ok ? r.text() : ""))
        .then((txt) => {
          courseTextCache[l.n] = txt.replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/[#*`>|_-]+/g, " ");
        })
        .catch(() => {})
    )
  );
  return courseIndexPromise;
}

function renderGlobalSearchResults() {
  const input = $("#globalSearchInput");
  const body = $("#globalSearchResults");
  if (!input || !body) return;
  const q = input.value.trim();
  const lower = q.toLowerCase();

  if (!q) {
    const hot = ["太极", "阴阳", "河图", "二十四山", "十二地支", "地支藏干", "长生十二态", "大游年歌", "天心位", "三元命", "三场论"];
    body.innerHTML =
      '<div class="gs-empty-hint">输入关键词即可同时检索 <strong>知识条目</strong>、<strong>课程讲义</strong> 与 <strong>热门术语</strong>。</div>' +
      '<div class="gs-hot-label">常用检索词</div>' +
      '<div class="term-cloud">' + hot.map((t) => '<button type="button" data-gs-pick="' + esc(t) + '">' + esc(t) + "</button>").join("") + "</div>";
    body.querySelectorAll("[data-gs-pick]").forEach((btn) => {
      btn.onclick = () => {
        input.value = btn.dataset.gsPick;
        renderGlobalSearchResults();
      };
    });
    return;
  }

  const noteHits = notes.filter((n) => noteSearchText(n).includes(lower)).slice(0, 10);
  const courseHits = searchCourses(q).slice(0, 6);
  const termHits = glossary.filter((t) => t.toLowerCase().includes(lower)).slice(0, 12);

  if (!noteHits.length && !courseHits.length && !termHits.length) {
    body.innerHTML = '<div class="empty">没有找到与“' + esc(q) + '”相关的知识条目或课程记录。</div>';
    return;
  }

  let html = "";
  if (termHits.length) {
    html += '<div class="gs-group"><div class="gs-group-title">匹配术语</div><div class="gs-pills">' +
      termHits.map((t) => '<button type="button" class="chip" data-gs-term="' + esc(t) + '">' + highlightText(t, q) + "</button>").join("") +
      "</div></div>";
  }
  if (noteHits.length) {
    html += '<div class="gs-group"><div class="gs-group-title">知识条目（' + noteHits.length + '）</div><div class="gs-list">' +
      noteHits.map((n) => {
        const plain = (window.GUANDAO_KNOWLEDGE?.cards?.[n.id]?.search || n.summary);
        return '<button type="button" class="gs-item" data-gs-note="' + n.id + '"><div class="gs-item-top"><span>' + esc(n.group) + "</span><small>" + esc(n.tags.slice(0, 3).join(" · ")) + "</small></div><strong>" + highlightText(n.title, q) + "</strong><p>" + highlightText(snippetAround(plain, q), q) + "</p></button>";
      }).join("") +
      "</div></div>";
  }
  if (courseHits.length) {
    html += '<div class="gs-group"><div class="gs-group-title">课程档案（' + courseHits.length + '）</div><div class="gs-list">' +
      courseHits.map(({ lesson, snippet }) =>
        '<button type="button" class="gs-item" data-gs-course="' + lesson.n + '"><div class="gs-item-top"><span>课程第 ' + esc(lesson.n) + " 课</span></div><strong>" + highlightText(lesson.title, q) + "</strong><p>" + highlightText(snippet, q) + "</p></button>"
      ).join("") +
      "</div></div>";
  }

  body.innerHTML = html;
  body.querySelectorAll("[data-gs-note]").forEach((btn) => {
    btn.onclick = () => { closeGlobalSearch(); openNote(btn.dataset.gsNote); };
  });
  body.querySelectorAll("[data-gs-course]").forEach((btn) => {
    btn.onclick = () => { closeGlobalSearch(); openCourse(btn.dataset.gsCourse); };
  });
  body.querySelectorAll("[data-gs-term]").forEach((btn) => {
    btn.onclick = () => {
      closeGlobalSearch();
      queries.glossary = btn.dataset.gsTerm;
      $("#searchGlossary").value = btn.dataset.gsTerm;
      renderGlossary();
      setView("glossary");
    };
  });
}

function openGlobalSearch(initialQuery = "") {
  const modal = $("#globalSearchModal");
  if (!modal) return;
  modal.hidden = false;
  ensureCourseSearchIndex().then(() => {
    if ($("#globalSearchInput")?.value.trim()) renderGlobalSearchResults();
  });
  const input = $("#globalSearchInput");
  if (input) {
    if (initialQuery) input.value = initialQuery;
    renderGlobalSearchResults();
    setTimeout(() => input.focus(), 20);
  }
}

function closeGlobalSearch() {
  const modal = $("#globalSearchModal");
  if (modal) modal.hidden = true;
}

function setupSearch(view, input) {
  $(input).addEventListener("input", (e) => {
    queries[view] = e.target.value;
    renderCategory(view);
  });
}

function applyHashRoute() {
  const raw = decodeURIComponent((window.location.hash || "").replace(/^#/, ""));
  if (!raw) return;
  if (raw === "atlas=timing") {
    closeNote({ skipHash: true });
    activeAtlasTab = "timing";
    setView("atlas", { skipHash: true });
    return;
  }
  if (raw.startsWith("note=")) {
    openNote(raw.slice(5));
    return;
  }
  if (raw.startsWith("course=")) {
    openCourse(raw.slice(7));
    return;
  }
  if (raw.startsWith("module=")) {
    openModule(raw.slice(7));
    return;
  }
  if (navItems.some((item) => item.id === raw)) {
    closeNote({ skipHash: true });
    setView(raw, { skipHash: true });
  }
}

function renderAllKeepState() {
  const tasks = [
    ["导航", renderNav],
    ["总览", renderHome],
    ["易理根基", () => renderCategory("foundation")],
    ["干支与历法", () => renderCategory("branches")],
    ["卦象与方位", () => renderCategory("bagua")],
    ["风水门派", () => renderCategory("schools")],
    ["阳宅实操", () => renderCategory("yangzhai")],
    ["课程笔记", renderCourses],
    ["术语索引", renderGlossary]
  ];
  for (const [label, run] of tasks) {
    try { run(); } catch (error) { console.error("页面模块异常：" + label, error); }
  }
}

function init() {
  document.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => setView(b.dataset.go)));
  document.querySelectorAll("[data-open-atlas]").forEach((b) => (b.onclick = () => openAtlas(b.dataset.openAtlas)));
  document.querySelectorAll("[data-atlas-tab]").forEach((b) => (b.onclick = () => renderAtlas(b.dataset.atlasTab)));

  $("#homeSearch").addEventListener("submit", (event) => {
    event.preventDefault();
    const query = $("#homeSearchInput").value.trim();
    if (!query) return;
    queries.glossary = query;
    $("#searchGlossary").value = query;
    ensureCourseSearchIndex().then(renderGlossary);
    renderGlossary();
    setView("glossary");
    $("#searchGlossary").focus({ preventScroll: true });
  });

  $("#menuBtn").onclick = () => {
    const opened = $("#layout").classList.toggle("menu-open");
    $("#menuBtn").setAttribute("aria-expanded", opened ? "true" : "false");
  };
  $("#menuBackdrop")?.addEventListener("click", closeMobileMenu);

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open-course]");
    if (!button) return;
    event.preventDefault();
    openCourse(button.dataset.openCourse);
  });

  $("#back").onclick = () => closeNote();
  $("#overlay").onclick = (e) => { if (e.target === $("#overlay")) closeNote(); };
  $(".detail")?.addEventListener("scroll", updateReadingProgress, { passive: true });
  $("#detailTopBtn")?.addEventListener("click", () => $(".detail")?.scrollTo({ top: 0, behavior: "smooth" }));
  document.querySelectorAll("[data-font-size]").forEach((btn) => {
    btn.addEventListener("click", () => applyFontSizePref(btn.dataset.fontSize));
  });

  $("#globalSearchBtn")?.addEventListener("click", () => openGlobalSearch());
  $("#globalSearchClose")?.addEventListener("click", closeGlobalSearch);
  $("#globalSearchModal")?.addEventListener("click", (e) => {
    if (e.target === $("#globalSearchModal")) closeGlobalSearch();
  });
  $("#globalSearchInput")?.addEventListener("input", renderGlobalSearchResults);

  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    const editing = tag === "INPUT" || tag === "TEXTAREA" || document.activeElement?.isContentEditable;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openGlobalSearch();
      return;
    }
    if (e.key === "/" && !editing && $("#overlay").hidden && $("#globalSearchModal")?.hidden) {
      e.preventDefault();
      openGlobalSearch();
      return;
    }
    if (e.key === "Escape") {
      if ($("#globalSearchModal") && !$("#globalSearchModal").hidden) { closeGlobalSearch(); return; }
      if (!$("#overlay").hidden) { closeNote(); return; }
      closeMobileMenu();
    }
  });

  setupSearch("foundation", "#searchFoundation");
  setupSearch("branches", "#searchBranches");
  setupSearch("bagua", "#searchBagua");
  setupSearch("schools", "#searchSchools");
  setupSearch("yangzhai", "#searchYangzhai");
  $("#searchGlossary").addEventListener("input", (e) => {
    queries.glossary = e.target.value;
    ensureCourseSearchIndex().then(renderGlossary);
    renderGlossary();
  });

  window.addEventListener("hashchange", applyHashRoute);

  renderAllKeepState();
  applyHashRoute();

  // Warm up course markdown index during browser idle time without affecting initial load
  if ("requestIdleCallback" in window) {
    requestIdleCallback(() => ensureCourseSearchIndex(), { timeout: 3000 });
  } else {
    setTimeout(() => ensureCourseSearchIndex(), 1500);
  }
}

init();
