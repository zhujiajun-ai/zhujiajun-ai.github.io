const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const arxiv = "https://arxiv.org/abs/";
const ssrn = "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7362483";
const optics = "https://opg.optica.org/ao/abstract.cfm?uri=ao-64-13-3561";
const bwg = "https://behaviorworldgen.github.io/";
const patch = "https://patchscene.github.io/";
const publications = [
  {
    sortDate: "2026-08-23",
    venue: "Technical Report 2026",
    workshopVenue: "CoRL 2026 Workshop",
    workshop: [
      "CoRL 2026 G4DWM-AD Workshop (Poster)",
      "CoRL 2026 G4DWM-AD Workshop（海报录用）",
    ],
    group: "world",
    title:
      "BehaviorWorldGen: Closing the Loop between Action Models and World Simulators via Controllable Behavior-Aware Structured World Generation",
    authors:
      "Jiaqi Wang, Zhuo Zhang, Haining Guan, Tingguang Zhou, Haowen Cui, ChuanYe Wang, Zhongyang Zhu, Yulong Zheng, Xuefeng Chen, Zhen Yang, Tianchen Deng, Feiyang Tan, Hangning Zhou, Bo Dai, Lixia Shen, Xiwu Chen, Xiyang Wang, Jiajun Zhu",
    links: {
      Paper: "https://arxiv.org/abs/2608.22187",
      Project: "https://behaviorworldgen.github.io/",
    },
    project: "BehaviorWorldGen",
    summary: [
      "Closes the loop between action models (VLA / end-to-end planners) and world simulators through controllable, behavior-aware structured world generation, enforcing consistent agent–ego interaction for balanced and reliable closed-loop rollouts.",
      "模拟周围交通参与者如何响应自车动作，让驾驶策略能在交互场景中接受测试。",
    ],
    id: "drive",
    image: "animals.jpg",
    caption: [
      "BehaviorWorldGen · Animal Synthesis Results — Four camera views of a bear, a dog, a goose and a sheep crossing roads.",
      "BehaviorWorldGen 动物合成结果。每行四个视角，从上至下分别是熊、狗、鹅和羊。",
    ],
    corresponding: ["Jiajun Zhu"],
    equal: 3,
    lead: true,
    video: "animals.mp4",
  },
  {
    sortDate: "2026-06-02",
    venue: "CVPR 2026",
    group: "world",
    title:
      "PatchScene: Patch-based Voxel Diffusion Model for Large-Scale Scene Completion",
    authors:
      "Qingdong Xu, Jiajun Zhu, Shilin Zhu, Xinjing He, Chao Lu, Huanran Wang, Jiyao Zhang",
    links: {
      Paper:
        "https://openaccess.thecvf.com/content/CVPR2026/papers/Xu_PatchScene_Patch-based_Voxel_Diffusion_Model_for_Large-Scale_Scene_Completion_CVPR_2026_paper.pdf",
      Project: "https://patchscene.github.io/",
      Code: "https://github.com/AFARI-Research/PatchScene",
    },
    project: "PatchScene",
    summary: [
      "PatchScene fills gaps in large 3D street scenes by reconstructing small sections of the voxel grid at a time.",
      "将大规模街景的体素网格分块，逐块重建缺失的三维结构。",
    ],
    id: "comparison",
    image: "patchscene-blue.webp",
    illustration: [
      "AI illustration of a street transitioning from sparse to dense LiDAR points.",
      "AI 示意图，街道点云由稀疏过渡到稠密。",
    ],
    caption: [
      "Input, ground truth and predicted scene completion, from left to right.",
      "从左至右为输入扫描、真实参考和场景补全结果。",
    ],
    corresponding: ["Jiyao Zhang"],
    equal: 3,
    lead: true,
    full: "patchscene.jpg",
  },
  {
    sortDate: "2026-08-17",
    venue: "TPAMI",
    review: true,
    group: "world",
    title:
      "GaussianDWM++: Language-Grounded 3D Gaussian Driving World Model for Unified Scene Understanding, Editing, and Multi-Modal Generation",
    authors:
      "Tianchen Deng, Xuefeng Chen, Shuang Wu, Qu Chen, Jiajun Zhu, Bo Dai, Jianfei Yang, Hesheng Wang",
    links: { Paper: "https://arxiv.org/abs/2608.16234" },
    project: "GaussianDWM++",
    summary: [
      "A language-grounded 3D Gaussian driving world model that unifies scene understanding, editing, and multi-modal generation within a single representation.",
      "用统一的三维模型理解驾驶场景，根据语言指令编辑场景并生成相机图像和深度图。",
    ],
    image: "gaussian.jpg",
    caption: [
      "Generated camera views and depth maps from Figure 4.",
      "论文图 4 中的多视角生成画面与深度图。",
    ],
    corresponding: ["Hesheng Wang"],
    equal: 3,
    lead: true,
  },
  {
    sortDate: "2026-08-28",
    venue: "SSRN 2026",
    review: true,
    group: "world",
    title:
      "IsoWeatherBench: An Iso-Severity Benchmark for Adverse-Weather Video Generators with a Physically-Calibrated Visibility Axis",
    authors: "Baocheng Geng, Bo Dai, Jiajun Zhu",
    links: { Paper: ssrn },
    project: "IsoWeatherBench",
    summary: [
      "An iso-severity benchmark that places adverse-weather video generators on a physically-calibrated visibility axis, revealing that apparent gains often reflect milder generated weather rather than higher quality — evaluated on nuScenes for autonomous-driving perception.",
      "在相同能见度下比较不同模型生成的视频，避免模型仅因生成的天气更温和而得分更高。",
    ],
    image: "visibility.jpg",
    splitFog: true,
    caption: [
      "Figure 3. From left to right — clear frame, AutoAWG, our model at 50 m visibility, and a physics-based rendering at 50 m.",
      "论文图 3。从左到右依次为晴天原图、AutoAWG、本文方法与物理渲染。后两列的目标能见度均为 50 米。",
    ],
    corresponding: ["Jiajun Zhu"],
    equal: 0,
    lead: true,
  },
  {
    sortDate: "2026-12-03",
    venue: "CVPR 2027",
    review: true,
    group: "world",
    title:
      "REPR: Representation Reconstruction for End-to-End Tuning with Latent Diffusion Models",
    project: "REPR",
    summary: [
      "REPR uses features from a pretrained vision model to help a diffusion model preserve what an image depicts as it compresses and denoises the image.",
      "利用预训练视觉模型提供的特征，让扩散模型在压缩和去噪时保留图像的语义信息。",
    ],
    image: "repr.jpg",
    caption: [
      "Loggerhead turtle samples generated by REPR, Figure 10.",
      "论文图 10 中由 REPR 生成的蠵龟样本。",
    ],
    corresponding: ["Shuo Chen", "Jian Yang"],
    equal: 2,
    lead: false,
    authors:
      "Haowen Cui, Ge Wu, Shuo Chen, Jiajun Zhu, Chuanye Wang, Bo Dai, Xiang Li, Jun Li, Jian Yang",
    links: { Paper: "https://arxiv.org/pdf/2612.05496" },
  },
  {
    sortDate: "2026-06-02",
    venue: "RCIM",
    review: true,
    group: "sensing",
    title:
      "NBV-Diffusion: Observation-Conditioned Generative Decision Modeling for Active 3D Scanning of Industrial Workpieces",
    authors: "Wenqin Liu, Jiajun Zhu, et al.",
    project: "NBV-Diffusion",
    summary: [
      "The robot uses the scans it has collected to choose where to move the scanner next and capture more of the workpiece.",
      "机器人根据已有的扫描结果选择下一次扫描的位置，以覆盖工件表面更多区域。",
    ],
    image: "nbv.jpg",
    full: "nbv-platform.jpg",
    results: {
      image: "nbv-results.png",
      label: ["Scan results", "扫描结果"],
      caption: [
        "Figure 7. Industrial workpieces, reconstructions after 5 and 15 frames, and manually scanned reference point clouds.",
        "图 7。从左至右为工业工件、第 5 帧和第 15 帧的累积重建结果、人工扫描的参考点云。",
      ],
    },
    caption: [
      "Figure 6. A Franka robot positions the Revopoint MetroX scanner over a workpiece on a turntable.",
      "图 6。Franka 机械臂搭载 Revopoint MetroX 扫描仪，扫描转台上的工业工件。",
    ],
    corresponding: [],
    equal: 2,
    lead: false,
  },
  {
    sortDate: "2025-05",
    venue: "Applied Optics 2025",
    group: "sensing",
    title:
      "High-Precision Stereo Calibration for 3D Measurement via Speckle-Enhanced Circular Control Point Matching",
    authors:
      "Wenqin Liu, Jiajun Zhu, Wenpan Li, Long Yang, Shaojun Hu, Zhiyi Zhang",
    links: {
      Paper: "https://opg.optica.org/ao/abstract.cfm?uri=ao-64-13-3561",
    },
    project: "Stereo calibration",
    summary: [
      "A speckle pattern helps match circular markers between two camera views for precise 3D measurements.",
      "利用散斑图案匹配左右相机图像中的圆形标记，实现高精度三维测量。",
    ],
    image: "stereo.svg",
    caption: [
      "Schematic of two cameras observing a speckle-enhanced calibration board.",
      "双目相机观测散斑增强圆形标定板的示意图。",
    ],
    corresponding: ["Zhiyi Zhang"],
    equal: 2,
    lead: false,
  },
  {
    sortDate: "2025-01-06",
    venue: "arXiv 2025",
    group: "sensing",
    title:
      "Targetless Intrinsic and Extrinsic Calibration of Multiple LiDARs and Cameras with IMU using Continuous-Time Estimation",
    authors: "Yuezhang Lv, Yunzhou Zhang, Chao Lu, Jiajun Zhu, Song Wu",
    links: { Paper: "https://arxiv.org/abs/2501.02821" },
    project: "Multi-sensor calibration",
    summary: [
      "The method tracks motion over time to calibrate multiple LiDARs, cameras and an inertial sensor together without a calibration target.",
      "利用连续的运动信息，在无需标定靶的情况下联合标定多个激光雷达、相机和惯性传感器。",
    ],
    id: "calibration",
    image: "calibration-rig.jpg",
    caption: [
      "Figure 6. The test vehicle with its LiDAR and camera locations, alongside a camera frame and a LiDAR point cloud.",
      "图 6。左侧为实车及激光雷达、相机的安装位置，右侧为相机图像和激光雷达点云。",
    ],
    corresponding: ["Yunzhou Zhang"],
    equal: 0,
    lead: true,
  },
].sort((a, b) => b.sortDate.localeCompare(a.sortDate));
const news = [
  [
    "2026.12",
    "**REPR** is on arXiv and under review at CVPR 2027.",
    "**REPR** 预印本已上线 arXiv，已投稿至 CVPR 2027。",
    "https://arxiv.org/html/2612.05496",
  ],
  [
    "2026.11",
    "**BehaviorWorldGen** accepted as a poster at the CoRL 2026 G4DWM-AD Workshop.",
    "**BehaviorWorldGen** 获 CoRL 2026 G4DWM-AD Workshop 海报录用。",
    "#drive",
  ],
  [
    "2026.08",
    "Released **IsoWeatherBench** for adverse-weather video evaluation.",
    "发布恶劣天气视频生成评测基准 **IsoWeatherBench**。",
    ssrn,
  ],
  [
    "2026.08",
    "Published **BehaviorWorldGen** driving demos.",
    "**BehaviorWorldGen** 项目主页上线，展示交互式驾驶仿真。",
    bwg,
  ],
  [
    "2026.08",
    "Submitted GaussianDWM++ to TPAMI.",
    "向 TPAMI 投稿 GaussianDWM++。",
    arxiv + "2608.16234",
  ],
  [
    "2026.06",
    "**PatchScene** accepted at CVPR 2026.",
    "**PatchScene** 获 **CVPR 2026** 接收。",
    patch,
  ],
  [
    "2025.05",
    "Our paper on high-precision stereo calibration appeared in **Applied Optics**.",
    "高精度双目标定论文发表于 **Applied Optics**。",
    optics,
  ],
  [
    "2025.01",
    "Shared our method for targetless multi-sensor calibration on arXiv.",
    "在 arXiv 发布多传感器无靶标标定方法。",
    arxiv + "2501.02821",
  ],
  [
    "2025",
    "Received an **A rating** at MEGVII for the second consecutive year.",
    "连续两年获得旷视年度**绩效 A**。",
    "#honors",
  ],
  [
    "2024",
    "I was one of 10 employees across MEGVII to receive the **Outstanding Employee Award**.",
    "获评**旷视优秀个人**，全公司当年仅 10 人获奖。",
    "#honors",
  ],
].sort(([a], [b]) => b.localeCompare(a));
let zh = false;
let filter = "all";
const labels = {
  Paper: "论文",
  Project: "项目",
  Code: "代码",
};
const me = "Jiajun Zhu";
const gallery = $("#gallery");
function creditLine(p) {
  const byline = p.authors.split(", ");
  const mine = byline.indexOf(me);
  const credit = [];
  if (p.corresponding.includes(me))
    credit.push(zh ? "通讯作者" : "Corresponding Author");
  if (mine >= 0 && mine < p.equal)
    credit.push(zh ? "共同第一作者" : "Co-first Author");
  if (p.lead) credit.unshift(zh ? "项目负责人" : "Project Lead");
  const authors = byline
    .map((author, index) => {
      const marks =
        (index < p.equal ? "*" : "") +
        (p.corresponding.includes(author) ? "†" : "");
      const name = author + (marks ? "<sup>" + marks + "</sup>" : "");
      return author === me
        ? `<strong>${name}</strong>`
        : `<span>${name}</span>`;
    })
    .join("\u2060, ");
  return { authors, roles: credit.join(" · ") };
}
function thumbnail(p, index) {
  const action = p.illustration
    ? zh
      ? "查看原始实验图"
      : "View original results"
    : p.video
      ? zh
        ? "播放演示"
        : "Play demo"
      : zh
        ? "查看大图"
        : "Enlarge image";
  const tag = p.illustration
    ? '<span class="schematic">' +
      (zh ? "AI 示意图" : "AI illustration") +
      "</span>"
    : p.image.endsWith(".svg")
      ? '<span class="schematic">' +
        (zh ? "示意图" : "Illustration") +
        "</span>"
      : "";
  const icon = p.video
    ? '<path fill="currentColor" stroke="none" d="M6 3v18l15-9z"/>'
    : '<path d="M3 10V3h7m4 0h7v7M3 14v7h7m4 0h7v-7"/>';
  const cls = p.video ? "drive" : p.splitFog ? "fog" : "still";
  return `<div class="media"><button class="frame ${cls}" data-index="${index}" aria-label="${action} — ${p.project}">
 <img src="assets/${p.image}" alt="${(p.illustration || p.caption)[+zh]}" loading="lazy">
 ${p.splitFog ? '<img src="assets/visibility.jpg" loading="lazy" alt="" class="fog-layer"><span class="fog-line"></span>' : ""}
 ${tag}<span class="round"><svg viewBox="0 0 24 24">${icon}</svg></span>
 </button>${p.video ? `<video controls muted loop playsinline poster="assets/${p.image}" preload="none" src="assets/${p.video}" aria-label="${p.caption[+zh]}" hidden></video>` : ""}</div>`;
}
const summaryToggle = $("#summaries");
if (matchMedia("(max-width: 760px)").matches)
  summaryToggle.setAttribute("aria-expanded", "false");
