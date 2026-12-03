/* BuildMyRig catalog — indicative prices (USD) and demand ratings (sample data, 0-100). */

const BRAND_COLORS = {
  AMD: "#ed1c24",
  NVIDIA: "#76b900",
  Intel: "#0068b5",
  Corsair: "#f2a900",
  GSkill: "#e60012",
  Kingston: "#c8102e",
  Samsung: "#1428a0",
  WD: "#003fa5",
  Crucial: "#005e9d",
  MSI: "#ff0000",
  ASUS: "#00539b",
  Gigabyte: "#f58220",
  EVGA: "#8a919c",
  Seasonic: "#00a0df",
  Thermalright: "#8a8f98",
  Arctic: "#3aa3dc",
  Montech: "#e84545",
  LianLi: "#9aa3ad",
  NZXT: "#7a00e6",
};

const PARTS = [
  { id:"cpu-1", cat:"cpu", brand:"AMD",    name:"Ryzen 5 5600",                 price:129,  perf:62,  demand:92, note:"6C/12T, 65W",            socket:"AM4",     ram:"DDR4", tdp:65,  cooler:true },
  { id:"cpu-2", cat:"cpu", brand:"AMD",    name:"Ryzen 5 7600",                 price:199,  perf:78,  demand:88, note:"6C/12T, 65W",            socket:"AM5",     ram:"DDR5", tdp:65,  cooler:true },
  { id:"cpu-3", cat:"cpu", brand:"Intel",  name:"Core i5-13400F",               price:180,  perf:74,  demand:81, note:"10C/16T, 65W",           socket:"LGA1700", ram:"DDR4/DDR5", tdp:65,  cooler:true },
  { id:"cpu-4", cat:"cpu", brand:"AMD",    name:"Ryzen 7 7800X3D",              price:329,  perf:95,  demand:97, note:"8C/16T, 3D V-Cache",     socket:"AM5",     ram:"DDR5", tdp:120, cooler:false },
  { id:"cpu-5", cat:"cpu", brand:"Intel",  name:"Core i7-14700K",               price:359,  perf:97,  demand:79, note:"20C/28T, 125W",          socket:"LGA1700", ram:"DDR4/DDR5", tdp:125, cooler:false },
  { id:"cpu-6", cat:"cpu", brand:"AMD",    name:"Ryzen 9 7950X",                price:499,  perf:100, demand:68, note:"16C/32T, 170W",          socket:"AM5",     ram:"DDR5", tdp:170, cooler:false },

  { id:"mb-1", cat:"mobo", brand:"MSI",     name:"B550-A PRO",                   price:99,   perf:20,  demand:85, note:"AM4, DDR4, PCIe 4.0",    socket:"AM4",     ram:"DDR4" },
  { id:"mb-2", cat:"mobo", brand:"ASUS",    name:"TUF Gaming B650-PLUS",         price:159,  perf:35,  demand:90, note:"AM5, DDR5, PCIe 4.0",    socket:"AM5",     ram:"DDR5" },
  { id:"mb-3", cat:"mobo", brand:"Gigabyte",name:"B760M DS3H",                   price:119,  perf:30,  demand:83, note:"LGA1700, DDR4/DDR5",     socket:"LGA1700", ram:"DDR4/DDR5" },
  { id:"mb-4", cat:"mobo", brand:"MSI",     name:"MAG Z790 EDGE WIFI",           price:249,  perf:50,  demand:64, note:"LGA1700, DDR5, Wi-Fi 6E",socket:"LGA1700", ram:"DDR4/DDR5" },

  { id:"ram-1", cat:"ram", brand:"Corsair", name:"Vengeance LPX 16GB (2x8) DDR4-3200",  price:39,  perf:18, demand:87, note:"CL16, low profile",   ram:"DDR4" },
  { id:"ram-2", cat:"ram", brand:"Kingston",name:"Fury Beast 32GB (2x16) DDR4-3600",    price:64,  perf:26, demand:80, note:"CL18",               ram:"DDR4" },
  { id:"ram-3", cat:"ram", brand:"GSkill",  name:"Flare X5 32GB (2x16) DDR5-6000 CL30", price:104, perf:38, demand:94, note:"EXPO, AM5 sweet spot", ram:"DDR5" },
  { id:"ram-4", cat:"ram", brand:"Corsair", name:"Vengeance 64GB (2x32) DDR5-5600",     price:189, perf:48, demand:55, note:"CL36",               ram:"DDR5" },

  { id:"gpu-1", cat:"gpu", brand:"AMD",    name:"Radeon RX 6600 8GB",           price:199,  perf:55,  demand:90, note:"132W, 1080p entry",      tdp:132 },
  { id:"gpu-2", cat:"gpu", brand:"NVIDIA", name:"GeForce RTX 4060 8GB",         price:299,  perf:68,  demand:93, note:"115W, DLSS 3",           tdp:115 },
  { id:"gpu-3", cat:"gpu", brand:"AMD",    name:"Radeon RX 7800 XT 16GB",       price:499,  perf:88,  demand:89, note:"263W, 1440p ultra",      tdp:263 },
  { id:"gpu-4", cat:"gpu", brand:"NVIDIA", name:"GeForce RTX 4070 Super 12GB",  price:599,  perf:90,  demand:91, note:"220W, DLSS 3",           tdp:220 },
  { id:"gpu-5", cat:"gpu", brand:"NVIDIA", name:"GeForce RTX 4080 Super 16GB",  price:999,  perf:97,  demand:74, note:"320W, 4K",               tdp:320 },
  { id:"gpu-6", cat:"gpu", brand:"NVIDIA", name:"GeForce RTX 4090 24GB",        price:1599, perf:100, demand:71, note:"450W, 4K / workstation", tdp:450 },

  { id:"ssd-1", cat:"storage", brand:"Crucial", name:"P3 Plus 500GB NVMe",      price:35,  perf:12, demand:76, note:"PCIe 4.0, 4800 MB/s" },
  { id:"ssd-2", cat:"storage", brand:"WD",      name:"Black SN770 1TB NVMe",    price:59,  perf:18, demand:95, note:"PCIe 4.0, 5150 MB/s" },
  { id:"ssd-3", cat:"storage", brand:"Samsung", name:"990 Pro 2TB NVMe",        price:129, perf:24, demand:84, note:"PCIe 4.0, 7450 MB/s" },

  { id:"psu-1", cat:"psu", brand:"EVGA",     name:"600W 80+ Bronze",          price:45,  perf:10, demand:78, note:"Non-modular",      watts:600 },
  { id:"psu-2", cat:"psu", brand:"Corsair",  name:"RM750e 80+ Gold",          price:89,  perf:16, demand:92, note:"Fully modular",    watts:750 },
  { id:"psu-3", cat:"psu", brand:"Corsair",  name:"RM850e 80+ Gold",          price:109, perf:20, demand:88, note:"Fully modular",    watts:850 },
  { id:"psu-4", cat:"psu", brand:"Seasonic", name:"FOCUS GX-1000 80+ Gold",   price:159, perf:26, demand:69, note:"Fully modular",    watts:1000 },

  { id:"cool-1", cat:"cooler", brand:"AMD",          name:"Stock / Wraith cooler (included)",     price:0,  perf:4,  demand:80, note:"Included with CPU", capacity:120 },
  { id:"cool-2", cat:"cooler", brand:"Thermalright", name:"Peerless Assassin 120 SE",             price:35, perf:12, demand:96, note:"Dual-tower air",    capacity:220 },
  { id:"cool-3", cat:"cooler", brand:"Arctic",       name:"Liquid Freezer III 240 AIO",           price:89, perf:18, demand:85, note:"240mm AIO",         capacity:280 },

  { id:"case-1", cat:"case", brand:"Montech", name:"AIR 903 Base",        price:49,  perf:6,  demand:86, note:"Mesh front, 5 fans" },
  { id:"case-2", cat:"case", brand:"LianLi",  name:"Lancool 216",         price:99,  perf:10, demand:91, note:"Airflow, 2x160mm fans" },
  { id:"case-3", cat:"case", brand:"NZXT",    name:"H5 Flow",             price:109, perf:10, demand:82, note:"Tempered glass" },
];

