(function () {
  "use strict";

  const ORG_META = {
    Anthropic: { cn: "Anthropic", logo: "./assets/logos/anthropic.svg", domestic: false },
    OpenAI: { cn: "OpenAI", logo: "./assets/logos/openai.svg", domestic: false },
    Google: { cn: "Google 谷歌", logo: "./assets/logos/google.svg", domestic: false },
    Meta: { cn: "Meta", logo: "./assets/logos/meta.svg", domestic: false },
    Alibaba: { cn: "阿里千问", logo: "./assets/logos/alibaba.svg", domestic: true },
    DeepSeek: { cn: "深度求索", logo: "./assets/logos/deepseek.svg", domestic: true },
    "Zhipu AI": { cn: "智谱 AI", logo: "./assets/logos/zhipu.svg", domestic: true },
    "Moonshot AI": { cn: "月之暗面", logo: "./assets/logos/moonshot.svg", domestic: true },
    xAI: { cn: "xAI", logo: "./assets/logos/xai.svg", domestic: false },
    Tencent: { cn: "腾讯混元", logo: "./assets/logos/tencent.svg", domestic: true },
    MiniMax: { cn: "MiniMax 稀宇", logo: "./assets/logos/minimax.svg", domestic: true },
    Mistral: { cn: "Mistral", logo: "./assets/logos/mistral.svg", domestic: false },
    NVIDIA: { cn: "英伟达", logo: "./assets/logos/nvidia.svg", domestic: false },
    StepFun: { cn: "阶跃星辰", logo: "./assets/logos/stepfun.svg", domestic: true },
    Xiaomi: { cn: "小米", logo: "./assets/logos/xiaomi.svg", domestic: true },
    Upstage: { cn: "Upstage", logo: "./assets/logos/upstage.svg", domestic: false },
    "Reflection AI": { cn: "Reflection AI", logo: "./assets/logos/reflection.svg", domestic: false },
    Amazon: { cn: "Amazon", logo: "./assets/logos/amazon.svg", domestic: false },
    Synlan: { cn: "讯飞星火 / Synlan", logo: "./assets/logos/synlan.svg", domestic: true },
    "Thinking Machines": {
      cn: "Thinking Machines",
      logo: "./assets/logos/thinking-machines.png",
      domestic: false,
    },
  };

  function getOrgInfo(org) {
    const base = ORG_META[org] || {
      cn: org || "未知厂商",
      logo: "./assets/cnml-logo.svg",
      domestic: false,
    };
    const embedded = window.CNML_LOGOS && window.CNML_LOGOS[org];
    return embedded ? { ...base, logo: embedded } : base;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const state = {
    metadata: null,
    rankings: [],
    mode: "models", // models | labs
    filter: "all", // all | domestic | Open Source | Proprietary
    query: "",
    sortKey: "index", // index | cost | time
    sortDir: "desc", // desc | asc
    modalModel: null,
  };

  const el = {
    metaLine: document.getElementById("metaLine"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    pillBtns: Array.from(document.querySelectorAll(".pill-btn")),
    countAll: document.getElementById("countAll"),
    countDomestic: document.getElementById("countDomestic"),
    countOss: document.getElementById("countOss"),
    countProp: document.getElementById("countProp"),
    modeBtns: Array.from(document.querySelectorAll(".mode-btn")),
    hlFrontierBtn: document.getElementById("hlFrontierBtn"),
    hlCn1Btn: document.getElementById("hlCn1Btn"),
    hlDailyBtn: document.getElementById("hlDailyBtn"),
    hlEfficientBtn: document.getElementById("hlEfficientBtn"),
    topChart: document.getElementById("topChart"),
    tableToolbar: document.getElementById("tableToolbar"),
    filterStatus: document.getElementById("filterStatus"),
    resetBtn: document.getElementById("resetBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    sortBtns: Array.from(document.querySelectorAll(".sort-th")),
    sortArrows: Array.from(document.querySelectorAll(".sort-arrows")),
    tableBody: document.getElementById("tableBody"),
    emptyState: document.getElementById("emptyState"),
    tooltip: document.getElementById("chartTooltip"),
    backToTop: document.getElementById("backToTop"),
    modelModal: document.getElementById("modelModal"),
    modalLogo: document.getElementById("modalLogo"),
    modalModelName: document.getElementById("modalModelName"),
    modalOrg: document.getElementById("modalOrg"),
    modalBadges: document.getElementById("modalBadges"),
    modalIndex: document.getElementById("modalIndex"),
    modalCi: document.getElementById("modalCi"),
    modalCost: document.getElementById("modalCost"),
    modalTime: document.getElementById("modalTime"),
    modalGap: document.getElementById("modalGap"),
    modalBenchmarks: document.getElementById("modalBenchmarks"),
    modalCopyBtn: document.getElementById("modalCopyBtn"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
  };

  function buildDataset() {
    const q = state.query.trim().toLowerCase();
    let list = state.rankings.filter((r) => {
      const info = getOrgInfo(r.organization);
      if (state.filter === "domestic" && !info.domestic) return false;
      if (
        (state.filter === "Open Source" || state.filter === "Proprietary") &&
        r.license !== state.filter
      ) {
        return false;
      }
      if (q) {
        const hit =
          r.model.toLowerCase().includes(q) ||
          r.organization.toLowerCase().includes(q) ||
          info.cn.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });

    if (state.mode === "labs") {
      const bestByOrg = new Map();
      for (const item of list) {
        if (!bestByOrg.has(item.organization)) {
          bestByOrg.set(item.organization, item);
        }
      }
      list = Array.from(bestByOrg.values()).map((item, i) => ({
        ...item,
        displayRank: i + 1,
      }));
    } else {
      list = list.map((item) => ({
        ...item,
        displayRank: item.rank,
      }));
    }

    const dir = state.sortDir === "asc" ? 1 : -1;
    if (state.sortKey === "index") {
      list.sort((a, b) => (a.index - b.index) * dir || a.rank - b.rank);
    } else if (state.sortKey === "cost") {
      list.sort((a, b) => {
        if (a.cost_usd == null && b.cost_usd == null) return a.rank - b.rank;
        if (a.cost_usd == null) return 1;
        if (b.cost_usd == null) return -1;
        return (a.cost_usd - b.cost_usd) * dir || a.rank - b.rank;
      });
    } else if (state.sortKey === "time") {
      list.sort((a, b) => {
        if (a.time_seconds == null && b.time_seconds == null) return a.rank - b.rank;
        if (a.time_seconds == null) return 1;
        if (b.time_seconds == null) return -1;
        return (a.time_seconds - b.time_seconds) * dir || a.rank - b.rank;
      });
    }

    return list;
  }

  function getTopDomesticRank() {
    const first = state.rankings.find((r) => getOrgInfo(r.organization).domestic);
    return first ? first.rank : null;
  }

  function renderTopChart(topItems) {
    const items = topItems.slice(0, 15);
    if (items.length === 0) {
      el.topChart.innerHTML = "";
      return;
    }

    const topDomesticRank = getTopDomesticRank();
    const minY = 1100;
    const maxY = 1480;
    const ticks = [1400, 1300, 1200, 1100];
    const span = maxY - minY;

    const gridHtml = ticks
      .map((val) => {
        const bottomPct = ((val - minY) / span) * 100;
        return `<div class="chart-gridline" style="bottom: ${bottomPct.toFixed(2)}%"><span class="chart-y-label">${val.toLocaleString("en-US")}</span></div>`;
      })
      .join("");

    const colsHtml = items
      .map((item) => {
        const barPct = Math.max(4, Math.min(100, ((item.index - minY) / span) * 100));
        const ciLowPct = Math.max(0, Math.min(100, ((item.ci_low - minY) / span) * 100));
        const ciHighPct = Math.max(0, Math.min(100, ((item.ci_high - minY) / span) * 100));
        const whiskerHeight = Math.max(2, ciHighPct - ciLowPct);
        const labelBottom = Math.min(93, Math.max(barPct, ciHighPct) + 2.5);
        const isCn1 = item.rank === topDomesticRank;
        const cn1Bottom = Math.min(99, labelBottom + 8.5);

        return `
          <div
            class="chart-col${isCn1 ? " is-cn1" : ""}"
            data-rank="${item.rank}"
            data-model="${escapeHtml(item.model)}"
            data-org="${escapeHtml(item.organization)}"
            data-index="${item.index}"
            data-ci="${item.ci_low} – ${item.ci_high}"
            data-cost="${escapeHtml(item.cost_per_task_p50)}"
            data-time="${escapeHtml(item.time_per_task_p50)}"
          >
            ${isCn1 ? `<span class="chart-cn1-tag" style="bottom: ${cn1Bottom.toFixed(2)}%">国模#1</span>` : ""}
            <span class="chart-bar-score" style="bottom: ${labelBottom.toFixed(2)}%">${item.index.toLocaleString("en-US")}</span>
            <div class="chart-whisker" style="bottom: ${ciLowPct.toFixed(2)}%; height: ${whiskerHeight.toFixed(2)}%"></div>
            <div class="chart-bar" style="height: ${barPct.toFixed(2)}%"></div>
          </div>
        `;
      })
      .join("");

    const xHtml = items
      .map((item) => {
        const info = getOrgInfo(item.organization);
        return `
          <button
            type="button"
            class="chart-x-item"
            data-rank="${item.rank}"
            title="${escapeHtml(item.model)}"
          >
            <img class="chart-logo" src="${escapeHtml(info.logo)}" alt="${escapeHtml(item.organization)}">
            <span class="chart-x-name">${escapeHtml(item.short_name)}</span>
            ${item.tier ? `<span class="chart-x-tier">${escapeHtml(item.tier)}</span>` : ""}
          </button>
        `;
      })
      .join("");

    el.topChart.innerHTML = `
      <div class="chart-plot-area">
        ${gridHtml}
        <div class="chart-bars-row" style="grid-template-columns: repeat(${items.length}, minmax(0, 1fr))">${colsHtml}</div>
      </div>
      <div class="chart-x-row" style="grid-template-columns: repeat(${items.length}, minmax(0, 1fr))">${xHtml}</div>
    `;
  }

  function renderTable(list) {
    const isCustom =
      state.query.trim() !== "" ||
      state.filter !== "all" ||
      state.mode !== "models" ||
      state.sortKey !== "index" ||
      state.sortDir !== "desc";

    el.clearSearchBtn.hidden = state.query.trim() === "";
    el.tableToolbar.hidden = !isCustom;
    if (isCustom) {
      const modeLabel = state.mode === "labs" ? "厂商代表榜" : "模型完整榜";
      el.filterStatus.textContent = `${modeLabel} · 当前显示 ${list.length} / ${state.rankings.length} 条`;
    }

    el.sortBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.sort === state.sortKey);
    });
    el.sortArrows.forEach((sp) => {
      const key = sp.dataset.arrow;
      sp.textContent =
        key !== state.sortKey ? "↕" : state.sortDir === "asc" ? "▴" : "▾";
    });

    if (list.length === 0) {
      el.tableBody.innerHTML = "";
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;

    const idxMin = 700;
    const idxMax = 1480;
    const idxSpan = idxMax - idxMin;
    const maxCostLog = Math.log10(11.5 * 100 + 1);
    const maxTimeSec = 1488;

    const topDomesticRank = getTopDomesticRank();
    const rowsHtml = list
      .map((item, idx) => {
        const rankNum =
          state.sortKey === "index" &&
          state.sortDir === "desc" &&
          state.filter === "all" &&
          state.query.trim() === ""
            ? item.displayRank
            : state.mode === "labs"
            ? idx + 1
            : item.rank;

        const badgeCls = rankNum <= 3 ? ` r${rankNum}` : "";
        const info = getOrgInfo(item.organization);
        const idxPct = Math.max(4, Math.min(100, ((item.index - idxMin) / idxSpan) * 100));
        const ciLowPct = Math.max(0, Math.min(100, ((item.ci_low - idxMin) / idxSpan) * 100));
        const ciHighPct = Math.max(0, Math.min(100, ((item.ci_high - idxMin) / idxSpan) * 100));
        const ciW = Math.max(1.5, ciHighPct - ciLowPct);

        const costPct =
          item.cost_usd == null
            ? 0
            : Math.max(4, Math.min(100, (Math.log10(item.cost_usd * 100 + 1) / maxCostLog) * 100));

        const timePct =
          item.time_seconds == null
            ? 0
            : Math.max(3, Math.min(100, (item.time_seconds / maxTimeSec) * 100));

        return `
          <tr>
            <td class="col-model">
              <div class="model-row">
                <span class="rank-badge${badgeCls}">${rankNum}</span>
                <img class="org-logo" src="${escapeHtml(info.logo)}" alt="${escapeHtml(item.organization)}" title="${escapeHtml(info.cn)}">
                <div class="model-name-wrap">
                  <button type="button" class="model-btn" data-rank="${item.rank}">${escapeHtml(item.model)}</button>
                  ${item.rank === topDomesticRank ? '<span class="badge-cn1" title="CNML 国产智能体模型第 1">👑 国模第一</span>' : ""}
                  ${item.estimated ? '<span class="badge-est" title="基于 2026-12-14 官方 Benchmark 回归预估">新发预估</span>' : ""}
                  ${item.preliminary ? '<span class="badge-prelim">初步评估</span>' : ""}
                  ${info.domestic ? '<span class="badge-cn">国产</span>' : ""}
                  ${item.license === "Open Source" ? '<span class="badge-oss">开源</span>' : ""}
                  ${state.mode === "labs" ? `<span class="lab-sub">· ${escapeHtml(info.cn)}</span>` : ""}
                </div>
              </div>
            </td>
            <td class="col-index">
              <div class="metric-cell" title="95% 置信区间: ${item.ci_low.toLocaleString("en-US")} – ${item.ci_high.toLocaleString("en-US")}">
                <span class="metric-val">${item.index.toLocaleString("en-US")}</span>
                <div class="metric-track">
                  <div class="metric-fill-blue" style="width: ${idxPct.toFixed(1)}%"></div>
                  <div class="ci-whisker-h" style="left: ${ciLowPct.toFixed(1)}%; width: ${ciW.toFixed(1)}%"></div>
                </div>
              </div>
            </td>
            <td class="col-cost">
              <div class="metric-cell">
                <span class="metric-val${item.cost_usd == null ? " muted" : ""}">${escapeHtml(item.cost_per_task_p50)}</span>
                <div class="metric-track">
                  ${costPct > 0 ? `<div class="metric-fill-grey" style="width: ${costPct.toFixed(1)}%"></div>` : ""}
                </div>
              </div>
            </td>
            <td class="col-time">
              <div class="metric-cell">
                <span class="metric-val${item.time_seconds == null ? " muted" : ""}">${escapeHtml(item.time_per_task_p50)}</span>
                <div class="metric-track">
                  ${timePct > 0 ? `<div class="metric-fill-grey" style="width: ${timePct.toFixed(1)}%"></div>` : ""}
                </div>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    el.tableBody.innerHTML = rowsHtml;
  }

  function buildLabsDefault() {
    const seen = new Set();
    const out = [];
    for (const r of state.rankings) {
      if (!seen.has(r.organization)) {
        seen.add(r.organization);
        out.push(r);
      }
    }
    return out;
  }

  function renderAll() {
    const list = buildDataset();
    renderTable(list);
    const chartSource =
      state.mode === "labs"
        ? buildLabsDefault()
        : state.filter === "all" && state.query.trim() === ""
        ? state.rankings
        : list;
    renderTopChart(chartSource);
  }

  function openModalByRank(rank) {
    const item = state.rankings.find((r) => r.rank === Number(rank));
    if (!item) return;
    const info = getOrgInfo(item.organization);
    const top1 = state.rankings[0];

    state.modalModel = item.model;
    el.modalLogo.src = info.logo;
    el.modalLogo.alt = item.organization;
    el.modalModelName.textContent = item.model;
    el.modalOrg.textContent = `${info.cn}${info.cn !== item.organization ? ` (${item.organization})` : ""} · 总榜第 ${item.rank} / ${state.rankings.length} 名`;

    const badges = [
      item.license === "Open Source"
        ? '<span class="badge-oss">开源协议</span>'
        : '<span class="badge-prelim" style="background:rgba(168,165,158,0.14);color:#aba8a0">闭源商用</span>',
    ];
    if (item.rank === getTopDomesticRank()) badges.push('<span class="badge-cn1">👑 国模第一 · 开源第一</span>');
    if (info.domestic) badges.push('<span class="badge-cn">国产模型</span>');
    if (item.estimated) badges.push('<span class="badge-est">新发预估 · 2026-12-14</span>');
    if (item.preliminary) badges.push('<span class="badge-prelim">初步评估</span>');
    el.modalBadges.innerHTML = badges.join("");

    el.modalIndex.textContent = item.index.toLocaleString("en-US");
    el.modalCi.textContent = `95% CI: ${item.ci_low.toLocaleString("en-US")} – ${item.ci_high.toLocaleString("en-US")}`;
    el.modalCost.textContent = item.cost_per_task_p50 === "N/A" ? "暂无" : item.cost_per_task_p50;
    el.modalTime.textContent = item.time_per_task_p50 === "N/A" ? "暂无" : item.time_per_task_p50;

    if (item.benchmarks && Object.keys(item.benchmarks).length > 0) {
      const benchRows = Object.entries(item.benchmarks)
        .map(([k, v]) => `<div class="mb-item"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
        .join("");
      const noteHtml = item.pricing_note ? `<div class="mb-note">${escapeHtml(item.pricing_note)}</div>` : "";
      el.modalBenchmarks.innerHTML = `<div class="mb-title">官方 Benchmark 实测（纯基准锚定预估位次）</div><div class="mb-grid">${benchRows}</div>${noteHtml}`;
      el.modalBenchmarks.hidden = false;
    } else {
      el.modalBenchmarks.innerHTML = "";
      el.modalBenchmarks.hidden = true;
    }

    if (item.rank === 1 && state.rankings[1]) {
      el.modalGap.textContent = `当前排名第 1，领先第 2 名 ${item.index - state.rankings[1].index} 分`;
    } else if (top1) {
      el.modalGap.textContent = `距榜首 (${top1.model}) 相差 ${top1.index - item.index} 分`;
    } else {
      el.modalGap.textContent = "";
    }

    el.modalCopyBtn.textContent = "复制模型名称";
    el.modelModal.hidden = false;
  }

  function closeModal() {
    el.modelModal.hidden = true;
    state.modalModel = null;
  }

  function resetAll() {
    state.mode = "models";
    state.filter = "all";
    state.query = "";
    state.sortKey = "index";
    state.sortDir = "desc";
    el.searchInput.value = "";
    el.modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === "models"));
    el.pillBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    renderAll();
  }

  function bindEvents() {
    el.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      renderAll();
    });

    el.clearSearchBtn.addEventListener("click", () => {
      state.query = "";
      el.searchInput.value = "";
      el.searchInput.focus();
      renderAll();
    });

    el.pillBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        el.pillBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    el.modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.dataset.mode;
        el.modeBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    el.sortBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.sort;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "desc" ? "asc" : "desc";
        } else {
          state.sortKey = key;
          state.sortDir = key === "index" ? "desc" : "asc";
        }
        renderAll();
      });
    });

    el.resetBtn.addEventListener("click", resetAll);
    el.emptyResetBtn.addEventListener("click", resetAll);

    // Highlight buttons open modal
    [el.hlFrontierBtn, el.hlCn1Btn, el.hlDailyBtn, el.hlEfficientBtn].forEach((btn) => {
      if (btn) btn.addEventListener("click", () => openModalByRank(btn.dataset.rank));
    });

    // Table model buttons open modal
    el.tableBody.addEventListener("click", (e) => {
      const btn = e.target.closest(".model-btn");
      if (btn) openModalByRank(btn.dataset.rank);
    });

    // Chart hover tooltip & click modal
    el.topChart.addEventListener("mousemove", (e) => {
      const col = e.target.closest(".chart-col");
      if (!col) {
        el.tooltip.hidden = true;
        return;
      }
      const info = getOrgInfo(col.dataset.org);
      el.tooltip.innerHTML = `
        <div class="tt-title">#${col.dataset.rank} ${escapeHtml(col.dataset.model)}</div>
        <div class="tt-row">厂商：${escapeHtml(info.cn)}</div>
        <div class="tt-row">CNML 指数：${Number(col.dataset.index).toLocaleString("en-US")} (95% CI: ${escapeHtml(col.dataset.ci)})</div>
        <div class="tt-row">成本 / 耗时：${escapeHtml(col.dataset.cost)} · ${escapeHtml(col.dataset.time)}</div>
      `;
      el.tooltip.hidden = false;
      el.tooltip.style.left = `${Math.min(window.innerWidth - 290, e.clientX + 14)}px`;
      el.tooltip.style.top = `${Math.max(10, e.clientY - 68)}px`;
    });

    el.topChart.addEventListener("mouseleave", () => {
      el.tooltip.hidden = true;
    });

    el.topChart.addEventListener("click", (e) => {
      const target = e.target.closest("[data-rank]");
      if (target) openModalByRank(target.dataset.rank);
    });

    // Modal controls
    el.modalCloseBtn.addEventListener("click", closeModal);
    el.modelModal.addEventListener("click", (e) => {
      if (e.target === el.modelModal) closeModal();
    });
    el.modalCopyBtn.addEventListener("click", async () => {
      if (!state.modalModel) return;
      try {
        await navigator.clipboard.writeText(state.modalModel);
        el.modalCopyBtn.textContent = "已复制名称";
      } catch (err) {
        el.modalCopyBtn.textContent = "复制失败";
      }
    });

    document.addEventListener("keydown", (e) => {
      const activeTag = document.activeElement && document.activeElement.tagName;
      if (e.key === "Escape") {
        if (!el.modelModal.hidden) {
          closeModal();
          return;
        }
        if (document.activeElement === el.searchInput) {
          if (state.query) {
            state.query = "";
            el.searchInput.value = "";
            renderAll();
          } else {
            el.searchInput.blur();
          }
        }
      } else if (e.key === "/" && activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
        e.preventDefault();
        el.searchInput.focus();
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        el.backToTop.hidden = window.scrollY < 480;
      },
      { passive: true }
    );

    el.backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  async function loadData() {
    if (window.CNML_LEADERBOARD_DATA) return window.CNML_LEADERBOARD_DATA;
    const resp = await fetch("./data/cnml-leaderboard.json");
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return resp.json();
  }

  async function init() {
    if (window.CNML_LOGOS) {
      const seal = document.querySelector(".brand-seal");
      if (seal && window.CNML_LOGOS.CNML) seal.src = window.CNML_LOGOS.CNML;
      const hlF = document.getElementById("hlFrontierLogo");
      const hlC = document.getElementById("hlCn1Logo");
      const hlD = document.getElementById("hlDailyLogo");
      const hlE = document.getElementById("hlEfficientLogo");
      if (hlF) hlF.src = getOrgInfo("Anthropic").logo;
      if (hlC) hlC.src = getOrgInfo("DeepSeek").logo;
      if (hlD) hlD.src = getOrgInfo("OpenAI").logo;
      if (hlE) hlE.src = getOrgInfo("Meta").logo;
    }

    bindEvents();

    try {
      const data = await loadData();
      state.metadata = data.metadata || {};
      state.rankings = Array.isArray(data.rankings) ? data.rankings : [];

      const total = state.rankings.length;
      const domestic = state.rankings.filter((r) => getOrgInfo(r.organization).domestic).length;
      const oss = state.rankings.filter((r) => r.license === "Open Source").length;
      const prop = total - oss;

      el.countAll.textContent = String(total);
      el.countDomestic.textContent = String(domestic);
      el.countOss.textContent = String(oss);
      el.countProp.textContent = String(prop);

      el.metaLine.textContent = `2026-12-14 更新 · 3,096,182 次会话 · ${total} 款模型`;

      renderAll();
    } catch (err) {
      el.metaLine.textContent = "数据加载失败，请检查 data/leaderboard-data.js。";
    }
  }

  init();
})();
