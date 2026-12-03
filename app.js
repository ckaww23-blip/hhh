/* BuildMyRig — demo catalog. Prices are indicative USD; demand = relative popularity 0-100. */

const PARTS = [
  // ---------- CPUs ----------
  { id:"cpu-1", cat:"cpu", name:"AMD Ryzen 5 5600", price:129, perf:62, demand:92, note:"6c/12t — best budget value king",
    socket:"AM4", ram:"DDR4", tdp:65, cooler:true },
  { id:"cpu-2", cat:"cpu", name:"AMD Ryzen 5 7600", price:199, perf:78, demand:88, note:"6c/12t — 1080p/1440p sweet spot",
    socket:"AM5", ram:"DDR5", tdp:65, cooler:true },
  { id:"cpu-3", cat:"cpu", name:"Intel Core i5-13400F", price:180, perf:74, demand:81, note:"10c/16t — great all-rounder",
    socket:"LGA1700", ram:"DDR4/DDR5", tdp:65, cooler:true },
  { id:"cpu-4", cat:"cpu", name:"AMD Ryzen 7 7800X3D", price:329, perf:95, demand:97, note:"8c/3D-VCache — the gaming king",
    socket:"AM5", ram:"DDR5", tdp:120, cooler:false },
  { id:"cpu-5", cat:"cpu", name:"Intel Core i7-14700K", price:359, perf:97, demand:79, note:"20c — gaming + heavy multitask",
    socket:"LGA1700", ram:"DDR4/DDR5", tdp:125, cooler:false },
  { id:"cpu-6", cat:"cpu", name:"AMD Ryzen 9 7950X", price:499, perf:100, demand:68, note:"16c — creator workstation",
    socket:"AM5", ram:"DDR5", tdp:170, cooler:false },

  // ---------- Motherboards ----------
  { id:"mb-1", cat:"mobo", name:"MSI B550-A PRO (AM4)", price:99, perf:20, demand:85, note:"DDR4, PCIe 4.0 — pairs with Ryzen 5000",
    socket:"AM4", ram:"DDR4" },
  { id:"mb-2", cat:"mobo", name:"ASUS TUF B650-PLUS (AM5)", price:159, perf:35, demand:90, note:"DDR5, PCIe 4.0, future-proof",
    socket:"AM5", ram:"DDR5" },
  { id:"mb-3", cat:"mobo", name:"Gigabyte B760M DS3H (LGA1700)", price:119, perf:30, demand:83, note:"DDR4 version, solid budget Intel board",
    socket:"LGA1700", ram:"DDR4/DDR5" },
  { id:"mb-4", cat:"mobo", name:"MSI Z790 EDGE (LGA1700)", price:249, perf:50, demand:64, note:"DDR5, Wi-Fi 6E, VRM for K-chips",
    socket:"LGA1700", ram:"DDR4/DDR5" },

  // ---------- RAM ----------
  { id:"ram-1", cat:"ram", name:"Corsair Vengeance LPX 16GB (2x8) DDR4-3200", price:39, perf:18, demand:87, note:"Budget DDR4 standard",
    ram:"DDR4" },
  { id:"ram-2", cat:"ram", name:"Kingston Fury Beast 32GB (2x16) DDR4-3600", price:64, perf:26, demand:80, note:"32 GB DDR4 for creators",
    ram:"DDR4" },
  { id:"ram-3", cat:"ram", name:"G.Skill Flare X5 32GB (2x16) DDR5-6000 CL30", price:104, perf:38, demand:94, note:"The AM5 sweet spot kit",
    ram:"DDR5" },
  { id:"ram-4", cat:"ram", name:"Corsair Vengeance 64GB (2x32) DDR5-5600", price:189, perf:48, demand:55, note:"Heavy production workloads",
    ram:"DDR5" },

  // ---------- GPUs ----------
  { id:"gpu-1", cat:"gpu", name:"AMD RX 6600 8GB", price:199, perf:55, demand:90, note:"1080p entry gaming champ",
    tdp:132 },
  { id:"gpu-2", cat:"gpu", name:"NVIDIA RTX 4060 8GB", price:299, perf:68, demand:93, note:"1080p high / light 1440p, DLSS",
    tdp:115 },
  { id:"gpu-3", cat:"gpu", name:"AMD RX 7800 XT 16GB", price:499, perf:88, demand:89, note:"1440p ultra — top value per frame",
    tdp:263 },
  { id:"gpu-4", cat:"gpu", name:"NVIDIA RTX 4070 Super 12GB", price:599, perf:90, demand:91, note:"1440p + ray tracing + DLSS 3",
    tdp:220 },
  { id:"gpu-5", cat:"gpu", name:"NVIDIA RTX 4080 Super 16GB", price:999, perf:97, demand:74, note:"4K gaming / AI + creation",
    tdp:320 },
  { id:"gpu-6", cat:"gpu", name:"NVIDIA RTX 4090 24GB", price:1599, perf:100, demand:71, note:"No-compromise 4K / workstation",
    tdp:450 },

  // ---------- Storage ----------
  { id:"ssd-1", cat:"storage", name:"Crucial P3 Plus 500GB NVMe", price:35, perf:12, demand:76, note:"OS drive minimum",
    },
  { id:"ssd-2", cat:"storage", name:"WD Black SN770 1TB NVMe", price:59, perf:18, demand:95, note:"Best value 1 TB gaming SSD",
    },
  { id:"ssd-3", cat:"storage", name:"Samsung 990 Pro 2TB NVMe", price:129, perf:24, demand:84, note:"Fast PCIe 4.0, 2 TB for libraries",
    },

  // ---------- PSU ----------
  { id:"psu-1", cat:"psu", name:"EVGA 600W 80+ Bronze", price:45, perf:10, demand:78, note:"Entry non-modular 600 W",
    watts:600 },
  { id:"psu-2", cat:"psu", name:"Corsair RM750e 750W 80+ Gold", price:89, perf:16, demand:92, note:"Modular Gold — fits most mid builds",
    watts:750 },
  { id:"psu-3", cat:"psu", name:"Corsair RM850e 850W 80+ Gold", price:109, perf:20, demand:88, note:"For 300 W+ GPUs",
    watts:850 },
  { id:"psu-4", cat:"psu", name:"Seasonic FOCUS GX-1000 1000W", price:159, perf:26, demand:69, note:"High-end GPU headroom",
    watts:1000 },

  // ---------- Cooler ----------
  { id:"cool-1", cat:"cooler", name:"Stock / Wraith cooler (included)", price:0, perf:4, demand:80, note:"Fine for 65 W CPUs",
    capacity:120 },
  { id:"cool-2", cat:"cooler", name:"Thermalright Peerless Assassin 120 SE", price:35, perf:12, demand:96, note:"Air-cooling value legend",
    capacity:220 },
  { id:"cool-3", cat:"cooler", name:"Arctic Liquid Freezer III 240 AIO", price:89, perf:18, demand:85, note:"240 mm AIO for hot CPUs",
    capacity:280 },

  // ---------- Case ----------
  { id:"case-1", cat:"case", name:"Montech AIR 903 Base", price:49, perf:6, demand:86, note:"Airflow mesh, 5 fans included",
    },
  { id:"case-2", cat:"case", name:"Lian Li Lancool 216", price:99, perf:10, demand:91, note:"Class-leading airflow &amp; build quality",
    },
  { id:"case-3", cat:"case", name:"NZXT H5 Flow (white)", price:109, perf:10, demand:82, note:"Clean aesthetics, tempered glass",
    },
];