const CATEGORIES = [
  { key:"cpu",     label:"CPU",      required:true },
  { key:"mobo",    label:"Motherboard", required:true },
  { key:"ram",     label:"Memory",   required:true },
  { key:"gpu",     label:"Video Card", required:true },
  { key:"storage", label:"Storage",  required:true },
  { key:"psu",     label:"Power Supply", required:true },
  { key:"cooler",  label:"CPU Cooler", required:false },
  { key:"case",    label:"Case",     required:true },
];

const PRESETS = [
  { name:"Entry 1080p", budget:600, use:"Esports and everyday gaming",
    picks:{ cpu:"cpu-1", mobo:"mb-1", ram:"ram-1", gpu:"gpu-1", storage:"ssd-2", psu:"psu-1", cooler:"cool-1", case:"case-1" },
    why:"RX 6600 + Ryzen 5 5600 is the strongest performance-per-dollar pair in the catalog. Nothing else comes close under $600." },
  { name:"Mainstream 1080p", budget:1200, use:"Modern AAA at high settings",
    picks:{ cpu:"cpu-3", mobo:"mb-3", ram:"ram-2", gpu:"gpu-2", storage:"ssd-2", psu:"psu-2", cooler:"cool-1", case:"case-1" },
    why:"The RTX 4060 is one of the most demanded cards right now, and DLSS adds headroom. The i5-13400F keeps the CPU budget in check." },
  { name:"Value 1440p", budget:1500, use:"Ultra 1440p, high refresh",
    picks:{ cpu:"cpu-2", mobo:"mb-2", ram:"ram-3", gpu:"gpu-3", storage:"ssd-2", psu:"psu-3", cooler:"cool-2", case:"case-2" },
    why:"The RX 7800 XT has the best perf-per-dollar of any current-generation GPU above $400, and 16GB of VRAM ages well." },
  { name:"High-end gaming", budget:2200, use:"Max-refresh 1440p / entry 4K",
    picks:{ cpu:"cpu-4", mobo:"mb-2", ram:"ram-3", gpu:"gpu-4", storage:"ssd-3", psu:"psu-3", cooler:"cool-2", case:"case-2" },
    why:"The 7800X3D is the most demanded gaming CPU at the moment and pairs cleanly with the RTX 4070 Super." },
  { name:"Creator workstation", budget:2800, use:"Video, 3D rendering, streaming",
    picks:{ cpu:"cpu-6", mobo:"mb-2", ram:"ram-4", gpu:"gpu-5", storage:"ssd-3", psu:"psu-4", cooler:"cool-3", case:"case-3" },
    why:"16 cores, 64GB RAM and 16GB VRAM cover 4K timelines and GPU rendering. The 1000W PSU handles peak loads." },
];

