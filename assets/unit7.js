// Data and helpers for the "Unit 7" block (unit7/, 5 клас): Daily Activities + Telling the Time (2).
// Load after common.js and house.js (uses shuffle / pick / sample from common.js, heartsGame / matchBoard from house.js).

// k: "act" (daily activity), "time" (telling-the-time phrase), "rule" (past / to)
const U7_ITEMS = [
  { en: "catch the bus to school", ua: "сідати на автобус до школи", k: "act" },
  { en: "get dressed",             ua: "одягатися",                  k: "act" },
  { en: "get up",                  ua: "вставати з ліжка",           k: "act" },
  { en: "go to bed",               ua: "йти спати",                  k: "act" },
  { en: "have a shower",           ua: "приймати душ",               k: "act" },
  { en: "have breakfast",          ua: "снідати",                    k: "act" },
  { en: "have dinner",             ua: "вечеряти",                   k: "act" },
  { en: "have lunch",              ua: "обідати",                    k: "act" },
  { en: "walk to school",          ua: "йти до школи пішки",         k: "act" },
  { en: "wash your face",          ua: "вмиватися",                  k: "act" },
  { en: "It's half past …",        ua: "Пів на …",                   k: "time" },
  { en: "It's … o'clock",          ua: "Зараз … година",             k: "time" },
  { en: "It's quarter past …",     ua: "Зараз чверть на …",          k: "time" },
  { en: "It's quarter to …",       ua: "За чверть …",                k: "time" },
  { en: "It's ten to …",           ua: "За 10 хвилин …",             k: "time" },
  { en: "It's twenty-five past …", ua: "25 хвилин на …",             k: "time" },
  { en: "past",                    ua: "«після» — для хвилин від 1 до 30",  k: "rule" },
  { en: "to",                      ua: "«до» — для хвилин від 31 до 59",    k: "rule" },
];

// ---------- typing helpers ----------
const U7_NUMW = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
// lower case, no punctuation, no apostrophes, no "…", digits 1-12 -> words
function u7norm(t) {
  return t.toLowerCase().replace(/[’`]/g, "'").replace(/…|\.{2,}/g, " ").replace(/[.,!?]/g, "")
    .replace(/-/g, " ").replace(/'/g, "").replace(/\bit is\b/g, "its").replace(/\ba quarter\b/g, "quarter")
    .replace(/\bo clock\b/g, "oclock")
    .replace(/\b(1[0-2]|[1-9])\b/g, d => U7_NUMW[+d]).replace(/\s+/g, " ").trim();
}

// ---------- time words ----------
const U7_MINW = { 5: "five", 10: "ten", 20: "twenty", 25: "twenty-five" };
const hourWord = h => U7_NUMW[((h + 11) % 12) + 1];
// h = 1..12, m = multiple of 5  ->  "quarter to eight"
function timeTail(h, m) {
  const nx = (h % 12) + 1;
  if (m === 0) return `${hourWord(h)} o'clock`;
  if (m === 15) return `quarter past ${hourWord(h)}`;
  if (m === 30) return `half past ${hourWord(h)}`;
  if (m === 45) return `quarter to ${hourWord(nx)}`;
  return m < 30 ? `${U7_MINW[m]} past ${hourWord(h)}` : `${U7_MINW[60 - m]} to ${hourWord(nx)}`;
}
const timePhrase = t => `It's ${timeTail(t.h, t.m)}.`;
const digital = t => `${t.h}:${String(t.m).padStart(2, "0")}`;

const TOPIC_MIN = [0, 15, 30, 45, 50, 25];                              // the phrases from the book
const ALL_MIN = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];         // past / to rule for any 5 minutes
const randTime = mins => ({ h: 1 + Math.floor(Math.random() * 12), m: pick(mins) });
const sameTime = (a, b) => a.h === b.h && a.m === b.m;

// a list of n different times: first `easy` from the book's phrases, the rest from all 5-minute times
function timeList(n, easy) {
  const out = [];
  while (out.length < n) {
    const t = randTime(out.length < easy ? TOPIC_MIN : ALL_MIN);
    if (!out.some(o => sameTime(o, t))) out.push(t);
  }
  return out;
}
// n wrong times that are easy to mix up with t (other hour, mirrored minutes, hour <-> minute hands swapped)
function nearTimes(t, n = 3) {
  const want = timePhrase(t);
  const cand = [
    { h: (t.h % 12) + 1, m: t.m }, { h: ((t.h + 10) % 12) + 1, m: t.m },
    { h: t.h, m: (60 - t.m) % 60 }, { h: (t.m / 5 || 12), m: (t.h % 12) * 5 },
    { h: (t.h % 12) + 1, m: (60 - t.m) % 60 }, { h: t.h, m: (t.m + 15) % 60 }, { h: t.h, m: (t.m + 45) % 60 },
    { h: ((t.h + 10) % 12) + 1, m: (60 - t.m) % 60 },
  ];
  const seen = new Set([want]), out = [];
  for (const c of shuffle(cand).concat(shuffle(ALL_MIN.map(m => ({ h: 1 + Math.floor(Math.random() * 12), m }))))) {
    const p = timePhrase(c);
    if (seen.has(p)) continue;
    seen.add(p); out.push(c);
    if (out.length === n) break;
  }
  return out;
}

// ---------- clock face ----------
// hands are .hh (hour) and .mh (minute); use setHands() to move them
function handAngles(h, m) { return { hh: (h % 12) * 30 + m * 0.5, mh: m * 6 }; }
function clockSVG(h = 12, m = 0, cls = "") {
  const P = (deg, r) => { const a = (deg - 90) * Math.PI / 180; return [(100 + r * Math.cos(a)).toFixed(1), (100 + r * Math.sin(a)).toFixed(1)]; };
  let ticks = "", nums = "";
  for (let i = 0; i < 60; i++) {
    const big = i % 5 === 0, [x1, y1] = P(i * 6, big ? 80 : 85), [x2, y2] = P(i * 6, 90);
    ticks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2f1a63" stroke-width="${big ? 3 : 1.2}" stroke-linecap="round"/>`;
  }
  for (let i = 1; i <= 12; i++) {
    const [x, y] = P(i * 30, 66);
    nums += `<text x="${x}" y="${(+y + 7).toFixed(1)}" text-anchor="middle" font-family="Rubik,sans-serif" font-size="21" font-weight="800" fill="#2f1a63">${i}</text>`;
  }
  const a = handAngles(h, m);
  return `<svg class="clock ${cls}" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="96" fill="#fff" stroke="#5b34a8" stroke-width="8"/>${ticks}${nums}
    <line class="hh" x1="100" y1="100" x2="100" y2="52" stroke="#2f1a63" stroke-width="9" stroke-linecap="round" transform="rotate(${a.hh} 100 100)"/>
    <line class="mh" x1="100" y1="100" x2="100" y2="26" stroke="#c2418c" stroke-width="6" stroke-linecap="round" transform="rotate(${a.mh} 100 100)"/>
    <circle cx="100" cy="100" r="7" fill="#2f1a63"/></svg>`;
}
function setHands(svg, h, m) {
  const a = handAngles(h, m);
  svg.querySelector(".hh").setAttribute("transform", `rotate(${a.hh} 100 100)`);
  svg.querySelector(".mh").setAttribute("transform", `rotate(${a.mh} 100 100)`);
}