function updateSummaries() {
  const visible = summaryToggle.getAttribute("aria-expanded") === "true";
  $("#papers").classList.toggle("with-summaries", visible);
  $("#summaries span").textContent = zh
    ? visible
      ? "收起简介"
      : "显示简介"
    : visible
      ? "Hide summaries"
      : "Show summaries";
}
summaryToggle.onclick = () => {
  summaryToggle.setAttribute(
    "aria-expanded",
    summaryToggle.getAttribute("aria-expanded") !== "true",
  );
  updateSummaries();
};
function resourceIcon(label, url) {
  if (label === "Code") return "github";
  if (label === "Project") return "icon-web";
  if (url.endsWith(".pdf")) return "icon-pdf";
  return "icon-paper";
}
// Keep hyphenated project names and technical terms together without changing copied text.
function keepTerms(text) {
  return text.replace(
    /[A-Za-z0-9]+(?:-[A-Za-z0-9]+)+/g,
    '<span class="term">$&</span>',
  );
}

function papersFor(group) {
  return group === "all"
    ? publications
    : publications.filter((p) => p.group === group);
}
function paperId(p) {
  return p.id || p.image.split(".")[0];
}
function renderPapers() {
  $$("[data-filter]").forEach((btn) =>
    btn.setAttribute("aria-pressed", btn.dataset.filter === filter),
  );
  $("#papers").innerHTML = papersFor(filter)
    .map((p) => {
      const i = publications.indexOf(p);
      const { authors, roles } = creditLine(p);
      const title = keepTerms(p.title);
      const titleLink = p.links?.Paper
        ? `<a href="${p.links.Paper}">${title}</a>`
        : `<button data-index="${i}" data-results aria-haspopup="dialog">${title}</button>`;
      const refs = p.results
        ? `<button type="button" data-index="${i}" data-results aria-haspopup="dialog"><svg aria-hidden="true"><use href="#icon-layers"/></svg>${p.results.label[+zh]}</button>`
        : Object.entries(p.links || {})
            .map(
              ([label, url]) =>
                `<a href="${url}" aria-label="${zh ? labels[label] : label} — ${p.project}"><svg aria-hidden="true"><use href="#${resourceIcon(label, url)}"/></svg>${zh ? labels[label] : label}</a>`,
            )
            .join("");
      const workshopVenue = p.workshopVenue
        ? `<span class="venue-label" title="${p.workshop[+zh]}">${p.workshopVenue}</span>`
        : "";
      const review = p.review
        ? "<small>" + (zh ? "审稿中" : "Under review") + "</small>"
        : "";
      return `<article class="paper" id="${paperId(p)}">
 ${thumbnail(p, i)}
 <div class="info">
 <div class="credits">
 <div class="venue"><span class="venue-label">${p.venue}</span>${workshopVenue}${review}</div>
 ${roles ? `<span class="my-roles">${roles}</span>` : ""}
 </div>
 <h3 lang="en">${titleLink}</h3>
 <p class="authors" lang="en">${authors}</p>
 ${p.workshop ? '<p class="workshop">' + p.workshop[+zh] + "</p>" : ""}
 ${refs ? '<div class="refs">' + refs + "</div>" : ""}
 <p class="paper-summary">${keepTerms(p.summary[+zh])}</p>
 </div></article>`;
    })
    .join("");
}
$("#papers").onclick = (event) => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  const p = publications[button.dataset.index];
  if (p.video) {
    const video = button.nextElementSibling;
    button.hidden = true;
    video.hidden = false;
    video.focus({ preventScroll: true });
    video.play().catch(() => {});
    return;
  }
  $("#figure-title").textContent = p.project;
  const img = gallery.querySelector("img");
  const figure = button.hasAttribute("data-results") ? p.results : p;
  gallery.classList.toggle("results", figure === p.results);
  img.src = "assets/" + (figure.full || figure.image);
  img.alt = figure.caption[+zh];
  gallery.querySelector("p").textContent = img.alt;
  gallery.showModal();
};
gallery.querySelector("button").onclick = () => gallery.close();
gallery.onclick = (e) => {
  if (e.target !== gallery) return;
  const r = gallery.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    gallery.close();
};
const more = $("#more");
const updates = $("#updates");
updates.addEventListener("click", (event) => {
  if (event.target.closest('a[href="#drive"]') && !$("#drive"))
    $('[data-filter="all"]').click();
});
const wide = matchMedia("(min-width: 1120px)");
const newer = $("#newer"),
  older = $("#older");
