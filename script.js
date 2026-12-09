/**
 * ============================================================================
 * 1. 个人信息配置（如需修改姓名、邮箱、GitHub 链接或论文题目，直接改这里即可）
 * ============================================================================
 */
const PROFILE_CONFIG = {
  name: "陈柔羽",
  subtitle: "2027 届应用统计学本科 · 广州数据分析 / 统计建模 / 风险控制实习",
  bio: "应用统计学本科在读，注重<strong>统计推断严谨性</strong>与<strong>商业决策落地</strong>的结合。熟练运用 SQL、Python 与统计建模方法，完成从数据清洗、假设检验、多重共线性诊断到机器学习预测与成本收益阈值寻优的端到端分析闭环。",
  email: "3157282415@qq.com",
  githubUrl: "https://github.com/chenrouyu761-netizen",
  resumeUrl: "assets/resume.pdf",
  thesisTitle: "广东省 21 市外贸竞争力影响因素实证研究",
  thesisDesc: "立足粤港澳大湾区与广东省 21 个地级市面板数据，综合运用多元统计评价（主成分/因子分析或熵权法）与回归计量模型，量化分析区域产业结构、区位要素与外贸竞争力的空间分异及驱动机制。"
};

/**
 * ============================================================================
 * 2. 实战项目真实数据（严格提取自两个项目的 report.md 与 outputs/*.csv / json）
 * ============================================================================
 */
