// 第 4 課〈平權家庭〉互動思辨模擬器與會考向量配圖
export function mountC4Sim(container, type) {
  if (type === "c4-law-reform") renderLawReformSim(container);
  else if (type === "c4-policy") renderPolicySim(container);
}

function renderLawReformSim(el) {
  const items = [
    { item: "夫妻姓氏", oldLaw: "妻冠夫姓", newLaw: "各保有其本姓", note: "消除婚姻中女性附屬於男性的不平等舊制。" },
    { item: "夫妻住所", oldLaw: "妻以夫之住所為住所", newLaw: "雙方平等協議婚姻住所", note: "共同討論居住地點，兼顧雙方工作與生活需求。" },
    { item: "夫妻財產", oldLaw: "由夫管理", newLaw: "共同選擇夫妻財產制", note: "保障雙方相等經濟自主權，家務勞動者也有自由處分金。" },
    { item: "子女姓氏", oldLaw: "一律從父姓", newLaw: "父母書面共同約定從父姓或母姓", note: "破除傳宗接代重男輕女觀念，落實性別平等。" },
    { item: "子女親權", oldLaw: "意見不一致時由父行使", newLaw: "共同行使；不一致由法院依「子女最佳利益」決定", note: "會考超高頻！以孩子的身心發展與意願為最高判準。" },
    { item: "扶養與繼承", oldLaw: "單向絕對義務、重男輕女", newLaw: "手足平等繼承；父母家暴遺棄可免扶養、子女惡意虐待父母喪失繼承權", note: "讓權利義務真正回歸互敬互愛與實質公平。" },
  ];
  let idx = 0;

  function update() {
    const it = items[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">📜 互動翻轉器｜《民法》家庭平權修法前後對比</div>
          <div class="diagram-controls">
            ${items.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-r="${i}">${x.item}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 210" aria-label="民法家庭平權修法對照">
              <rect width="360" height="210" rx="14" fill="#f5f3ff" />
              <rect x="22" y="24" width="316" height="62" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2" />
              <text x="180" y="48" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">❌ 修法前（舊制父權）</text>
              <text x="180" y="72" text-anchor="middle" font-size="14" font-weight="900" fill="#881337">${it.oldLaw}</text>

              <text x="180" y="112" text-anchor="middle" font-size="18" font-weight="900" fill="#3730a3">⬇️</text>

              <rect x="22" y="122" width="316" height="66" rx="12" fill="#d1fae5" stroke="#059669" stroke-width="2.5" />
              <text x="180" y="146" text-anchor="middle" font-size="11" font-weight="900" fill="#047857">✅ 修法後（現行《民法》平權規定）</text>
              <text x="180" y="172" text-anchor="middle" font-size="13" font-weight="900" fill="#064e3b">${it.newLaw}</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>修法項目：${it.item}</h4>
            <p><strong>過去</strong>：${it.oldLaw}</p>
            <p><strong>現在</strong>：<strong style="color:#059669;">${it.newLaw}</strong></p>
            <p style="margin-bottom:0;"><strong>平權意義</strong>：${it.note}</p>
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

function renderPolicySim(el) {
  const cases = [
    {
      title: "少子化｜養育子女經濟與托育負擔重",
      policy: "公共托育政策＋生育給付／育兒津貼／育嬰留職停薪津貼",
      agency: "政府社福與教育單位",
      color: "#0284c7",
      bg: "#e0f2fe",
      tip: "111 會考真題：面對生育數跌破 1 人的少子化趨勢，提高幼兒教育補助與公托是最直接對策！",
    },
    {
      title: "高齡社會｜長輩照護人力不足",
      policy: "長期照顧服務（專業、交通、輔具、喘息服務）＋老人日托中心",
      agency: "衛福部與各縣市長照管理中心",
      color: "#059669",
      bg: "#d1fae5",
      tip: "注意：長照計畫提供的是「喘息服務、專業服務、交通接送」，不含「支薪服務」，且目的是協助而非取代家庭。",
    },
    {
      title: "家庭暴力｜子女施暴或前配偶威脅恐嚇",
      policy: "撥打 110／113 → 警察制止蒐證 → 向「地方法院」聲請核發保護令",
      agency: "警察機關（執行）＋地方法院（核發保護令）",
      color: "#e11d48",
      bg: "#ffe4e6",
      tip: "109 會考真題必背：只有「地方法院」能核發保護令！保護對象含前配偶、親密伴侶與目睹兒少，但不含隔壁鄰居。",
    },
  ];
  let idx = 0;

  function update() {
    const c = cases[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🛡️ 政策配對儀｜少子化・高齡社會・家暴防治</div>
          <div class="diagram-controls">
            ${cases.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-p="${i}">${x.title.split("｜")[0]}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 210" aria-label="政府家庭支持政策配對">
              <rect width="360" height="210" rx="14" fill="${c.bg}" />
              <rect x="24" y="24" width="312" height="52" rx="12" fill="#fff" stroke="${c.color}" stroke-width="2" />
              <text x="180" y="56" text-anchor="middle" font-size="14" font-weight="900" fill="${c.color}">${c.title}</text>
              <rect x="24" y="94" width="312" height="92" rx="12" fill="#ffffffdd" />
              <text x="180" y="126" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">主責／關鍵機關</text>
              <text x="180" y="156" text-anchor="middle" font-size="14" font-weight="900" fill="${c.color}">${c.agency}</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>${c.title}</h4>
            <p><strong>政府措施</strong>：${c.policy}</p>
            <p style="margin-bottom:0;color:var(--primary-dark);"><strong>會考考點</strong>：${c.tip}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-p]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.p); update(); })
    );
  }
  update();
}

export function getC4ExamSvg(type) {
  if (type === "examC4_114") {
    return `<svg viewBox="0 0 460 185" aria-label="114會考三種已婚女性勞動力參與率趨勢圖">
      <rect width="460" height="185" rx="12" fill="#f8fafc" />
      <text x="230" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">甲國近 30 年三種已婚女性勞動力參與率示意（%）</text>
      <line x1="55" y1="150" x2="420" y2="150" stroke="#64748b" stroke-width="2" />
      <line x1="55" y1="36" x2="55" y2="150" stroke="#64748b" stroke-width="2" />
      <polyline points="75,78 180,68 285,56 390,48" fill="none" stroke="#059669" stroke-width="3" />
      <text x="396" y="52" font-size="11" font-weight="900" fill="#059669">尚無子女</text>
      <polyline points="75,98 180,92 285,90 390,90" fill="none" stroke="#d97706" stroke-width="3" />
      <text x="396" y="94" font-size="11" font-weight="900" fill="#d97706">子女≥6歲</text>
      <polyline points="75,126 180,122 285,118 390,114" fill="none" stroke="#e11d48" stroke-width="3" />
      <text x="396" y="118" font-size="11" font-weight="900" fill="#e11d48">子女&lt;6歲</text>
      <text x="235" y="172" text-anchor="middle" font-size="11" fill="#475569">時間推移（近 30 年）｜尚無子女者明顯高於有子女者</text>
    </svg>`;
  }
  if (type === "examC4_111") {
    return `<svg viewBox="0 0 460 175" aria-label="111會考某國婦女累積生育數下降曲線">
      <rect width="460" height="175" rx="12" fill="#f8fafc" />
      <text x="230" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="#0f172a">不同年代出生婦女育齡期累積生育數（人）</text>
      <line x1="55" y1="142" x2="415" y2="142" stroke="#64748b" stroke-width="2" />
      <line x1="55" y1="36" x2="55" y2="142" stroke="#64748b" stroke-width="2" />
      <polyline points="85,48 175,72 265,102 365,126" fill="none" stroke="#e11d48" stroke-width="3.5" />
      <circle cx="85" cy="48" r="5" fill="#e11d48" /><text x="85" y="41" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">2.6人</text>
      <circle cx="175" cy="72" r="5" fill="#e11d48" /><text x="175" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">1.9人</text>
      <circle cx="265" cy="102" r="5" fill="#e11d48" /><text x="265" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">1.3人</text>
      <circle cx="365" cy="126" r="5" fill="#e11d48" /><text x="365" y="119" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">&lt;1人</text>
      <text x="85" y="160" text-anchor="middle" font-size="11" fill="#475569">1950年代</text>
      <text x="175" y="160" text-anchor="middle" font-size="11" fill="#475569">1960年代</text>
      <text x="265" y="160" text-anchor="middle" font-size="11" fill="#475569">1970年代</text>
      <text x="365" y="160" text-anchor="middle" font-size="11" fill="#475569">1980年代後</text>
    </svg>`;
  }
  return "";
}
