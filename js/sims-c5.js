// 第 5 課〈校園生活中的公共參與〉互動思辨模擬器與會考向量配圖
export function mountC5Sim(container, type) {
  if (type === "c5-rights") renderRightsSim(container);
  else if (type === "c5-meeting") renderMeetingSim(container);
}

function renderRightsSim(el) {
  const cases = [
    {
      title: "情境 1｜午休偷滑手機被老師發現",
      right: "財產權＋隱私權",
      good: "✅ 告知家長、取得共識後「暫代保管」並盡快通知家長領回。",
      bad: "❌ 永久沒收不歸還，或私自解鎖偷看學生的聊天紀錄。",
      color: "#3730a3",
      bg: "#e0e7ff",
    },
    {
      title: "情境 2｜班上同學長期孤立排擠並網路嘲笑小軒",
      right: "身體自主權＋名譽權（反校園霸凌）",
      good: "✅ 依《教育基本法》通報師長介入輔導與保護，同學不附和霸凌。",
      bad: "❌ 覺得只是「開玩笑」袖手旁觀，或在網路轉傳嘲笑梗圖。",
      color: "#e11d48",
      bg: "#ffe4e6",
    },
    {
      title: "情境 3｜學生認為校方懲處不公、未給說明機會",
      right: "正當程序與救濟權",
      good: "✅ 依法向學校「學生申訴評議委員會」提出申訴維護權益。",
      bad: "❌ 只能默默忍受，或在網路散布不實謠言攻擊老師。",
      color: "#059669",
      bg: "#d1fae5",
    },
    {
      title: "情境 4｜修訂全校服儀規定與營養午餐菜色",
      right: "公共參與權（學生自治）",
      good: "✅ 先問卷訪談蒐集正反意見，再由學生自治組織代表與校方共同協調。",
      bad: "❌ 不遵守自治決議，或未經討論就隨意採納網路酸民留言。",
      color: "#d97706",
      bg: "#fef3c7",
    },
  ];
  let idx = 0;

  function update() {
    const c = cases[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🏫 校園權利檢核器｜正確處置 vs 違規地雷</div>
          <div class="diagram-controls">
            ${cases.map((_, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-r="${i}">情境 ${i + 1}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 210" aria-label="校園權利對照圖">
              <rect width="360" height="210" rx="14" fill="${c.bg}" />
              <rect x="24" y="24" width="312" height="52" rx="12" fill="#fff" stroke="${c.color}" stroke-width="2.5" />
              <text x="180" y="56" text-anchor="middle" font-size="14" font-weight="900" fill="${c.color}">核心權利：${c.right}</text>
              <rect x="24" y="92" width="312" height="44" rx="10" fill="#d1fae5" stroke="#059669" />
              <text x="180" y="119" text-anchor="middle" font-size="12" font-weight="900" fill="#065f46">✅ 合法尊重作法（見右側詳解）</text>
              <rect x="24" y="148" width="312" height="44" rx="10" fill="#ffe4e6" stroke="#e11d48" />
              <text x="180" y="175" text-anchor="middle" font-size="12" font-weight="900" fill="#9f1239">❌ 常見侵權地雷（會考必考錯誤選項）</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>${c.title}</h4>
            <p><strong>正確作法</strong>：${c.good}</p>
            <p style="margin-bottom:0;"><strong>違規地雷</strong>：${c.bad}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-r]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.r); update(); })
    );
  }
  update();
}

function renderMeetingSim(el) {
  const events = [
    {
      scene: "旁邊同學在玩牌吃東西太吵，聽不見台上發言！",
      ans: "權宜問題",
      who: "主席立即優先裁決制止",
      color: "#e11d48",
      bg: "#ffe4e6",
      why: "111 會考真題！議場突發／偶發狀況影響與會者聽覺與開會權益，立刻舉手提「權宜問題」。",
    },
    {
      scene: "主席忘記先「附議」和「討論」就直接宣布投票表決！",
      ans: "秩序問題",
      who: "主席裁決並依正確程序更正",
      color: "#3730a3",
      bg: "#e0e7ff",
      why: "112 會考補考真題！未依正確議事程序進行，或有人發言偏離主題，皆提「秩序問題」。",
    },
    {
      scene: "開會前用書面寫提案，找了 1 位同學簽名支持。",
      ans: "提案（附署）",
      who: "列入「討論事項」議程",
      color: "#059669",
      bg: "#d1fae5",
      why: "口訣：會前書面＝「提案＋附署」；會中口頭＝「動議＋附議」。",
    },
    {
      scene: "原訂議程全討論完了，想臨時建議「添購新班級籃球」。",
      ans: "臨時動議",
      who: "於散會前的「臨時動議」階段提出",
      color: "#d97706",
      bg: "#fef3c7",
      why: "非原訂會議程序內的新議案，留在第 5 階段「臨時動議」提出並經附議後討論表決。",
    },
  ];
  let idx = 0;

  function update() {
    const e = events[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🗳️ 班會現場判案機｜權宜問題 vs 秩序問題 vs 臨時動議</div>
          <div class="diagram-controls">
            ${events.map((_, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-e="${i}">現場 ${i + 1}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 215" aria-label="班會會議規範判斷結果">
              <rect width="360" height="215" rx="14" fill="${e.bg}" />
              <text x="180" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">會議現場突發狀況 → 應舉手提出：</text>
              <rect x="40" y="60" width="280" height="68" rx="14" fill="#fff" stroke="${e.color}" stroke-width="3" />
              <text x="180" y="102" text-anchor="middle" font-size="22" font-weight="900" fill="${e.color}">${e.ans}</text>
              <rect x="30" y="146" width="300" height="46" rx="10" fill="#ffffffdd" />
              <text x="180" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">處理方式：${e.who}</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>現場狀況</h4>
            <p>${e.scene}</p>
            <p><strong>正確議事用語</strong>：<span style="color:${e.color};font-weight:900;">${e.ans}</span></p>
            <p style="margin-bottom:0;"><strong>會考解析</strong>：${e.why}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-e]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.e); update(); })
    );
  }
  update();
}

export function getC5ExamSvg(type) {
  if (type === "examC5_111") {
    return `<svg viewBox="0 0 460 150" aria-label="111會考班會處理機制示意圖">
      <rect width="460" height="150" rx="12" fill="#f8fafc" />
      <text x="230" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">班會進行階段與議事處理機制（甲～丁）</text>
      <rect x="18" y="44" width="96" height="82" rx="10" fill="#ffe4e6" stroke="#e11d48" stroke-width="2" />
      <text x="66" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#be123c">甲</text>
      <text x="66" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#881337">權宜問題</text>
      <text x="66" y="114" text-anchor="middle" font-size="10" fill="#9f1239">(偶發影響權益)</text>

      <rect x="128" y="44" width="96" height="82" rx="10" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5" />
      <text x="176" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#3730a3">乙</text>
      <text x="176" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">提案討論</text>
      <text x="176" y="114" text-anchor="middle" font-size="10" fill="#4338ca">(議題討論表決)</text>

      <rect x="238" y="44" width="96" height="82" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.5" />
      <text x="286" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">丙</text>
      <text x="286" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">秩序問題</text>
      <text x="286" y="114" text-anchor="middle" font-size="10" fill="#92400e">(程序錯誤離題)</text>

      <rect x="348" y="44" width="96" height="82" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="1.5" />
      <text x="396" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#065f46">丁</text>
      <text x="396" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">臨時動議</text>
      <text x="396" y="114" text-anchor="middle" font-size="10" fill="#047857">(非原訂新議案)</text>
    </svg>`;
  }
  return "";
}