const CATEGORIES = [
  { key:"cpu", label:"Processor (CPU)", required:true },
  { key:"mobo", label:"Motherboard", required:true },
  { key:"ram", label:"Memory (RAM)", required:true },
  { key:"gpu", label:"Graphics card (GPU)", required:true },
  { key:"storage", label:"Storage (SSD)", required:true },
  { key:"psu", label:"Power supply (PSU)", required:true },
  { key:"cooler", label:"CPU Cooler", required:false },
  { key:"case", label:"Case", required:true },
];

const PRESETS = [
  { name:"🎓 Entry 1080p — $575", budget:600, use:"Esports &amp; everyday gaming",
    picks:{ cpu:"cpu-1", mobo:"mb-1", ram:"ram-1", gpu:"gpu-1", storage:"ssd-2", psu:"psu-1", cooler:"cool-1", case:"case-1" },
    why:"The RX 6600 + Ryzen 5 5600 combo is the highest value index in the whole catalog — nothing beats it below $600." },
  { name:"🎮 Mainstream 1080p/1440p — $1,180", budget:1200, use:"Modern AAA at high settings",
    picks:{ cpu:"cpu-3", mobo:"mb-3", ram:"ram-2", gpu:"gpu-2", storage:"ssd-2", psu:"psu-2", cooler:"cool-1", case:"case-1" },
    why:"RTX 4060 demand (93) plus DLSS gives headroom; the i5-13400F keeps the CPU budget sane." },
  { name:"🏆 Value-gaming 1440p — $1,520", budget:1500, use:"Ultra 1440p, high refresh",
    picks:{ cpu:"cpu-2", mobo:"mb-2", ram:"ram-3", gpu:"gpu-3", storage:"ssd-2", psu:"psu-3", cooler:"cool-2", case:"case-2" },
    why:"RX 7800 XT has the best perf-per-dollar of any current-gen GPU over $400; 16 GB VRAM is future-proof." },
  { name:"👑 High-end gaming — $2,240", budget:2200, use:"1440p max-refresh / 4K",
    picks:{ cpu:"cpu-4", mobo:"mb-2", ram:"ram-3", gpu:"gpu-4", storage:"ssd-3", psu:"psu-3", cooler:"cool-2", case:"case-2" },
    why:"7800X3D is the most demanded gaming CPU (97) and pairs perfectly with the 4070 Super." },
  { name:"🎬 Creator workstation — $2,750", budget:2800, use:"Video, 3D, streaming",
    picks:{ cpu:"cpu-6", mobo:"mb-2", ram:"ram-4", gpu:"gpu-5", storage:"ssd-3", psu:"psu-4", cooler:"cool-3", case:"case-3" },
    why:"16 cores + 64 GB + 16 GB VRAM handles 4K timelines and 3D renders; 1000 W PSU covers peak loads." },
];

