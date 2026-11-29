/* 观道 · 交互式国学图谱（罗盘二十四山、干支关系图盘、先后天八卦对照）
 * 严格遵循课程方位约定（默认上南下北、左东右西）与资料审校边界。 */
window.GUANDAO_ATLAS = (function () {
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  const PALACES = [
    {
      id: "kan",
      name: "坎宫",
      trigram: "坎",
      symbol: "☵",
      dir: "正北",
      kind: "四正位",
      element: "水",
      luoshu: 1,
      centerDeg: 0,
      range: "337.5° - 22.5°",
      mountains: ["壬", "子", "癸"],
      nature: "水 · 陷 · 冬 · 二儿子 · 肾/膀胱",
      note: "子位正北属阳水，对应十一月与北方玄武宿区。"
    },
    {
      id: "gen",
      name: "艮宫",
      trigram: "艮",
      symbol: "☶",
      dir: "东北",
      kind: "四隅位",
      element: "土",
      luoshu: 8,
      centerDeg: 45,
      range: "22.5° - 67.5°",
      mountains: ["丑", "艮", "寅"],
      nature: "阳土 · 止 · 山 · 小儿子 · 脾",
      note: "课程提示四隅 45° 附近上下 7.5°（37.5°—52.5°）须重点校准。"
    },
    {
      id: "zhen",
      name: "震宫",
      trigram: "震",
      symbol: "☳",
      dir: "正东",
      kind: "四正位",
      element: "木",
      luoshu: 3,
      centerDeg: 90,
      range: "67.5° - 112.5°",
      mountains: ["甲", "卯", "乙"],
      nature: "阳木 · 动 · 春 · 雷 · 胆",
      note: "四正位之一，正东 90°；课件原图正东宫由上到下写乙、卯、甲。"
    },
    {
      id: "xun",
      name: "巽宫",
      trigram: "巽",
      symbol: "☴",
      dir: "东南",
      kind: "四隅位",
      element: "木",
      luoshu: 4,
      centerDeg: 135,
      range: "112.5° - 157.5°",
      mountains: ["辰", "巽", "巳"],
      nature: "阴木 · 入 · 风 · 长女 · 肝",
      note: "课程提示四隅 135° 附近上下 7.5°（127.5°—142.5°）须重点校准。"
    },
    {
      id: "li",
      name: "离宫",
      trigram: "离",
      symbol: "☲",
      dir: "正南",
      kind: "四正位",
      element: "火",
      luoshu: 9,
      centerDeg: 180,
      range: "157.5° - 202.5°",
      mountains: ["丙", "午", "丁"],
      nature: "火 · 丽 · 夏 · 二女儿 · 心/小肠",
      note: "传统风水图以上方为南（180°），与现代地图方向相反。"
    },
    {
      id: "kun",
      name: "坤宫",
      trigram: "坤",
      symbol: "☷",
      dir: "西南",
      kind: "四隅位",
      element: "土",
      luoshu: 2,
      centerDeg: 225,
      range: "202.5° - 247.5°",
      mountains: ["未", "坤", "申"],
      nature: "阴土 · 顺 · 地 · 老母亲 · 胃",
      note: "课程提示四隅 225° 附近上下 7.5°（217.5°—232.5°）须重点校准。"
    },
    {
      id: "dui",
      name: "兑宫",
      trigram: "兑",
      symbol: "☱",
      dir: "正西",
      kind: "四正位",
      element: "金",
      luoshu: 7,
      centerDeg: 270,
      range: "247.5° - 292.5°",
      mountains: ["庚", "酉", "辛"],
      nature: "阴金 · 说 · 秋 · 泽 · 肺",
      note: "四正位之一，正西 270°，卦象能量较为纯粹。"
    },
    {
      id: "qian",
      name: "乾宫",
      trigram: "乾",
      symbol: "☰",
      dir: "西北",
      kind: "四隅位",
      element: "金",
      luoshu: 6,
      centerDeg: 315,
      range: "292.5° - 337.5°",
      mountains: ["戌", "乾", "亥"],
      nature: "阳金 · 健 · 天 · 老父亲 · 大肠",
      note: "课程提示四隅 315° 附近上下 7.5°（307.5°—322.5°）须重点校准。"
    }
  ];

  // Clockwise 24 Mountains starting at 337.5° (壬)
  const MOUNTAINS_24 = [
    ["壬", "kan", 345], ["子", "kan", 0], ["癸", "kan", 15],
    ["丑", "gen", 30], ["艮", "gen", 45], ["寅", "gen", 60],
    ["甲", "zhen", 75], ["卯", "zhen", 90], ["乙", "zhen", 105],
    ["辰", "xun", 120], ["巽", "xun", 135], ["巳", "xun", 150],
    ["丙", "li", 165], ["午", "li", 180], ["丁", "li", 195],
    ["未", "kun", 210], ["坤", "kun", 225], ["申", "kun", 240],
    ["庚", "dui", 255], ["酉", "dui", 270], ["辛", "dui", 285],
    ["戌", "qian", 300], ["乾", "qian", 315], ["亥", "qian", 330]
  ];

  const ELEMENT_COLORS = {
    木: "#2d6a4f",
    火: "#b55244",
    土: "#9f7f44",
    金: "#7c7258",
    水: "#3b6588"
  };

  const BRANCHES = [
    { name: "子", animal: "鼠", month: "十一月", time: "23—1点", element: "水", yinyang: "阳", hidden: "癸（本气）" },
    { name: "丑", animal: "牛", month: "十二月", time: "1—3点", element: "土", yinyang: "阴", hidden: "己（本气）、癸（中气）、辛（余气）" },
    { name: "寅", animal: "虎", month: "一月", time: "3—5点", element: "木", yinyang: "阳", hidden: "甲（本气）、丙（中气）、戊（余气）" },
    { name: "卯", animal: "兔", month: "二月", time: "5—7点", element: "木", yinyang: "阴", hidden: "乙（本气）" },
    { name: "辰", animal: "龙", month: "三月", time: "7—9点", element: "土", yinyang: "阳", hidden: "戊（本气）、乙（中气）、癸（余气）" },
    { name: "巳", animal: "蛇", month: "四月", time: "9—11点", element: "火", yinyang: "阴", hidden: "丙（本气）、戊（中气）、庚（余气）" },
    { name: "午", animal: "马", month: "五月", time: "11—13点", element: "火", yinyang: "阳", hidden: "丁（本气）、己（中气）" },
    { name: "未", animal: "羊", month: "六月", time: "13—15点", element: "土", yinyang: "阴", hidden: "己（本气）、丁（中气）、乙（余气）" },
    { name: "申", animal: "猴", month: "七月", time: "15—17点", element: "金", yinyang: "阳", hidden: "庚（本气）、壬（中气）、戊（余气）" },
    { name: "酉", animal: "鸡", month: "八月", time: "17—19点", element: "金", yinyang: "阴", hidden: "辛（本气）" },
    { name: "戌", animal: "狗", month: "九月", time: "19—21点", element: "土", yinyang: "阳", hidden: "戊（本气）、辛（中气）、丁（余气）" },
    { name: "亥", animal: "猪", month: "十月", time: "21—23点", element: "水", yinyang: "阴", hidden: "壬（本气）、甲（中气）" }
  ];

  const BRANCH_REL = {
    sixCombine: [
      { pair: ["子", "丑"], label: "子丑合" },
      { pair: ["寅", "亥"], label: "寅亥合" },
      { pair: ["卯", "戌"], label: "卯戌合" },
      { pair: ["辰", "酉"], label: "辰酉合" },
      { pair: ["巳", "申"], label: "巳申合" },
      { pair: ["午", "未"], label: "午未合" }
    ],
    threeCombine: [
      { group: ["申", "子", "辰"], label: "申子辰三合水局（生·旺·墓）" },
      { group: ["亥", "卯", "未"], label: "亥卯未三合木局（生·旺·墓）" },
      { group: ["寅", "午", "戌"], label: "寅午戌三合火局（生·旺·墓）" },
      { group: ["巳", "酉", "丑"], label: "巳酉丑三合金局（生·旺·墓）" }
    ],
    threeMeet: [
      { group: ["寅", "卯", "辰"], label: "寅卯辰三会东方木局" },
      { group: ["巳", "午", "未"], label: "巳午未三会南方火局" },
      { group: ["申", "酉", "戌"], label: "申酉戌三会西方金局" },
      { group: ["亥", "子", "丑"], label: "亥子丑三会北方水局" }
    ],
    sixClash: [
      { pair: ["子", "午"], label: "子午冲" },
      { pair: ["丑", "未"], label: "丑未冲" },
      { pair: ["寅", "申"], label: "寅申冲" },
      { pair: ["卯", "酉"], label: "卯酉冲" },
      { pair: ["辰", "戌"], label: "辰戌冲" },
      { pair: ["巳", "亥"], label: "巳亥冲" }
    ],
    sixHarm: [
      { pair: ["丑", "午"], label: "丑午害（白马怕青牛）" },
      { pair: ["子", "未"], label: "子未害（羊鼠相交一旦休）" },
      { pair: ["寅", "巳"], label: "寅巳害（蛇虎婚配如刀锉）" },
      { pair: ["卯", "辰"], label: "卯辰害（兔见龙王泪交流）" },
      { pair: ["酉", "戌"], label: "酉戌害（金鸡玉犬难躲避）" },
      { pair: ["申", "亥"], label: "申亥害（猪与猿猴不到头）" }
    ],
    punishment: [
      { group: ["子", "卯"], label: "子卯相刑（无礼之刑）" },
      { group: ["丑", "戌", "未"], label: "丑戌未相刑（持势之刑）" },
      { group: ["寅", "巳", "申"], label: "寅巳申相刑（无恩之刑）" },
      { group: ["辰"], label: "辰辰自刑", self: true },
      { group: ["午"], label: "午午自刑", self: true },
      { group: ["酉"], label: "酉酉自刑", self: true },
      { group: ["亥"], label: "亥亥自刑", self: true }
    ],
    sixBreak: [
      { pair: ["子", "酉"], label: "子酉破" },
      { pair: ["丑", "辰"], label: "丑辰破" },
      { pair: ["寅", "亥"], label: "寅亥破" },
      { pair: ["卯", "午"], label: "卯午破" },
      { pair: ["巳", "申"], label: "巳申破" },
      { pair: ["未", "戌"], label: "未戌破" }
    ]
  };

  const STEMS = [
    { name: "甲", yinyang: "阳", element: "木", dir: "正东", combine: "己", combineDesc: "甲己合土（中正之合）", clash: "庚", clashDesc: "甲庚冲（阳金克阳木）" },
    { name: "乙", yinyang: "阴", element: "木", dir: "正东", combine: "庚", combineDesc: "乙庚合金（仁义之合）", clash: "辛", clashDesc: "乙辛冲（阴金克阴木）" },
    { name: "丙", yinyang: "阳", element: "火", dir: "正南", combine: "辛", combineDesc: "丙辛合水（威压之合）", clash: "壬", clashDesc: "丙壬冲（阳水克阳火）" },
    { name: "丁", yinyang: "阴", element: "火", dir: "正南", combine: "壬", combineDesc: "丁壬合木（淫荡之合）", clash: "癸", clashDesc: "丁癸冲（阴水克阴火）" },
    { name: "戊", yinyang: "阳", element: "土", dir: "中央", combine: "癸", combineDesc: "戊癸合火（无情之合）", clash: null, clashDesc: "戊己居中央，无对应冲位" },
    { name: "己", yinyang: "阴", element: "土", dir: "中央", combine: "甲", combineDesc: "甲己合土（中正之合）", clash: null, clashDesc: "戊己居中央，无对应冲位" },
    { name: "庚", yinyang: "阳", element: "金", dir: "正西", combine: "乙", combineDesc: "乙庚合金（仁义之合）", clash: "甲", clashDesc: "甲庚冲（阳金克阳木）" },
    { name: "辛", yinyang: "阴", element: "金", dir: "正西", combine: "丙", combineDesc: "丙辛合水（威压之合）", clash: "乙", clashDesc: "乙辛冲（阴金克阴木）" },
    { name: "壬", yinyang: "阳", element: "水", dir: "正北", combine: "丁", combineDesc: "丁壬合木（淫荡之合）", clash: "丙", clashDesc: "丙壬冲（阳水克阳火）" },
    { name: "癸", yinyang: "阴", element: "水", dir: "正北", combine: "戊", combineDesc: "戊癸合火（无情之合）", clash: "丁", clashDesc: "丁癸冲（阴水克阴火）" }
  ];

  function normDeg(deg) {
    return ((Number(deg) % 360) + 360) % 360;
  }

  function lookupByDegree(deg) {
    const d = normDeg(deg);
    const idx = Math.floor(normDeg(d + 22.5) / 15);
    const m = MOUNTAINS_24[idx];
    const palace = PALACES.find((p) => p.id === m[1]);
    const nearCorner = [45, 135, 225, 315].find((c) => {
      const diff = Math.abs(d - c);
      return Math.min(diff, 360 - diff) <= 7.5;
    });
    return { deg: d, mountain: m[0], palace, nearCorner };
  }

  function polar(cx, cy, r, screenDeg) {
    // screenDeg: 0 = top (12 o'clock), clockwise
    const rad = ((screenDeg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }

  function sectorPath(cx, cy, rIn, rOut, startScreenDeg, endScreenDeg) {
    const [x1, y1] = polar(cx, cy, rOut, startScreenDeg);
    const [x2, y2] = polar(cx, cy, rOut, endScreenDeg);
    const [x3, y3] = polar(cx, cy, rIn, endScreenDeg);
    const [x4, y4] = polar(cx, cy, rIn, startScreenDeg);
    const large = endScreenDeg - startScreenDeg > 180 ? 1 : 0;
    return [
      `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
      `A ${rOut} ${rOut} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
      `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
      `A ${rIn} ${rIn} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
      "Z"
    ].join(" ");
  }

  function mountCompass(container, initialDeg = 180) {
    if (!container) return;
    const state = {
      deg: normDeg(initialDeg),
      traditionTopSouth: true
    };

    function render() {
      const offset = state.traditionTopSouth ? 180 : 0;
      const toScreen = (d) => normDeg(d + offset);
      const info = lookupByDegree(state.deg);
      const cx = 210, cy = 210;

      // 8 Palace sectors
      const palaceSlices = PALACES.map((p) => {
        const start = toScreen(p.centerDeg - 22.5);
        const end = start + 45;
        const active = info.palace.id === p.id;
        const mid = start + 22.5;
        const [tx, ty] = polar(cx, cy, 114, mid);
        const [ex, ey] = polar(cx, cy, 74, mid);
        const elColor = ELEMENT_COLORS[p.element] || "#2d5b4d";
        return `
          <g class="gd-c-slice ${active ? "is-active" : ""}" data-c-deg="${p.centerDeg}" role="button" tabindex="0" aria-label="${esc(p.name)} ${esc(p.dir)}">
            <path d="${sectorPath(cx, cy, 92, 138, start, end)}" fill="${active ? "#173e37" : "#faf7ef"}" stroke="#b99b62" stroke-width="${active ? 1.8 : 1}"/>
            <path d="${sectorPath(cx, cy, 56, 92, start, end)}" fill="${active ? "#244f43" : "#f1ecdf"}" stroke="#d5c6a7" stroke-width="0.9"/>
            <text x="${tx.toFixed(1)}" y="${(ty - 4).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="700" fill="${active ? "#fff8e9" : "#2d4639"}">${esc(p.symbol)} ${esc(p.trigram)}</text>
            <text x="${tx.toFixed(1)}" y="${(ty + 11).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="9.5" fill="${active ? "#e4d4ae" : "#7e7561"}">${esc(p.dir)}</text>
            <text x="${ex.toFixed(1)}" y="${ey.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="600" fill="${active ? "#f3dfaf" : elColor}">${p.luoshu} · ${esc(p.element)}</text>
          </g>`;
      }).join("");

      // 24 Mountain sectors
      const mountainSlices = MOUNTAINS_24.map(([mName, pId, mDeg]) => {
        const start = toScreen(mDeg - 7.5);
        const end = start + 15;
        const active = info.mountain === mName;
        const inPalace = info.palace.id === pId;
        const mid = start + 7.5;
        const [mx, my] = polar(cx, cy, 162, mid);
        const [dx, dy] = polar(cx, cy, 193, mid);
        return `
          <g class="gd-c-mtn ${active ? "is-active" : ""}" data-c-deg="${mDeg}" role="button" tabindex="0" aria-label="${esc(mName)}山 ${mDeg}度">
            <path d="${sectorPath(cx, cy, 138, 182, start, end)}" fill="${active ? "#b99b62" : inPalace ? "#eee5d0" : "#fffdf7"}" stroke="#cbbba0" stroke-width="0.8"/>
            <text x="${mx.toFixed(1)}" y="${my.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="${active ? 700 : 600}" fill="${active ? "#173e37" : "#35493e"}">${esc(mName)}</text>
            <text x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="8.5" fill="#8b826d">${mDeg}°</text>
          </g>`;
      }).join("");

      // Indicator needle
      const needleDeg = toScreen(state.deg);
      const [nx, ny] = polar(cx, cy, 174, needleDeg);
      const [bx, by] = polar(cx, cy, 38, needleDeg + 180);

      // Cardinal axis hints around outer edge
      const topLabel = state.traditionTopSouth ? "南 · 离 180°" : "北 · 坎 0°";
      const bottomLabel = state.traditionTopSouth ? "北 · 坎 0°" : "南 · 离 180°";
      const leftLabel = state.traditionTopSouth ? "东 · 震 90°" : "西 · 兑 270°";
      const rightLabel = state.traditionTopSouth ? "西 · 兑 270°" : "东 · 震 90°";

      container.innerHTML = `
        <div class="gd-atlas-card">
          <div class="gd-atlas-head">
            <div>
              <div class="gd-atlas-kicker">INTERACTIVE COMPASS · 二十四山方位仪</div>
              <h3>后天八卦 · 二十四山交互罗盘</h3>
            </div>
            <button type="button" class="chip ${state.traditionTopSouth ? "active" : ""}" data-c-orient>
              ${state.traditionTopSouth ? "传统视角：上南下北" : "地图视角：上北下南"}
            </button>
          </div>
          <div class="gd-compass-grid">
            <div class="gd-compass-stage">
              <div class="gd-axis-top">${topLabel}</div>
              <div class="gd-axis-mid">
                <span class="gd-axis-side">${leftLabel}</span>
                <svg class="gd-compass-svg" viewBox="0 0 420 420" role="img" aria-label="交互式后天八卦与二十四山罗盘">
                  <circle cx="210" cy="210" r="204" fill="#faf7ef" stroke="#d9caa9" stroke-width="1"/>
                  ${mountainSlices}
                  ${palaceSlices}
                  <circle cx="210" cy="210" r="56" fill="#f5efe1" stroke="#b99b62" stroke-width="1.3"/>
                  <text x="210" y="201" text-anchor="middle" font-size="13" font-weight="700" fill="#173e37">中宫</text>
                  <text x="210" y="220" text-anchor="middle" font-size="10.5" fill="#8b7448">戊己土 · 5</text>
                  <line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#b55244" stroke-width="2" stroke-linecap="round" pointer-events="none"/>
                  <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="4" fill="#b55244" pointer-events="none"/>
                  <circle cx="210" cy="210" r="5" fill="#173e37" stroke="#b99b62" stroke-width="1.5" pointer-events="none"/>
                </svg>
                <span class="gd-axis-side">${rightLabel}</span>
              </div>
              <div class="gd-axis-top">${bottomLabel}</div>
            </div>
            <div class="gd-compass-panel">
              <div class="gd-deg-control">
                <label for="gdDegRange"><strong>罗盘指针度数：${Math.round(info.deg)}°</strong></label>
                <div class="gd-deg-row">
                  <input id="gdDegRange" type="range" min="0" max="359" value="${Math.round(info.deg)}" aria-label="调整罗盘度数">
                  <input id="gdDegInput" type="number" min="0" max="359" value="${Math.round(info.deg)}" aria-label="输入角度">
                </div>
                <div class="gd-quick-dirs">
                  ${[
                    [0, "正北 0°"], [45, "东北 45°"], [90, "正东 90°"], [135, "东南 135°"],
                    [180, "正南 180°"], [225, "西南 225°"], [270, "正西 270°"], [315, "西北 315°"]
                  ].map(([d, label]) => `<button type="button" class="chip ${Math.round(info.deg) === d ? "active" : ""}" data-c-deg="${d}">${label}</button>`).join("")}
                </div>
              </div>
              <div class="gd-info-box">
                <div class="gd-info-title">
                  <span class="gd-badge">${esc(info.palace.symbol)} ${esc(info.palace.name)}</span>
                  <strong>${esc(info.mountain)}山</strong>
                  <small>${esc(info.palace.dir)} · ${esc(info.palace.kind)}</small>
                </div>
                <dl class="gd-kv">
                  <div><dt>五行属性</dt><dd>${esc(info.palace.element)}（洛书数 ${info.palace.luoshu}）</dd></div>
                  <div><dt>本宫三山</dt><dd>${info.palace.mountains.map((m) => (m === info.mountain ? `<b>${esc(m)}</b>` : esc(m))).join(" · ")}</dd></div>
                  <div><dt>宫位角度</dt><dd>${esc(info.palace.range)}</dd></div>
                  <div><dt>传统象意</dt><dd>${esc(info.palace.nature)}</dd></div>
                </dl>
                ${info.nearCorner !== undefined
                  ? `<div class="gd-warn">课堂校准提示：当前度数接近四隅 <strong>${info.nearCorner}°</strong> 的 ±7.5° 范围（15°区域），课堂强调实测时需注意反复校准。</div>`
                  : `<div class="gd-tip">${esc(info.palace.note)}</div>`}
              </div>
            </div>
          </div>
        </div>`;

      container.querySelector("[data-c-orient]")?.addEventListener("click", () => {
        state.traditionTopSouth = !state.traditionTopSouth;
        render();
      });
      container.querySelectorAll("[data-c-deg]").forEach((el) => {
        el.addEventListener("click", () => {
          state.deg = normDeg(el.dataset.cDeg);
          render();
        });
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            state.deg = normDeg(el.dataset.cDeg);
            render();
          }
        });
      });
      const rangeEl = container.querySelector("#gdDegRange");
      const numEl = container.querySelector("#gdDegInput");
      rangeEl?.addEventListener("input", (e) => {
        state.deg = normDeg(e.target.value);
        render();
      });
      numEl?.addEventListener("change", (e) => {
        state.deg = normDeg(e.target.value);
        render();
      });
    }

    render();
  }

  function mountBranches(container, initialMode = "branches") {
    if (!container) return;
    const state = {
      mode: initialMode, // "branches" | "stems"
      branch: "子",
      stem: "甲",
      filter: "all" // "all" | "harmony" | "tension"
    };

    function renderBranchesWheel() {
      const cx = 190, cy = 190, rNode = 142, rLine = 114;
      const posMap = {};
      BRANCHES.forEach((b, i) => {
        const deg = i * 30; // 子 at top (0°), clockwise
        posMap[b.name] = {
          pt: polar(cx, cy, rNode, deg),
          inPt: polar(cx, cy, rLine, deg),
          deg
        };
      });

      const sel = BRANCHES.find((b) => b.name === state.branch) || BRANCHES[0];
      const sixC = BRANCH_REL.sixCombine.filter((x) => x.pair.includes(sel.name));
      const threeC = BRANCH_REL.threeCombine.filter((x) => x.group.includes(sel.name));
      const threeM = BRANCH_REL.threeMeet.filter((x) => x.group.includes(sel.name));
      const clash = BRANCH_REL.sixClash.filter((x) => x.pair.includes(sel.name));
      const harm = BRANCH_REL.sixHarm.filter((x) => x.pair.includes(sel.name));
      const punish = BRANCH_REL.punishment.filter((x) => x.group.includes(sel.name));
      const brk = BRANCH_REL.sixBreak.filter((x) => x.pair.includes(sel.name));

      const relatedNames = new Set([sel.name]);
      const addAll = (list) => list.forEach((item) => (item.pair || item.group).forEach((n) => relatedNames.add(n)));
      if (state.filter !== "tension") {
        addAll(sixC); addAll(threeC); addAll(threeM);
      }
      if (state.filter !== "harmony") {
        addAll(clash); addAll(harm); addAll(punish); addAll(brk);
      }

      const lines = [];
      const lineBetween = (a, b, color, dash = "", width = 2) => {
        const p1 = posMap[a].inPt;
        const p2 = posMap[b].inPt;
        lines.push(`<line x1="${p1[0].toFixed(1)}" y1="${p1[1].toFixed(1)}" x2="${p2[0].toFixed(1)}" y2="${p2[1].toFixed(1)}" stroke="${color}" stroke-width="${width}" ${dash ? `stroke-dasharray="${dash}"` : ""} stroke-linecap="round" opacity="0.88"/>`);
      };
      const polyBetween = (group, color, dash = "") => {
        if (group.length < 2) return;
        const pts = group.map((n) => posMap[n].inPt.map((v) => v.toFixed(1)).join(",")).join(" ");
        lines.push(`<polygon points="${pts}" fill="${color}" fill-opacity="0.06" stroke="${color}" stroke-width="1.8" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`);
      };

      if (state.filter !== "tension") {
        threeM.forEach((x) => polyBetween(x.group, "#3b6588", "4 3"));
        threeC.forEach((x) => polyBetween(x.group, "#2d6a4f", ""));
        sixC.forEach((x) => lineBetween(x.pair[0], x.pair[1], "#b99b62", "", 2.4));
      }
      if (state.filter !== "harmony") {
        clash.forEach((x) => lineBetween(x.pair[0], x.pair[1], "#b55244", "", 2.4));
        harm.forEach((x) => lineBetween(x.pair[0], x.pair[1], "#c27a38", "5 3", 1.8));
        brk.forEach((x) => lineBetween(x.pair[0], x.pair[1], "#8a5a83", "2 3", 1.8));
        punish.forEach((x) => {
          if (!x.self) polyBetween(x.group, "#9e3d57", "6 2");
        });
      }

      const nodesSvg = BRANCHES.map((b) => {
        const [x, y] = posMap[b.name].pt;
        const isSel = b.name === sel.name;
        const isRel = relatedNames.has(b.name);
        const col = ELEMENT_COLORS[b.element] || "#2d5b4d";
        return `
          <g class="gd-branch-node ${isSel ? "is-selected" : ""}" data-branch="${esc(b.name)}" role="button" tabindex="0" aria-label="${esc(b.name)} ${esc(b.animal)}">
            <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${isSel ? 23 : 20}" fill="${isSel ? "#173e37" : isRel ? "#f4ebd7" : "#fffdf7"}" stroke="${isSel ? "#b99b62" : isRel ? col : "#d5c7ab"}" stroke-width="${isSel ? 2.4 : 1.3}"/>
            <text x="${x.toFixed(1)}" y="${(y - 3).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="700" fill="${isSel ? "#fff8e9" : "#2d4639"}">${esc(b.name)}</text>
            <text x="${x.toFixed(1)}" y="${(y + 11).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="8.5" fill="${isSel ? "#e4d4ae" : "#7e7561"}">${esc(b.animal)}·${esc(b.element)}</text>
          </g>`;
      }).join("");

      return `
        <div class="gd-compass-grid">
          <div class="gd-branch-stage">
            <div class="gd-filter-pills">
              <button type="button" class="chip ${state.filter === "all" ? "active" : ""}" data-b-filter="all">全部关系</button>
              <button type="button" class="chip ${state.filter === "harmony" ? "active" : ""}" data-b-filter="harmony">相位 · 合会</button>
              <button type="button" class="chip ${state.filter === "tension" ? "active" : ""}" data-b-filter="tension">理法 · 冲刑害破</button>
            </div>
            <svg class="gd-branch-svg" viewBox="0 0 380 380" role="img" aria-label="十二地支关系交互图盘">
              <circle cx="190" cy="190" r="142" fill="none" stroke="#e4dac6" stroke-dasharray="3 4"/>
              <circle cx="190" cy="190" r="114" fill="#faf7ef" stroke="#e8decb"/>
              ${lines.join("")}
              ${nodesSvg}
              <text x="190" y="183" text-anchor="middle" font-size="19" font-weight="700" fill="#173e37">${esc(sel.name)}</text>
              <text x="190" y="203" text-anchor="middle" font-size="10.5" fill="#8b7448">${esc(sel.yinyang)}${esc(sel.element)} · ${esc(sel.animal)}</text>
            </svg>
            <div class="gd-legend">
              <span><i style="background:#2d6a4f"></i>三合</span>
              <span><i style="background:#3b6588"></i>三会</span>
              <span><i style="background:#b99b62"></i>六合</span>
              <span><i style="background:#b55244"></i>六冲</span>
              <span><i style="background:#9e3d57"></i>相刑</span>
              <span><i style="background:#c27a38"></i>六害</span>
              <span><i style="background:#8a5a83"></i>相破</span>
            </div>
          </div>
          <div class="gd-info-box">
            <div class="gd-info-title">
              <span class="gd-badge">${esc(sel.name)}</span>
              <strong>${esc(sel.animal)} · ${esc(sel.yinyang)}${esc(sel.element)}</strong>
              <small>${esc(sel.month)} · ${esc(sel.time)}</small>
            </div>
            <dl class="gd-kv">
              <div><dt>地支藏干</dt><dd>${esc(sel.hidden)}</dd></div>
              <div><dt>六合（两两相合）</dt><dd>${sixC.map((x) => esc(x.label)).join("；") || "—"}</dd></div>
              <div><dt>三合（生旺墓）</dt><dd>${threeC.map((x) => esc(x.label)).join("；") || "—"}</dd></div>
              <div><dt>三会（同气方局）</dt><dd>${threeM.map((x) => esc(x.label)).join("；") || "—"}</dd></div>
              <div><dt>六冲（对立变化）</dt><dd>${clash.map((x) => esc(x.label)).join("；") || "—"}</dd></div>
              <div><dt>相刑（失调牵制）</dt><dd>${punish.map((x) => esc(x.label)).join("；") || "—"}</dd></div>
              <div><dt>六害 / 六穿</dt><dd>${harm.map((x) => esc(x.label)).join("；") || "—"}</dd></div>
              <div><dt>相破</dt><dd>${brk.map((x) => esc(x.label)).join("；") || "—"}</dd></div>
            </dl>
            <div class="gd-tip">课堂提醒：合会冲刑害破描述的是力量聚合或牵制模型，不能仅凭单一关系名称直接断定吉凶。</div>
          </div>
        </div>`;
    }

    function renderStemsPanel() {
      const sel = STEMS.find((s) => s.name === state.stem) || STEMS[0];
      const stemCards = STEMS.map((s) => {
        const isSel = s.name === sel.name;
        const isCombine = s.name === sel.combine;
        const isClash = s.name === sel.clash;
        const col = ELEMENT_COLORS[s.element] || "#2d5b4d";
        return `
          <button type="button" class="gd-stem-btn ${isSel ? "is-selected" : isCombine ? "is-combine" : isClash ? "is-clash" : ""}" data-stem="${esc(s.name)}">
            <strong>${esc(s.name)}</strong>
            <span style="color:${isSel ? "#e4d4ae" : col}">${esc(s.yinyang)}${esc(s.element)}</span>
            <small>${esc(s.dir)}${isCombine ? " · 五合" : isClash ? " · 四冲" : ""}</small>
          </button>`;
      }).join("");

      return `
        <div class="gd-stems-wrap">
          <div class="gd-stem-grid">${stemCards}</div>
          <div class="gd-info-box" style="margin-top:12px">
            <div class="gd-info-title">
              <span class="gd-badge">${esc(sel.name)}</span>
              <strong>${esc(sel.yinyang)}${esc(sel.element)} · ${esc(sel.dir)}</strong>
            </div>
            <dl class="gd-kv">
              <div><dt>天干五合</dt><dd>${esc(sel.combineDesc)}（与「${esc(sel.combine)}」一阴一阳相合，序号相差 5）</dd></div>
              <div><dt>天干四冲</dt><dd>${esc(sel.clashDesc)}</dd></div>
            </dl>
            <div class="gd-tip">在天成象，在地成形：天干偏向方向、性质与外在表现；戊己土居中央，因此不参与四冲。</div>
          </div>
        </div>`;
    }

    function render() {
      container.innerHTML = `
        <div class="gd-atlas-card">
          <div class="gd-atlas-head">
            <div>
              <div class="gd-atlas-kicker">INTERACTIVE STEMS & BRANCHES · 干支关系交互图盘</div>
              <h3>${state.mode === "branches" ? "十二地支 · 藏干与七类关系图盘" : "十天干 · 五合与四冲对照"}</h3>
            </div>
            <div class="gd-mode-switch">
              <button type="button" class="chip ${state.mode === "branches" ? "active" : ""}" data-b-mode="branches">十二地支图盘</button>
              <button type="button" class="chip ${state.mode === "stems" ? "active" : ""}" data-b-mode="stems">十天干合冲</button>
            </div>
          </div>
          ${state.mode === "branches" ? renderBranchesWheel() : renderStemsPanel()}
        </div>`;

      container.querySelectorAll("[data-b-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.mode = btn.dataset.bMode;
          render();
        });
      });
      container.querySelectorAll("[data-b-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.filter = btn.dataset.bFilter;
          render();
        });
      });
      container.querySelectorAll("[data-branch]").forEach((el) => {
        const pick = () => { state.branch = el.dataset.branch; render(); };
        el.addEventListener("click", pick);
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
        });
      });
      container.querySelectorAll("[data-stem]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.stem = btn.dataset.stem;
          render();
        });
      });
    }

    render();
  }

  function mountBaguaCompare(container) {
    if (!container) return;
    const xianOrder = ["兑", "乾", "巽", "离", "体", "坎", "震", "坤", "艮"];
    const houOrder = ["巽", "离", "坤", "震", "用", "兑", "艮", "坎", "乾"];
    const trigramMeta = {
      乾: { symbol: "☰", song: "乾三连", element: "阳金", nature: "天 · 健 · 老父亲", houDir: "西北", xianPos: "正南（上中）" },
      坤: { symbol: "☷", song: "坤六断", element: "阴土", nature: "地 · 顺 · 老母亲", houDir: "西南", xianPos: "正北（下中）" },
      震: { symbol: "☳", song: "震仰盂", element: "阳木", nature: "雷 · 动 · 长子", houDir: "正东", xianPos: "东北（左下）" },
      巽: { symbol: "☴", song: "巽下断", element: "阴木", nature: "风 · 入 · 长女", houDir: "东南", xianPos: "西南（右上）" },
      坎: { symbol: "☵", song: "坎中满", element: "水", nature: "水 · 陷 · 二儿子", houDir: "正北", xianPos: "正西（中右）" },
      离: { symbol: "☲", song: "离中虚", element: "火", nature: "火 · 丽 · 二女儿", houDir: "正南", xianPos: "正东（中左）" },
      艮: { symbol: "☶", song: "艮覆碗", element: "阳土", nature: "山 · 止 · 小儿子", houDir: "东北", xianPos: "西北（右下）" },
      兑: { symbol: "☱", song: "兑上缺", element: "阴金", nature: "泽 · 说 · 小女儿", houDir: "正西", xianPos: "东南（左上）" }
    };
    const positions = ["东南", "正南", "西南", "正东", "中央", "正西", "东北", "正北", "西北"];
    const state = { selected: "离" };

    function gridHtml(title, arr) {
      const cells = arr.map((name, i) => {
        if (i === 4) {
          return `<div class="gd-bg-cell is-center"><small>${positions[i]}</small><strong>${esc(name)}</strong></div>`;
        }
        const meta = trigramMeta[name];
        const active = state.selected === name;
        return `<button type="button" class="gd-bg-cell ${active ? "is-active" : ""}" data-bg-pick="${esc(name)}">
          <small>${positions[i]}</small>
          <span class="gd-bg-sym">${meta.symbol}</span>
          <strong>${esc(name)}</strong>
        </button>`;
      }).join("");
      return `<div class="gd-chart"><div class="gd-chart-title">${esc(title)}</div><div class="gd-nine-grid">${cells}</div></div>`;
    }

    function render() {
      const meta = trigramMeta[state.selected] || trigramMeta["离"];
      container.innerHTML = `
        <div class="gd-atlas-card">
          <div class="gd-atlas-head">
            <div>
              <div class="gd-atlas-kicker">PRIOR & LATER HEAVEN BAGUA · 先后天八卦交互对照</div>
              <h3>先天为体 · 后天为用（点击任意卦位同步高亮）</h3>
            </div>
          </div>
          <div class="gd-two">
            ${gridHtml("先天八卦 · 体（按课件布局）", xianOrder)}
            ${gridHtml("后天八卦 · 用（按课件布局）", houOrder)}
          </div>
          <div class="gd-info-box" style="margin-top:14px">
            <div class="gd-info-title">
              <span class="gd-badge">${meta.symbol} ${esc(state.selected)}卦</span>
              <strong>${esc(meta.song)}</strong>
              <small>${esc(meta.element)} · ${esc(meta.nature)}</small>
            </div>
            <dl class="gd-kv">
              <div><dt>先天位置（体）</dt><dd>${esc(meta.xianPos)}</dd></div>
              <div><dt>后天方位（用）</dt><dd>${esc(meta.houDir)}</dd></div>
            </dl>
          </div>
        </div>`;

      container.querySelectorAll("[data-bg-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selected = btn.dataset.bgPick;
          render();
        });
      });
    }

    render();
  }

  return { mountCompass, mountBranches, mountBaguaCompare, lookupByDegree, PALACES, BRANCHES, STEMS };
})();
