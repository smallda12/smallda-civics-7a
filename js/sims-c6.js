// 第 6 課〈社區與部落〉互動思辨模擬器
export function mountC6Sim(container, type) {
  if (type === "c6-community") renderCommunitySim(container);
  else if (type === "c6-tribe") renderTribeSim(container);
}

export function getC6ExamSvg() {
  return "";
}

function renderCommunitySim(el) {
  const spots = [
    {
      name: "高雄美濃｜黃蝶祭",
      element: "社區意識＋生態永續",
      desc: "以客家古禮舉辦祭蝶儀式，訴求人與自然永續依存，凝聚居民守護農村生態的共識。",
      color: "#d97706",
      bg: "#fef3c7",
    },
    {
      name: "高雄美濃｜青銀夥房",
      element: "社區參與＋利他精神",
      desc: "活化原本閒置的廢棄老空間，轉型為長輩聚會與學子念書共學的老幼互助學堂。",
      color: "#059669",
      bg: "#d1fae5",
    },
    {
      name: "新竹育英＆苗栗溪洲",
      element: "社區組織＋凝聚認同",
      desc: "居民合力繪製社區地圖、用廢紙袋做玩偶、編印溪洲社區報傳遞訊息，增進歸屬感。",
      color: "#3730a3",
      bg: "#e0e7ff",
    },
    {
      name: "臺南延平＆和平社區",
      element: "文化保存＋社區意識",
      desc: "延平社區保存百年糖廍與鴿笭文化；和平社區募款購置電腦與辦聯誼活動凝聚歸屬感（111 會考）。",
      color: "#0284c7",
      bg: "#e0f2fe",
    },
  ];
  let idx = 0;

  function update() {
    const s = spots[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🏘️ 台灣社區營造地圖｜點看五大要素與永續實踐</div>
          <div class="diagram-controls">
            ${spots.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-s="${i}">${x.name.split("｜")[0]}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 210" aria-label="社區五大要素核心圖">
              <rect width="360" height="210" rx="14" fill="${s.bg}" />
              <circle cx="180" cy="105" r="50" fill="#fff" stroke="${s.color}" stroke-width="3.5" />
              <text x="180" y="101" text-anchor="middle" font-size="13" font-weight="900" fill="${s.color}">社區意識</text>
              <text x="180" y="119" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">最關鍵要素!</text>
              <rect x="20" y="20" width="90" height="32" rx="8" fill="#fff" stroke="#94a3b8" /><text x="65" y="41" text-anchor="middle" font-size="12" font-weight="700">1. 居民(主體)</text>
              <rect x="250" y="20" width="90" height="32" rx="8" fill="#fff" stroke="#94a3b8" /><text x="295" y="41" text-anchor="middle" font-size="12" font-weight="700">2. 地區(無界)</text>
              <rect x="20" y="158" width="90" height="32" rx="8" fill="#fff" stroke="#94a3b8" /><text x="65" y="179" text-anchor="middle" font-size="12" font-weight="700">3. 共同關係</text>
              <rect x="250" y="158" width="90" height="32" rx="8" fill="#fff" stroke="#94a3b8" /><text x="295" y="179" text-anchor="middle" font-size="12" font-weight="700">4. 社區組織</text>
            </svg>
          </div>
          <div class="info-readout">
            <span class="section-pill" style="background:${s.bg};color:${s.color};">${s.element}</span>
            <h4 style="margin-top:6px;">${s.name}</h4>
            <p style="margin-bottom:0;">${s.desc}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-s]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.s); update(); })
    );
  }
  update();
}

function renderTribeSim(el) {
  const pillars = [
    {
      title: "1. 傳統信仰重心",
      tag: "祖靈庇佑與規範",
      ex: "排灣族土坂部落祖靈屋、泰雅族彩虹橋（utux）信仰",
      desc: "崇敬祖靈與祖先訓示，透過歲時祭典凝聚向心力並形成約束規範（112 會考：歲時祭儀放假＝尊重多元文化與傳承）。",
      color: "#7c3aed",
      bg: "#ede9fe",
    },
    {
      title: "2. 基本政治組織",
      tag: "部落會議＝自治基礎",
      ex: "《原住民族基本法》設部落會議、司馬庫斯部落議會",
      desc: "傳統由部落領袖帶領，現代透過「部落會議」討論議決公共事務；政府或企業開發原民土地須先諮商同意。",
      color: "#3730a3",
      bg: "#e0e7ff",
    },
    {
      title: "3. 生產分配中心",
      tag: "共工互助・資源共享",
      ex: "太魯閣族狩獵不打幼獸且平分獵物、司馬庫斯協力包裝水蜜桃",
      desc: "視人類為自然一部分，重視生態平衡永續與部落成員彼此扶持分享。",
      color: "#059669",
      bg: "#d1fae5",
    },
    {
      title: "4. 語言文化傳承",
      tag: "《國家語言發展法》",
      ex: "布農族八部合音、泰雅爾實驗分班、臺東母語嘉年華",
      desc: "透過族語、口傳神話與歌謠傳承獨特歷史，形塑族人深厚的部落認同感。",
      color: "#d97706",
      bg: "#fef3c7",
    },
  ];
  let idx = 0;

  function update() {
    const p = pillars[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">⛰️ 原住民族部落四大核心探索儀（16 族・740 部落）</div>
          <div class="diagram-controls">
            ${pillars.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-t="${i}">${x.title.split(" ")[1]}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 210" aria-label="原住民族部落四大核心">
              <rect width="360" height="210" rx="14" fill="${p.bg}" />
              <rect x="28" y="24" width="304" height="52" rx="12" fill="#fff" stroke="${p.color}" stroke-width="2.5" />
              <text x="180" y="56" text-anchor="middle" font-size="16" font-weight="900" fill="${p.color}">${p.title}</text>
              <rect x="28" y="92" width="304" height="94" rx="12" fill="#ffffffdd" />
              <text x="180" y="122" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">代表實例</text>
              <text x="180" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="${p.color}">${p.ex}</text>
            </svg>
          </div>
          <div class="info-readout">
            <span class="section-pill" style="background:${p.bg};color:${p.color};">${p.tag}</span>
            <h4 style="margin-top:6px;">${p.title}</h4>
            <p><strong>經典案例</strong>：${p.ex}</p>
            <p style="margin-bottom:0;"><strong>核心意義</strong>：${p.desc}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-t]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.t); update(); })
    );
  }
  update();
}