const PROJECTS_DATA = [
  {
    id: "telco-churn",
    category: "风险建模 · 成本收益决策",
    dataset: "OpenML Telco-Customer-Churn (N = 7,032)",
    title: "用户流失预测与挽留成本最优决策模型",
    techStack: ["Python", "statsmodels Logit", "XGBoost", "VIF 共线性排查", "假设检验", "阈值收益寻优"],
    cardKpis: [
      { value: "0.8377", label: "XGBoost ROC-AUC (Logit 0.8336)" },
      { value: "¥10,710", label: "最优阈值 0.35 预期净收益 (ROI 108.8%)" },
      { value: "+22.9%", label: "较默认阈值 0.50 净收益增幅 (+¥1,995)" }
    ],
    conclusion:
      "在 7,032 名真实电信用户（整体流失率 26.58%）中，通过 VIF 共线性剔除与商业收益函数寻优，将 XGBoost 概率拦截阈值从 0.50 下调至 0.35，测试集单轮净收益由 ¥8,715 提升至 ¥10,710，规模化至全量用户池预计单轮净收益约 ¥53,527。",
    modalKpis: [
      { value: "7,032 人", label: "清洗后有效样本（流失率 26.58%）" },
      { value: "0.8377 / 0.8336", label: "XGBoost vs 逻辑回归 ROC-AUC" },
      { value: "¥10,710", label: "t* = 0.35 单轮净收益（+22.9%）" },
      { value: "108.8%", label: "最优阈值下营销投资回报率 ROI" }
    ],
    background:
      "在存量竞争的电信与订阅制业务中，盲目向全量用户发放挽留补贴会产生严重沉没成本，而直接沿用模型默认阈值（0.50）又会漏掉大量中高风险流失客群。本项目基于 OpenML 真实电信用户数据（原始 7,043 条，剔除 11 条新入网未出账缺失值后保留 7,032 条，其中流失 1,869 人），设定单客补贴成本 C = ¥20、挽留成功率 r = 50%、成功挽回净收益 V = ¥150，构建期望净收益目标函数 Profit(t) = 55·TP(t) − 20·FP(t)（理论贝叶斯盈亏平衡阈值 p > 20/75 ≈ 0.2667）。",
    methodology: [
      "<strong>严格统计假设检验</strong>：对 3 个连续变量执行 D'Agostino-Pearson 正态性检验（均极显著非正态，p < 10⁻³²），统一采用非参数 Mann-Whitney U 检验（Rank-biserial 效应量）与 16 个分类变量的 Pearson 卡方检验（Cramér's V）。",
      "<strong>结构性冗余归并与迭代 VIF 筛选</strong>：按 8:2 分层抽样（训练集 5,625 / 测试集 1,407），先归并结构性共线取值，再以 VIF > 10 为阈值迭代剔除 MonthlyCharges（VIF = 870.24）与 TotalCharges（VIF = 10.81），最终 21 个独立特征最大 VIF 降至 2.80。",
      "<strong>可解释归因 + 树模型对比</strong>：使用 statsmodels.Logit 输出回归系数、p 值与 Odds Ratio 95% 置信区间（McFadden Pseudo R² = 0.2865），并与 XGBoost 在 ROC-AUC、PR-AUC 维度对比。",
      "<strong>全区间概率阈值遍历</strong>：在 0.10–0.90（步长 0.05）遍历 17 档阈值，精准定位商业净收益最大化决策点。"
    ],
    findings: [
      "<strong>单变量归因</strong>：19 个特征中 17 个统计显著，性别（p = 0.4905）与基础电话（p = 0.3499）不显著；按月签约流失率高达 <strong>42.7%</strong>（两年期仅 2.8%，超 15 倍差距），流失用户在网时长中位数仅 <strong>10 个月</strong>（未流失 38 个月），电子支票用户流失率达 <strong>45.3%</strong>。",
      "<strong>逻辑回归核心 Odds Ratio</strong>：光纤宽带为头号危险因子（<strong>OR = 2.47</strong>，95% CI [2.02, 3.02]），其次为电子支票（<strong>OR = 1.48</strong>）与多线电话（<strong>OR = 1.41</strong>）；两年期合约是最强保护因子（<strong>OR = 0.25</strong>，降险 75.0%），在网时长每增 1 SD（≈24.5 月）降险 55.3%（<strong>OR = 0.45</strong>），网络安全（OR = 0.67）与技术支持（OR = 0.70）亦显著增强粘性。",
      "<strong>模型排序与阈值陷阱</strong>：XGBoost 在 ROC-AUC（<strong>0.8377 vs 0.8336</strong>）和 PR-AUC（<strong>0.6484 vs 0.6188</strong>）上全面领先；但在默认阈值 0.50 下 XGBoost 偏保守（Recall 0.5374），净收益仅 ¥8,715；将阈值下调至 <strong>0.35</strong> 后，覆盖 492 人、命中 274 名真流失用户（捕获率 73.3%），净收益跃升至 <strong>¥10,710（+22.9%）</strong>。"
    ],
    tableTitle: "核心模型与最优阈值商业收益对比（测试集 N = 1,407）",
    tableHeaders: ["方案 / 模型", "决策阈值", "ROC-AUC", "覆盖人数", "命中真流失 (TP)", "补贴成本", "预期净收益", "营销 ROI"],
    tableRows: [
      { cells: ["XGBoost（最优方案）", "0.35", "0.8377", "492", "274", "¥9,840", "¥10,710", "108.8%"], highlight: true },
      { cells: ["逻辑回归（最优阈值）", "0.35", "0.8336", "482", "267", "¥9,640", "¥10,385", "107.7%"] },
      { cells: ["XGBoost（预算收缩档）", "0.40", "0.8377", "428", "249", "¥8,560", "¥10,115", "118.2%"] },
      { cells: ["逻辑回归（默认阈值）", "0.50", "0.8336", "337", "217", "¥6,740", "¥9,535", "141.5%"] },
      { cells: ["XGBoost（默认阈值）", "0.50", "0.8377", "318", "201", "¥6,360", "¥8,715", "137.0%"] }
    ],
    recommendations: [
      "<strong>部署 0.35 动态预警投放</strong>：生产环境使用 XGBoost 评分 + 逻辑回归归因看板，精准拦截前 35% 高风险人群；若预算收紧可沿曲线平滑上调至 0.40（预算省 13%、ROI 升至 118.2%）。",
      "<strong>攻坚“按月签约 + 入网前 10 个月”高危期</strong>：将 ¥20 现金补贴升级为“首月减免 ¥20 + 转签一年期合约享 9 折”定向转签券，利用合约护城河将流失发生比压降 53%–75%。",
      "<strong>光纤体验排查 + 粘性增值包替代现金</strong>：针对头号风险群体光纤用户（OR = 2.47），以“免费赠送 3 个月网络安全 + 技术支持”替代纯现金补贴，提升长期切换成本。",
      "<strong>电子支票迁移自动扣款 + A/B 闭环</strong>：向电子支票高风险用户（流失率 45.3%）推送“绑定自动扣款立减 ¥20”，并保留 10% 对照组实测真实挽留率 r，按季度重校准阈值 t*。"
    ],
    charts: [
      {
        src: "assets/charts/telco_01_feature_distribution_comparison.png",
        title: "核心显著特征在流失与未流失组间的分布对比",
        desc: "直观呈现合约类型、在网时长、支付方式与网络服务的显著流失差异"
      },
      {
        src: "assets/charts/telco_02_logit_odds_ratio_forest.png",
        title: "逻辑回归主要特征优势比（Odds Ratio）森林图",
        desc: "VIF 共线性排查后，各独立因子的风险倍数与 95% 置信区间"
      },
      {
        src: "assets/charts/telco_03_roc_comparison.png",
        title: "逻辑回归 vs XGBoost ROC 曲线对比",
        desc: "XGBoost（AUC = 0.8377）在全阈值排序能力上优于逻辑回归（AUC = 0.8336）"
      },
      {
        src: "assets/charts/telco_04_threshold_profit_curve.png",
        title: "概率阈值与预期净收益寻优曲线",
        desc: "t* = 0.35 达到净收益峰值 ¥10,710，较默认阈值 0.50 提升 +22.9%"
      }
    ]
  },
  {
    id: "ecommerce-rfm",
    category: "电商增长 · SQL 留存与 RFM 分群",
    dataset: "UCI Online Retail (541,909 → 397,884 行)",
    title: "电商用户消费行为与 RFM 客户价值分群分析",
    techStack: ["SQLite SQL", "窗口函数 Cohort", "Python", "K-Means 聚类", "RFM 分群", "Matplotlib / Seaborn"],
    cardKpis: [
      { value: "£8.91M", label: "397,884 行有效流水总 GMV (4,338 客)" },
      { value: "64.94%", label: "16.6% 核心 VIP 客群 GMV 贡献占比" },
      { value: "15%–24%", label: "新客次月留存区间 (老客旺季达 50.3%)" }
    ],
    conclusion:
      "基于 UCI 541,909 行真实跨境电商流水（清洗保留 397,884 行，保留率 73.42%），通过 SQL 窗口函数留存诊断与 K-Means (K = 4) 聚类揭示极致“二八效应”与 14.81% 退单损耗，给出可撬动 £350K–£500K 增量 GMV 的分层运营方案。",
    modalKpis: [
      { value: "397,884 行", label: "有效交易明细（保留率 73.42%）" },
      { value: "£8,911,408", label: "总 GMV（18,532 笔订单 / 4,338 客）" },
      { value: "£480.87", label: "平均客单价 AOV（B2B 批发特征）" },
      { value: "14.81%", label: "全量退货订单占比（有 ID 口径 16.47%）" }
    ],
    background:
      "基于一家英国在线零售与礼赠品电商 12 个月（2010-12-01 至 2011-12-09）的 541,909 行真实交易流水，端到端打通“原始数据采集 → 严格口径清洗与 SQLite 建库 → SQL 多维经营指标与 Cohort 留存诊断 → RFM K-Means 价值分群 → 精细化运营与退单风控”。原始数据中剔除 135,080 行缺失 CustomerID、10,624 行负数量、2,517 行非正单价，并将 9,288 行 C 开头退单单独打标存入 order_flags 表，形成 397,884 行高质量有效交易表。",
    methodology: [
      "<strong>SQLite 关系建库与多维 SQL 指标</strong>：构建 transactions 与 order_flags 双表并建索引，使用 SQL 核算 GMV（£8,911,407.90）、AOV（£480.87）、ARPU（£2,054.27）、人均下单 4.27 次及 Top 10 国家/商品贡献。",
      "<strong>SQL 窗口函数 Cohort 留存矩阵</strong>：为每位客户标注首单月份，计算 13 个首单队列在 M0–M12 期间的月度复购留存率，定位流失黄金窗口与跨队列季节回流规律。",
      "<strong>RFM 特征工程与 K-Means 最优 K 选型</strong>：以 2011-12-10 为基准日计算 4,338 名客户的 R、F、M，经 log1p 消除严重右偏并 Z-Score 标准化；综合手肘法拐点强度（K = 4 达最大值 0.1426，惯性环比降 19.19%）与轮廓系数（0.3355），选定 K = 4 为统计与业务最优平衡点。"
    ],
    findings: [
      "<strong>Q4 圣诞旺季与海外大 B 集中度</strong>：2011 年 11 月达年度峰值（GMV £1,161.8K，占全年 13.04%）；英国本土贡献 82.01% GMV，荷兰（仅 9 客贡献 £285.4K，客单价 £3,036.66）与爱尔兰（3 客贡献 £265.5K）呈现极强海外批发商特征。",
      "<strong>异常订单与非实体 SKU 拆账发现</strong>：Top 1 商品 23843 为单客单笔 80,995 件异常冲销单；常规爆品为三层蛋糕架（22423，881 人购）与心形烛台（85123A，856 人购）；Top 10 中混入 POST（运费 £77.8K）与 M（手工调账 £53.8K），需与商品毛利解耦。",
      "<strong>Cohort 留存规律</strong>：2011 年新客次月（M1）留存集中在 <strong>15.0%–24.0%</strong>（近八成新客首月折损）；而 2010-12 老客队列 M1–M10 稳居 32.3%–39.8%，并于 11 月旺季飙升至 <strong>50.3%</strong>，全历史队列均呈现“11 月同步回流效应”。",
      "<strong>极致二八效应</strong>：720 名核心高价值 VIP（<strong>16.60%</strong>）贡献了 <strong>64.94%</strong> 的总 GMV（人均 £8,037.21，平均 12.5 天复购）；前两大梯队（43.39% 客户）合计贡献 <strong>88.58%</strong> GMV。"
    ],
    tableTitle: "K-Means (K = 4) RFM 客户价值分群画像汇总（N = 4,338）",
    tableHeaders: ["分群标签", "客户数", "客户占比", "贡献 GMV (£)", "GMV 占比", "R 均值 (天)", "F 均值 (次)", "M 均值 (£)"],
    tableRows: [
      { cells: ["核心高价值 VIP 客户", "720", "16.60%", "5,786,787.92", "64.94%", "12.5", "13.66", "8,037.21"], highlight: true },
      { cells: ["重要深耕 / 高频成长客户", "1,162", "26.79%", "2,106,281.36", "23.64%", "69.1", "4.13", "1,812.63"] },
      { cells: ["新近 / 一般潜力客户", "877", "20.22%", "462,331.95", "5.19%", "20.6", "2.05", "527.17"] },
      { cells: ["低频沉睡 / 流失风险客户", "1,579", "36.40%", "556,006.67", "6.24%", "187.7", "1.33", "352.13"] }
    ],
    recommendations: [
      "<strong>VIP 与海外大 B 分层锁客（8 月早鸟预售）</strong>：为 720 名 VIP 配备专属客户经理、阶梯返点与免运费门槛，并于 8 月下旬启动圣诞爆品（22423 / 85123A / 85099B）锁仓预售，平滑 Q4 履约峰值并锁定 60%+ 核心营收。",
      "<strong>45–60 天流失预警 + 首单 30 天二单培育</strong>：对 1,162 名重要深耕客群（R = 69 天）在 CRM 设置 R = 45/60 天自动满减召回；对 877 名新近潜力客在签收后 7/21/30 天推送二单免邮券，推动次月留存由 ~20% 提至 28%–30%，预计撬动 £350K–£500K 增量 GMV。",
      "<strong>退单治理与大额订单风控</strong>：针对 14.81% 退单率与单笔 £168K 异常取消隐患，对数量 >500 件或金额 >£5,000 订单上线人工复核与定金锁库机制，并将 POST/M 项从商品毛利口径解耦，目标将退单率压降至 10% 以内。"
    ],
    charts: [
      {
        src: "assets/charts/ecom_01_monthly_gmv_orders.png",
        title: "月度 GMV 与有效订单量双轴趋势图",
        desc: "9 月起进入圣诞备货爆发期，11 月 GMV 达 £1,161.8K 年度峰值"
      },
      {
        src: "assets/charts/ecom_02_cohort_retention_heatmap.png",
        title: "月度首单客户留存率热力图（Cohort Retention）",
        desc: "揭示新客次月折损痛点（M1 约 15%–24%）与 11 月跨队列同步回流效应"
      },
      {
        src: "assets/charts/ecom_03_kmeans_k_selection.png",
        title: "K-Means 聚类 K 值选择对比（手肘法 + 轮廓系数）",
        desc: "K = 4 时手肘拐点强度达 0.1426 最大值，兼顾统计最优与业务可解释性"
      },
      {
        src: "assets/charts/ecom_04_rfm_segment_profile.png",
        title: "各 RFM 用户分群占比与特征画像对比",
        desc: "16.6% 核心 VIP 贡献 64.94% GMV，直观定位高 ROI 防流失挽回池"
      }
    ]
  }
];