/* ---------- state ---------- */
let build = {};
let activeCat = "cpu";
let sortMode = "demand";
let searchTerm = "";
let brandFilter = "";
let budget = 1000;

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const money = (n) => n === 0 ? "Included" : "$" + n.toLocaleString("en-US");
const byId = (id) => PARTS.find((p) => p.id === id);
const valueIdx = (p) => p.perf / Math.max(p.price, 25) * 100;

function searchURL(kind, p) {
  const q = encodeURIComponent(p.brand + " " + p.name);
  if (kind === "google") return "https://www.google.com/search?tbm=shop&q=" + q;
  if (kind === "amazon") return "https://www.amazon.com/s?k=" + q;
  if (kind === "newegg") return "https://www.newegg.com/p/pl?d=" + q;
  return "#";
}

function thumb(p) {
  const c = BRAND_COLORS[p.brand] || "#6b7280";
  const k = p.cat;
  let shape = "";
  if (k === "cpu") shape = `<rect x="14" y="14" width="36" height="36" rx="3" fill="${c}"/><rect x="22" y="22" width="20" height="20" rx="2" fill="#0e1420"/><g stroke="${c}" stroke-width="2">${[18,26,34,42].map(y=>`<line x1="8" y1="${y}" x2="14" y2="${y}"/><line x1="50" y1="${y}" x2="56" y2="${y}"/>`).join("")}</g>`;
  else if (k === "gpu") shape = `<rect x="6" y="16" width="52" height="24" rx="3" fill="${c}"/><rect x="10" y="40" width="44" height="6" fill="#94a3b8"/><circle cx="20" cy="28" r="7" fill="#0e1420" opacity=".55"/><circle cx="42" cy="28" r="7" fill="#0e1420" opacity=".55"/><rect x="56" y="20" width="4" height="12" fill="#94a3b8"/>`;
  else if (k === "ram") shape = `<rect x="8" y="22" width="48" height="16" rx="2" fill="${c}"/><g fill="#0e1420" opacity=".55">${[14,24,34,44].map(x=>`<rect x="${x}" y="26" width="6" height="8" rx="1"/>`).join("")}</g><g stroke="${c}" stroke-width="3">${[12,20,28,36,44,52].map(x=>`<line x1="${x}" y1="38" x2="${x}" y2="44"/>`).join("")}</g>`;
  else if (k === "mobo") shape = `<rect x="10" y="8" width="44" height="48" rx="3" fill="${c}"/><rect x="16" y="14" width="14" height="14" rx="2" fill="#0e1420"/><rect x="34" y="14" width="16" height="8" rx="1" fill="#0e1420" opacity=".6"/><rect x="16" y="34" width="30" height="4" rx="1" fill="#0e1420" opacity=".5"/><rect x="16" y="42" width="30" height="4" rx="1" fill="#0e1420" opacity=".5"/>`;
  else if (k === "storage") shape = `<rect x="6" y="24" width="52" height="14" rx="2" fill="${c}"/><rect x="10" y="27" width="10" height="8" rx="1" fill="#0e1420" opacity=".55"/><rect x="50" y="27" width="4" height="8" fill="#94a3b8"/>`;
  else if (k === "psu") shape = `<rect x="12" y="12" width="40" height="36" rx="3" fill="${c}"/><circle cx="32" cy="30" r="11" fill="#0e1420" opacity=".55"/><circle cx="32" cy="30" r="4" fill="${c}"/>`;
  else if (k === "cooler") shape = `<rect x="14" y="10" width="36" height="30" rx="3" fill="${c}"/><rect x="18" y="40" width="28" height="8" rx="2" fill="#94a3b8"/><circle cx="32" cy="25" r="9" fill="#0e1420" opacity=".55"/><circle cx="32" cy="25" r="3" fill="${c}"/>`;
  else if (k === "case") shape = `<rect x="16" y="8" width="30" height="48" rx="3" fill="${c}"/><rect x="20" y="14" width="10" height="30" rx="1" fill="#0e1420" opacity=".55"/><rect x="34" y="14" width="8" height="4" rx="1" fill="#0e1420" opacity=".5"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#eef1f5"/>${shape}</svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

/* ---------- price links ---------- */
function priceCell(p, compact) {
  return `
    <div class="price-cell">
      <a class="best-price" href="${searchURL("google", p)}" target="_blank" rel="noopener" title="Compare current offers on Google Shopping">
        ${money(p.price)}<span class="ext">&nbsp;↗</span>
      </a>
      ${compact ? "" : `
      <span class="price-links">
        <a href="${searchURL("amazon", p)}" target="_blank" rel="noopener">Amazon</a>
        <a href="${searchURL("newegg", p)}" target="_blank" rel="noopener">Newegg</a>
      </span>`}
    </div>`;
}

function demandCell(p, compact) {
  return `<div class="demand" title="Demand: ${p.demand}/100"><span class="demand-bar"><i style="width:${p.demand}%"></i></span>${compact ? p.demand : ""}</div>`;
}

/* ---------- catalog ---------- */
function currentParts() {
  let list = PARTS.filter((p) => p.cat === activeCat);
  if (searchTerm) list = list.filter((p) => (p.brand + " " + p.name).toLowerCase().includes(searchTerm));
  if (brandFilter) list = list.filter((p) => p.brand === brandFilter);
  const sorters = {
    demand: (a, b) => b.demand - a.demand,
    value: (a, b) => valueIdx(b) - valueIdx(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    perf: (a, b) => b.perf - a.perf,
  };
  return list.sort(sorters[sortMode]);
}

function renderTabs() {
  $("#catTabs").innerHTML = CATEGORIES.map((c) =>
    `<button class="tab ${c.key === activeCat ? "on" : ""}" data-cat="${c.key}">${c.label}${build[c.key] ? `<span class="tab-dot"></span>` : ""}</button>`
  ).join("");
  document.querySelectorAll("#catTabs .tab").forEach((b) =>
    b.addEventListener("click", () => { activeCat = b.dataset.cat; renderTabs(); renderCatalog(); }));
}

function renderCatalog() {
  const rows = currentParts().map((p) => `
    <tr class="${build[activeCat] === p.id ? "selected" : ""}">
      <td class="thumb-col"><img src="${thumb(p)}" alt="${p.brand} ${p.name}" width="44" height="44"></td>
      <td class="name-col">
        <div class="part-name">${p.brand} ${p.name}${p.demand >= 92 ? ' <span class="tag tag-hot">top demand</span>' : valueIdx(p) >= 120 ? ' <span class="tag tag-value">best value</span>' : ""}</div>
        <div class="part-note">${p.note}</div>
      </td>
      <td class="num">${priceCell(p)}</td>
      <td class="num">${demandCell(p)}</td>
      <td class="num value-cell">${valueIdx(p).toFixed(0)}</td>
      <td class="act"><button class="btn btn-small ${build[activeCat] === p.id ? "btn-dark" : "btn-line"}" data-add="${p.id}">${build[activeCat] === p.id ? "Selected" : "Add"}</button></td>
    </tr>`).join("");
  $("#catalog").innerHTML = rows || `<tr><td colspan="6" class="empty">No parts match your filters.</td></tr>`;
  document.querySelectorAll("[data-add]").forEach((b) =>
    b.addEventListener("click", () => pickPart(activeCat, b.dataset.add)));
}

/* ---------- build panel ---------- */
function pickPart(cat, id) {
  if (build[cat] === id) delete build[cat];
  else build[cat] = id;
  renderAll();
}

function renderBuild() {
  $("#buildList").innerHTML = CATEGORIES.map((c) => {
    const p = byId(build[c.key]);
    return `
      <tr class="${c.required && !p ? "missing" : ""}">
        <td class="slot-cat">${c.label}</td>
        <td class="slot-sel">
          ${p ? `<img src="${thumb(p)}" alt="" width="36" height="36">
                 <span><strong>${p.brand} ${p.name}</strong>
                 <a class="compare" href="${searchURL("google", p)}" target="_blank" rel="noopener">check prices ↗</a></span>`
              : `<span class="slot-empty">Choose a ${c.label.toLowerCase()}…</span>`}
        </td>
        <td class="num">${p ? priceCell(p, true) : "—"}</td>
        <td class="num">${p ? demandCell(p, true) : "—"}</td>
        <td class="act">${p ? `<button class="btn-x" data-remove="${c.key}" title="Remove">✕</button>` : ""}</td>
      </tr>`;
  }).join("");
  document.querySelectorAll("[data-remove]").forEach((b) =>
    b.addEventListener("click", () => pickPart(b.dataset.remove, build[b.dataset.remove])));
}

function perfIndex() {
  const parts = Object.values(build).map(byId);
  return Math.round(parts.reduce((s, p) => s + p.perf * (p.cat === "cpu" || p.cat === "gpu" ? 2 : 1), 0) / 6);
}

function totalWatts() {
  const gpu = byId(build.gpu), cpu = byId(build.cpu);
  return Math.round(75 + (gpu?.tdp || 0) + (cpu ? cpu.tdp * 1.2 : 0));
}

function checkCompat() {
  const issues = [];
  const cpu = byId(build.cpu), mobo = byId(build.mobo), ram = byId(build.ram);
  const psu = byId(build.psu), cooler = byId(build.cooler), gpu = byId(build.gpu);
  if (cpu && mobo && cpu.socket !== mobo.socket)
    issues.push(["err", `${cpu.socket} CPU is not compatible with a ${mobo.socket} motherboard.`]);
  if (ram && mobo && mobo.ram !== "DDR4/DDR5" && ram.ram !== mobo.ram)
    issues.push(["err", `This motherboard requires ${mobo.ram} memory; the selected kit is ${ram.ram}.`]);
  if (cpu && ram && cpu.ram !== "DDR4/DDR5" && ram.ram !== cpu.ram)
    issues.push(["err", `The ${cpu.name} supports ${cpu.ram} only; the selected kit is ${ram.ram}.`]);
  const need = totalWatts() * 1.3;
  if (psu && psu.watts < need)
    issues.push(["warn", `Estimated draw with headroom is ~${Math.round(need)}W; the selected PSU provides ${psu.watts}W.`]);
  if (cpu && !cpu.cooler && (!cooler || cooler.capacity < cpu.tdp + 30))
    issues.push(["warn", `The ${cpu.name} ships without a cooler — add one rated for ${cpu.tdp + 30}W or more.`]);
  if (gpu && gpu.tdp >= 300 && (!psu || psu.watts < 850))
    issues.push(["warn", `Cards drawing ${gpu.tdp}W generally need an 850W+ PSU.`]);
  if (!issues.length) return "";
  return issues.map(([lvl, msg]) => `<div class="issue ${lvl}">${msg}</div>`).join("");
}

function renderTotals() {
  const parts = Object.values(build).map(byId);
  const subtotal = parts.reduce((s, p) => s + p.price, 0);
  const perf = perfIndex();
  const over = subtotal > budget;
  $("#subtotal").textContent = money(subtotal);
  $("#perfScore").textContent = parts.length ? perf : "—";
  $("#valueScore").textContent = parts.length ? (perf / Math.max(subtotal, 1) * 100).toFixed(1) : "—";
  const gt = $("#grandTotal");
  gt.textContent = money(subtotal);
  gt.classList.toggle("over", over);
  $("#compatReport").innerHTML = checkCompat();
}

/* ---------- presets & trending ---------- */
function renderPresets() {
  $("#presetList").innerHTML = PRESETS.map((pr, i) => {
    const parts = Object.values(pr.picks).map(byId);
    const total = parts.reduce((s, p) => s + p.price, 0);
    const perf = Math.round(parts.reduce((s, p) => s + p.perf * (p.cat === "cpu" || p.cat === "gpu" ? 2 : 1), 0) / 6);
    return `
      <div class="preset">
        <div class="preset-top"><h3>${pr.name}</h3><span class="muted">${pr.use}</span></div>
        <div class="preset-nums">
          <span>${money(total)} total</span>
          <span>perf ${perf}</span>
          <span>value ${(perf / total * 100).toFixed(1)}</span>
        </div>
        <p>${pr.why}</p>
        <button class="btn btn-line btn-small" data-preset="${i}">Load this build</button>
      </div>`;
  }).join("");
  document.querySelectorAll("[data-preset]").forEach((b) =>
    b.addEventListener("click", () => { build = { ...PRESETS[b.dataset.preset].picks }; renderAll(); }));
}

function renderTrending() {
  const top = [...PARTS].sort((a, b) => b.demand - a.demand).slice(0, 8);
  $("#trendingList").innerHTML = top.map((p, i) => `
    <tr>
      <td class="rank-col muted">${i + 1}</td>
      <td class="name-col"><img src="${thumb(p)}" alt="" width="36" height="36" class="inline-thumb"><strong>${p.brand} ${p.name}</strong> <span class="muted">· ${CATEGORIES.find(c => c.key === p.cat).label}</span></td>
      <td class="num">${priceCell(p, true)}</td>
      <td class="num">${demandCell(p, true)}</td>
      <td class="act"><button class="btn btn-line btn-small" data-add="${p.id}" data-cat="${p.cat}">Add</button></td>
    </tr>`).join("");
  document.querySelectorAll("#trendingList [data-add]").forEach((b) =>
    b.addEventListener("click", () => { activeCat = b.dataset.cat; pickPart(activeCat, b.dataset.add); }));
}

/* ---------- auto-build ---------- */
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
  let psu = pick("psu", 0.10 * B, (p) => p.watts >= wattNeed * 1.3);
  if (gpu.tdp >= 300 && psu.watts < 850) {
    const big = PARTS.filter((p) => p.cat === "psu" && p.watts >= 850).sort((a, b) => a.price - b.price)[0];
    if (big) psu = big;
  }
  const casePart = pick("case", 0.07 * B);
  const cooler = cpu.cooler ? null : pick("cooler", 0.06 * B, (p) => p.capacity >= cpu.tdp + 30);

  build = {};
  const chosen = { gpu, cpu, mobo, ram, storage, psu, case: casePart };
  if (cooler) chosen.cooler = cooler;
  for (const [cat, p] of Object.entries(chosen)) if (p) build[cat] = p.id;
  renderAll();
}

/* ---------- shareable state ---------- */
function buildToHash() {
  const s = CATEGORIES.map((c) => build[c.key] ? c.key + ":" + build[c.key] : "").filter(Boolean).join(",");
  return s ? "#build=" + encodeURIComponent(s) : "";
}
function hashToBuild() {
  const m = location.hash.match(/build=([^&]+)/);
  if (!m) return;
  const next = {};
  for (const pair of decodeURIComponent(m[1]).split(",")) {
    const [cat, id] = pair.split(":");
    if (byId(id) && CATEGORIES.some((c) => c.key === cat)) next[cat] = id;
  }
  build = next;
}
function copySummary() {
  const url = location.origin + location.pathname + buildToHash();
  const lines = CATEGORIES.map((c) => {
    const p = byId(build[c.key]);
    return p ? `${c.label}: ${p.brand} ${p.name} — ${money(p.price)}` : `${c.label}: —`;
  });
  const total = Object.values(build).map(byId).reduce((s, p) => s + p.price, 0);
  const text = `My BuildMyRig build — ${money(total)}\n${lines.join("\n")}\n${url}`;
  navigator.clipboard.writeText(text).then(() => {
    $("#shareMsg").hidden = false;
    setTimeout(() => ($("#shareMsg").hidden = true), 2200);
  });
}

/* ---------- render & events ---------- */
function renderAll() {
  history.replaceState(null, "", buildToHash() || location.pathname);
  renderTabs();
  renderBuild();
  renderTotals();
  renderCatalog();
  renderTrending();
}

$("#budget").addEventListener("input", (e) => {
  budget = +e.target.value;
  $("#budgetValue").textContent = "$" + budget.toLocaleString("en-US");
});
$("#autoBuild").addEventListener("click", autoBuild);
document.querySelectorAll(".tier-links button").forEach((b) =>
  b.addEventListener("click", () => {
    budget = +b.dataset.tier;
    $("#budget").value = budget;
    $("#budgetValue").textContent = "$" + budget.toLocaleString("en-US");
    autoBuild();
  }));
$("#sortParts").addEventListener("change", (e) => { sortMode = e.target.value; renderCatalog(); });
$("#searchParts").addEventListener("input", (e) => { searchTerm = e.target.value.toLowerCase().trim(); renderCatalog(); });
$("#filterBrand").addEventListener("change", (e) => { brandFilter = e.target.value; renderCatalog(); });
$("#clearBuild").addEventListener("click", () => { build = {}; renderAll(); });
$("#shareBuild").addEventListener("click", copySummary);
window.addEventListener("hashchange", () => { hashToBuild(); renderAll(); });

$("#filterBrand").innerHTML += [...new Set(PARTS.map((p) => p.brand))]
  .sort().map((b) => `<option value="${b}">${b}</option>`).join("");

hashToBuild();
renderPresets();
renderAll();
