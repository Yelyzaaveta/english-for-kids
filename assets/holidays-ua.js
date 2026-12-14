// Data for the "Holidays in Ukraine" block (holidays-ua/, 5 клас).
// Load after common.js, house.js and unit7.js (uses shuffle / pick / sample, heartsGame / matchBoard,
// clockSVG / timeTail / ALL_MIN / TOPIC_MIN).

// k: "w" = word from the board, "d" = a word made from it (derivative / phrase)
const HU_WORDS = [
  { en: "public",       ua: "громадський, державний", k: "w" },
  { en: "stay",         ua: "залишатися, зупинятися", k: "w" },
  { en: "visit",        ua: "відвідувати",            k: "w" },
  { en: "relative",     ua: "родич",                  k: "w" },
  { en: "also",         ua: "теж, також",             k: "w" },
  { en: "wear",         ua: "носити, одягати",        k: "w" },
  { en: "independence", ua: "незалежність",           k: "w" },
  { en: "celebrate",    ua: "святкувати",             k: "w" },
  { en: "together",     ua: "разом",                  k: "w" },
  { en: "each other",   ua: "один одному",            k: "w" },
  { en: "hold",         ua: "тримати",                k: "w" },
  { en: "square",       ua: "площа",                  k: "w" },
  { en: "hard",         ua: "складний, важкий",       k: "w" },
  { en: "care",         ua: "турбота",                k: "w" },
  { en: "public holiday",   ua: "державне свято",       k: "d" },
  { en: "Independence Day", ua: "День Незалежності",    k: "d" },
  { en: "independent",      ua: "незалежний",           k: "d" },
  { en: "celebration",      ua: "святкування",          k: "d" },
  { en: "visitor",          ua: "відвідувач",           k: "d" },
  { en: "careful",          ua: "обережний",            k: "d" },
  { en: "take care of",     ua: "піклуватися про",      k: "d" },
  { en: "hold hands",       ua: "триматися за руки",    k: "d" },
  { en: "stay at home",     ua: "залишатися вдома",     k: "d" },
];
const HU_BOARD = HU_WORDS.filter(w => w.k === "w");
const HU_PLUS = HU_WORDS.filter(w => w.k === "d");

// Sentences about Max. `w` is the word to fill in (it is written in the sentence exactly like this).
const HU_MAX = [
  { s: "Independence Day is a public holiday in Ukraine.", w: "public", ua: "День Незалежності — державне свято в Україні." },
  { s: "There is a big public park near Max's house.", w: "public", ua: "Біля будинку Макса є великий громадський парк." },
  { s: "Max stays at home on Sunday.", w: "stays", ua: "У неділю Макс залишається вдома." },
  { s: "Max visits his granny in the village.", w: "visits", ua: "Макс відвідує свою бабусю в селі." },
  { s: "Max has a lot of relatives in Lviv.", w: "relatives", ua: "У Макса багато родичів у Львові." },
  { s: "Max likes holidays. His sister also likes them.", w: "also", ua: "Макс любить свята. Його сестра теж їх любить." },
  { s: "Max wears a vyshyvanka on Independence Day.", w: "wears", ua: "На День Незалежності Макс одягає вишиванку." },
  { s: "Max celebrates Independence Day on the 24th of August.", w: "Independence", ua: "Макс святкує День Незалежності 24 серпня." },
  { s: "Max and his family celebrate New Year together.", w: "celebrate", ua: "Макс і його родина святкують Новий рік разом." },
  { s: "Max and his friends play football together.", w: "together", ua: "Макс і його друзі грають у футбол разом." },
  { s: "Max and his sister help each other.", w: "each other", ua: "Макс і його сестра допомагають одне одному." },
  { s: "Max holds a big flag of Ukraine.", w: "holds", ua: "Макс тримає великий прапор України." },
  { s: "There are many people on the square.", w: "square", ua: "На площі багато людей." },
  { s: "The English test is hard for Max.", w: "hard", ua: "Тест з англійської складний для Макса." },
  { s: "Granny takes care of Max and his sister.", w: "care", ua: "Бабуся піклується про Макса і його сестру." },
  { s: "Ukraine is an independent country.", w: "independent", ua: "Україна — незалежна країна." },
  { s: "The celebration on the square is great!", w: "celebration", ua: "Святкування на площі чудове!" },
  { s: "Max is a visitor at the museum today.", w: "visitor", ua: "Сьогодні Макс — відвідувач у музеї." },
  { s: "Be careful on the road, Max!", w: "careful", ua: "Будь обережним на дорозі, Максе!" },
];

