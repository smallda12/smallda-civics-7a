// 第 1 課〈人性尊嚴與人權保障〉互動思辨模擬器
export function mountC1Sim(container, type) {
  if (type === "c1-dignity") renderDignitySim(container);
  else if (type === "c1-measures") renderMeasuresSim(container);
}

export function getC1ExamSvg() {
  return "";
}

function renderDignitySim(el) {
  const cases = [
    {
      title: "情境 1｜疫情期間逾期居留外國人疫苗專案",
      story: "疫情爆發時，民間團體呼籲政府將逾期居留的外國人也納入公費疫苗施打，避免染疫危及生命安全。",
      verdict: "✅ 落實「基本人權的普遍性保障」",
      color: "#059669",
      bg: "#d1fae5",
      explain: "生命權與健康權是人與生俱來的基本人權，不因國籍或居留身分而有差別！這正是 112 年會考真題考點。",
    },
    {
      title: "情境 2｜強迫少數民族勞動生產商品",
      story: "某地工廠未經同意將少數民族集中管理並強迫長時間勞動，把人當成廉價生產工具。",
      verdict: "🚫 嚴重侵犯「人性尊嚴與基本人權」",
      color: "#e11d48",
      bg: "#ffe4e6",
      explain: "每個人都是獨立自主的個體，絕不可被當成他人的工具或財產！各國禁止進口此類商品是為了避免侵害人權的商業行為（114 會考）。",
    },
    {
      title: "情境 3｜擅長縫紉的男同學獲平等尊重",
      story: "國中生阿鋕熱愛服裝設計與縫紉，班上同學與老師都肯定他的才華，鼓勵他自由發展興趣。",
      verdict: "✅ 維護「人性尊嚴（自主選擇與平等尊重）」",
      color: "#059669",
      bg: "#d1fae5",
      explain: "人性尊嚴強調每個人都能自由選擇生活方式與人生方向，並受到平等尊重，不被刻板眼光歧視。",
    },
    {
      title: "情境 4｜以宗教習俗為由凌虐「巫童」",
      story: "部分地區以驅魔為名，對被指稱為「巫童」的幼童施加暴力凌虐並遺棄街頭。",
      verdict: "🚫 侵害「孩童基本人權（宗教自由不得侵權）」",
      color: "#e11d48",
      bg: "#ffe4e6",
      explain: "雖然人民有宗教信仰自由，但絕不能侵犯他人的生命與身體安全！基本人權應受到普遍性保障（113 會考）。",
    },
  ];
  let idx = 0;

  function update() {
    const c = cases[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">⚖️ 互動思辨｜人性尊嚴與普世人權情境判讀器</div>
          <div class="diagram-controls">
            ${cases.map((_, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-i="${i}">情境 ${i + 1}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 220" aria-label="人性尊嚴與人權判讀圖">
              <rect width="360" height="220" rx="14" fill="${c.bg}" />
              <circle cx="180" cy="84" r="46" fill="#fff" stroke="${c.color}" stroke-width="4" />
              <text x="180" y="96" text-anchor="middle" font-size="34">${c.verdict.startsWith("✅") ? "⚖️" : "🚫"}</text>
              <rect x="24" y="148" width="312" height="48" rx="12" fill="#fff" stroke="${c.color}" stroke-width="2" />
              <text x="180" y="177" text-anchor="middle" font-size="14" font-weight="900" fill="${c.color}">${c.verdict}</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>${c.title}</h4>
            <p><strong>情境描述</strong>：${c.story}</p>
            <p style="margin-bottom:0;color:var(--primary-dark);"><strong>公民解析</strong>：${c.explain}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-i]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.i); update(); })
    );
  }
  update();
}

function renderMeasuresSim(el) {
  const items = [
    { id: "m1", label: "制定《兒童權利公約施行法》", cat: "立法禁止侵害", ageNote: "保障未滿 18 歲（兒童＜12 歲／少年 12～18 歲）", desc: "透過國內立法落實國際公約，禁止虐待與歧視兒少，保障身體自主與意見表達權。", color: "#3730a3", bg: "#e0e7ff" },
    { id: "m2", label: "寒冬規劃街友避寒場所與醫療", cat: "政府積極提供保障", ageNote: "維護弱勢者基本生存權", desc: "政府主動規畫社會福利與醫療資源，使人民得以享有符合人性尊嚴的基本生活。", color: "#059669", bg: "#d1fae5" },
    { id: "m3", label: "提供免費國民義務教育", cat: "政府積極提供保障", ageNote: "保障兒少受教權與身心發展", desc: "國家積極提供教育資源，讓孩子不因家境差異而失去發展才智的機會。", color: "#059669", bg: "#d1fae5" },
    { id: "m4", label: "《刑事妥速審判法》防無止盡上訴", cat: "立法禁止侵害", ageNote: "限制公權力過度侵害", desc: "透過法律規範確保被告受公平、迅速審判，免於長期恐懼與焦慮。", color: "#3730a3", bg: "#e0e7ff" },
    { id: "m5", label: "傾聽無家者導覽、不嘲笑差異", cat: "從自身做起", ageNote: "破除偏見與歧視", desc: "法律無法完全消除人心偏見，每個人在日常中尊重自己與他人人權同樣重要！", color: "#d97706", bg: "#fef3c7" },
  ];
  let cur = 0;

  function update() {
    const it = items[cur];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🛡️ 互動檢核｜人權保障三大途徑分類機</div>
          <div class="diagram-controls">
            ${items.map((x, i) => `<button class="sim-btn ${i === cur ? "active" : ""}" data-m="${i}">案例 ${i + 1}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 220" aria-label="人權保障三大途徑">
              <rect width="360" height="220" rx="14" fill="${it.bg}" />
              <rect x="28" y="28" width="304" height="58" rx="12" fill="#fff" stroke="${it.color}" stroke-width="2.5" />
              <text x="180" y="63" text-anchor="middle" font-size="16" font-weight="900" fill="${it.color}">歸類：${it.cat}</text>
              <rect x="28" y="104" width="304" height="86" rx="12" fill="#ffffffcc" />
              <text x="180" y="136" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">${it.label}</text>
              <text x="180" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">${it.ageNote}</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>${it.label}</h4>
            <p><strong>所屬保障層面</strong>：<span style="color:${it.color};font-weight:900;">${it.cat}</span></p>
            <p style="margin-bottom:0;"><strong>重點解析</strong>：${it.desc}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-m]").forEach((b) =>
      b.addEventListener("click", () => { cur = Number(b.dataset.m); update(); })
    );
  }
  update();
}