/* ---------------- state ---------------- */
let build = {}; // catKey -> partId
let sortMode = "demand";
let searchTerm = "";
let budget = 1000;

/* ---------------- helpers ---------------- */
const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toLocaleString("en-US");
const byId = (id) => PARTS.find((p) => p.id === id);

function demandBadge(d) {
  if (d >= 90) return `<span class="badge hot">🔥 #1 demanded tier</span>`;
  if (d >= 80) return `<span class="badge warm">🔥 high demand</span>`;
  return `<span class="badge cool">steady demand</span>`;
}
function valueBadge(p) {
  const v = p.perf / Math.max(p.price, 1) * 100;
  if (v >= 40) return `<span class="badge value">💎 best value</span>`;
  if (v >= 20) return `<span class="badge value-ok">fair value</span>`;
  return `<span class="badge value-low">premium</span>`;
}

/* ---------------- catalog ---------------- */
function filteredParts() {
  let list = PARTS.filter((p) => p.name.toLowerCase().includes(searchTerm));
  const sorters = {
    demand: (a, b) => b.demand - a.demand,
    value: (a, b) => b.perf / Math.max(b.price,1) - a.perf / Math.max(a.price,1),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  };
  return list.sort(sorters[sortMode]);
}

function renderCatalog() {
  const el = $("#catalog");
  el.innerHTML = CATEGORIES.map((cat) => {
    const parts = filteredParts().filter((p) => p.cat === cat.key);
    if (!parts.length) return "";
    return `
      <h3 class="cat-title">${cat.label}</h3>
      <div class="cards">
        ${parts.map((p) => `
          <div class="card ${build[cat.key] === p.id ? "selected" : ""}">
            <div class="card-top">
              <strong>${p.name}</strong>
              <span class="price">${money(p.price)}</span>
            </div>
            <p class="note">${p.note}</p>
            <div class="badges">${demandBadge(p.demand)} ${valueBadge(p)}</div>
            <div class="specs">
              <span>perf ${p.perf}</span><span>demand ${p.demand}/100</span>
              ${p.socket ? `<span>socket ${p.socket}</span>` : ""}
              ${p.ram ? `<span>${p.ram}</span>` : ""}
              ${p.watts ? `<span>${p.watts} W</span>` : ""}
              ${p.tdp ? `<span>${p.tdp} W TDP</span>` : ""}
            </div>
            <button class="btn small" onclick="pickPart('${cat.key}','${p.id}')">
              ${build[cat.key] === p.id ? "✓ In build" : "Add to build"}
            </button>
          </div>`).join("")}
      </div>`;
  }).join("");
}

/* ---------------- build panel ---------------- */
function pickPart(cat, id) {
  build[cat] = build[cat] === id ? undefined : id;
  if (build[cat] === undefined) delete build[cat];
  renderAll();
}