// Short texts about Max. Each has True / False statements and questions with 3 answers (first = right).
const HU_TEXTS = [
  {
    title: "Max's Independence Day",
    en: [
      "Independence Day is a public holiday in Ukraine. Max and his family celebrate it on the 24th of August.",
      "In the morning Max wears his vyshyvanka. His mum also wears a vyshyvanka.",
      "Then they visit their relatives in Kyiv. Max, his cousin Ann and their granny go to the square together.",
      "There are a lot of people on the square. Max holds a big flag. Max and Ann hold hands, because it is hard to walk there.",
      "In the evening they stay at Granny's house and have dinner together.",
    ],
    ua: [
      "День Незалежності — державне свято в Україні. Макс і його родина святкують його 24 серпня.",
      "Зранку Макс одягає свою вишиванку. Його мама теж одягає вишиванку.",
      "Потім вони відвідують своїх родичів у Києві. Макс, його двоюрідна сестра Аня і їхня бабуся разом ідуть на площу.",
      "На площі багато людей. Макс тримає великий прапор. Макс і Аня тримаються за руки, бо там важко йти.",
      "Увечері вони залишаються в бабусиному будинку і разом вечеряють.",
    ],
    tf: [
      ["Independence Day is a public holiday.", true],
      ["Max celebrates Independence Day in May.", false],
      ["Max's mum also wears a vyshyvanka.", true],
      ["Max's relatives live in Lviv.", false],
      ["Max holds a big flag.", true],
      ["There are not many people on the square.", false],
      ["Max and Ann hold hands.", true],
      ["In the evening they stay at Granny's house.", true],
    ],
    q: [
      ["When does Max celebrate Independence Day?", "on the 24th of August", "on the 1st of September", "on the 25th of December"],
      ["What does Max wear in the morning?", "a vyshyvanka", "a hat", "a coat"],
      ["Who goes to the square with Max?", "Ann and Granny", "Mum and Dad", "his teacher"],
      ["Why do Max and Ann hold hands?", "It is hard to walk there.", "It is cold.", "They are sad."],
    ],
  },
  {
    title: "Christmas at Granny's",
    en: [
      "Christmas is a public holiday in Ukraine. Max celebrates it with his family on the 25th of December.",
      "Max and his parents visit Granny in the village. They stay there for three days.",
      "All the relatives come to Granny's house. They sing carols and give presents to each other.",
      "Max also helps Granny in the kitchen. It is hard work, but Max is careful.",
      "Granny takes care of everyone. Max loves Christmas because the family is together.",
    ],
    ua: [
      "Різдво — державне свято в Україні. Макс святкує його з родиною 25 грудня.",
      "Макс і його батьки відвідують бабусю в селі. Вони залишаються там на три дні.",
      "Усі родичі приходять до бабусиного будинку. Вони співають колядки і дарують одне одному подарунки.",
      "Макс також допомагає бабусі на кухні. Це важка робота, але Макс обережний.",
      "Бабуся піклується про всіх. Макс любить Різдво, бо родина разом.",
    ],
    tf: [
      ["Max celebrates Christmas on the 25th of December.", true],
      ["Max visits Granny in the city.", false],
      ["They stay at Granny's for three days.", true],
      ["The relatives give presents to each other.", true],
      ["Max doesn't help Granny.", false],
      ["Max is careful in the kitchen.", true],
      ["Max doesn't like Christmas.", false],
    ],
    q: [
      ["Where does Granny live?", "in the village", "in Kyiv", "near the square"],
      ["How long do they stay at Granny's?", "three days", "one day", "a week"],
      ["What do the relatives do?", "sing carols", "play football", "go to school"],
      ["Why does Max love Christmas?", "The family is together.", "There is no school.", "It is cold."],
    ],
  },
];