function updateArrows() {
  const pages = updates.children.length;
  const current =
    1 + Math.round(updates.scrollTop / Math.max(1, updates.clientHeight));
  const count = wide.matches ? Math.min(current, pages) + " / " + pages : "";
  if ($("#news-page").textContent !== count)
    $("#news-page").textContent = count;
  newer.disabled = updates.scrollTop <= 1;
  older.disabled =
    updates.scrollTop + updates.clientHeight >= updates.scrollHeight - 1;
}
updates.addEventListener("scroll", updateArrows, { passive: true });
new ResizeObserver(updateArrows).observe(updates);
newer.onclick = () => updates.scrollBy(0, -updates.clientHeight);
older.onclick = () => updates.scrollBy(0, updates.clientHeight);
wide.addEventListener("change", renderNews);
function renderNews() {
  newer.ariaLabel = zh ? "较新动态" : "Newer news";
  older.ariaLabel = zh ? "较早动态" : "Older news";
  newer.title = newer.ariaLabel;
  older.title = older.ariaLabel;
  updates.tabIndex = wide.matches ? 0 : -1;
  const expanded = more.getAttribute("aria-expanded") === "true";
  const rows = news
    .slice(0, wide.matches || expanded ? news.length : 3)
    .map(([date, en, cn, url]) => {
      const title = keepTerms(zh ? cn : en).replace(
        /\*\*(.+?)\*\*/g,
        "<strong>$1</strong>",
      );
      const arrow = url?.startsWith("#") ? "down" : "out";
      return `<li><time datetime="${date.replace(".", "-")}">${date.replace(".", "/")}</time>${url ? `<a href="${url}"><span>${title}</span><svg aria-hidden="true"><use href="#${arrow}"/></svg></a>` : `<span>${title}</span>`}</li>`;
    });
  const pageSize = wide.matches ? 6 : rows.length;
  updates.replaceChildren();
  for (let i = 0; i < rows.length; i += pageSize) {
    const page = document.createElement("ul");
    page.innerHTML = rows.slice(i, i + pageSize).join("");
    updates.append(page);
  }
  updates.scrollTop = 0;
  updateArrows();
  $("#more span").textContent = expanded
    ? zh
      ? "收起"
      : "Show less"
    : zh
      ? "全部动态"
      : "View all news";
}
more.onclick = () => {
  more.setAttribute(
    "aria-expanded",
    more.getAttribute("aria-expanded") !== "true",
  );
  renderNews();
};
$$("[data-filter]").forEach(
  (btn) =>
    (btn.onclick = () => {
      filter = btn.dataset.filter;
      renderPapers();
    }),
);
function revealLinkedPaper() {
  const id = location.hash.slice(1);
  if (
    publications.some((p) => paperId(p) === id) &&
    !document.getElementById(id)
  ) {
    filter = "all";
    renderPapers();
    document.getElementById(id).scrollIntoView();
  }
}
const translated = $$("[data-zh]").map((el) => [el, el.textContent]);
function setLanguage(chinese) {
  zh = chinese;
  document.documentElement.lang = zh ? "zh-CN" : "en";
  translated.forEach(([el, en]) => {
    el.textContent = zh ? el.dataset.zh : en;
  });
  $("#menu").ariaLabel = zh ? "菜单" : "Menu";
  $$(".links a").forEach((link, i) => {
    link.title = [
      zh ? "邮件联系" : "Email",
      zh ? "谷歌学术" : "Google Scholar",
      "GitHub",
    ][i];
  });
  $(".filters").ariaLabel = zh ? "按研究方向筛选" : "Filter publications";
  $$("dialog button").forEach((b) => (b.ariaLabel = zh ? "关闭" : "Close"));
  $$(".filters button").forEach((btn) => {
    const count = papersFor(btn.dataset.filter).length;
    const number = document.createElement("span");
    number.className = "filter-count";
    number.textContent = count;
    btn.append(number);
  });
  updateSummaries();
  renderPapers();
  renderNews();
}
setLanguage(new URLSearchParams(location.search).get("lang") === "zh");
revealLinkedPaper();
window.addEventListener("hashchange", revealLinkedPaper);
const nav = $("#nav"),
  menu = $("#menu");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
const masthead = $(".tools");
const sections = $$("nav a").map((a) => [a, $(a.hash)]);
function activeSection() {
  let active = sections[0][0];
  const threshold =
    (getComputedStyle(masthead).position === "sticky"
      ? masthead.offsetHeight
      : 0) + 62;
  for (const [a, section] of sections)
    if (a.hash === "#news" && wide.matches) {
      if (location.hash === "#news") active = a;
    } else if (section.getBoundingClientRect().top <= threshold) active = a;
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
    active =
      sections.find(
        ([a]) =>
          a.hash === location.hash &&
          ["#experience", "#honors"].includes(a.hash),
      )?.[0] || sections.at(-1)[0];
  for (const [a] of sections)
    if (a === active) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
}
window.addEventListener("scroll", activeSection, { passive: true });
window.addEventListener("resize", activeSection);
window.addEventListener("hashchange", activeSection);
new ResizeObserver(activeSection).observe($("main"));
activeSection();
