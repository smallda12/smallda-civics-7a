// 第 2 課〈性別平等〉互動思辨模擬器與會考向量配圖
export function mountC2Sim(container, type) {
  if (type === "c2-bias") renderBiasSim(container);
  else if (type === "c2-laws") renderLawsSim(container);
}

function renderBiasSim(el) {
  const steps = [
    {
      stage: "第一階｜性別刻板印象（想法）",
      badge: "固定僵化看法",
      color: "#d97706",
      bg: "#fef3c7",
      ex: "「男生本來就該讀理工、有淚不輕彈；女生本來就該溫柔、讀文史、煮飯做家事。」",
      impact: "忽視每個人的個別差異與天賦，無形中限制選擇自由。",
    },
    {
      stage: "第二階｜性別偏見（態度）",
      badge: "負面情緒態度",
      color: "#ea580c",
      bg: "#ffedd5",
      ex: "「已婚女性一定會因家庭分心、沒辦法全力拼事業；愛哭的男生真沒用！」",
      impact: "對不符合刻板期待的人抱持負面眼光，使當事人不受尊重。",
    },
    {
      stage: "第三階｜性別歧視（行為）",
      badge: "實際不利差別對待",
      color: "#e11d48",
      bg: "#ffe4e6",
      ex: "「同工不同酬、因懷孕資遣員工、規定女生入社須額外體檢、拒絕男員工請育嬰假。」",
      impact: "造成實質權益受損，相同貢獻無法獲得公平肯定，已明確觸犯性平法律！",
    },
  ];
  let idx = 0;

  function update() {
    const s = steps[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🔍 互動階梯｜刻板印象 → 偏見 → 歧視 三階演變</div>
          <div class="diagram-controls">
            ${steps.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-b="${i}">第 ${i + 1} 階：${x.stage.split("｜")[1].split("（")[0]}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 220" aria-label="性別不平等三階階梯圖">
              <rect width="360" height="220" rx="14" fill="${s.bg}" />
              <rect x="24" y="138" width="94" height="54" rx="10" fill="${idx === 0 ? "#d97706" : "#fff"}" stroke="#d97706" stroke-width="2.5" />
              <text x="71" y="162" text-anchor="middle" font-size="12" font-weight="900" fill="${idx === 0 ? "#fff" : "#92400e"}">1.刻板印象</text>
              <text x="71" y="180" text-anchor="middle" font-size="11" fill="${idx === 0 ? "#fef3c7" : "#78350f"}">(想法)</text>

              <rect x="133" y="88" width="94" height="104" rx="10" fill="${idx === 1 ? "#ea580c" : "#fff"}" stroke="#ea580c" stroke-width="2.5" />
              <text x="180" y="136" text-anchor="middle" font-size="12" font-weight="900" fill="${idx === 1 ? "#fff" : "#9a3412"}">2.性別偏見</text>
              <text x="180" y="156" text-anchor="middle" font-size="11" fill="${idx === 1 ? "#ffedd5" : "#9a3412"}">(負面態度)</text>

              <rect x="242" y="36" width="94" height="156" rx="10" fill="${idx === 2 ? "#e11d48" : "#fff"}" stroke="#e11d48" stroke-width="2.5" />
              <text x="289" y="108" text-anchor="middle" font-size="12" font-weight="900" fill="${idx === 2 ? "#fff" : "#9f1239"}">3.性別歧視</text>
              <text x="289" y="128" text-anchor="middle" font-size="11" fill="${idx === 2 ? "#ffe4e6" : "#9f1239"}">(差別對待)</text>
            </svg>
          </div>
          <div class="info-readout">
            <span class="section-pill" style="background:${s.bg};color:${s.color};">${s.badge}</span>
            <h4 style="margin-top:6px;">${s.stage}</h4>
            <p><strong>典型案例</strong>：${s.ex}</p>
            <p style="margin-bottom:0;"><strong>造成影響</strong>：${s.impact}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-b]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.b); update(); })
    );
  }
  update();
}

function renderLawsSim(el) {
  const cases = [
    {
      q: "國中棒球社規定「男生優先加入，女生加入須額外體檢」。",
      law: "《性別平等教育法》",
      place: "校園場域",
      help: "向學校學務處／性別平等教育委員會反映與申訴",
      color: "#3730a3",
      bg: "#e0e7ff",
      why: "一方為學校教職員工生、另一方為學生，學校課程與社團活動不得因性別差別待遇！",
    },
    {
      q: "男員工想請育嬰留職停薪照顧 1 歲寶寶，主管卻說「男生請會被笑，堅持請就離職」。",
      law: "《性別平等工作法》",
      place: "職場場域",
      help: "向公司申訴或向地方勞工主管機關檢舉開罰",
      color: "#059669",
      bg: "#d1fae5",
      why: "任職滿 6 個月、子女 3 歲前，受僱者不分男女皆可依法申請育嬰假，雇主不得刁難！",
    },
    {
      q: "下課搭捷運回家時，遭到車廂內陌生男子刻意貼近並偷摸大腿。",
      law: "《性騷擾防治法》",
      place: "其他公共場域",
      help: "立即大聲制止、保留證據，撥打 110 報案或 113 保護專線",
      color: "#d97706",
      bg: "#fef3c7",
      why: "雙方非校園師生關係也非職場雇主同事，凡不適用前兩法的公共場所性騷擾一律適用《性騷擾防治法》。",
    },
    {
      q: "在校園走廊被隔壁班同學多次出言開黃腔並拉扯衣角。",
      law: "《性別平等教育法》",
      place: "校園場域",
      help: "受害學生、家長或檢舉人可向學務處提出申請調查",
      color: "#3730a3",
      bg: "#e0e7ff",
      why: "事件雙方皆為學生（只要有一方是學生且對方是教職員工生），一律優先適用《性別平等教育法》！",
    },
  ];
  let idx = 0;

  function update() {
    const c = cases[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">⚖️ 互動判案｜性平三法適用情境配對機</div>
          <div class="diagram-controls">
            ${cases.map((_, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-l="${i}">案件 ${i + 1}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 220" aria-label="性平三法判案結果">
              <rect width="360" height="220" rx="14" fill="${c.bg}" />
              <text x="180" y="48" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">判斷場域：${c.place}</text>
              <rect x="30" y="68" width="300" height="62" rx="14" fill="#fff" stroke="${c.color}" stroke-width="3" />
              <text x="180" y="106" text-anchor="middle" font-size="18" font-weight="900" fill="${c.color}">${c.law}</text>
              <rect x="30" y="148" width="300" height="46" rx="10" fill="#ffffffcc" />
              <text x="180" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">求助：${c.help}</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>案件情境</h4>
            <p>${c.q}</p>
            <p><strong>適用法規</strong>：<span style="color:${c.color};font-weight:900;">${c.law}</span></p>
            <p style="margin-bottom:0;"><strong>判案理由</strong>：${c.why}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-l]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.l); update(); })
    );
  }
  update();
}