function renderBuild() {
  const el = $("#buildList");
  el.innerHTML = CATEGORIES.map((cat) => {
    const part = byId(build[cat.key]);
    return `
      <div class="slot ${cat.required && !part ? "missing" : ""}">
        <div class="slot-label">${cat.label}${cat.required ? "" : " (optional)"}</div>
        ${part ? `
          <div class="slot-part">
            <div>
              <strong>${part.name}</strong>
              <div class="badges">${demandBadge(part.demand)}</div>
            </div>
            <div class="slot-right">
              <span class="price">${money(part.price)}</span>
              <button class="btn tiny ghost" onclick="pickPart('${cat.key}','${part.id}')">✕</button>
            </div>
          </div>` : `
          <div class="slot-empty">— pick one below ↓</div>`}
      </div>`;
  }).join("");
}

function totalWatts() {
  let w = 75; // base system
  const gpu = byId(build.gpu); const cpu = byId(build.cpu);
  if (gpu && gpu.tdp) w += gpu.tdp;
  if (cpu && cpu.tdp) w += cpu.tdp * 1.2;
  return Math.round(w);
}

function checkCompat() {
  const issues = [];
  const cpu = byId(build.cpu), mobo = byId(build.mobo), ram = byId(build.ram);
  const psu = byId(build.psu), cooler = byId(build.cooler), gpu = byId(build.gpu);
  if (cpu && mobo && cpu.socket !== mobo.socket)
    issues.push({ lvl:"err", msg:`CPU socket ${cpu.socket} doesn't fit motherboard ${mobo.socket}.` });
  if (ram && mobo && mobo.ram !== "DDR4/DDR5" && ram.ram !== mobo.ram)
    issues.push({ lvl:"err", msg:`${ram.name.split(" ").slice(0,4).join(" ")} is ${ram.ram} but board needs ${mobo.ram}.` });
  if (cpu && ram && cpu.ram !== "DDR4/DDR5" && ram.ram !== cpu.ram)
    issues.push({ lvl:"err", msg:`CPU supports ${cpu.ram} only — this RAM is ${ram.ram}.` });
  const need = totalWatts() * 1.3;
  if (psu && psu.watts < need)
    issues.push({ lvl:"warn", msg:`PSU may be undersized: system needs ~${Math.round(need)} W with headroom, PSU gives ${psu.watts} W.` });
  if (cpu && !cpu.cooler && (!cooler || cooler.capacity < cpu.tdp + 30))
    issues.push({ lvl:"warn", msg:`${cpu.name} has no stock cooler — add a cooler rated above ${cpu.tdp + 30} W capacity.` });
  if (gpu && gpu.tdp >= 300 && (!psu || psu.watts < 850))
    issues.push({ lvl:"warn", msg:`${gpu.name} draws ${gpu.tdp} W — recommend an 850 W+ PSU.` });
  if (!issues.length) return `<div class="compat-ok">✅ No compatibility issues detected. Nice rig!</div>`;
  return issues.map((i) => `<div class="issue ${i.lvl}">${i.lvl === "err" ? "⛔" : "⚠️"} ${i.msg}</div>`).join("");
}

function renderTotals() {
  const parts = Object.values(build).map(byId);
  const subtotal = parts.reduce((s, p) => s + p.price, 0);
  const perf = Math.round(parts.reduce((s, p) => s + p.perf * (p.cat === "cpu" || p.cat === "gpu" ? 2 : 1), 0) / 6);
  $("#subtotal").textContent = money(subtotal);
  $("#perfScore").textContent = perf;
  $("#valueScore").textContent = subtotal ? (perf / subtotal * 100).toFixed(1) : "0";
  $("#grandTotal").textContent = money(subtotal);
  $("#grandTotal").style.color = subtotal > budget ? "var(--red)" : "var(--green)";
  $("#compatReport").innerHTML = checkCompat();
}

function renderPresets() {
  $("#presetList").innerHTML = PRESETS.map((pr, i) => {
    const parts = Object.values(pr.picks).map(byId);
    const total = parts.reduce((s, p) => s + p.price, 0);
    const perf = Math.round(parts.reduce((s, p) => s + p.perf * (p.cat === "cpu" || p.cat === "gpu" ? 2 : 1), 0) / 6);
    const value = (perf / total * 100).toFixed(1);
    return `
      <div class="preset">
        <div class="preset-head">
          <strong>${pr.name}</strong>
          <span class="muted">${pr.use}</span>
          <button class="btn small primary" onclick="loadPreset(${i})">Load</button>
        </div>
        <div class="preset-stats">
          <span>💰 total ${money(total)}</span>
          <span>⚡ perf ${perf}</span>
          <span>📊 value ${value}</span>
        </div>
        <p class="muted small">${pr.why}</p>
      </div>`;
  }).join("");
}

