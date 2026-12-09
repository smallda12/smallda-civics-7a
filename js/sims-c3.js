// 第 3 課〈我們都是一家人〉互動思辨模擬器與會考向量配圖
export function mountC3Sim(container, type) {
  if (type === "c3-kinship") renderKinshipSim(container);
  else if (type === "c3-family") renderFamilySim(container);
}

function renderKinshipSim(el) {
  const pairs = [
    { label: "丈夫 ↔ 妻子", rel: "配偶（非姻親！）", rule: "書面契約＋向戶政機關結婚登記", color: "#7c3aed", bg: "#ede9fe", note: "會考最愛考陷阱：夫妻互為「配偶」，絕對不能選姻親！" },
    { label: "養母 ↔ 養子女", rel: "法定血親（擬制血親）", rule: "向法院聲請收養認可成立", color: "#059669", bg: "#d1fae5", note: "法律上視同「直系自然血親」，享有完整的親權、扶養與繼承權（111 會考）。" },
    { label: "我 ↔ 繼父（未收養）", rel: "姻親（血親的配偶）", rule: "母親再婚但未辦理收養程序", color: "#d97706", bg: "#fef3c7", note: "115 年會考真題！未收養時，母親再婚的對象是「血親的配偶」＝姻親。" },
    { label: "姊夫 ↔ 妹夫（連襟）", rel: "姻親（配偶的血親的配偶）", rule: "姊妹各自的配偶彼此互為連襟", color: "#0284c7", bg: "#e0f2fe", note: "同理，兄弟各自的妻子彼此互為「妯娌」，也屬於姻親（114 會考）。" },
    { label: "岳父母 ↔ 公婆（親家）", rel: "❌ 非《民法》上的親屬！", rule: "血親的配偶的血親（法律不列入）", color: "#e11d48", bg: "#ffe4e6", note: "超級大魔王考點！親家公與親家母在日常生活很親近，但在《民法》上「不是親屬」！" },
    { label: "哥哥 ↔ 妹妹／伯父", rel: "旁系自然血親", rule: "具共同血緣但無直接出生關係", color: "#3730a3", bg: "#e0e7ff", note: "有直接出生關係（父母、祖父母、子女）才是直系；兄弟姊妹、伯叔姑舅姨都是旁系！" },
  ];
  let idx = 0;

  function update() {
    const p = pairs[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">👨‍👩‍👧‍👦 互動判讀｜《民法》親屬關係速查器</div>
          <div class="diagram-controls">
            ${pairs.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-k="${i}">${x.label}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 215" aria-label="民法親屬關係判讀">
              <rect width="360" height="215" rx="14" fill="${p.bg}" />
              <rect x="26" y="26" width="308" height="46" rx="12" fill="#fff" stroke="#cbd5e1" />
              <text x="180" y="55" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">${p.label}</text>
              <text x="180" y="96" text-anchor="middle" font-size="18" font-weight="900" fill="${p.color}">⬇️</text>
              <rect x="26" y="108" width="308" height="82" rx="14" fill="#fff" stroke="${p.color}" stroke-width="3" />
              <text x="180" y="142" text-anchor="middle" font-size="17" font-weight="900" fill="${p.color}">${p.rel}</text>
              <text x="180" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">${p.rule}</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>法律判定：${p.rel}</h4>
            <p><strong>成立依據</strong>：${p.rule}</p>
            <p style="margin-bottom:0;"><strong>會考提醒</strong>：${p.note}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-k]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.k); update(); })
    );
  }
  update();
}

