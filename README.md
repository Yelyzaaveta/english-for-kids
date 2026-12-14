# English for Kids

Інтерактивні задачки з англійської для дітей. Одна папка — один рівень, один файл — одна задачка.

Сайт: https://yelyzaaveta.github.io/english-for-kids/

## Структура

```
index.html              — головна сторінка зі списком задачок
answers.html            — відповіді до всіх аркушів (маленьке «?» внизу головної)
assets/
  common.css            — спільний дизайн (кольори, кнопки, заголовок)
  worksheet.css         — дизайн аркушів А4 для друку
  holidays/             — фото до свят (стиснуті jpg)
  body.js               — слова про тіло (картинки, переклад, пропущені букви) і тексти про травми для блоку body/
  common.js             — словник за темами, озвучка, вікно результату
  reading.css / .js     — спільне для ігор на читання: підсвічування голосної, правило складу
  house.css / .js       — спільне для блоку house/: слова, гра з сердечками, з'єднування, малюнки меблів
  house/                — фото до блоку house/ (стиснуті jpg)
  food.css / .js        — спільне для блоку food/: 21 слово (переклад, countable, пропущені букви), стилі диктанту й гри «Max Forgot!»
  food/                 — фото до блоку food/ (стиснуті jpg, назва = слово; оригінали лежать у sviata/)
beginners/
  alphabet.html         — алфавіт із закритими картками
  alphabet-type.html    — алфавіт, де пропущені букви треба вписати з клавіатури
vowels/                 — блок «Голосні літери»
  vowel-sounds.html     — аркуші А4 для друку (читання + завдання)
  vowel-review.html     — повторення: коротка теорія + складніші вправи (2 аркуші А4)
  hear-and-choose.html  — звучить слово, знайди його серед 4 написаних (30 слів на a, b, c, d)
  lost-letter.html      — встав пропущену голосну, підказка — смайлик
  read-and-find.html    — прочитай слово без звуку й знайди картинку (cap / cup / cape)
holidays/                — блок «Свята в США» (5 клас)
  usa-holidays.html     — 6 свят: фото, текст, 4 вправи на кожне (6 аркушів А4)
  holiday-detective.html — прочитай підказку й вгадай свято
house/                   — блок «Where is …?» (3 клас). У кожній грі сердечка: помилка — мінус ❤️ і наступне питання
  places.html           — фото → яке це місце (kitchen, bathroom, bedroom, living room, house, camp, village)
  where-is.html         — "Bill is at the camp. Where is Bill?" (можна слухати) → знайди фото
  new-words.html        — нові слова: картинка → слово і почуй слово → знайди картинку
  left-right.html       — будинок з кімнатами зліва/справа: "Where is the kitchen?" → "It is on the left."
  am-is-are.html        — правило am / is / are з прикладами й озвучкою
  am-is-are-match.html  — з'єднай: I ↔ am at home.
  am-is-are-quiz.html   — встав am / is / are в речення
  missing-letter.html   — впиши пропущену букву в нових словах
  in-on-under.html      — 20 завдань: кіт/собака on / under / in (sofa, chair, bed, carpet, box), тест + з'єднай
  workbook.html         — воркбук: 10 аркушів А4 для друку в темно-фіолетовому стилі: слова, in/on/under, "Where are the balls?", "Who sits on the sofa?", з'єднай з перекладом, пропущені букви, обведи + намалюй, текст Yes/No, філворд (фото wb-*.jpg в assets/house/)
  prepositions-workbook.html — 3 аркуші А4: in / on / under / next to / near / above / in front of (приклади з перекладом + 8 квадратів "намалюй": кіт, собака, телефон у коробці, велосипед, кепка, книга, машинка, футбольний м'яч, з кольорами біля меблів)
  memory.html           — Memory: перевертай картки, шукай пари "фото — слово"
  build-word.html       — збери слово з букв за картинкою
  build-sentence.html   — збери речення зі слів за малюнком ("The cat is on the sofa.")
  type-it.html          — надрукуй слово за картинкою або на слух
  put-it.html           — перетягни кота / собаку / м'яч / книгу: "Put the ball under the chair."
school/                  — блок «School Timetable» (3 клас): 15 слів із підручника (farm, party, car, Art, fat, rabbit, Maths, new, Music, computer, Tuesday, bird, thirteen, birthday, Thursday) + 5 речень з дошки "I have got English on Tuesday." — підготовка до диктанту. Дані в assets/school.js, стилі assets/school.css
  flashcards.html       — Say it!: картинка → скажи слово вголос → натисни й перевір (або навпаки: прочитай слово → що означає); «Знаю» / «Ще раз»
  match.html            — з'єднай слово з перекладом (3 раунди по 5)
  missing-letters.html  — впиши пропущені букви (саме ті, що виділені в підручнику: ar, a, ew, u, ue, ir, ur)
  dictation.html        — диктант: звучить слово → напиши; підказка (картинка, перша/остання буква); помилкове слово повторюється в кінці
  timetable.html        — 5 речень: вивчити (з озвучкою і режимом «сховати уроки / дні / все»), потім гра: який урок у який день, що в тебе в четвер, яке речення правильне
  build-sentence.html   — збери речення з карток (з картинкою → лише з перекладом) → напиши речення сам
body/                    — блок «Parts of the Body» (5 клас), дані й малюнки в assets/body.js
  body-parts.html       — 3 аркуші А4 для друку в зеленому стилі: слова з картинками, пропущені букви + з'єднування, тексти "hurt his knee" + питання
  touch-your.html       — "Touch your head!" з відліком: Easy 10 с / Hard 5 с, без підказок (звук можна ввімкнути)
  match.html            — з'єднай картинку зі словом
  missing-letter.html   — впиши 1–2 пропущені букви
  find-picture.html     — слово або звук → знайди картинку
  hurt-story.html       — текст "Max rode a bike and hurt his knee" → що поранив → впиши пропущені букви
food/                    — блок «Food» (5 клас, Unit 6): 21 слово, герої Max, Mum Tanya, кіт Aslan, собака Bonya. Дані в assets/food.js
  workbook.html         — воркбук: 9 аркушів А4 в помаранчевому стилі: слова (з позначкою countable), some/much/many, текст "Max Goes Shopping" + True/False, хто що отримав, питання, детектив-загадки, зайве слово, з'єднай, склади, пропущені букви, філворд, діалог у магазині
  dictation.html        — Dictation 60: звучить слово, 60 секунд, 1–2 літери вже дані, через 30 с з'являється картинка-підказка
  forgot.html           — Max Forgot!: запам'ятай список мами → що Макс забув покласти в пакет
  some-much-many.html   — is / are, much / many, a / an / some
  match.html            — з'єднай картинку зі словом
time/                    — блок «In · On · At» — прийменники часу (5 клас), за відео Green Forest «Прийменники часу: IN, ON, AT». Герої Max і кіт Aslan
  workbook.html         — воркбук: 9 аркушів А4 у фіолетовому стилі: піраміда IN/ON/AT + правила з картинками, приклади + «Watch out!», розподіли в таблицю, обведи, Max's Day + годинники, з'єднай, розклад Макса, текст + True/False, знайди помилку, зайве слово, загадки, філворд, про себе
  quiz.html             — вибери in / on / at у реченні (сердечка, озвучка, пояснення чому)
  sort.html             — Time Sort: розклади слова по кошиках IN / ON / AT за 60 секунд (помилка −3 с, 5 поспіль +3 с, рекорд)
unit7/                   — блок «Unit 7: Daily Activities + Telling the Time (2)» (5 клас): лише ігри, без теорії й підказок. Дані, годинник (clockSVG) і фрази часу в assets/unit7.js
  match.html            — з'єднай слово з перекладом (2-й раунд навпаки: українською зліва)
  choose.html           — вибери переклад, EN → UA і UA → EN вперемішку
  type.html             — прочитай переклад → впиши англійською
  missing-letters.html  — впиши пропущені букви (кілька в кожному слові)
  crossword.html        — кросворд (щоразу нова сітка), підказки українською
  clock-read.html       — годинник → вибери «It's quarter to eight.»
  clock-set.html        — «It's ten to nine.» → постав стрілки (тягни або тапай)
  clock-type.html       — годинник → напиши час словами; «It's …» → напиши цифрами
  clock-match.html      — з'єднай годинники з фразами
  clock-rush.html       — 60 секунд: фраза → знайди годинник (помилка −5 с, рекорд)
  max-day.html          — що робить Макс і о котрій: збери і напиши речення
holidays-ua/             — блок «Holidays in Ukraine» (5 клас): 14 слів з дошки (public, stay, visit, relative, also, wear, independence, celebrate, together, each other, hold, square, hard, care) + похідні (public holiday, Independence Day, independent, celebration, visitor, careful, take care of, hold hands, stay at home). Дані, речення й тексти про Макса — assets/holidays-ua.js; годинник — з assets/unit7.js
  match.html            — з'єднай слова з перекладом: усі 14 одразу на екрані, потім похідні, потім навпаки
  card-battle.html      — кинь карту з колоди й переклади (EN → UA і UA → EN, 7 с), на ✍️-картах напиши англійською (20 с); правильно +1 тобі, помилка або час вийшов +1 комп'ютеру; 20 карт
  missing-letters.html  — речення про Макса з перекладом: впиши пропущені букви (від 2 до 5, рівні ростуть)
  read.html             — 2 тексти про Макса (День Незалежності, Різдво): True / False + вибери відповідь; кнопки 🔊 і UA
  fill-text.html        — тексти з пропусками: натискай слова по черзі; серед слів є пастки-форми (visit / visits / visitor)
  build-sentence.html   — збери речення про Макса з перемішаних слів (рівень 1: 2 зайві слова, рівень 2: 4 зайві, схожі форми)
  scramble.html         — перемішані букви: напиши слово (рівень 1 з перекладом, рівень 2 без, є кнопка-підказка)
  max-clock.html        — прочитай, що Макс робить на свято («At quarter past eight …») і з'єднай годинник / 8:15 з дією (6 дій, будь-які хвилини: five past, twenty-five to …)
words/
  picture-match.html    — з'єднай картинку зі словом
  colours.html          — знайди колір
games/
  quiz-race.html        — вікторина з 10 питань на час
  odd-one-out.html      — знайди зайве
  amazz.html            — який розмір у транспорту: малий, великий чи величезний
```

Слова для завдань (тварини, їжа, одяг, школа, іграшки, кольори, числа) лежать у `assets/common.js` —
додаєш слово туди, і воно з'являється в усіх іграх.

## Як додати нову задачку

1. Створи файл `назва.html` у потрібній папці (або нову папку).
2. Додай посилання на нього в `index.html`.
3. Закоміть і запуш у `main` — GitHub Actions сам викладе сайт.

## Перший запуск GitHub Pages

У репозиторії: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