// Texts with gaps for "Fill the Text": words in [brackets] become gaps
const HU_GAPS = [
  {
    title: "Independence Day",
    t: "Independence Day is a [public] holiday. People [celebrate] it on the 24th of August. Max [wears] a vyshyvanka. He goes to the [square] with his family. He [holds] a big flag.",
    ua: "День Незалежності — державне свято. Люди святкують його 24 серпня. Макс одягає вишиванку. Він іде на площу з родиною. Він тримає великий прапор.",
  },
  {
    title: "At Granny's",
    t: "On Sunday Max [visits] his granny. All his [relatives] are [also] there. They have lunch [together]. Granny takes [care] of everyone. Max loves his family and they love [each other].",
    ua: "У неділю Макс відвідує бабусю. Усі його родичі теж там. Вони разом обідають. Бабуся піклується про всіх. Макс любить свою родину, і вони люблять одне одного.",
  },
  {
    title: "A rainy day",
    t: "Today it is raining. Max [stays] at home. His sister [also] stays at home. They help [each other] with homework. The homework is [hard], but they are [careful].",
    ua: "Сьогодні йде дощ. Макс залишається вдома. Його сестра теж залишається вдома. Вони допомагають одне одному з домашнім завданням. Завдання складне, але вони уважні.",
  },
  {
    title: "Ukraine",
    t: "Ukraine is an [independent] country. The [celebration] of [Independence] Day is in August. A lot of [visitors] come to Kyiv. They [visit] museums and parks.",
    ua: "Україна — незалежна країна. Святкування Дня Незалежності — у серпні. До Києва приїжджає багато відвідувачів. Вони відвідують музеї та парки.",
  },
];
// forms of one word: the other forms are traps in "Fill the Text"
const HU_FORMS = [
  ["visit", "visits", "visitor", "visitors"], ["stay", "stays"], ["wear", "wears"], ["hold", "holds"],
  ["celebrate", "celebrates", "celebration"], ["independence", "independent"],
  ["care", "careful"], ["relative", "relatives"], ["public"], ["square", "squares"], ["hard"], ["together"], ["also", "too"],
  ["each other", "other"],
];
// words that may appear in the word bank as extra (wrong) choices
const HU_BANK_EXTRA = ["also", "hard", "hold", "square", "stay", "wear", "visit", "together", "care", "public", "celebrate"];

// What Max does on a holiday: [English, Ukrainian, hour (1-12)]. Hours differ, so the day is in order.
const HU_DAY = [
  ["Max gets up", "Макс встає", 7],
  ["Max wears his vyshyvanka", "Макс одягає вишиванку", 8],
  ["Max visits his relatives", "Макс відвідує родичів", 10],
  ["Max goes to the square", "Макс іде на площу", 11],
  ["Max holds a big flag", "Макс тримає великий прапор", 12],
  ["Max has lunch with his relatives", "Макс обідає з родичами", 1],
  ["Max and Ann play together", "Макс і Аня граються разом", 3],
  ["Max has dinner with his family", "Макс вечеряє з родиною", 6],
  ["Max watches the celebration on TV", "Макс дивиться святкування по телевізору", 8],
  ["Max goes to bed", "Макс іде спати", 10],
];
// pick n activities in day order, each with a time on its hour; no two clocks look the same
function huDayPlan(n) {
  for (;;) {
    const idx = sample(HU_DAY.map((_, i) => i), n).sort((a, b) => a - b);
    const plan = idx.map(i => {
      const d = HU_DAY[i], m = pick(Math.random() < .3 ? TOPIC_MIN : ALL_MIN);
      // "to" times belong to the hour before: "quarter to eight" = 7:45
      return { en: d[0], ua: d[1], t: m > 30 ? { h: ((d[2] + 10) % 12) + 1, m } : { h: d[2], m } };
    });
    const keys = plan.map(p => p.t.h + ":" + p.t.m);
    if (new Set(keys).size === n) return plan;
  }
}
const huTimeWords = t => timeTail(t.h, t.m);   // "quarter past eight"