function renderFamilySim(el) {
  const funcs = [
    { name: "生育功能", past: "農業社會需勞動力與傳宗接代，生育率高", now: "生養觀念轉變，少生、不生或選擇收養", reason: "生養與婚姻觀念改變", color: "#e11d48", bg: "#ffe4e6" },
    { name: "教育功能", past: "生活習慣與價值觀多由家人日常互動習得", now: "部分交由學校、安親班與大眾傳播媒體補充", reason: "雙薪家庭增加、親子相處時間減少", color: "#3730a3", bg: "#e0e7ff" },
    { name: "經濟功能", past: "家庭是自給自足的「生產」基本單位", now: "生產移至工廠企業，家庭轉為市場「消費」為主", reason: "工業化使生產場所改變", color: "#d97706", bg: "#fef3c7" },
    { name: "保護與照顧", past: "大家庭比鄰而居，家人之間相互支援照料", now: "部分須由社會福利、醫療、安養機構或青銀共居補足", reason: "家庭規模縮小、照顧人力不足", color: "#059669", bg: "#d1fae5" },
  ];
  let idx = 0;

  function update() {
    const f = funcs[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">🏠 古今對照儀｜家庭四大功能的時代轉變</div>
          <div class="diagram-controls">
            ${funcs.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-f="${i}">${x.name}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 215" aria-label="家庭功能古今對比">
              <rect width="360" height="215" rx="14" fill="${f.bg}" />
              <rect x="20" y="24" width="145" height="118" rx="12" fill="#fff" stroke="#94a3b8" stroke-width="2" />
              <text x="92" y="50" text-anchor="middle" font-size="13" font-weight="900" fill="#475569">🌾 過去農業社會</text>
              <text x="92" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${f.name}</text>
              <text x="92" y="118" text-anchor="middle" font-size="11" fill="#64748b">家庭內部自給承擔</text>

              <text x="180" y="90" text-anchor="middle" font-size="22" font-weight="900" fill="${f.color}">➜</text>

              <rect x="195" y="24" width="145" height="118" rx="12" fill="#fff" stroke="${f.color}" stroke-width="2.5" />
              <text x="267" y="50" text-anchor="middle" font-size="13" font-weight="900" fill="${f.color}">🏙️ 現代工商業</text>
              <text x="267" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">多元資源協力</text>
              <text x="267" y="118" text-anchor="middle" font-size="11" fill="#475569">市場／學校／社福</text>

              <rect x="20" y="158" width="320" height="38" rx="10" fill="#ffffffdd" />
              <text x="180" y="182" text-anchor="middle" font-size="12" font-weight="900" fill="${f.color}">轉變主因：${f.reason}</text>
            </svg>
          </div>
          <div class="info-readout">
            <h4>${f.name}</h4>
            <p><strong>過去</strong>：${f.past}</p>
            <p><strong>現在</strong>：${f.now}</p>
            <p style="margin-bottom:0;color:var(--primary-dark);"><strong>關鍵原因</strong>：${f.reason}</p>
          </div>
        </div>
      </div>
    `;
    el.querySelectorAll("[data-f]").forEach((b) =>
      b.addEventListener("click", () => { idx = Number(b.dataset.f); update(); })
    );
  }
  update();
}

export function getC3ExamSvg(type) {
  if (type === "examC3_114") {
    return `<svg viewBox="0 0 440 165" aria-label="114會考姊妹與配偶家系圖">
      <rect width="440" height="165" rx="12" fill="#f8fafc" />
      <text x="220" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#475569">姊妹婚後親屬關係示意圖（＝表配偶，└─┘表姊妹）</text>
      <path d="M165,78 L165,48 L275,48 L275,78" fill="none" stroke="#3730a3" stroke-width="2.5" />
      <text x="220" y="43" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">親姊妹</text>
      <circle cx="70" cy="100" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5" />
      <text x="70" y="105" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">甲</text>
      <line x1="94" y1="96" x2="141" y2="96" stroke="#e11d48" stroke-width="2.5" />
      <line x1="94" y1="104" x2="141" y2="104" stroke="#e11d48" stroke-width="2.5" />
      <circle cx="165" cy="100" r="24" fill="#fce7f3" stroke="#db2777" stroke-width="2.5" />
      <text x="165" y="105" text-anchor="middle" font-size="15" font-weight="900" fill="#831843">乙</text>
      <circle cx="275" cy="100" r="24" fill="#fce7f3" stroke="#db2777" stroke-width="2.5" />
      <text x="275" y="105" text-anchor="middle" font-size="15" font-weight="900" fill="#831843">丙</text>
      <line x1="299" y1="96" x2="346" y2="96" stroke="#e11d48" stroke-width="2.5" />
      <line x1="299" y1="104" x2="346" y2="104" stroke="#e11d48" stroke-width="2.5" />
      <circle cx="370" cy="100" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5" />
      <text x="370" y="105" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">丁</text>
      <text x="220" y="148" text-anchor="middle" font-size="11" fill="#64748b">四人皆為同輩（甲乙配偶、丙丁配偶、乙丙姊妹、甲丁連襟）</text>
    </svg>`;
  }
  if (type === "examC3_110") {
    return `<svg viewBox="0 0 460 185" aria-label="110會考補考兩家親屬關係圖">
      <rect width="460" height="185" rx="12" fill="#f8fafc" />
      <circle cx="80" cy="46" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="2" />
      <text x="80" y="51" text-anchor="middle" font-size="14" font-weight="900">甲</text>
      <line x1="100" y1="43" x2="140" y2="43" stroke="#e11d48" stroke-width="2" />
      <line x1="100" y1="49" x2="140" y2="49" stroke="#e11d48" stroke-width="2" />
      <circle cx="160" cy="46" r="20" fill="#fce7f3" stroke="#db2777" stroke-width="2" />
      <text x="160" y="51" text-anchor="middle" font-size="14" font-weight="900">乙</text>
      <path d="M120,49 L120,90 M80,90 L160,90 M80,90 L80,120 M160,90 L160,120" fill="none" stroke="#334155" stroke-width="2" />
      <circle cx="80" cy="140" r="20" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
      <text x="80" y="145" text-anchor="middle" font-size="14" font-weight="900">丙</text>
      <circle cx="160" cy="140" r="20" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2" />
      <text x="160" y="145" text-anchor="middle" font-size="14" font-weight="900">丁</text>

      <line x1="180" y1="137" x2="250" y2="137" stroke="#e11d48" stroke-width="2" />
      <line x1="180" y1="143" x2="250" y2="143" stroke="#e11d48" stroke-width="2" />

      <circle cx="270" cy="140" r="20" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
      <text x="270" y="145" text-anchor="middle" font-size="14" font-weight="900">戊</text>
      <path d="M270,120 L270,90 L330,90 L330,49" fill="none" stroke="#334155" stroke-width="2" />
      <circle cx="290" cy="46" r="20" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />
      <text x="290" y="51" text-anchor="middle" font-size="14" font-weight="900">己</text>
      <line x1="310" y1="43" x2="350" y2="43" stroke="#e11d48" stroke-width="2" />
      <line x1="310" y1="49" x2="350" y2="49" stroke="#e11d48" stroke-width="2" />
      <circle cx="370" cy="46" r="20" fill="#dcfce7" stroke="#16a34a" stroke-width="2" />
      <text x="370" y="51" text-anchor="middle" font-size="14" font-weight="900">庚</text>
    </svg>`;
  }
  return "";
}