/**
 * ============================================================================
 * 3. 页面初始化与交互逻辑
 * ============================================================================
 */
(function () {
  const projectsGrid = document.getElementById("projectsGrid");
  const modal = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  const toastEl = document.getElementById("toast");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  let activeCharts = [];
  let activeChartIndex = 0;
  let toastTimer = null;

  /* 3.1 应用个人信息配置 */
  function hydrateProfile() {
    document.querySelectorAll("[data-profile]").forEach((el) => {
      const key = el.getAttribute("data-profile");
      if (!(key in PROFILE_CONFIG)) return;
      if (key === "bio") {
        el.innerHTML = PROFILE_CONFIG[key];
      } else {
        el.textContent = PROFILE_CONFIG[key];
      }
    });

    document.querySelectorAll("[data-profile-href]").forEach((el) => {
      const key = el.getAttribute("data-profile-href");
      if (key in PROFILE_CONFIG) {
        el.setAttribute("href", PROFILE_CONFIG[key]);
      }
    });

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* 3.2 渲染实战项目卡片 */
  function renderProjectCards() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = PROJECTS_DATA.map((p) => {
      const tagsHtml = p.techStack
        .map((tag) => `<span class="tech-tag">${tag}</span>`)
        .join("");

      const kpisHtml = p.cardKpis
        .map(
          (kpi) => `
          <div class="kpi-box">
            <span class="kpi-value">${kpi.value}</span>
            <span class="kpi-label">${kpi.label}</span>
          </div>`
        )
        .join("");

      const previewThumbs = p.charts
        .slice(0, 2)
        .map(
          (chart) => `
          <div class="project-preview-thumb">
            <img src="${chart.src}" alt="${chart.title}" loading="lazy" />
          </div>`
        )
        .join("");

      return `
        <article class="card project-card">
          <div>
            <div class="project-top-meta">
              <span class="project-badge">${p.category}</span>
              <span class="project-dataset">${p.dataset}</span>
            </div>
            <h3 class="project-title">${p.title}</h3>
            <div class="tech-tags">${tagsHtml}</div>
            <div class="kpi-row">${kpisHtml}</div>
            <p class="project-conclusion">${p.conclusion}</p>
            <div class="project-preview-strip">${previewThumbs}</div>
          </div>
          <div class="project-card-footer">
            <span class="chart-count">内含 ${p.charts.length} 张高清分析图表</span>
            <button type="button" class="btn btn-primary btn-sm" data-open-project="${p.id}">
              查看完整报告与图表 →
            </button>
          </div>
        </article>
      `;
    }).join("");

    projectsGrid.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const projectId = btn.getAttribute("data-open-project");
        openProjectModal(projectId);
      });
    });
  }

  /* 3.3 打开项目详情模态框 */
  function openProjectModal(projectId) {
    const project = PROJECTS_DATA.find((item) => item.id === projectId);
    if (!project) return;

    activeCharts = project.charts;
    modalCategory.textContent = `${project.category} · ${project.dataset}`;
    modalTitle.textContent = project.title;

    const kpiStripHtml = project.modalKpis
      .map(
        (k) => `
        <div class="report-kpi-card">
          <strong>${k.value}</strong>
          <span>${k.label}</span>
        </div>`
      )
      .join("");

    const methodHtml = project.methodology.map((m) => `<li>${m}</li>`).join("");
    const findingsHtml = project.findings.map((f) => `<li>${f}</li>`).join("");
    const recHtml = project.recommendations.map((r) => `<li>${r}</li>`).join("");

    const tableHeadHtml = project.tableHeaders.map((h) => `<th>${h}</th>`).join("");
    const tableBodyHtml = project.tableRows
      .map((row) => {
        const cls = row.highlight ? ' class="row-highlight"' : "";
        const tds = row.cells.map((c) => `<td>${c}</td>`).join("");
        return `<tr${cls}>${tds}</tr>`;
      })
      .join("");

    const galleryHtml = project.charts
      .map(
        (chart, idx) => `
        <figure class="chart-card" data-chart-index="${idx}" tabindex="0" role="button" aria-label="放大查看：${chart.title}">
          <div class="chart-img-wrap">
            <img src="${chart.src}" alt="${chart.title}" />
          </div>
          <figcaption>
            <strong>${chart.title}</strong>
            <span>${chart.desc}</span>
          </figcaption>
        </figure>`
      )
      .join("");

    modalBody.innerHTML = `
      <div class="report-kpi-strip">${kpiStripHtml}</div>

      <section class="report-section">
        <h3>一、业务背景与分析目标</h3>
        <p>${project.background}</p>
      </section>

      <section class="report-section">
        <h3>二、统计 / SQL 建模方法</h3>
        <ul class="report-list">${methodHtml}</ul>
      </section>

      <section class="report-section">
        <h3>三、核心量化发现</h3>
        <ul class="report-list">${findingsHtml}</ul>
        <p style="margin-top:14px;font-weight:600;color:var(--text);">${project.tableTitle}</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr>${tableHeadHtml}</tr></thead>
            <tbody>${tableBodyHtml}</tbody>
          </table>
        </div>
      </section>

      <section class="report-section">
        <h3>四、可落地业务建议</h3>
        <ul class="report-list">${recHtml}</ul>
      </section>

      <section class="report-section">
        <h3>五、高清图表画廊</h3>
        <p class="gallery-hint">点击任意图表可全屏放大查看，支持键盘左右方向键切换。</p>
        <div class="chart-gallery">${galleryHtml}</div>
      </section>
    `;

    modalBody.scrollTop = 0;
    modal.hidden = false;
    document.body.classList.add("no-scroll");

    modalBody.querySelectorAll(".chart-card").forEach((card) => {
      const idx = Number(card.getAttribute("data-chart-index"));
      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });
  }

  function closeProjectModal() {
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
  }

  /* 3.4 高清图表灯箱 Lightbox */
  function openLightbox(index) {
    if (!activeCharts.length) return;
    activeChartIndex = (index + activeCharts.length) % activeCharts.length;
    renderLightboxSlide();
    lightbox.hidden = false;
  }

  function renderLightboxSlide() {
    const chart = activeCharts[activeChartIndex];
    if (!chart) return;
    lightboxImg.src = chart.src;
    lightboxImg.alt = chart.title;
    lightboxTitle.textContent = `${chart.title} — ${chart.desc}`;
    lightboxCounter.textContent = `${activeChartIndex + 1} / ${activeCharts.length}`;
  }

  function closeLightbox() {
    lightbox.hidden = true;
  }

  /* 3.5 一键复制邮箱 + Toast 提示 */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  async function copyEmail() {
    const email = PROFILE_CONFIG.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = email;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      showToast(`已复制邮箱：${email}`);
    } catch {
      showToast(`复制失败，请手动复制：${email}`);
    }
  }

  /* 3.6 导航菜单与滚动高亮 */
  function setupNavigation() {
    if (navToggle && navMenu) {
      navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });

      navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navMenu.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* 3.7 全局事件绑定 */
  function bindEvents() {
    const copyHero = document.getElementById("copyEmailHeroBtn");
    const copyFooter = document.getElementById("copyEmailFooterBtn");
    if (copyHero) copyHero.addEventListener("click", copyEmail);
    if (copyFooter) copyFooter.addEventListener("click", copyEmail);

    if (closeModalBtn) closeModalBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", () => {
        activeChartIndex = (activeChartIndex - 1 + activeCharts.length) % activeCharts.length;
        renderLightboxSlide();
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener("click", () => {
        activeChartIndex = (activeChartIndex + 1) % activeCharts.length;
        renderLightboxSlide();
      });
    }
    if (lightbox) {
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!lightbox.hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") {
          activeChartIndex = (activeChartIndex - 1 + activeCharts.length) % activeCharts.length;
          renderLightboxSlide();
        }
        if (e.key === "ArrowRight") {
          activeChartIndex = (activeChartIndex + 1) % activeCharts.length;
          renderLightboxSlide();
        }
        return;
      }
      if (!modal.hidden && e.key === "Escape") {
        closeProjectModal();
      }
    });
  }

  hydrateProfile();
  renderProjectCards();
  setupNavigation();
  bindEvents();
})();
