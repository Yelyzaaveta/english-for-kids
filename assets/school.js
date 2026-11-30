// Data for the "School Timetable" block (school/, 3 клас).
// 15 words from the book ("Listen and read": farm, party, car, Art ...) + 5 sentences from the board.
// Load after common.js and house.js (uses heartsGame / matchBoard from house.js).

// gap = the letters highlighted in the book (the reading rule): ar, a, ew, u, ue, ir, ur
const SCHOOL_WORDS = [
  { en: "farm",     ua: "ферма",           emoji: "🚜", gap: "ar" },
  { en: "party",    ua: "вечірка, свято",  emoji: "🎉", gap: "ar" },
  { en: "car",      ua: "машина",          emoji: "🚗", gap: "ar" },
  { en: "Art",      ua: "малювання",       emoji: "🎨", gap: "Ar" },
  { en: "fat",      ua: "товстий",         emoji: "🐷", gap: "a" },
  { en: "rabbit",   ua: "кролик",          emoji: "🐰", gap: "a" },
  { en: "Maths",    ua: "математика",      emoji: "🔢", gap: "a" },
  { en: "new",      ua: "новий",           emoji: "✨", gap: "ew" },
  { en: "Music",    ua: "музика",          emoji: "🎵", gap: "u" },
  { en: "computer", ua: "комп'ютер",       emoji: "💻", gap: "u" },
  { en: "Tuesday",  ua: "вівторок",        day: 1,      gap: "ue" },
  { en: "bird",     ua: "пташка",          emoji: "🐦", gap: "ir" },
  { en: "thirteen", ua: "тринадцять",      text: "13",  gap: "ir" },
  { en: "birthday", ua: "день народження", emoji: "🎂", gap: "ir" },
  { en: "Thursday", ua: "четвер",          day: 3,      gap: "ur" },
];

const DAYS5 = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const DAYS_UA = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];
const DAYS_UA_FULL = { Monday: "понеділок", Tuesday: "вівторок", Wednesday: "середу", Thursday: "четвер", Friday: "п'ятницю" };

const SUBJECTS = {
  English: { ua: "англійська", emoji: "🔤" },
  Music:   { ua: "музика",     emoji: "🎵" },
  Art:     { ua: "малювання",  emoji: "🎨" },
  Sport:   { ua: "фізкультура", emoji: "⚽" },
  Maths:   { ua: "математика", emoji: "🔢" },
};

// The 5 sentences to learn by heart
const SENTENCES = [
  { subj: "English", day: "Tuesday" },
  { subj: "Music",   day: "Wednesday" },
  { subj: "Art",     day: "Friday" },
  { subj: "Sport",   day: "Tuesday" },
  { subj: "Maths",   day: "Thursday" },
].map(s => ({
  ...s,
  text: `I have got ${s.subj} on ${s.day}.`,
  ua: `У ${DAYS_UA_FULL[s.day]} у мене ${SUBJECTS[s.subj].ua}.`,
}));

// Week strip: 7 little boxes (Пн … Нд), the day with index `day` is lit up
function weekStrip(day, cls = "") {
  const cells = DAYS_UA.map((d, i) => {
    const on = i === day, x = 4 + i * 28;
    return `<rect x="${x}" y="14" width="25" height="30" rx="6" fill="${on ? "#ffc93c" : "#22385a"}" stroke="${on ? "#fff" : "#2f4b74"}" stroke-width="2"/>
      <text x="${x + 12.5}" y="34" text-anchor="middle" font-family="Rubik,sans-serif" font-size="11" font-weight="700" fill="${on ? "#1a1a1a" : "#8aa0bd"}">${d}</text>`;
  }).join("");
  return `<svg class="week ${cls}" viewBox="0 0 202 56"><rect x="0" y="4" width="202" height="48" rx="10" fill="#13233a"/>${cells}</svg>`;
}
const dayIndex = d => DAYS5.indexOf(d);

// Picture for a word: emoji, a number, or the week strip for a day
function schoolPic(w, cls = "photo") {
  if (w.day !== undefined) return `<span class="emo ${cls} daypic">${weekStrip(w.day)}</span>`;
  if (w.text) return `<span class="emo ${cls} numpic">${w.text}</span>`;
  return `<span class="emo ${cls}">${w.emoji}</span>`;
}