export function getC2ExamSvg(type) {
  if (type === "examC2_113") {
    return `<svg viewBox="0 0 460 190" aria-label="113會考外籍移工性別與工作類別統計圖">
      <rect width="460" height="190" rx="12" fill="#f8fafc" />
      <text x="230" y="24" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">2022 年我國外籍移工工作類別與性別比例（%）</text>
      <text x="24" y="68" font-size="12" font-weight="700" fill="#334155">產業移工</text>
      <rect x="95" y="50" width="214" height="26" rx="4" fill="#3b82f6" />
      <text x="202" y="68" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">男 71.4%</text>
      <rect x="309" y="50" width="86" height="26" rx="4" fill="#f43f5e" />
      <text x="352" y="68" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">女 28.6%</text>

      <text x="24" y="114" font-size="12" font-weight="700" fill="#334155">社福移工</text>
      <rect x="95" y="96" width="10" height="26" rx="2" fill="#3b82f6" />
      <rect x="105" y="96" width="290" height="26" rx="4" fill="#f43f5e" />
      <text x="250" y="114" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">女 99.2%（男僅 0.8%）</text>

      <text x="24" y="160" font-size="12" font-weight="700" fill="#334155">總人數比</text>
      <rect x="95" y="142" width="149" height="26" rx="4" fill="#6366f1" />
      <text x="169" y="160" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">男 49.8%</text>
      <rect x="244" y="142" width="151" height="26" rx="4" fill="#ec4899" />
      <text x="319" y="160" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">女 50.2%</text>
    </svg>`;
  }
  if (type === "examC2_111_debate") {
    return `<svg viewBox="0 0 460 165" aria-label="111會考性別平等辯論統計圖示意">
      <rect width="460" height="165" rx="12" fill="#f8fafc" />
      <g transform="translate(18,16)">
        <rect width="198" height="132" rx="10" fill="#fff" stroke="#cbd5e1" />
        <text x="99" y="22" text-anchor="middle" font-size="11" font-weight="900" fill="#334155">(A) 大專院校學生比例</text>
        <rect x="44" y="42" width="38" height="62" rx="4" fill="#3b82f6" />
        <rect x="116" y="44" width="38" height="60" rx="4" fill="#f43f5e" />
        <text x="63" y="120" text-anchor="middle" font-size="11" fill="#334155">男 50%</text>
        <text x="135" y="120" text-anchor="middle" font-size="11" fill="#334155">女 50%</text>
      </g>
      <g transform="translate(244,16)">
        <rect width="198" height="132" rx="10" fill="#fff" stroke="#e11d48" stroke-width="2" />
        <text x="99" y="22" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">(C) 家暴被害人性別比</text>
        <rect x="44" y="84" width="38" height="20" rx="4" fill="#3b82f6" />
        <rect x="116" y="34" width="38" height="70" rx="4" fill="#e11d48" />
        <text x="63" y="120" text-anchor="middle" font-size="11" fill="#334155">男 少</text>
        <text x="135" y="120" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">女 遠多</text>
      </g>
    </svg>`;
  }
  if (type === "examC2_111_marriage") {
    return `<svg viewBox="0 0 460 155" aria-label="111會考民國105至108年同性結婚對數統計">
      <rect width="460" height="155" rx="12" fill="#f8fafc" />
      <text x="230" y="24" text-anchor="middle" font-size="13" font-weight="900" fill="#0f172a">民國 105～108 年相同性別結婚對數變化</text>
      <line x1="40" y1="118" x2="420" y2="118" stroke="#94a3b8" stroke-width="2" />
      <text x="90" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">105 年：0 對</text>
      <text x="190" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">106 年：0 對</text>
      <text x="290" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">107 年：0 對</text>
      <rect x="358" y="46" width="56" height="72" rx="6" fill="#7c3aed" />
      <text x="386" y="40" text-anchor="middle" font-size="12" font-weight="900" fill="#6d28d9">2,944 對</text>
      <text x="386" y="138" text-anchor="middle" font-size="12" font-weight="900" fill="#6d28d9">108 年</text>
    </svg>`;
  }
  return "";
}