function loadPreset(index) {
  build = { ...PRESETS[index].picks };
  renderAll();
  document.getElementById("builder").scrollIntoView({ behavior: "smooth" });
}

function renderTrending() {
  const top = [...PARTS].sort((a, b) => b.demand - a.demand).slice(0, 8);
  $("#trendingList").innerHTML = top.map((p, i) => `
    <div class="trend">
      <span class="rank">#${i + 1}</span>
      <div class="trend-main"><strong>${p.name}</strong><span class="muted small">${p.cat.toUpperCase()} · demand ${p.demand}/100</span></div>
      <span class="price">${money(p.price)}</span>
      <button class="btn tiny" onclick="pickPart('${p.cat}','${p.id}')">Add</button>
    </div>`).join("");
}

/* ---------------- auto-build ---------------- */
function autoBuild() {
  const B = budget;
  const pick = (cat, cap, filterFn) => {
    let cands = PARTS.filter((p) => p.cat === cat && p.price <= cap);
    if (filterFn) cands = cands.filter(filterFn);
    if (!cands.length) {
      cands = PARTS.filter((p) => p.cat === cat);
      if (filterFn) cands = cands.filter(filterFn);
      return cands.sort((a, b) => a.price - b.price)[0] || null;
    }
    return cands.sort((a, b) => (b.perf + b.demand / 4) - (a.perf + a.demand / 4))[0];
  };

  const gpu = pick("gpu", 0.45 * B);
  const cpu = pick("cpu", 0.20 * B);
  const mobo = pick("mobo", 0.10 * B, (p) => p.socket === cpu.socket &&
    (cpu.ram === "DDR4/DDR5" || p.ram === cpu.ram || p.ram === "DDR4/DDR5"));
  const ram = pick("ram", 0.08 * B, (p) => mobo.ram === "DDR4/DDR5" ? true : p.ram === mobo.ram);
  const storage = pick("storage", 0.06 * B);
  const wattNeed = 75 + (gpu.tdp || 0) + (cpu.tdp || 0) * 1.2;
  const psu = pick("psu", 0.10 * B, (p) => p.watts >= wattNeed * 1.3);
  const casePart = pick("case", 0.07 * B);
  const cooler = cpu.cooler ? null : pick("cooler", 0.06 * B, (p) => p.capacity >= cpu.tdp + 30);
  if (gpu.tdp >= 300 && psu.watts < 850) {
    const big = PARTS.filter((p) => p.cat === "psu" && p.watts >= 850)
      .sort((a, b) => a.price - b.price)[0];
    if (big) psu = big;
  }

  build = {};
  const chosen = { gpu, cpu, mobo, ram, storage, psu, case: casePart };
  if (cooler) chosen.cooler = cooler;
  for (const [cat, p] of Object.entries(chosen)) if (p) build[cat] = p.id;
  renderAll();
  document.getElementById("builder").scrollIntoView({ behavior: "smooth" });
}

/* ---------------- misc ---------------- */
function copySummary() {
  const lines = CATEGORIES.map((c) => {
    const p = byId(build[c.key]);
    return p ? `${c.label}: ${p.name} — ${money(p.price)}` : `${c.label}: —`;
  });
  const total = Object.values(build).map(byId).reduce((s, p) => s + p.price, 0);
  const text = `My BuildMyRig build (${"$" + total.toLocaleString()})\n` + lines.join("\n");
  navigator.clipboard.writeText(text).then(() => {
    $("#shareMsg").hidden = false;
    setTimeout(() => ($("#shareMsg").hidden = true), 2500);
  });
}

function renderAll() {
  renderBuild(); renderTotals(); renderCatalog(); renderTrending();
}

$("#budget").addEventListener("input", (e) => {
  budget = +e.target.value;
  $("#budgetValue").textContent = money(budget);
});
$("#autoBuild").addEventListener("click", autoBuild);
document.querySelectorAll(".quick-tiers button").forEach((b) =>
  b.addEventListener("click", () => {
    budget = +b.dataset.tier;
    $("#budget").value = budget;
    $("#budgetValue").textContent = money(budget);
    autoBuild();
  }));
$("#sortParts").addEventListener("change", (e) => { sortMode = e.target.value; renderCatalog(); });
$("#searchParts").addEventListener("input", (e) => { searchTerm = e.target.value.toLowerCase(); renderCatalog(); });
$("#clearBuild").addEventListener("click", () => { build = {}; renderAll(); });
$("#shareBuild").addEventListener("click", copySummary);

renderPresets();
renderAll();
